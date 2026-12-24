"""Cursor-management primitives (state mutation + blink cron + scroll orchestration).

Extracted from ``ui/actions_cursor.py`` so both the UI action surface
(``ui.actions_cursor``) and cursorless edit-plan dispatch
(``shim.actions_cursorless_edit``) can import from a single canonical
location — eliminating the ``shim → ui`` backwards edge the earlier layout
required.

Layer note: this file lives in ``shim/`` because the primitives touch Talon
(``cron.interval`` / ``cron.cancel`` for blink, ``ui.main_screen`` for
viewport sizing). ``internal/`` is forbidden from importing Talon by the
layer-audit invariants I1/I5; ``shim/`` is the Talon-aware bridge layer and
the correct home. When ``shim/`` is renamed to ``core/`` in a future task,
this file moves with the package.

Owns: ``_screen_height``, ``_set_cursor``, ``_prose_overlay_set_cursor``,
      ``_prose_overlay_clear_cursor``, ``_blink_tick``,
      ``_viewport_cursor_row``, ``_STRATEGY_TO_ALIGN``, ``_auto_scroll_to_cursor``.
"""

from talon import cron, ui

from ..internal.instance import instance
from ..internal.debug import emit_if_changed
from ..cursorless.resolve import _state as _resolve_state


def _screen_height() -> float:
    """Host-environment adapter for the pure-Python viewport.

    Viewport math is environment-agnostic (INTERNAL layer); "what's the
    screen size?" is a Talon question, so it lives here in the UI layer.
    """
    return ui.main_screen().rect.height


# ---------------------------------------------------------------------------
# Internal helpers
# ---------------------------------------------------------------------------

def _set_cursor(gap, change_mode: bool = False) -> None:
    """Set cursor and sync to resolve state atomically.

    This is the ONLY place that assigns to instance.state.cursor.
    Also manages change_mode state.
    """
    instance.state.cursor = gap
    instance.state.change_mode = change_mode
    _resolve_state.cursor = gap
    emit_if_changed("set_cursor")


def _prose_overlay_set_cursor(gap_index: int, change_mode: bool = False):
    """Internal helper: set cursor position and start blink job."""
    _set_cursor(gap_index, change_mode)
    instance.state.blink_on = True
    if instance.runtime.blink_job is None:
        instance.runtime.blink_job = cron.interval("500ms", _blink_tick)


def _prose_overlay_clear_cursor():
    """Internal helper: clear cursor and cancel blink job."""
    _set_cursor(None)
    instance.state.blink_on = False
    if instance.runtime.blink_job is not None:
        cron.cancel(instance.runtime.blink_job)
        instance.runtime.blink_job = None


def _blink_tick():
    """Cron callback: toggle blink state and refresh canvas."""
    instance.state.blink_on = not instance.state.blink_on
    instance.runtime.canvas.refresh()


def _viewport_cursor_row():
    """Return (viewport, cursor_row) or (viewport, None) if not resolvable."""
    viewport = instance.runtime.viewport
    if viewport is None or not viewport._last_rows or instance.state.cursor is None:
        return viewport, None
    return viewport, viewport._find_cursor_row(viewport._last_rows, instance.state.cursor)


_STRATEGY_TO_ALIGN = {"start": "top", "center": "center", "end": "bottom"}


def _auto_scroll_to_cursor(strategy: str = "nearest") -> None:
    """Snap the scroll viewport to keep the cursor row visible.

    Strategy in {'nearest', 'start', 'end', 'center'} (CodeMirror semantics):
      - 'nearest': minimal scroll to make cursor row visible (default).
      - 'start':   align cursor row to viewport top.
      - 'end':     align cursor row to viewport bottom.
      - 'center':  center cursor row in viewport.
    """
    viewport = instance.runtime.viewport
    if viewport is None:
        return
    cached_rows = viewport._last_rows
    if not cached_rows:
        return
    if strategy == "nearest":
        max_vis = viewport.get_max_visible_rows(_screen_height())
        new_offset = viewport.compute_scroll_for_cursor(
            cached_rows, instance.state.cursor, viewport.get_scroll_offset(), max_vis
        )
        viewport.set_scroll_offset(new_offset)
        return
    align_where = _STRATEGY_TO_ALIGN.get(strategy)
    if align_where is None:
        return
    row = viewport._find_cursor_row(cached_rows, instance.state.cursor)
    if row is None:
        return
    viewport.align(row, align_where, _screen_height())
