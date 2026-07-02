# docs/archive/ — historical scoping notes

These docs are historical scoping / investigation / design records preserved
for design-context lookup. They are not living reference material — the
features they scoped have shipped, been superseded, or were abandoned. Kept
in the tree so that code comments referencing them still resolve and so the
design history compounds.

Archived 2026-07-02 as part of Q12 (COMBINED_FINDINGS.md §D2 + §S5).

## Contents

- `BUNDLE_SHAPE_DECISIONS.md` — design decisions for the homophone shape allocator
- `CURSORLESS_FIXTURE_HARNESS_SCOPE.md` — Layer 6/7 fixture harness scoping
- `FEATURE_PARITY_REBUTTAL_COMMUNITY.md` / `FEATURE_PARITY_REBUTTAL_CURSORLESS.md` — cursorless-community + cursorless upstream rebuttal drafts
- `FORMAT_AT_PLAN.md` — format-at command scoping
- `GREEDY_HAT_CURSOR_SCOPE.md` — greedy hat allocation cursor-bias scoping
- `HISTORY_HIDE_RECURSION.md` — history-panel recursion bug write-up
- `HOMOPHONE_SHAPES_LOCATION.md` — homophone shape location scoping
- `HOMOPHONE_UI_PLAN.md` — homophone UI scoping (durable ref is `docs/HOMOPHONE_UI.md`)
- `POTENTIALLY_MISSED.md` — potentially-missed items from the cursorless port
- `REBUTTAL_ASSERTIONS.md` — rebuttal assertions catalog
- `STACK_OVERFLOW_PAPER_TRAIL.md` / `STACK_OVERFLOW_PAPER_TRAIL_PLAN.md` — canvas stack-overflow investigation
- `SUBWORD_INVESTIGATION.md` — subword scope investigation

## Docs deliberately NOT archived

Per OPUS §7 correction — extreme inbound-reference counts make bulk moves risky:

- `HOMOPHONE_SHAPES_PLAN.md` (~24 refs)
- `BUNDLE_REST_SCOPE.md` (~15 refs)
- `BUNDLE_SHAPE_SCOPE.md` (~14 refs)

These are load-bearing citation surfaces referenced from source docstrings.
Moving them would be a dedicated PR with full referrer-sweep and re-run of
the verify harness.
