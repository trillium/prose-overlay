"""Diagnostic probe for the Cursorless Everywhere host integration (OFF by default).

Declares the four ``cursorless_everywhere_*`` host actions (base no-op bodies;
the real behavior is the tag-gated override in ``host.py``) and a single manual
diagnostic action, ``prose_overlay_ce_probe()``.

The probe is the runtime gate. It answers, unambiguously and in the Talon log,
the one question we cannot answer offline:

    Does Talon's embedded QuickJS engine successfully:
      (1) load the ESM Cursorless "everywhere" bundle in module mode,
      (2) self-activate it (satisfying its `import ... from "talon"`),
      (3) survive a JS -> Python callback into the prose overlay host
          (`cursorless_everywhere_get_editor_state`) WITHOUT blowing QuickJS's
          C call stack — the historical failure mode of this boundary?

Run it in the Talon REPL:

    actions.user.prose_overlay_ce_probe()

It never enables the tag, never mutates the buffer destructively (the probe
command is read-only ``getText``), and is safe to run repeatedly. It prints a
clearly delimited PROSE_OVERLAY_CE_PROBE report block.

Importing this module has ZERO side effects on the running overlay: declaring
actions is inert, and the engine bundle is only touched when the probe action
is manually invoked.
"""

from typing import Any

from talon import Module

mod = Module()


# ---------------------------------------------------------------------------
# Base declarations for the 4 host actions.
#
# These are the DECLARATIONS; ``host.py`` provides the tag-gated OVERRIDES via
# ``@ctx.action_class("user")``. When the tag
# ``user.prose_overlay_cursorless_everywhere`` is OFF (the default), these base
# bodies are what run — and they are deliberately inert/safe. When the tag is
# ON, Talon routes to the ``host.py`` overrides instead.
#
# Declaring these here (rather than in host.py) keeps a single, unconditional
# declaration site so the action names always exist for the engine to call,
# regardless of tag state. It mirrors cursorless's own pattern
# (declaration in `mod`, override in a tagged `ctx`).
# ---------------------------------------------------------------------------

@mod.action_class
class Actions:
    def cursorless_everywhere_get_editor_state() -> dict:
        """Return the focused editor state (prose overlay buffer).

        Base (tag-off) body: an empty document. The real implementation is the
        tag-gated override in ``cursorless_everywhere/host.py``.
        """
        return {"text": "", "selections": [{"anchor": 0, "active": 0}]}

    def cursorless_everywhere_set_selections(selections: Any):
        """Set focused element selections. Base body: no-op (tag off)."""

    def cursorless_everywhere_edit_text(edit: Any):
        """Edit focused element text. Base body: no-op (tag off)."""

    def cursorless_everywhere_flash_ranges(ranges: Any):
        """Flash ranges in focused element. Base body: no-op (tag off)."""

    def prose_overlay_ce_probe():
        """Manually probe the Cursorless Everywhere engine bridge.

        Loads the engine bundle, forces the JS -> Python callback path, and
        prints an unambiguous diagnostic to the Talon log. Read-only; safe to
        run repeatedly. This is the runtime-gate answer — run it in the Talon
        REPL as ``actions.user.prose_overlay_ce_probe()``.
        """
        _run_probe()


# ---------------------------------------------------------------------------
# Probe implementation. Kept out of the action body so imports stay lazy and
# every step is individually guarded.
# ---------------------------------------------------------------------------

_BANNER = "=" * 68


def _line(msg: str = "") -> None:
    print(f"prose_overlay CE probe | {msg}")


