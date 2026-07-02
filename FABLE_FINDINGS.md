# FABLE_FINDINGS — Code Organization & Refactoring Review

> Review of `~/code/prose-overlay/` — 2026-07-01.
> Method: two parallel code surveys (ui/ internals; root surface), a systems-level
> coupling analysis, and empirical verification of every load-bearing claim
> (inode checks, import greps, line-resolution spot checks). Read-only: this file
> is the only artifact created.

## Executive Summary

The package layout is **healthier than it looks**. The layered structure
(`internal/` → `shim/` → `ui/` + `cursorless/`) is a real DAG with no eager
circular imports, the pure-layout pipeline (`layout*` → `paint_ops` → `draw`)
is the best-architected part of the repo, and the eight `.talon` files are a
coherent, context-gated split. Most of the "sprawl" impression comes from dead
artifacts and stale docs, not bad structure.

Four findings matter most:

1. **Documentation inverted from reality (F1):** the live Talon plugin path
   is a **symlink to this repo** (verified: `readlink` →
   `/Users/trilliumsmith/code/prose-overlay`, created May 23). There is one
   tree, no sync. Yet `CLAUDE.md` prescribes running `scripts/sync-to-talon.ts`
   and explicitly says "Do NOT symlink it." Side effect: the rsync excludes
   that used to keep `scripts/` (~5,700 lines of dev-only Python) and stale
   docs out of Talon's recursive load path no longer protect anything —
   the whole repo is inside Talon. Fix costs ~15 minutes.
2. **The deepest structural constraint (F3):** `from ....utils.overlay_kit import …`
   at 5 sites pins the package to exactly the nesting depth
   `trillium_talon/trillium/plugin/prose_overlay/`. It's why the repo can't run
   standalone, why the README install instructions can't work, and why the
   headless harness needs `spec_from_file_location` gymnastics.
3. **A mislabeled core (F4):** `shim/` holds the product's central logic
   (hat allocation, `_recompute_hats`) but its name says "temporary adapter."
   Meanwhile 9 `ui/actions_*.py` files are voice-command handlers, not UI.
4. **Burden-shift in verification (F10):** `scripts/headless_verify/layer1_python.py`
   is 5,362 lines (~18% of all Python). Energy is flowing into the external
   verifier instead of into finishing the pure pipeline that would make much
   of it redundant.

Everything is sequenced below against the in-flight work: **PR #13 (18 commits)
is awaiting merge** (`docs/ROADMAP.md`), so structural renames land *after* it.

---

## Current Layout (measured)

| Package | LOC (py) | Actual role |
|---|---|---|
| root (`prose_overlay.py` + `__init__.py`) | 285 | Talon entry: Module/settings/tags, instance init, submodule loading. Thin. **Correct.** |
| `internal/` | 1,785 | Base layer: state, instance singleton, viewport, homophones, draw constants. 56 inbound edges, ~1 outbound. **Healthy.** |
| `shim/` | 2,864 | Hat/shape allocation core + JS bridges (`actions_core.py`, `shapes.py` 577, `hats_js.py`, `targets_js.py` 300). **Misnamed** (F4). |
| `cursorless/` | 454 | Target resolution (`resolve.py` 295, `surrounding_pair.py` 159). Lazy-import cycle with shim/ (F5). |
| `ui/` | 6,836 | Three concerns mixed: pure layout pipeline (~3,600), Skia sinks (`draw.py`, `canvas.py`), and 9 `actions_*.py` command handlers (F4). |
| `scripts/` + `scripts/headless_verify/` | 330 + ~5,400 | Dev tooling; `layer1_python.py` alone is 5,362 lines (F10). |
| `.talon` files ×8 | 466 | Context-gated command surface. **Coherent** (see "What's already right"). |
| root `.md` files ×10 | 2,264 | 3 current, 7 stale/movable (F9). |

