"""Pure flash-overlay helpers extracted from ``ui/actions/flash.py``.

Q9 (split ui/ into actions/ + render/) pulled the render-relevant pieces
of the flash system out of the Talon action module so they can be
imported cross-package without dragging the action_class registration
along. Consumers:

  ui/actions/cursor.py         → uses _flash_tokens + _action_color
  ui/actions/delete.py         → uses _flash_tokens + _action_color
  ui/actions/history.py        → uses _clear_flash (lazy)
  ui/actions/visibility.py     → uses _clear_flash (lazy)
  ui/actions/flash.py          → re-exports (Talon action_class stays there)
  shim/actions_cursorless.py   → uses _flash_tokens + _action_color

Contains:
  _clear_flash              — clear flash state and redraw
  _flash_tokens             — highlight token indices briefly, then callback
  _action_color             — map Cursorless action name to 6-char hex color

The generation counter that guards against overlapping flashes lives at
module level here — the callers were already sharing a single generation
via the previous single-file location.
"""

from talon import cron

from ...internal.instance import instance


def _clear_flash():
    """Clear flash state + pending callback and trigger a canvas redraw."""
    instance.state.flash_state = {}
    instance.runtime.flash_callback = None
    if instance.runtime.canvas is not None:
        instance.runtime.canvas.refresh()


_flash_generation: int = 0


def _flash_tokens(indices: list, color: str, callback, duration_ms: int = 150):
    """Highlight the given token indices briefly, then call callback.

    Sets instance.state.flash_state so draw_overlay renders the colored highlight rect,
    freezes the canvas for an immediate redraw, then schedules a cron job
    to clear the flash and execute the actual action callback.

    A generation counter guards against overlapping flashes: if a second
    ``_flash_tokens`` call lands inside the first flash window, the older
    cron callback fires but its captured generation no longer matches the
    latest, so it becomes a no-op instead of clearing the newer flash
    state and firing the newer callback early (reported by CodeRabbit on
    PR #2).
    """
    global _flash_generation
    _flash_generation += 1
    this_generation = _flash_generation
    instance.state.flash_state = {"indices": indices, "color": color}
    instance.runtime.flash_callback = callback
    if instance.runtime.canvas is not None:
        instance.runtime.canvas.refresh()  # redraw with highlight

    def _after_flash():
        # Ignore stale timers — only the most-recent flash's timer clears state.
        if this_generation != _flash_generation:
            return
        instance.state.flash_state = {}
        cb = instance.runtime.flash_callback
        instance.runtime.flash_callback = None
        if instance.runtime.canvas is not None:
            instance.runtime.canvas.refresh()  # redraw without highlight
        if cb is not None:
            cb()

    cron.after(f"{duration_ms}ms", _after_flash)


def _action_color(action_name: str) -> str:
    """Return the 6-char hex flash color for a Cursorless action name."""
    _ACTION_COLORS = {
        "remove":               "e02d28",
        "setSelection":         "089ad3",
        "clearAndSetSelection": "e5a02c",
        "replaceWithTarget":    "36b33f",
        "moveToTarget":         "36b33f",
        "setSelectionBefore":   "ffffff",
        "setSelectionAfter":    "ffffff",
        "applyFormatter":       "a855f7",
    }
    return _ACTION_COLORS.get(action_name, "089ad3")
