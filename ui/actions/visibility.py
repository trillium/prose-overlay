"""Visibility actions and preferences persistence for the prose overlay.

Owns: _save_prefs, _load_prefs, prose_overlay_show, prose_overlay_hide,
      prose_overlay_toggle_auto_dictation, prose_overlay_is_active,
      prose_overlay_get_selection.

Never imports prose_overlay.py.
"""

import json
import os

from talon import Module, actions, settings

from ...internal.instance import instance
from ...core.actions_core import _recompute_hats, _sync_tags

mod = Module()

# Prefs live at the package root (one dir up from ui/), NOT inside the ui/
# source package. The flat->package migration silently relocated this into
# ui/ when __file__ shifted; anchoring to the parent restores the historical
# location, matches the bare-name .gitignore entry, and keeps runtime state
# out of the source tree that rsyncs to Talon.
#
# Q9 (2026-07-02) added the ui/actions/ subpackage, so __file__ is now one
# level deeper (<repo>/ui/actions/visibility.py). Three dirname calls climb
# back to the repo root — the historical anchor.
_PREFS_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(__file__))),
    "prose_overlay_prefs.json",
)


# ---------------------------------------------------------------------------
# Preferences persistence
# ---------------------------------------------------------------------------

def _save_prefs() -> None:
    """Write current preferences to disk."""
    viewport = instance.runtime.viewport
    try:
        with open(_PREFS_PATH, "w") as f:
            json.dump({
                "auto_dictation": instance.state.auto_dictation,
                "anchor_position": viewport._anchor_position,
            }, f)
    except Exception as e:
        print(f"prose_overlay: could not save prefs: {e}")


def _load_prefs() -> None:
    """Load persisted preferences and apply them (called once at module init)."""
    viewport = instance.runtime.viewport
    try:
        with open(_PREFS_PATH) as f:
            prefs = json.load(f)
        instance.state.auto_dictation = bool(prefs.get("auto_dictation", False))
        _sync_tags()  # canvas is not showing at init, so tags derive cleanly
        print(f"prose_overlay: auto-dictation restored to {'ON' if instance.state.auto_dictation else 'OFF'}")
        pos = prefs.get("anchor_position", "top")
        viewport.set_anchor_position(pos)
        print(f"prose_overlay: anchor position restored to '{pos}'")
    except FileNotFoundError:
        pass  # first run — no prefs file yet
    except Exception as e:
        print(f"prose_overlay: could not load prefs: {e}")


# ---------------------------------------------------------------------------
# Actions
# ---------------------------------------------------------------------------

