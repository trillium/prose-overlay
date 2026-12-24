"""Skia sink — dispatches ``PaintOp`` values to Talon canvas draw calls.

This module is the impure half of the paint pipeline. It exposes the
``execute(ops, canvas)`` function that walks a list of ``PaintOp`` values
and issues one Skia draw call per op against a Talon ``SkiaCanvas``.

    layout(state, canvas, overlay) -> LayoutModel   # ui/layout_root.py
    to_paint_ops(model) -> list[PaintOp]            # ui/paint_build.py
    execute(ops, canvas)                            # THIS MODULE

Why this file
-------------

The PaintOp union + pure builder in ``ui/paint_ops.py`` +
``ui/paint_build.py`` have zero Talon / Skia coupling and are safe to
import from headless tests. ``execute`` is the ONE function that must
touch Talon primitives — ``talon.ui.Rect``, ``canvas.paint.color``,
``canvas.draw_rect`` / ``draw_text`` / ``draw_line`` / ``draw_circle``.
Isolating it here keeps the "pure builder" claim honest: nothing in
``paint_ops.py`` or ``paint_build.py`` imports Talon.

Import strategy
---------------

All Talon / shim imports live inside ``execute`` (lazy), not at module
top. Reasons:

* ``talon.ui.Rect`` and ``shim.shapes.draw_hat_shape`` are only present
  in the Talon runtime — hoisting them would break L1 headless tests
  that import this module before setting up stubs.
* ``utils.overlay_kit.draw_rounded_rect`` uses a 5-dots-up relative
  import (``from .....utils.overlay_kit import ...``) that resolves
  against ``__package__``; the L1 harness sets up a synthetic parent
  chain around each call site rather than at module load, so the import
  must remain lazy for the stub setup to take effect. (Q9 added the
  ``ui/render/`` layer, bumping the dot count from 4 to 5.)

Under the live Talon runtime the lazy-import cost is amortised across
frames (Python caches modules after first import).
"""

from __future__ import annotations

from .paint_ops import (
    EllipseOp,
    LineOp,
    PaintOp,
    RectOp,
    RoundedRectOp,
    ShapeGlyphOp,
    TextOp,
)


# ---------------------------------------------------------------------------
# Side-effecting sink — the only impure function in the paint pipeline.
# ---------------------------------------------------------------------------


def execute(ops: list[PaintOp], canvas) -> None:
    """Dispatch ``ops`` to Skia calls on ``canvas``.

    ``canvas`` is a ``talon.skia.canvas.Canvas`` (typed loosely to keep
    this module headless-importable — the L1 tests substitute a fake).

    Each op maps to exactly one draw call. Paint attributes
    (``color``, ``style``, ``textsize``, ``stroke_width``) are set
    per-op so ops are independent and reordering does not change the
    result up to paint order semantics.

    Unknown op type ⇒ ``TypeError``. Fail-loud so a future sub-move
    that emits a new op type without extending this sink is caught
    immediately.
    """
    # talon.ui.Rect is only needed inside this function; imported here
    # so the module has no Talon dependency at load time (L1 tests
    # import this module with talon stubbed).
    from talon.ui import Rect as _TalonRect

    for op in ops:
        if isinstance(op, RectOp):
            if op.stroke:
                # Outlined rect. Set STROKE style + width, paint, then
                # restore FILL so subsequent ops that don't set style
                # default to fill (matches ui/draw.py idiom at line 287).
                canvas.paint.style = canvas.paint.Style.STROKE
                canvas.paint.stroke_width = op.stroke_width
                canvas.paint.color = op.color
                canvas.draw_rect(_TalonRect(op.x, op.y, op.w, op.h))
                canvas.paint.style = canvas.paint.Style.FILL
            else:
                canvas.paint.style = canvas.paint.Style.FILL
                canvas.paint.color = op.color
                canvas.draw_rect(_TalonRect(op.x, op.y, op.w, op.h))
        elif isinstance(op, RoundedRectOp):
            # Rounded rect. Routes through overlay_kit.draw_rounded_rect
            # which builds a Skia Path for the corner radius. Set style +
            # color first so the helper paints with the right attributes.
            from .....utils.overlay_kit import draw_rounded_rect as _drr
            if op.stroke:
                canvas.paint.style = canvas.paint.Style.STROKE
                canvas.paint.stroke_width = op.stroke_width
                canvas.paint.color = op.color
                _drr(canvas, _TalonRect(op.x, op.y, op.w, op.h), op.radius)
                canvas.paint.style = canvas.paint.Style.FILL
            else:
                canvas.paint.style = canvas.paint.Style.FILL
                canvas.paint.color = op.color
                _drr(canvas, _TalonRect(op.x, op.y, op.w, op.h), op.radius)
        elif isinstance(op, TextOp):
            canvas.paint.color = op.color
            canvas.paint.textsize = op.font_size
            canvas.draw_text(op.text, op.x, op.y)
        elif isinstance(op, LineOp):
            canvas.paint.style = canvas.paint.Style.STROKE
            canvas.paint.stroke_width = op.width
            canvas.paint.color = op.color
            canvas.draw_line(op.x0, op.y0, op.x1, op.y1)
            canvas.paint.style = canvas.paint.Style.FILL
        elif isinstance(op, EllipseOp):
            if op.stroke:
                canvas.paint.style = canvas.paint.Style.STROKE
            else:
                canvas.paint.style = canvas.paint.Style.FILL
            canvas.paint.color = op.color
            # Single-radius circle path. Non-circular ellipses would
            # need canvas.draw_path with a Skia Path — deferred.
            canvas.draw_circle(op.cx, op.cy, max(op.rx, op.ry))
            canvas.paint.style = canvas.paint.Style.FILL
        elif isinstance(op, ShapeGlyphOp):
            # Shape glyph — routes through shim.shapes.draw_hat_shape
            # which owns the SVG path cache + FILL+STROKE compositing.
            # Lazy import for the same reason as talon.ui: keep the
            # module headless-importable.
            from ...core import shapes as _shapes_sink
            _shapes_sink.draw_hat_shape(
                canvas,
                shape_name=op.shape_name,
                color=op.color,
                cx=op.cx,
                cy=op.cy,
                scale=op.scale,
                alpha=op.alpha,
                outline=op.outline,
            )
        else:
            raise TypeError(
                f"execute(): unknown PaintOp type {type(op).__name__!r}"
            )


__all__ = [
    "execute",
]
