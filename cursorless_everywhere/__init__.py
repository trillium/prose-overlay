"""Cursorless Everywhere host for the Prose Overlay (OFF BY DEFAULT).

This subpackage hosts the full Cursorless "everywhere" engine bundle so
Cursorless's complete action set can drive the prose overlay buffer, instead
of the narrower `processTargets`-only pipeline in `core/targets_js.py`.

STATUS: EXPERIMENTAL, DISABLED BY DEFAULT.

Nothing in this package affects the running overlay unless the Talon tag
`user.prose_overlay_cursorless_everywhere` is manually enabled AND the probe
action `user.prose_overlay_ce_probe()` is manually invoked. Importing any
module in this package (which Talon does on load) has NO side effects on the
running overlay: the engine bundle is never loaded at import time, and the
host actions only bind behind the disabled tag.

See README.md in this directory for the runtime-gate question this answers,
the exact probe command, and the known JS->Python callback stack-depth risk.
"""
