"""Move 4e — single canonical row-wrap helper.

Previously duplicated byte-for-byte across ui/layout_tokens.py,
ui/layout_bubbles.py, ui/layout_overlays.py, ui/layout_help_cursor.py,
and ui/layout_root.py — every copy carried a docstring naming this
consolidation. All five now import from here.

Semantics MUST match the byte-for-byte original: emits one row per line
of the paint grid; each row is a list of (token_idx, width) pairs in
left-to-right order; TOKEN_GAP_X is added between tokens (not before
the first); an oversized token still occupies its own row (no
truncation); trailing partially-filled row is flushed at the end.
"""

from __future__ import annotations

from ...internal.draw_constants import TOKEN_GAP_X


def _flow_rows(
    token_widths: list[float],
    max_w: float,
) -> list[list[tuple[int, float]]]:
    """Wrap ``token_widths`` into rows that fit ``max_w`` px each.

    See module docstring for full semantic contract.
    """
    rows: list[list[tuple[int, float]]] = []
    current: list[tuple[int, float]] = []
    current_w = 0.0
    for i, tw in enumerate(token_widths):
        needed = tw + (TOKEN_GAP_X if current else 0.0)
        if current and current_w + needed > max_w:
            rows.append(current)
            current = [(i, tw)]
            current_w = tw
        else:
            current.append((i, tw))
            current_w += needed
    if current:
        rows.append(current)
    return rows


__all__ = ["_flow_rows"]
