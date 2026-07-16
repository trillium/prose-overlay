"""Cursorless Everywhere host actions for the Prose Overlay (tag-gated, OFF by default).

Implements the four host actions the Cursorless "everywhere" engine calls back
into, mapped onto the prose overlay's token buffer (`instance.state.buffer`):

  - cursorless_everywhere_get_editor_state()  -> {text, selections:[{anchor,active}]}
  - cursorless_everywhere_edit_text(edit)     -> re-seat buffer from edit["text"]
  - cursorless_everywhere_set_selections(sel) -> map char offsets back to cursor/selection
  - cursorless_everywhere_flash_ranges(ranges)-> flash mapped token ranges (best effort)

The engine drives an abstract editor via character offsets into a flat document.
The prose overlay's document model is exactly ``" ".join(buffer.get_tokens())``,
so char offset N maps deterministically into tokens. We reuse the existing
char/token helpers from ``cursorless/surrounding_pair.py`` and mirror the
edit-finalize sequence used by ``core/actions_cursorless_edit.py``
(``_apply_edit_plan``): re-seat tokens, then ``_recompute_hats()`` +
``_auto_scroll_to_cursor()``.

SAFETY CONTRACT
---------------
1. Import-safe: importing this module has ZERO effect on the running overlay.
   It declares a Talon ``Module``/``Context`` but the ``Context`` only binds
   behind ``tag: user.prose_overlay_cursorless_everywhere`` — which is OFF by
   default and never auto-enabled. If that tag is off, none of these
   overrides are active.
2. Never raise into the engine: every action body is wrapped so any exception
   is caught, logged via ``print("prose_overlay CE: ...")``, and a safe empty
   value is returned. A throw here would crash the engine mid-command.
3. Additive only: this does not touch the existing resolution/action path.
"""

from typing import Any

from talon import Context, Module, actions  # noqa: F401  (actions kept for parity/future)

mod = Module()

# The gating tag. Declared here (declaration is inert — declaring a tag does not
# enable it). NEVER auto-enabled anywhere in this package. The user enables it
# manually to test. When OFF, the Context below does not match and none of these
# action overrides are live.
mod.tag(
    "prose_overlay_cursorless_everywhere",
    desc=(
        "EXPERIMENTAL / OFF BY DEFAULT. Host the full Cursorless 'everywhere' "
        "engine against the prose overlay buffer. Enable manually only to test."
    ),
)

ctx = Context()
ctx.matches = r"""
tag: user.prose_overlay_cursorless_everywhere
"""


# ---------------------------------------------------------------------------
# Local char <-> token/gap helpers
#
# We reuse the existing forward helpers from surrounding_pair.py and add the
# inverse (char offset -> cursor gap) mirroring
# ``core/actions_cursorless_edit.py:_selection_to_gap``. Kept local + lazily
# imported inside functions so importing this module never eagerly pulls the
# overlay package graph (import-safety contract).
# ---------------------------------------------------------------------------

def _char_offset_to_gap(char: int, tokens: "list[str]") -> int:
    """Convert a character offset in ``" ".join(tokens)`` to a cursor gap index.

    Gap index semantics: 0 = before all tokens, N = after all tokens, i = in the
    gap between tokens[i-1] and tokens[i]. Mirrors the inverse of
    ``_cursor_gap_to_char_offset``. A char offset that lands strictly inside a
    token snaps to the nearer gap boundary of that token (start if in the first
    half, end otherwise) so a collapsed caret always resolves to a whole-token
    boundary — the only cursor positions the overlay supports.
    """
    if char <= 0:
        return 0
    pos = 0
    for i, tok in enumerate(tokens):
        tok_start = pos
        tok_end = pos + len(tok)
        if char <= tok_start:
            return i
        if char <= tok_end:
            # Inside this token — snap to nearest boundary gap.
            mid = tok_start + len(tok) / 2.0
            return i if char < mid else i + 1
        pos = tok_end + 1  # +1 for the space separator
    return len(tokens)


