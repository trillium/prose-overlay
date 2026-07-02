"""Shared runtime state for the cursorless resolver and JS bridges.

Holds the module-level ``_state`` instance that carries the current
``ProseBuffer``, hat→token map, and cursor gap between the SHIM layer
(which populates it from ``instance.state``) and the CURSORLESS layer
(both the Python resolver in ``cursorless/resolve.py`` and the JS bridge
in ``shim/targets_js.py``, which read from it during target resolution).

Living in ``internal/`` — the pure-substrate base layer — keeps this
state container independent of the resolver logic it feeds. The
resolver body may come and go (the Python resolver is scheduled for
retirement once the JS bundle is the sole path); the state container
outlives it because every resolution path — Python or JS — needs the
same shared handles.

INTERNAL layer contract: no talon imports (top-level or lazy). This
module holds a plain-Python dataclass-shaped container and nothing else.
"""


class _ResolveState:
    """Mutable state container shared by reference with prose_overlay.py."""
    hat_to_token: "dict[tuple[str, str], int]"
    buffer: object
    cursor: "int | None"

    def __init__(self):
        self.hat_to_token = {}
        self.buffer = None
        self.cursor = None


_state = _ResolveState()
