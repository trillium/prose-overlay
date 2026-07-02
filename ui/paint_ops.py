"""PaintOp union — pure data description of one paint step.

This module defines the paint vocabulary shared between the pure
builder (``ui/paint_build.py``) and the Skia sink
(``ui/paint_execute.py``). It carries only frozen dataclasses + the
``PaintOp`` union alias — no logic, no Talon dependency, no state.

Op vocabulary
-------------

* ``RectOp``         — axis-aligned rectangle (filled or stroked).
* ``RoundedRectOp``  — rectangle with corner radius (panel frames,
                       overlays, chip backgrounds).
* ``TextOp``         — single-run text (token glyphs, listening
                       placeholder, hint rows, chip labels).
* ``LineOp``         — single line segment (separators, hairlines).
* ``EllipseOp``      — filled or stroked ellipse (hat dots, bubble
                       backdrop discs).
* ``ShapeGlyphOp``   — Cursorless-style SVG shape (bolt / frame / …)
                       resolved via ``shim.shapes.draw_hat_shape`` at
                       the sink.

Consumers
---------

* ``ui/paint_build.py``   builds ``list[PaintOp]`` from a
                          ``LayoutModel``. Pure.
* ``ui/paint_execute.py`` dispatches ``list[PaintOp]`` to Talon canvas
                          calls. The only impure sink in the pipeline.

Import surface
--------------

Existing callers may still ``from .paint_ops import to_paint_ops`` /
``execute`` / ``to_help_pager_entry_ops`` — those symbols are lazily
re-exported below via ``__getattr__`` to avoid circular imports
(``paint_build`` and ``paint_execute`` themselves import the
dataclasses from this module). Prefer the new import paths in fresh
code::

    from .paint_build import to_paint_ops, to_help_pager_entry_ops
    from .paint_execute import execute
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Union


# ---------------------------------------------------------------------------
# PaintOp primitives
# ---------------------------------------------------------------------------


@dataclass(frozen=True)
class RectOp:
    """A single rectangle paint op.

    Fields:
        x, y  : top-left corner in absolute screen coordinates.
        w, h  : width and height in px.
        color : hex color with alpha (``"rrggbbaa"``) OR without
                (``"rrggbb"``); the sink writes it verbatim to
                ``canvas.paint.color`` which accepts both forms.
        stroke: False → filled rectangle. True → outlined rectangle
                with ``stroke_width`` line thickness.
        stroke_width: line width in px when ``stroke=True``. Ignored
                      when ``stroke=False``.

    Note: rounded corners are NOT expressible via ``RectOp``. Rounded
    rects (panel frame, chip backgrounds) use ``RoundedRectOp``.
    """

    x: float
    y: float
    w: float
    h: float
    color: str
    stroke: bool = False
    stroke_width: float = 1.0


@dataclass(frozen=True)
class TextOp:
    """A single text paint op.

    Fields:
        x, y      : baseline anchor in absolute screen coordinates.
                    ``y`` is the baseline (matches Skia's
                    ``draw_text(text, x, y)`` where y is the baseline,
                    NOT the top of the glyph box).
        text      : the string to paint.
        font_size : point size, written to ``canvas.paint.textsize``.
        color     : hex color with or without alpha.
    """

    x: float
    y: float
    text: str
    font_size: float
    color: str


@dataclass(frozen=True)
class LineOp:
    """A single line-segment paint op.

    Used for separators, close-hint X marks (when future sub-moves
    inline them), and any hairline geometry.

    Fields:
        x0, y0 : start point in absolute screen coordinates.
        x1, y1 : end point in absolute screen coordinates.
        color  : hex color.
        width  : stroke width in px, written to
                 ``canvas.paint.stroke_width``.
    """

    x0: float
    y0: float
    x1: float
    y1: float
    color: str
    width: float = 1.0


@dataclass(frozen=True)
class EllipseOp:
    """A single ellipse / circle paint op.

    Used for letter-hat dots when the future sub-move wires them
    through ops. Only ``cx``, ``cy`` and a single radius are needed
    for the current use cases (dots are circles); ``rx`` and ``ry``
    are kept distinct so future non-circular use is expressible
    without another op type. The sink uses ``max(rx, ry)`` when
    calling ``canvas.draw_circle`` — sufficient for the equal-radius
    dot use case; a proper ellipse path would go through
    ``canvas.draw_path`` and is deferred.

    Fields:
        cx, cy : center in absolute screen coordinates.
        rx, ry : x-radius and y-radius. Circles: rx == ry.
        color  : hex color.
        stroke : False → filled. True → outlined.
    """

    cx: float
    cy: float
    rx: float
    ry: float
    color: str
    stroke: bool = False


@dataclass(frozen=True)
class RoundedRectOp:
    """A single rounded-rectangle paint op.

    Used for selection / flash overlays (25-30% alpha wash) and for
    the homophone bubble chip backgrounds. The sink routes to
    ``overlay_kit.draw_rounded_rect`` which builds a Skia ``Path`` for
    the corner radius. Non-rounded rects should use ``RectOp``.

    Fields:
        x, y   : top-left corner in absolute screen coordinates.
        w, h   : width and height in px.
        radius : corner radius in px (clamped by the sink helper to
                 ``min(radius, w/2, h/2)``).
        color  : hex color with or without alpha.
        stroke : False → filled rect (the common case). True → outlined.
        stroke_width : line width when ``stroke=True``. Ignored otherwise.
    """

    x: float
    y: float
    w: float
    h: float
    radius: float
    color: str
    stroke: bool = False
    stroke_width: float = 1.0


@dataclass(frozen=True)
class ShapeGlyphOp:
    """A single Cursorless-style hat-shape glyph paint op.

    Used for homophone shape hats above tokens and for the shape
    glyph inside the homophone bubble panel. The sink resolves the
    named shape via ``shim.shapes.draw_hat_shape`` which walks a
    cached Skia ``Path`` for the SVG vocabulary (bolt, frame, wing,
    …). The op carries only pure data (name + placement + color) —
    the impure lookup lives in the sink.

    Fields:
        shape_name : spoken shape name (``"bolt"``, ``"frame"``, …)
                     that ``shim.shapes.draw_hat_shape`` accepts.
        cx, cy     : center in absolute screen coordinates. The
                     glyph is centered on this point at ``scale``.
        scale      : multiplier applied to the native 12x9 viewBox.
        color      : 6-char hex fill color (no alpha).
        alpha      : 0-255 alpha for the glyph fill + stroke.
        outline    : optional 6-char hex outline color. ``None`` →
                     stroke uses the same hex as fill (matches
                     ``draw_hat_shape``'s default).
    """

    shape_name: str
    cx: float
    cy: float
    scale: float
    color: str
    alpha: int = 255
    outline: str | None = None


# Union alias. New op types get added here.
PaintOp = Union[RectOp, RoundedRectOp, TextOp, LineOp, EllipseOp, ShapeGlyphOp]


# ---------------------------------------------------------------------------
# Backward-compat re-exports.
#
# Historical callers imported ``to_paint_ops`` / ``to_help_pager_entry_ops``
# / ``execute`` from this module before the pure/impure split. Those
# symbols now live in ``paint_build.py`` and ``paint_execute.py``, both of
# which import the dataclasses above — a plain ``from .paint_build import
# to_paint_ops`` at module top would create a circular import.
#
# Resolve via ``__getattr__`` (PEP 562): the lookup only fires when a
# caller actually accesses one of the moved names, so the sibling module
# import happens after this module has finished defining PaintOp.
#
# Prefer the new import paths in fresh code — this shim exists so the
# split lands as a single non-churn commit.
# ---------------------------------------------------------------------------


def __getattr__(name):
    if name == "to_paint_ops":
        from .paint_build import to_paint_ops
        return to_paint_ops
    if name == "to_help_pager_entry_ops":
        from .paint_build import to_help_pager_entry_ops
        return to_help_pager_entry_ops
    if name == "execute":
        from .paint_execute import execute
        return execute
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")


__all__ = [
    "RectOp",
    "RoundedRectOp",
    "TextOp",
    "LineOp",
    "EllipseOp",
    "ShapeGlyphOp",
    "PaintOp",
    # NOTE: `to_paint_ops`, `to_help_pager_entry_ops`, and `execute`
    # are ALSO available on this module via the ``__getattr__`` lazy
    # re-export defined above (backward-compat for callers that still
    # do `from .paint_ops import execute` etc.). They are deliberately
    # NOT listed in ``__all__`` — the canonical import path is now the
    # sibling modules (``paint_build`` / ``paint_execute``), and ``*``
    # imports should not pull them in from here. Ruff's F822 check on
    # __all__ vs module namespace would flag them since the module
    # doesn't define them at load time.
]