@mod.action_class
class Actions:
    def prose_overlay_show():
        """Show the prose dictation overlay. Inserts into whatever window is active at confirm time."""
        from talon import ui
        if not settings.get("user.prose_overlay_enabled"):
            return

        viewport = instance.runtime.viewport
        # Record window title and capture anchor rect for window-scoped layout.
        try:
            win = ui.active_window()
            instance.state.target_window_title = win.title or ""
            viewport.set_anchor_rect(win.rect)
        except Exception:
            instance.state.target_window_title = ""
            viewport.set_anchor_rect(None)

        instance.state.buffer.clear()
        instance.state.target_recall_name = None
        viewport.set_scroll_offset(0)
        from .cursor import _prose_overlay_clear_cursor
        _prose_overlay_clear_cursor()
        _recompute_hats()
        instance.runtime.canvas.show()
        _sync_tags()  # canvas.is_showing is now True
        from ...internal.debug import emit_if_changed
        emit_if_changed("show")
        # Auto-enable dictation so <user.raw_prose> routes to the buffer.
        # prose_overlay_dictation.talon requires mode: dictation to fire.
        actions.mode.enable("dictation")

    def prose_overlay_show_with_selection():
        """Show the prose overlay seeded with the current selection.

        Copies selected text from the active window, opens the overlay,
        and pre-populates the buffer. Falls back to an empty overlay when
        nothing is selected. Adds nothing when the show did not open the
        canvas (user.prose_overlay_enabled off), so no selection waits in a
        hidden buffer.
        """
        text = actions.edit.selected_text()
        actions.user.prose_overlay_show()
        if not instance.runtime.canvas.is_showing:
            return
        if text:
            actions.user.prose_overlay_add_text(text)

    def prose_overlay_hide():
        """Hide the prose overlay and clear the buffer."""
        from .cursor import _prose_overlay_clear_cursor
        from .flash import _clear_flash
        _prose_overlay_clear_cursor()
        _clear_flash()
        instance.runtime.viewport.set_scroll_offset(0)
        instance.runtime.canvas.hide()
        instance.state.buffer.clear()
        _sync_tags()  # canvas.is_showing is now False
        from ...internal.debug import emit_if_changed
        emit_if_changed("hide")
        instance.state.target_window_title = ""
        instance.state.target_recall_name = None
        instance.state.help_visible = False
        instance.state.help_page = 0
        # Return to command mode — paired with the enable in prose_overlay_show.
        actions.mode.enable("command")
        # In auto mode, keep dictation active so the next phrase routes through
        # the dictation_insert shim and re-opens the overlay automatically.
        # Without this, the hide would drop dictation and the next phrase would
        # land in command mode where the shim never fires.
        if not instance.state.auto_dictation:
            actions.mode.disable("dictation")

    def prose_overlay_toggle_auto_dictation():
        """Toggle auto-show prose overlay on any dictation phrase."""
        instance.state.auto_dictation = not instance.state.auto_dictation
        _sync_tags()  # derives correct tag state from canvas + instance.state.auto_dictation
        _save_prefs()
        print(f"prose_overlay: auto-dictation {'ON' if instance.state.auto_dictation else 'OFF'}")

    def prose_overlay_is_active() -> bool:
        """Check if the prose overlay is currently showing."""
        return instance.runtime.canvas.is_showing

    def prose_overlay_get_selection() -> list:
        """Return [start, end] selection indices, or [] if no selection."""
        sel = instance.state.buffer.get_selection()
        if sel is None:
            return []
        return list(sel)

    def prose_overlay_debug(enabled: int):
        """Enable (1) or disable (0) JSONL state-change debug logging."""
        from ...internal.debug import set_debug_mode
        set_debug_mode(bool(enabled))

    def prose_overlay_dump_state():
        """Print a snapshot of buffer + hat state to the Talon log.

        Use when you need to know what's in the buffer right now without
        wiring up the full debug-mode JSONL stream. Output: tokens, hats,
        cursor, change mode, canvas-showing, JS-fallback flag.
        """
        tokens = instance.state.buffer.get_tokens()
        hats = dict(instance.state.hats.hat_assignments) if instance.state.hats.hat_assignments else {}
        unhatted = [i for i in range(len(tokens)) if i not in hats]
        print(f"prose_overlay: dump — {len(tokens)} tokens")
        for i, t in enumerate(tokens):
            h = hats.get(i)
            mark = f"{h[2]}-{h[1]}" if h else "NO HAT"
            print(f"  [{i}] {t!r:30} → {mark}")
        print(f"  showing={instance.runtime.canvas.is_showing} cursor={instance.state.cursor} "
              f"change_mode={instance.state.change_mode} "
              f"hat_js_fallback={instance.state.hat_js_fallback} unhatted={unhatted}")

    def prose_overlay_set_homophone_hint(enabled: int):
        """Enable (1) or disable (0) the homophone-underline indicator (slice A)."""
        from ...internal import homophones as _h
        _h.set_hint_enabled(bool(enabled))
        if instance.runtime.canvas.is_showing:
            instance.runtime.canvas.refresh()
        print(f"prose_overlay: homophone hint {'ON' if enabled else 'OFF'}")

    def prose_overlay_set_homophone_shapes(enabled: int):
        """Enable (1) or disable (0) the homophone hat-shape overlay (slice 1).

        Slice 1 of docs/HOMOPHONE_SHAPES_PLAN.md. Mutates the module-level
        flag in prose_overlay_shapes (parallel to prose_overlay_homophones._
        hint_enabled). The draw module ORs this against the static
        user.prose_overlay_homophone_shapes setting so either path turns
        shapes on.
        """
        from ...core import shapes as _s
        _s.set_shapes_enabled(bool(enabled))
        if instance.runtime.canvas.is_showing:
            instance.runtime.canvas.refresh()
        print(f"prose_overlay: homophone shapes {'ON' if enabled else 'OFF'}")

    def prose_overlay_clear_buffer():
        """Clear the buffer + cursor + flash but KEEP the canvas showing.

        Bound to "prose overlay" while the overlay is already active — without
        this rule, the utterance falls through to <user.raw_prose> in the
        dictation intercept and the words "prose overlay" enter the buffer.
        Semantic: re-saying the launch phrase = fresh start, not dismiss.

        Distinct from prose_overlay_reset (which hides the canvas + wipes
        global state) and from prose_overlay_hide (which dismisses and
        clears the buffer). This keeps the panel visible and returns the
        buffer to its post-show empty state.
        """
        from .cursor import _prose_overlay_clear_cursor
        from .flash import _clear_flash
        _prose_overlay_clear_cursor()
        _clear_flash()
        instance.state.buffer.clear()
        instance.runtime.viewport.set_scroll_offset(0)
        instance.state.change_mode = False
        instance.state._last_input_source = "init"
        from ...core.actions_core import _recompute_hats
        _recompute_hats()
        if instance.runtime.canvas is not None:
            instance.runtime.canvas.refresh()
        from ...internal.debug import emit_if_changed
        emit_if_changed("clear_buffer")
        print("prose_overlay: buffer cleared (canvas still showing)")

    def prose_overlay_reset():
        """Wipe ALL per-session prose-overlay state back to defaults.

        Debug / recovery escape hatch — use when the overlay state is in an
        unknown bad state (e.g. mid-flash leftover after a crash, stuck
        cursor, history full of garbage). Equivalent to a plugin re-init
        without restarting Talon.

        What this DOES:
          - Hide canvas + history overlay; cancel any pending flash callback.
          - Clear buffer tokens + undo/redo history.
          - Clear hat_assignments + hat_to_token + flash_state.
          - Reset cursor, change_mode, help_visible, help_page, auto_dictation,
            hat_js_fallback, _last_input_source.
          - Reset viewport scroll to 0.
          - Reset target_window_title + target_recall_name.
          - Return to command mode.

        What this does NOT do:
          - Doesn't re-instantiate canvas / viewport / contexts (those are
            module-init objects; rebuilding them mid-session would orphan
            the Talon-side handles).
          - Doesn't clear saved preferences (~/.talon/prose_overlay_prefs.json).
          - Doesn't re-load any imported modules.
          - Doesn't wipe persisted history at ~/.talon/prose_overlay_history.json.
            instance.reset() re-loads the on-disk store immediately after
            clearing in-memory, so the runtime cache stays in sync with
            disk. To nuke persisted history, delete the file manually.
        """
        from .cursor import _prose_overlay_clear_cursor
        from .flash import _clear_flash
        _prose_overlay_clear_cursor()
        _clear_flash()
        if instance.runtime.canvas is not None and instance.runtime.canvas.is_showing:
            instance.runtime.canvas.hide()
        if instance.runtime.history_overlay is not None and instance.runtime.history_overlay.is_showing:
            instance.runtime.history_overlay.hide()
        instance.reset()
        _sync_tags()
        from ...internal.debug import emit_if_changed
        emit_if_changed("reset")
        actions.mode.enable("command")
        actions.mode.disable("dictation")
        print("prose_overlay: RESET — all per-session state wiped")
