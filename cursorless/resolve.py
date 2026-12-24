"""Cursorless target-resolution dispatch — JS-only after Q3 (ISC-9).

Historically this module carried a Python re-implementation of cursorless's
``processTargets`` pipeline as a fallback beside the JS bundle at
``js/prose_resolve_targets.js``. The JS resolver became the default path on
2026-06-30 (F9 migration) and the Python re-impl became dead code on the
default branch. Q2 lifted the shared ``_state`` container into
``internal/resolve_state.py``; Q3 (this change) deletes the Python body and
routes every ``CursorlessTarget`` through the JS bundle unconditionally.

External surface kept for callers in ``shim/actions_cursorless.py``:

* ``_state`` — re-exported from ``internal.resolve_state`` for backward-compat
  during the retirement.
* ``_resolve_target_to_token_range`` — the dispatch entry point; now a thin
  routing shim to the JS bundle with no Python fallback.
* ``_cursorless_symbol_to_token_index`` — still used by
  ``prose_overlay_run_action_range`` to resolve raw anchor/active dicts to
  token indices without a full target roundtrip.
* ``_SUPPORTED_SIMPLE_ACTIONS`` — dispatch allow-list consumed by
  ``shim/actions_cursorless.py``.
* ``_CURSORLESS_TO_PROSE_COLOR`` — color normalization used by
  ``_cursorless_symbol_to_token_index``.

No talon imports (top-level or lazy). CURSORLESS-layer contract preserved.
"""

from ..internal.resolve_state import _state

_SUPPORTED_SIMPLE_ACTIONS = frozenset({
    "remove", "setSelection", "clearAndSetSelection",
    "setSelectionBefore", "setSelectionAfter",
    # Wishlist #12 Clone — cursorless-talon's spoken_forms.json maps
    # `clone` → insertCopyAfter and `clone up` → insertCopyBefore. Both live
    # in the cursorless_simple_action LIST so the composable rule at
    # prose_overlay_cursorless.talon:47 dispatches them through
    # prose_overlay_run_action. Geometry lives in js/prose_actions.js —
    # see docs/BUNDLE_REST_SCOPE.md §Cluster A / §2 #12.
    "insertCopyBefore", "insertCopyAfter",
    # Wishlist #13 Reverse — spoken `reverse` → reverseTargets, also in the
    # cursorless_simple_action LIST. Multi-target: dispatched through a
    # dedicated batched-call path in prose_overlay_run_action (all resolved
    # ranges become the JS bundle's target array in one call). See
    # docs/BUNDLE_REST_SCOPE.md §Cluster A / §2 #13.
    "reverseTargets",
})

# Prose-overlay uses "gray" for the no-color hat; Cursorless calls it
# "default". Applied when a decoratedSymbol mark is looked up in
# ``_state.hat_to_token``, whose keys are (letter, prose_color).
_CURSORLESS_TO_PROSE_COLOR = {"default": "gray"}


def _cursorless_symbol_to_token_index(decorated_symbol: dict) -> int:
    """Resolve a cursorless_decorated_symbol dict to a token index, or -1.

    Used directly by ``prose_overlay_run_action_range`` for actions whose
    grammar surfaces two raw decoratedSymbol dicts (anchor + active) rather
    than a nested CursorlessTarget shape. Keeping this helper local so callers
    don't reach into ``internal.resolve_state``.
    """
    character: str = decorated_symbol.get("character", "")
    symbol_color: str = decorated_symbol.get("symbolColor", "default")
    prose_color = _CURSORLESS_TO_PROSE_COLOR.get(symbol_color, symbol_color)
    return _state.hat_to_token.get((character.lower(), prose_color), -1)


def _resolve_target_to_token_range(target) -> "list[tuple[int, int]] | None":
    """Dispatch any CursorlessTarget through the JS bundle.

    The JS bundle at ``js/prose_resolve_targets.js`` owns every target /
    modifier / scope semantic — this is cursorless's own ``processTargets``
    pipeline running in the QuickJS engine embedded in Talon. Any JS-side
    failure surfaces as a ``RuntimeError`` from ``shim.targets_js``; we log
    and return ``None`` (no Python fallback exists after Q3).
    """
    # Lazy import — keeps this module import-time free of talon coupling
    # (targets_js reaches into ``talon.lib.js`` at import time) and breaks
    # what would otherwise be a shim ← cursorless ← shim cycle.
    from ..core import targets_js as prose_overlay_targets_js
    try:
        return prose_overlay_targets_js.resolve_target(target)
    except RuntimeError as e:
        print(f"prose_overlay: JS resolver failed: {e}")
        return None
