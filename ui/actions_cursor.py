"""Cursor-related voice actions.

Primitives live in ``shim.cursor_ops``; this file registers the Talon
action surface and delegates to those primitives. Never imports
prose_overlay.py.
"""

from talon import Module

from ..internal.instance import instance
from ..shim.cursor_ops import (
    _screen_height,
    _set_cursor,  # noqa: F401 — re-exported for lazy `from .actions_cursor import _set_cursor` in ui.actions_history
    _prose_overlay_set_cursor,
    _prose_overlay_clear_cursor,  # noqa: F401 — re-exported for lazy `from .actions_cursor import _prose_overlay_clear_cursor` in ui.actions_history and ui.actions_visibility
    _viewport_cursor_row,
    _auto_scroll_to_cursor,
)
from ..shim.actions_core import _recompute_hats, _hat_to_index
from .actions_flash import _flash_tokens, _action_color

mod = Module()


# ---------------------------------------------------------------------------
# Actions
# ---------------------------------------------------------------------------

@mod.action_class
class Actions:
    def prose_overlay_set_cursor_before_hat(letter: str, color: str = "gray"):
        """Set the cursor before the token at the given hat."""
        index = _hat_to_index(letter, color)
        if index < 0:
            return
        _prose_overlay_set_cursor(index, change_mode=False)
        _auto_scroll_to_cursor()
        # Recompute hats so greedy stability sees the new cursor position and
        # reshuffles defaults toward the near-cursor token in the SAME draw
        # frame (SCENARIOS.md §S9). Without this, `pre blue air` moves the
        # cursor onto `air` but the hat map keeps `blue-h` until the next
        # buffer mutation, forcing the user to keep saying `blue h`.
        _recompute_hats()
        instance.runtime.canvas.refresh()

    def prose_overlay_set_cursor_after_hat(letter: str, color: str = "gray"):
        """Set the cursor after the token at the given hat."""
        index = _hat_to_index(letter, color)
        if index < 0:
            return
        _prose_overlay_set_cursor(index + 1, change_mode=False)
        _auto_scroll_to_cursor()
        _recompute_hats()  # S9 — reshuffle defaults toward the new cursor
        instance.runtime.canvas.refresh()

    def prose_overlay_get_cursor() -> int:
        """Return the current cursor gap index, or -1 if no cursor."""
        return instance.state.cursor if instance.state.cursor is not None else -1

    def prose_overlay_get_change_mode() -> bool:
        """Return whether the cursor is in change (replace) mode."""
        return instance.state.change_mode

    def prose_overlay_get_blink_on() -> bool:
        """Return the current blink state for cursor rendering."""
        return instance.state.blink_on

    def prose_overlay_cursor_start():
        """Move cursor to before the first token (pre file)."""
        _prose_overlay_set_cursor(0)
        _auto_scroll_to_cursor(strategy="start")
        _recompute_hats()  # S9 — reshuffle defaults toward the start
        instance.runtime.canvas.refresh()

    def prose_overlay_cursor_end():
        """Move cursor to after the last token (post file)."""
        _prose_overlay_set_cursor(len(instance.state.buffer))
        _auto_scroll_to_cursor(strategy="end")
        _recompute_hats()  # S9 — reshuffle defaults toward the end
        instance.runtime.canvas.refresh()

    def prose_overlay_change_hat(letter: str, color: str = "gray"):
        """Delete the token at the given hat and enter change mode at that position."""
        index = _hat_to_index(letter, color)
        if index < 0:
            return
        def _do():
            instance.state.buffer.delete_token(index)
            _recompute_hats()
            _prose_overlay_set_cursor(index, change_mode=True)
            _auto_scroll_to_cursor()
            instance.runtime.canvas.refresh()
        _flash_tokens([index], _action_color("clearAndSetSelection"), _do)

    def prose_overlay_change_head_hat(letter: str, color: str = "gray"):
        """Delete start through hat, enter change mode at position 0 (change head)."""
        index = _hat_to_index(letter, color)
        if index < 0:
            return
        flash_indices = list(range(0, index + 1))
        def _do():
            instance.state.buffer.delete_head(index)
            _recompute_hats()
            _prose_overlay_set_cursor(0, change_mode=True)
            instance.runtime.canvas.refresh()
        _flash_tokens(flash_indices, _action_color("clearAndSetSelection"), _do)

    def prose_overlay_change_tail_hat(letter: str, color: str = "gray"):
        """Delete hat through end, enter change mode at hat position (change tail)."""
        index = _hat_to_index(letter, color)
        if index < 0:
            return
        flash_indices = list(range(index, len(instance.state.buffer.get_tokens())))
        def _do():
            instance.state.buffer.delete_through(index)
            _recompute_hats()
            _prose_overlay_set_cursor(index, change_mode=True)
            instance.runtime.canvas.refresh()
        _flash_tokens(flash_indices, _action_color("clearAndSetSelection"), _do)

    def prose_overlay_align_top():
        """Align the cursor row to the top of the viewport (Helix-style)."""
        viewport, row = _viewport_cursor_row()
        if row is None:
            return
        viewport.align(row, "top", _screen_height())
        instance.runtime.canvas.refresh()

    def prose_overlay_align_center():
        """Align the cursor row to the center of the viewport (Helix-style)."""
        viewport, row = _viewport_cursor_row()
        if row is None:
            return
        viewport.align(row, "center", _screen_height())
        instance.runtime.canvas.refresh()

    def prose_overlay_align_bottom():
        """Align the cursor row to the bottom of the viewport (Helix-style)."""
        viewport, row = _viewport_cursor_row()
        if row is None:
            return
        viewport.align(row, "bottom", _screen_height())
        instance.runtime.canvas.refresh()

    def prose_overlay_recenter():
        """Cycle viewport anchor center -> top -> bottom on repeats (Emacs-style)."""
        viewport, row = _viewport_cursor_row()
        if row is None:
            return
        viewport.recenter(row, _screen_height())
        instance.runtime.canvas.refresh()