Big files vs. the repo's **own ISA principle** (`ISA.md:36`: *"Single-file-per-concern,
modules ≤250 LOC… new growth should split when it crosses"*):
`ui/paint_ops.py` 1025, `ui/layout_root.py` 735, `ui/layout_tokens.py` 614,
`ui/layout.py` 609, `ui/layout_bubbles.py` 601, `ui/layout_help_cursor.py` 596,
`ui/layout_overlays.py` 425, `shim/shapes.py` 577.

Dependency shape inside `ui/` (verified — no eager cycles):

```
layout.py (pure schema, imported 7×)          ← god module, but it's a schema: fine
layout_root.py — orchestrator, calls → layout_tokens / _bubbles / _overlays / _help_cursor
paint_ops.py — LayoutModel → PaintOps builder + Skia sink
draw.py — hub: draw_tokens, help, history_panel, layout_root, paint_ops
actions_*.py — Talon Module registration only; pure logic stays Talon-free  ✓
```

---

## Findings

### F1 — CRITICAL: CLAUDE.md documents a sync workflow that no longer exists · effort: S

**Verified:**
`~/.talon/user/trillium_talon/trillium/plugin/prose_overlay` is a symlink to
`/Users/trilliumsmith/code/prose-overlay` (created May 23). Same directory,
same inodes, files created in the repo appear "in Talon" instantly. No watcher
process is running.

**But `CLAUDE.md` ("Sync Workflow") instructs running
`bun scripts/sync-to-talon.ts` before editing, and its header says
"Do NOT symlink it."** Both statements are the inverse of the deployed state.
Two concrete consequences:

- Anyone (human or agent) following CLAUDE.md runs a bidirectional rsync
  watcher whose SRC and DST are the same directory through a symlink —
  useless at best, echo-loop weirdness at worst.
- The watcher's `--exclude` list (`scripts/`, `README.md`, `CURSORLESS_*.md`,
  `prose_overlay_prefs.json`, …) was the only thing keeping dev-only content
  out of the live plugin. With the symlink, **everything non-dot in the repo
  is inside Talon's recursive load path** — including `scripts/` and
  `scripts/headless_verify/` (~5,700 lines). Worth checking the Talon log for
  whether these get imported (dot-prefixed dirs like `.claude/` are skipped;
  `scripts/` is not).

**Which side is wrong? The docs.** The symlink has been the working mechanism
since May 23 — the entire Phase-6 development burst (100+ commits, live Talon
verification throughout) ran through it. Treat the symlink as intended and the
watcher + "do not symlink" doctrine as stale.

**Recommend:**
- Rewrite `CLAUDE.md`'s sync section: the plugin path is a symlink; edit the
  repo directly; no watcher.
- Retire `scripts/sync-to-talon.ts` (or leave with a header comment marking it
  historical).
- If Talon is importing `scripts/*.py`, either verify they're import-inert or
  move dev tooling under a dot-prefixed directory (e.g. `.dev/scripts/`).

### F2 — Prefs file duplicated root vs `ui/`; a concurrent fix is already in flight · effort: S

At review time the sole reader was `ui/actions_visibility.py:20`
(`os.path.dirname(__file__)` → `ui/prose_overlay_prefs.json`), leaving the
root copy dead. **During this review, a concurrent working-tree edit
(uncommitted) repointed `_PREFS_PATH` to the package root**, with the rationale
that root is the historical location and the ui/ copy was an accidental
relocation. Fine either way — the actionable part is: whichever location wins,
**delete the other copy in the same commit** and make `.gitignore` match (a
bare `prose_overlay_prefs.json` pattern ignores it at any depth, so the
surviving copy should stay untracked runtime state, not committed).

### F3 — STRUCTURAL: the four-dot import pins the package to one filesystem shape · effort: M

`from ....utils.overlay_kit import …` at `ui/draw.py:39`, `ui/canvas.py:14`,
`ui/help.py:33`, `ui/history_panel.py:14`, plus lazy at `ui/paint_ops.py:853`.
Six knowledge-points of the exact nesting depth. Downstream costs: repo can't
be imported standalone, README's `git clone` install can't work, headless
harness needs no-parent-package loading tricks (`internal/instance.py` docstring).