# ---------------------------------------------------------------------------
# Host actions (override the Module declarations from `probe.py` behind the tag)
# ---------------------------------------------------------------------------

@ctx.action_class("user")
class HostActions:
    def cursorless_everywhere_get_editor_state():
        """Return the prose overlay buffer as an engine EditorState.

        Shape: ``{"text": str, "selections": [{"anchor": int, "active": int}]}``
        where anchor/active are CHARACTER offsets into ``text``.

        Never raises: on any error returns an empty-document state so the engine
        sees a valid (if empty) editor rather than a crash.
        """
        try:
            from ..internal.instance import instance
            from ..cursorless.surrounding_pair import (
                _cursor_gap_to_char_offset,
                _token_idx_to_char_offset,
            )

            buffer = instance.state.buffer
            tokens = buffer.get_tokens()
            text = buffer.get_text()

            selection = buffer.get_selection()
            if selection is not None:
                # Token indices are INCLUSIVE (start, end). Map to a char range
                # spanning from the start of the first token to the end of the
                # last token. _token_idx_to_char_offset points mid-token, so we
                # compute explicit start/end char offsets here instead.
                start_tok, end_tok = selection
                start_tok = max(0, min(start_tok, len(tokens) - 1)) if tokens else 0
                end_tok = max(0, min(end_tok, len(tokens) - 1)) if tokens else 0
                anchor = _token_start_char(start_tok, tokens)
                active = _token_end_char(end_tok, tokens)
            else:
                # Collapsed caret at the current cursor gap.
                cursor = instance.state.cursor
                caret = _cursor_gap_to_char_offset(
                    cursor if cursor is not None else len(tokens), tokens
                )
                anchor = caret
                active = caret

            return {"text": text, "selections": [{"anchor": anchor, "active": active}]}
        except Exception as e:  # noqa: BLE001 — must never throw into the engine
            print(f"prose_overlay CE: get_editor_state failed: {e!r}")
            return {"text": "", "selections": [{"anchor": 0, "active": 0}]}

    @staticmethod
    def cursorless_everywhere_set_selections(selections):
        """Set the overlay cursor/selection from engine selection char offsets.

        Takes the first selection's ``anchor``/``active`` char offsets. If they
        collapse to the same offset, sets a caret; otherwise sets a token-range
        selection. Never raises.
        """
        try:
            from ..internal.instance import instance
            from ..cursorless.surrounding_pair import _char_range_to_token_range
            from ..core.cursor_ops import (
                _prose_overlay_set_cursor,
                _auto_scroll_to_cursor,
            )

            sel_list = _as_list(selections)
            if not sel_list:
                return
            first = sel_list[0]
            anchor = int(_get(first, "anchor", 0))
            active = int(_get(first, "active", anchor))

            buffer = instance.state.buffer
            tokens = buffer.get_tokens()

            lo, hi = (anchor, active) if anchor <= active else (active, anchor)

            if lo == hi:
                # Collapsed caret -> cursor gap. Clear any prior selection.
                buffer.clear_selection()
                gap = _char_offset_to_gap(active, tokens)
                _prose_overlay_set_cursor(gap)
            else:
                # Non-empty range -> inclusive token-range selection.
                tok_range = _char_range_to_token_range(lo, hi, tokens)
                if tok_range is not None:
                    buffer.set_selection(tok_range[0], tok_range[1])
                else:
                    buffer.clear_selection()
                # Place the caret at the active edge for continuity.
                gap = _char_offset_to_gap(active, tokens)
                _prose_overlay_set_cursor(gap)

            _auto_scroll_to_cursor()
            _refresh_hats()
        except Exception as e:  # noqa: BLE001
            print(f"prose_overlay CE: set_selections failed: {e!r}")

    @staticmethod
    def cursorless_everywhere_edit_text(edit):
        """Re-seat the overlay buffer to the engine's new full document text.

        Reads ``edit["text"]`` (the entire new document) and ignores
        ``edit["changes"]`` (per the host contract, replacing the whole document
        is a valid MVP strategy). Re-tokenizes exactly as the buffer does for
        dictation (whitespace split), routes through ``set_tokens_raw`` inside a
        single undo bracket (mirroring ``_apply_edit_plan``), then re-runs the
        hat recompute + scroll finalize so the overlay stays consistent. The
        canvas is NOT hidden.

        Never raises.
        """
        try:
            from ..internal.instance import instance
            from ..internal.state import EditKind

            new_text = _get(edit, "text", None)
            if new_text is None:
                print("prose_overlay CE: edit_text got no 'text' field; ignoring")
                return
            new_text = str(new_text)

            new_tokens = new_text.split() if new_text.strip() else []

            buffer = instance.state.buffer
            # Bracket as ONE undo step, matching _apply_edit_plan. set_tokens_raw
            # records the full-buffer delta into the open group automatically.
            buffer.commit_start("cursorless_everywhere_edit", EditKind.STRUCTURAL)
            try:
                buffer.set_tokens_raw(new_tokens)
            finally:
                buffer.commit_end()

            _refresh_hats()
            _scroll()
        except Exception as e:  # noqa: BLE001
            print(f"prose_overlay CE: edit_text failed: {e!r}")

    # -----------------------------------------------------------------
    # CE dispatch overrides — route prose overlay Cursorless commands
    # through the CE engine instead of the Python JS-shim path.
    # -----------------------------------------------------------------

    def prose_overlay_run_action(cursorless_simple_action: str, cursorless_target):  # type: ignore[override]
        """Route a simple Cursorless action through the CE engine.

        Builds the version-7 command dict and hands it to bridge.run_command().
        The engine calls back into get_editor_state / edit_text / set_selections
        / flash_ranges (all implemented in this HostActions class) to read and
        update the buffer.  Canvas refresh happens after run_command returns.

        Falls back silently if the engine is not yet loaded — the overlay will
        stay unchanged rather than crashing.
        """
        try:
            from ..cursorless_everywhere import bridge as _ce_bridge
            from ..internal.instance import instance as _inst

            if not _ce_bridge.load():
                print("prose_overlay CE: engine not loaded; skipping action")
                return

            command_dict = {
                "version": 7,
                "usePrePhraseSnapshot": False,
                "action": {
                    "name": cursorless_simple_action,
                    "target": cursorless_target,
                },
            }
            _ce_bridge.run_command(command_dict)
            _inst.runtime.canvas.refresh()
        except Exception as e:  # noqa: BLE001
            print(f"prose_overlay CE: prose_overlay_run_action failed: {e!r}")

    def prose_overlay_bring_move(action_name: str, cursorless_target):  # type: ignore[override]
        """Route a bring/move action through the CE engine.

        The grammar fires this for ``{cursorless_bring_move_action} <target>``
        where action_name is "replaceWithTarget" or "moveToTarget" and
        cursorless_target is the SOURCE.  The implicit destination is the
        current cursor position (``{type: "implicit"}`` in CE terms).
        """
        try:
            from ..cursorless_everywhere import bridge as _ce_bridge
            from ..internal.instance import instance as _inst

            if not _ce_bridge.load():
                print("prose_overlay CE: engine not loaded; skipping bring/move")
                return

            command_dict = {
                "version": 7,
                "usePrePhraseSnapshot": False,
                "action": {
                    "name": action_name,
                    "source": cursorless_target,
                    "destination": {"type": "implicit"},
                },
            }
            _ce_bridge.run_command(command_dict)
            _inst.runtime.canvas.refresh()
        except Exception as e:  # noqa: BLE001
            print(f"prose_overlay CE: prose_overlay_bring_move failed: {e!r}")

    @staticmethod
    def cursorless_everywhere_flash_ranges(ranges):
        """Flash the given engine char ranges as token highlights (best effort).

        Maps each ``{start, end}`` char range to an inclusive token range via
        ``_char_range_to_token_range`` and flashes the union of covered token
        indices. If the flash mechanism is unavailable or a range doesn't map,
        that range is silently skipped. Never raises; a failure here must not
        interrupt an engine command.
        """
        try:
            from ..internal.instance import instance
            from ..cursorless.surrounding_pair import _char_range_to_token_range

            buffer = instance.state.buffer
            tokens = buffer.get_tokens()

            indices: "set[int]" = set()
            for r in _as_list(ranges):
                start = int(_get(r, "start", 0))
                end = int(_get(r, "end", start))
                lo, hi = (start, end) if start <= end else (end, start)
                tok_range = _char_range_to_token_range(lo, hi, tokens)
                if tok_range is not None:
                    for i in range(tok_range[0], tok_range[1] + 1):
                        indices.add(i)

            if not indices:
                return

            # Reuse the existing flash overlay. Color: cursorless "flash" green;
            # a neutral highlight since there's no per-action color context here.
            from ..ui.render.flash_overlay import _flash_tokens

            _flash_tokens(sorted(indices), "66bb66", callback=lambda: None, duration_ms=150)
        except Exception as e:  # noqa: BLE001
            print(f"prose_overlay CE: flash_ranges failed: {e!r}")


