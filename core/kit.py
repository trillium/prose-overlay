"""Single-file indirection for the trillium_talon overlay_kit dependency.

The prose-overlay package is designed to live at:

    trillium_talon/trillium/plugin/prose_overlay/

The four-dot relative import ``from ....utils.overlay_kit import …`` pins
the package to exactly that filesystem depth. Instead of repeating that
pin at every consumer site, this module owns it. Every other file in the
package imports overlay_kit symbols via ``from ..core.kit import …``.

Downstream benefit: relocating overlay_kit or changing the nesting depth
is a one-file edit. The five sites that used to spell out the four-dot
path no longer need to know their filesystem context.

Layer note: this file lives under ``shim/`` rather than ``internal/``
because ``overlay_kit`` imports Talon transitively (Skia canvas, ui.Rect,
etc.). ``shim/`` is the exact layer whose job is to bridge Talon into
the rest of the package; ``internal/`` is Talon-free by invariant
(enforced by ``scripts/layer-audit.py``). See ``docs/LAYER_AUDIT.md``
for the full ruleset.
"""

# All overlay_kit symbols the prose-overlay package consumes today.
# Add re-exports here when new symbols are needed.
from ....utils.overlay_kit import (
    DismissibleOverlay,
    draw_panel_frame,
    draw_rounded_rect,
    draw_separator,
)

__all__ = [
    "DismissibleOverlay",
    "draw_panel_frame",
    "draw_rounded_rect",
    "draw_separator",
]