**Recommend:** one indirection module — e.g. `internal/kit.py` — that does the
four-dot import (with a documented fallback) and re-exports
`DismissibleOverlay`, `draw_panel_frame`, `draw_separator`,
`draw_rounded_rect`. All six sites then import from `internal.kit`; exactly
one file knows the depth. Longer-term: vendor or publish `overlay_kit`
(README already says "Link TBD").

### F4 — STRUCTURAL (post-PR #13): `shim/` is the mislabeled domain core; `ui/actions_*.py` aren't UI · effort: M

`shim/actions_core.py` owns `_recompute_hats` — the function everything calls;
`shim/shapes.py` owns shape allocation. That's the product core wearing an
adapter's name ("shim" says *don't invest here*). Meanwhile the nine
`ui/actions_*.py` files (cursor, delete, flash, help, history, layout,
visibility, bring_move) register voice commands and reach back into
`shim/actions_core` — they're command handlers, not rendering. Most of the 9
`ui → shim` import edges are these files.

**Recommend (sequence after PR #13 merges to avoid conflicts):**
- `shim/` → `hats/` or `core/`.
- `ui/actions_*.py` → a sibling `actions/` package.
- Result reads as the dependency flow actually is:
  `actions → core → internal`, `ui (layout+paint+draw) → internal`.
- The symlink (F1) means moves propagate to Talon automatically — but do F1's
  CLAUDE.md rewrite first so no agent runs the stale watcher mid-move.

### F5 — `shim ↔ cursorless` import cycle · effort: S

Eager `cursorless → shim` edges one way; lazy back-edge at
`cursorless/resolve.py:272` (`# lazy: avoids circular dep`). Works, but it's a
cycle by admission. **Recommend:** move the shared state/lookup both sides need
into `internal/` (both already depend on it heavily) when next touching either file.

### F6 — `_flow_rows` ×5: endorse Move 4e, don't re-plan it · effort: M (already planned)

Byte-identical copies in `ui/layout_tokens.py:101` (canonical),
`ui/layout_bubbles.py:137`, `ui/layout_overlays.py:114`,
`ui/layout_help_cursor.py:378`, `ui/layout_root.py:150`. Every copy carries a
docstring acknowledging the duplication; `ui/layout_root.py:143-146` names the
fix: *"a Move 4e refactor will consolidate both callers onto a single
`layout_rowflow` helper."* The codebase already knows. **Recommend:** schedule
Move 4e explicitly on `docs/ROADMAP.md` (it isn't listed there today) so the
five copies can't drift in the meantime. Same treatment for the duplicated
constants: `HINT_FONT_SIZE` ×3 (`draw.py:79`, `help.py:40`,
`history_panel.py:27`), panel fractions ×2 (`draw.py:70-72` vs
`layout_root.py:137-139`), `_SHAPE_NATIVE_*` ×2 (`paint_ops.py:272` vs
`layout_bubbles.py:124`) — one `ui/constants.py` or blessing
`internal/draw_constants.py` as the single home.

### F7 — Big-file splits, judged against the repo's own ≤250 LOC principle · effort: M

Ranked by how cleanly the seam already exists:

| File | Seam | Split |
|---|---|---|
| `ui/paint_ops.py` (1025) | Three concerns: op dataclasses (95-256), pure builder `to_paint_ops` (304-812), Skia sink `execute` (814-940) | `paint_ops.py` (types), `paint_build.py` (pure), `paint_execute.py` (sink). Cleanest split in the repo — the pure/impure boundary is already drawn. |
| `ui/layout_root.py` (735) | Orchestrator `layout()` (282-631) vs proxy/adapter classes (650-731) | Adapters → `layout_adapters.py` (~85 LOC out). |
| `ui/layout_help_cursor.py` (596) | Two builders: help (250-376) and cursor (407-506) | Cursor builder → `layout_cursor.py` (~100 LOC), matching the one-builder-per-file pattern of its siblings. |
| `ui/layout_tokens.py` (614) | Hat/shape assignment (207-335) vs geometry | Optional: `layout_tokens_marks.py`. Cohesion is high; lowest priority. |
| `ui/layout.py` (609) | None — pure frozen-dataclass schema | **Don't split.** Fragmenting the model hurts self-documentation. |
| `ui/layout_bubbles.py` (601), `ui/layout_overlays.py` (425) | Tight internal cohesion | Leave until they cross into new concerns. |

### F8 — Naming: the `layout*` family reads as a hierarchy but is a hub-and-spokes · effort: S

`layout.py` is the *schema*; `layout_root.py` is the *orchestrator*; the other
four are sibling sub-builders. "root" suggests root-of-schema, which is
`layout.py`'s job. **Recommend (opportunistic, with F4's moves):**
`layout.py` → `layout_model.py`, `layout_root.py` → `layout_compose.py`;
sub-builders keep their names. Low urgency — the docstrings are excellent and
currently carry the disambiguation.

### F9 — Doc sprawl: 7 of 10 root docs belong in the existing `docs/` · effort: S

`docs/` already exists with 33 curated files — stale root docs just never moved.

| Keep at root | Move to `docs/` | Move to `docs/historical/` | Delete |
|---|---|---|---|
| `README.md`, `CHANGELOG.md`, `ISA.md`, `CLAUDE.md` (after F1 rewrite) | `PYTHON_REPORT.md` (auto-generated), `CURSORLESS_CAPABILITY_TRACKER.md`, `CURSORLESS_DEPENDENCIES.md`, `MANUAL_VERIFICATION.md` | `HAT_ALLOC_OVERFLOW_ANALYSIS.md` (post-mortem of a fixed bug), `CURSORLESS_REIMPLEMENTATIONS.md` (pre-JS-migration record) | — |

Note: because the plugin path is a symlink to the repo (F1), every root doc is
already visible inside the live plugin dir; moving them under `docs/` tidies
both views at once.

### F10 — Verification burden-shift: feed the pipeline, not layer1 · effort: policy

`scripts/headless_verify/layer1_python.py` = 5,362 lines. The pure-layout
pipeline exists precisely so geometry is testable without Talon — yet new
verification keeps landing as layer1 additions instead of `LayoutModel` /
paint-op snapshot asserts. **Recommend a standing rule:** new checks assert on
the model/ops, not on layer1; finish the Moves (4e, then paint retirement
follow-ups in PR #13's body) and let layer1 shrink.

### F11 — Housekeeping: worktree litter · effort: S

`.claude/worktrees/agent-ab5ee81302c0b55b7/` sits untracked inside the repo
(stale agent worktree containing an old `prose_overlay.py`). Remove it. The
`.gitignore` half is already handled: the concurrent session's uncommitted
edit adds `.claude/` (and `.ruff_cache/`) — don't double-apply.

### F12 — Dead code: essentially none found

Suspicious exports checked and cleared: `paint_ops.__all__` op types,
`HELP_PAGES` in `layout_help_cursor.py` (deliberate Talon-free inline),
`LayoutModel` re-export — all are public schema for external/headless
consumers. `svg/` is fully live (10 of 11 shapes in `HAT_SHAPES`;
`default.svg` intentionally excluded per `shim/shapes.py:26-28`) and licensed
(`svg/NOTICE.md`). The only true dead artifact is F2's root prefs file.

### What's already right (don't touch)

- **`.talon` split** — 8 files, each with a distinct context gate
  (`overlay_active`, `history_active`, `prose_overlay_auto`, global). The
  history-command overlap between `prose_overlay_cursorless.talon:116-119` and
  `prose_overlay_history.talon` is intentional dual-gating — worth a one-line
  comment, not a merge.
- **Talon/pure segregation** — all `Module()` registration lives in
  `actions_*.py` + entry; every `layout*.py` file is import-clean of Talon.
- **Root `prose_overlay.py`** — 285-line entry point is the right size and the
  right place (Talon needs `Module()` at the load boundary).
- **The pure pipeline itself** — `layout(state) → LayoutModel → to_paint_ops
  → execute` with injected text measurement. Finish it; don't reorganize it
  mid-flight.

---

## Proposed Target Structure

Post-PR-#13, after F1/F2/F9 quick wins and F3/F4 structural moves:

```
prose-overlay/
├── prose_overlay.py          # entry: Module/settings/tags (unchanged)
├── *.talon ×8                # unchanged — split is correct
├── internal/                 # base layer (unchanged) + kit.py (F3 indirection)
├── core/                     # ← shim/: hat & shape allocation, JS bridges (F4)
├── actions/                  # ← ui/actions_*.py: voice-command handlers (F4)
├── cursorless/               # target resolution (cycle broken via internal/, F5)
├── ui/                       # rendering only
│   ├── layout_model.py       # ← layout.py (schema)          (F8)
│   ├── layout_compose.py     # ← layout_root.py (orchestrator)(F8)
│   ├── layout_{tokens,bubbles,overlays,help_cursor,cursor}.py
│   ├── layout_rowflow.py     # Move 4e: single _flow_rows     (F6)
│   ├── paint_ops.py / paint_build.py / paint_execute.py       (F7)
│   ├── draw*.py, canvas.py, help.py, history_panel.py, test_driver.py
│   └── prose_overlay_prefs.json
├── js/  svg/  docs/          # docs/ absorbs 6 root docs      (F9)
└── scripts/                  # sync story rewritten            (F1)
```

Dependency flow after: `actions → core → internal` · `ui → internal` ·
`cursorless → core` (no back-edge). Names finally match the graph.

## Prioritized Plan

**Quick wins (do this week, independent of PR #13):**

| # | Action | Finding | Effort |
|---|---|---|---|
| 1 | Rewrite CLAUDE.md sync section (symlink reality); retire `sync-to-talon.ts`; check Talon log for `scripts/` imports | F1 | ~15 min |
| 2 | Settle the prefs location (concurrent fix in flight); delete the losing copy | F2 | 5 min |
| 3 | Remove `.claude/worktrees/` litter; ignore `.claude/` | F11 | 2 min |
| 4 | Move 6 stale root docs into `docs/` (+ `docs/historical/`) | F9 | 10 min |
| 5 | Add Move 4e to `docs/ROADMAP.md` queue | F6 | 2 min |
| 6 | Comment the intentional dual-gate in `prose_overlay_cursorless.talon:116` | — | 2 min |

**Structural (sequence after PR #13 merges; each its own PR):**

| # | Action | Finding | Effort |
|---|---|---|---|
| 7 | `internal/kit.py` indirection for `overlay_kit` (6 sites → 1) | F3 | ~1 h |
| 8 | Move 4e: `layout_rowflow.py` + constants consolidation | F6 | ~2 h |
| 9 | Split `paint_ops.py` at the pure/impure seam | F7 | ~2 h |
| 10 | `shim/` → `core/`; `ui/actions_*` → `actions/` | F4 | ~3 h |
| 11 | `layout.py`→`layout_model.py`, `layout_root.py`→`layout_compose.py`; adapter + cursor-builder extractions | F7, F8 | ~2 h |
| 12 | Break `shim↔cursorless` cycle via `internal/` | F5 | ~1 h |

**Policy:** new verification asserts on `LayoutModel`/paint-op snapshots, not
`layer1_python.py` additions (F10).

---

## Evidence Notes

Spot-checked and confirmed: the plugin path is a symlink
(`readlink ~/.talon/…/prose_overlay` → this repo; a file created during this
review appeared on the Talon side with the same inode, and no watcher process
was running); four-dot imports at the 5 cited sites; `_flow_rows` in exactly 5
`ui/layout*` files; `ui/actions_visibility.py:20` as prefs reader (see F2 for
the concurrent in-flight change); `cursorless/resolve.py:272` cycle comment.
Line numbers come from survey passes over the 2026-07-01 working tree (HEAD
`808f1cd`) and may drift as PR #13 and the concurrent session's edits land.
A parallel review (`OPUS_FINDINGS.md`) was being written in this repo at the
same time; its uncommitted edits (`.gitignore`, `ui/actions_visibility.py`)
are not part of this review's changes.