# ---------------------------------------------------------------------------
# Small internal utilities
#
# The engine may hand us Python dicts/lists OR JS-proxy objects/arrays across
# the QuickJS boundary. These helpers read either shape defensively so the host
# actions work whether called from Python tests (dicts) or the live JS engine
# (proxies exposing ``.length`` / ``[key]``).
# ---------------------------------------------------------------------------

def _get(obj: Any, key: str, default: Any) -> Any:
    """Read ``obj[key]`` for a dict OR a JS-proxy object, defaulting on miss."""
    try:
        if isinstance(obj, dict):
            return obj.get(key, default)
        # JS proxy object: support both attribute and item access.
        try:
            val = obj[key]
        except Exception:
            val = getattr(obj, key, default)
        return default if val is None else val
    except Exception:
        return default


def _as_list(obj: Any) -> list:
    """Coerce a Python list OR a JS-proxy array (with ``.length``) to a list."""
    try:
        if obj is None:
            return []
        if isinstance(obj, list):
            return obj
        length = getattr(obj, "length", None)
        if length is not None:
            return [obj[i] for i in range(int(length))]
        # Fallback: attempt iteration.
        return list(obj)
    except Exception:
        return []


def _token_start_char(token_idx: int, tokens: "list[str]") -> int:
    """Start char offset of ``tokens[token_idx]`` in ``" ".join(tokens)``."""
    pos = 0
    for i in range(min(token_idx, len(tokens))):
        pos += len(tokens[i]) + 1  # +1 for space separator
    return pos


def _token_end_char(token_idx: int, tokens: "list[str]") -> int:
    """End char offset (exclusive) of ``tokens[token_idx]``."""
    if not tokens:
        return 0
    idx = max(0, min(token_idx, len(tokens) - 1))
    return _token_start_char(idx, tokens) + len(tokens[idx])


def _refresh_hats() -> None:
    """Re-run the overlay's hat recompute, mirroring _apply_edit_plan's finalize.

    Wrapped defensively — under headless verify (no talon runtime) or a partial
    state this must not raise into an engine callback.
    """
    try:
        from ..core.actions_core import _recompute_hats

        _recompute_hats()
    except Exception as e:  # noqa: BLE001
        print(f"prose_overlay CE: _recompute_hats failed: {e!r}")


def _scroll() -> None:
    """Auto-scroll to the cursor after an edit, matching _apply_edit_plan."""
    try:
        from ..core.cursor_ops import _auto_scroll_to_cursor

        _auto_scroll_to_cursor()
    except Exception as e:  # noqa: BLE001
        print(f"prose_overlay CE: _auto_scroll_to_cursor failed: {e!r}")