def _run_probe() -> None:
    print(_BANNER)
    print("PROSE_OVERLAY_CE_PROBE — start")
    print(_BANNER)

    # Import the bridge lazily so nothing loads until the probe actually runs.
    try:
        from . import bridge
    except Exception as e:  # noqa: BLE001
        _line(f"FATAL: could not import bridge module: {e!r}")
        print(_BANNER)
        print("PROSE_OVERLAY_CE_PROBE — end (import failure)")
        print(_BANNER)
        return

    bridge.reset_diagnostics()

    # -- Step 0: environment facts --
    _line(f"CURSORLESS_COMMAND_ID = {bridge.CURSORLESS_COMMAND_ID!r}")
    _line(f"bundle path           = {bridge.BUNDLE_PATH}")
    exists = bridge.bundle_exists()
    _line(f"bundle exists on disk = {exists}")
    if not exists:
        _line("RESULT: bundle MISSING — cannot proceed. Build it with")
        _line("        'pnpm --filter @cursorless/app-talonjs run build' in the")
        _line("        cursorless checkout, or fix bridge.BUNDLE_PATH.")
        _dump_diag(bridge)
        _footer("bundle missing")
        return

    # -- Step 1: check the QuickJS engine is available --
    try:
        import talon.lib.js as _js  # noqa: F401

        _line("talon.lib.js import  = OK (QuickJS available)")
    except Exception as e:  # noqa: BLE001
        _line(f"talon.lib.js import  = FAILED: {e!r}")
        _line("RESULT: cannot load JS bundles in this environment.")
        _dump_diag(bridge)
        _footer("no QuickJS")
        return

    # -- Step 2: host action in isolation (no JS involved) --
    # Separates "does the Python host action work" from "does the JS->Python
    # callback work". This calls the DECLARED action; if the tag is off it hits
    # the base no-op body (empty doc), which is expected and fine.
    try:
        host_state = bridge.force_editor_state_roundtrip()
        _line(f"host get_editor_state (direct) = {_short(host_state)}")
        _line("  (note: empty doc here is EXPECTED when the tag is OFF — the")
        _line("   base declaration returns an empty document. Enable the tag")
        _line("   'user.prose_overlay_cursorless_everywhere' to exercise the")
        _line("   real buffer-backed override.)")
    except Exception as e:  # noqa: BLE001
        _line(f"host get_editor_state (direct) = FAILED: {e!r}")

    # -- Step 3: load + self-activate the engine bundle --
    _line("loading engine bundle (this evaluates the ESM bundle in module mode")
    _line("  and lets it self-activate; watch for a stack-depth error here)...")
    loaded = False
    try:
        loaded = bridge.load()
    except Exception as e:  # noqa: BLE001
        _line(f"bridge.load() raised: {e!r}")

    _line(f"bundle loaded        = {loaded}")
    _line(f"load strategy        = {bridge._load_strategy!r}")
    _line(f"load error           = {bridge._load_error!r}")

    if not loaded:
        _line("RESULT: engine did NOT activate. The JS->Python callback path was")
        _line("        not reached. See diagnostics for which load strategy failed")
        _line("        and how (module-mode support, import resolution, or a")
        _line("        stack-depth blow-up during activate).")
        _dump_diag(bridge)
        _footer("engine not activated")
        return

    # -- Step 4: force the JS -> Python callback via a trivial engine command --
    _line("running a trivial read-only command ('getText' on the cursor mark)")
    _line("  to FORCE the engine to call back into")
    _line("  cursorless_everywhere_get_editor_state (the risky boundary)...")
    command = bridge.build_trivial_command()
    _line(f"command payload      = {bridge.command_as_json(command)}")

    callback_ok = False
    try:
        bridge.run_command(command)
        response = bridge.get_response_json()
        _line(f"engine response json = {_short(response)}")
        callback_ok = True
    except Exception as e:  # noqa: BLE001
        _line(f"engine command FAILED: {e!r}")
        _line("  If this is a QuickJS stack/recursion error, the JS->Python")
        _line("  callback boundary blew the stack — the documented failure mode.")

    _dump_diag(bridge)

    # -- Verdict --
    print(_BANNER)
    if callback_ok:
        _line("VERDICT: engine loaded, self-activated, AND the JS->Python callback")
        _line("         survived (no stack blow-up observed at the boundary).")
        _line("         The 'cursorless everywhere' host path is VIABLE here.")
        _line("         Next: enable 'user.prose_overlay_cursorless_everywhere'")
        _line("         and re-run to exercise the real buffer-backed override.")
    else:
        _line("VERDICT: engine loaded but the round-trip command did not complete.")
        _line("         Inspect the diagnostics above for whether the callback")
        _line("         raised (host-side error) or QuickJS blew its stack.")
    _footer("done")


def _dump_diag(bridge: Any) -> None:
    try:
        diag = bridge.get_diagnostics()
    except Exception as e:  # noqa: BLE001
        _line(f"(could not read diagnostics: {e!r})")
        return
    if not diag:
        _line("(no bridge diagnostics recorded)")
        return
    _line(f"--- bridge diagnostics ({len(diag)} lines) ---")
    for d in diag:
        _line(f"  · {d}")
    _line("--- end diagnostics ---")


def _footer(reason: str) -> None:
    print(_BANNER)
    print(f"PROSE_OVERLAY_CE_PROBE — end ({reason})")
    print(_BANNER)


def _short(value: Any, limit: int = 240) -> str:
    """Stringify + truncate a value for a single readable log line."""
    try:
        s = value if isinstance(value, str) else repr(value)
    except Exception:
        s = "<unrepr-able>"
    if len(s) > limit:
        return s[:limit] + f"... (+{len(s) - limit} chars)"
    return s
