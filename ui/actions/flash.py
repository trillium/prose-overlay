"""Talon-side flash module: action_class registration + getter actions.

The pure helpers (``_clear_flash``, ``_flash_tokens``, ``_action_color``)
were extracted to ``ui/render/flash_overlay.py`` in Q9 so render-side
callers and the cross-shim caller (``shim/actions_cursorless.py``) can
import them without pulling the Talon ``Module()`` in.

This file keeps the Talon action_class that surfaces the flash getters
to the canvas draw callback. The pure helpers are re-exported here so
existing ``from .flash import _flash_tokens, _clear_flash`` lazy imports
inside other ui/actions/* modules keep working without needing to know
about the render/ split.
"""

from talon import Module

from ...internal.instance import instance
from ..render.flash_overlay import (
    _clear_flash,      # noqa: F401 — re-exported for lazy `from .flash import _clear_flash`
    _flash_tokens,     # noqa: F401 — re-exported for lazy `from .flash import _flash_tokens`
    _action_color,     # noqa: F401 — re-exported for lazy `from .flash import _action_color`
)

mod = Module()


# ---------------------------------------------------------------------------
# Getter actions (used by canvas draw callback)
# ---------------------------------------------------------------------------

@mod.action_class
class Actions:
    def prose_overlay_get_flash_indices() -> list:
        """Return the list of token indices currently being flashed (empty if none)."""
        return list(instance.state.flash_state.get("indices", []))

    def prose_overlay_get_flash_color() -> str:
        """Return the current flash color hex (6 chars), or '' if no flash."""
        return instance.state.flash_state.get("color", "")
