# Cursorless Everywhere host — EXPERIMENTAL, OFF BY DEFAULT.
#
# This file binds NOTHING unless the tag
# `user.prose_overlay_cursorless_everywhere` is manually enabled. The tag is
# declared disabled/off by default (declared in `host.py`, never auto-enabled
# anywhere). While the tag is off, this context does not match, so no command
# here is registered and the running overlay is unaffected.
#
# The probe action does NOT require the tag — run it from the Talon REPL at any
# time to answer the runtime-gate question:
#
#     actions.user.prose_overlay_ce_probe()
#
# The single optional voice command below is a convenience alias for that probe,
# available only while the tag is on. See README.md in this directory.
tag: user.prose_overlay_cursorless_everywhere
mode: command
mode: dictation
-

^prose engine probe$: user.prose_overlay_ce_probe()
