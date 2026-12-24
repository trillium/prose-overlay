# COMBINED_FINDINGS — synthesis of FABLE + OPUS reviews

> Both `FABLE_FINDINGS.md` and `OPUS_FINDINGS.md` are read-only code-organization
> reviews of `~/code/prose-overlay/` written 2026-07-01. This doc rolls them up:
> what both saw (high-confidence signals), where they disagree (real judgment
> calls), and what each surfaced alone. FABLE numbered items F1–F12; OPUS used
> §-headers. Cross-references below use those anchors verbatim.
>
> **Framing agreement.** Both reviews concluded the codebase is healthier than
> its size suggests. The refactor discipline (pure-function layout pipeline,
> `instance.state` vs `instance.runtime`, unidirectional render dependencies)
> is the load-bearing win — every finding below is about the debt around that
> core, not the core itself.

---

## Shared findings (both flagged — high confidence)

### S1 — Repo hygiene: `.claude/worktrees/` litter + `.gitignore` gaps
**FABLE F11, OPUS §1.** Stale agent-worktree directory (`.claude/worktrees/agent-ab5ee81302c0b55b7/`, 748K, contains a duplicate 1284-line `prose_overlay.py` from before the package split). Both recommend deleting the directory and adding `.claude/` + `.ruff_cache/` to `.gitignore`. **Effort: ~5 min.**

### S2 — Duplicate `prose_overlay_prefs.json` (root + `ui/`)
**FABLE F2, OPUS §2.** Both prefs files match the bare-name `.gitignore` pattern, so neither is tracked — which is why the split went unnoticed. Two modules resolve prefs relative to different `__file__` anchors; whichever reads last may not see what the other wrote. OPUS points to `overlay top`/`overlay bottom` persistence as a concrete failure mode. FABLE notes a concurrent working-tree edit was already fixing this. **Effort: 15 min.** Whichever location wins, delete the other in the same commit.

### S3 — `ui/` mixes actions vs render — the seam is already unidirectional
**FABLE F4, OPUS §3.** The 9 (OPUS says 8) `ui/actions_*.py` files register Talon voice commands; the `layout*.py` + `draw*.py` + `paint_ops.py` files are pure geometry/paint. Actions import from render — render never imports actions. Both reviews recommend splitting into `ui/actions/` + `ui/render/`. FABLE frames it as part of a broader rename (`shim/` also mislabeled → `core/`); OPUS surfaces one prerequisite: `_flash_tokens`/`_action_color` currently live in `actions_flash.py` but are used by both cursorless dispatch and the cursor actions — extract to `ui/render/flash_overlay.py` first so both importers become render dependencies, not action-to-action. **Effort: 1–2 h.**

### S4 — `shim/` is a mislabeled domain core, not a shim
**FABLE F4, OPUS §5 (closing note).** `shim/actions_core.py` owns `_recompute_hats` — the function everything calls. `shim/shapes.py` owns shape allocation. The name says "temporary adapter" but the content says "product core." FABLE recommends `shim/` → `core/` or `hats/`. OPUS suggests `cursorless_bridge/` if a broad rename ever happens; treats it as low priority. **Both recommend after PR #13 merges.**

### S5 — Doc sprawl at root + `docs/`
**FABLE F9, OPUS §7.** Both count 9–10 root `.md` files + 32–33 in `docs/`. Both say the signal-to-noise for a newcomer is low — several ephemeral scoping notes are now landed and no longer need to sit at eye level. **⚠️ Reviews disagree on the fix — see D2 below.**

### S6 — Verification burden-shift → `layer1_python.py` at 5,362 lines
**FABLE F10, OPUS §8.** Same fact, same concern. FABLE frames it as a policy issue: new checks should assert on `LayoutModel` / paint-op snapshots, not on layer1 additions. OPUS frames it as an org issue: split by concern (buffer / hats / homophones / persistence). Both apply. **Low urgency; medium leverage.**

### S7 — `paint_ops.py` (1,025) should split at the pure/impure seam
**FABLE F7 (top-ranked in the big-file table), OPUS §8.** The op dataclasses, the pure `to_paint_ops` builder, and the side-effecting `execute` Skia sink are three separable concerns. Split naturally aligns with the `ui/render/` package if S3 lands. Both say the seam is already drawn — it's a mechanical extraction, not a rewrite. **Effort: ~2 h.**

### S8 — Praise for the pipeline (both explicit "don't touch this")
**FABLE "What's already right", OPUS "What's already good".** Both call out:
- The `layout(state) → LayoutModel → to_paint_ops → execute` pipeline.
- `instance.state` (pure) vs `instance.runtime` (live Talon) split.
- Unidirectional render dependencies (render never imports actions).
- `.talon` context-gated split across the 8 files.
- The `shim/` JS-bridge quarantine (OPUS calls it "the boundary that makes retirement safe").

---

## Disagreements — the same fact, opposite conclusions

### D1 — Is `CLAUDE.md`'s sync doctrine stale or intentional?
**FABLE F1 (CRITICAL):** The live Talon plugin path is a symlink to this repo (verified via `readlink` — created 2026-05-23). CLAUDE.md prescribes running `scripts/sync-to-talon.ts` and explicitly says "Do NOT symlink it." Since both statements are the inverse of the deployed state and the entire Phase-6 development ran through the symlink, FABLE concludes the docs are stale. Recommends rewriting the sync section and retiring `sync-to-talon.ts`.

**OPUS §1 (last bullet):** README.md addresses *public users* who need install instructions; CLAUDE.md addresses *the maintainer* who uses a different workflow. The apparent contradiction is fine — different audiences. Recommends no action, just a one-line README note so a future reader doesn't "fix" it.

**Judgment call — which is right?** FABLE's read has more evidence (the actual deployed state matches the "wrong" side of the symlink debate). OPUS's read assumes intent — but the maintainer workflow described in CLAUDE.md doesn't match the maintainer's actual workflow (no watcher process running, edits happening in-place through the symlink). Verdict lean: FABLE. Suggested resolution: audit `scripts/sync-to-talon.ts` usage; if no one runs it, retire and rewrite CLAUDE.md's sync section.

### D2 — Can the doc-archive move be a `git mv`?
**FABLE F9:** Move 6 stale root docs into `docs/` in ~10 minutes. Frames as a hygiene quick win.

**OPUS §7 (with an explicit correction):** "⚠️ This is NOT a zero-risk `git mv`." Docs are heavily cross-referenced from source docstrings, not just from other docs. OPUS ran inbound-reference counts:
- `HOMOPHONE_SHAPES_PLAN` → 24 references (`prose_overlay.py`, `internal/instance.py`, `internal/homophones.py`, `shim/shapes.py`, `shim/actions_core.py`, …)
- `BUNDLE_REST_SCOPE` → 15 references (including `cursorless/resolve.py`, two verify layers)
- `BUNDLE_SHAPE_SCOPE` → 14 references
- `UNDO_REDO_PLAN` → 12 references

A `git mv` silently breaks every one of those `docs/FOO.md` path references embedded in code.

**Verdict:** OPUS is right on evidence — the reference counts are countable and blocking. FABLE's "10 minutes" undercounts. **Combined recommendation:** treat archive as a dedicated pass — `git mv` + grep-rewrite of `docs/NAME.md → docs/archive/NAME.md` in all inbound referrers (source docstrings included) + re-run headless verify. Only the genuinely orphaned notes are cheap: `FORMAT_AT_PLAN` (1 ref, self), `HOMOPHONE_SHAPES_LOCATION` (1 ref).

---

## FABLE-only findings (OPUS didn't surface)

- **F3 — Four-dot import structural pin** (S/M). `from ....utils.overlay_kit import …` at 5 sites pins the package to exactly `trillium_talon/trillium/plugin/prose_overlay/`. Reason the repo can't be imported standalone, why the README install can't work, why the headless harness needs `spec_from_file_location` tricks. **Fix:** one indirection module `internal/kit.py` that owns the four-dot import + re-exports the four symbols; six sites become `from ..internal.kit import …`.
- **F5 — `shim ↔ cursorless` import cycle** (S). Eager `cursorless → shim` one way; lazy back-edge at `cursorless/resolve.py:272` marked `# lazy: avoids circular dep`. Works today but is a cycle by admission. **Fix:** move shared state/lookup into `internal/` (both sides already depend on it). This finding rhymes with OPUS §4's `_state` extraction but frames it as a cycle-break rather than a resolver-retirement prerequisite.
- **F6 — `_flow_rows` duplicated in 5 layout files** (M, already planned). Byte-identical copies in `layout_tokens`/`_bubbles`/`_overlays`/`_help_cursor`/`_root`. Every copy carries a docstring naming Move 4e as the fix. Also duplicated: `HINT_FONT_SIZE` ×3, panel fractions ×2, `_SHAPE_NATIVE_*` ×2. **Fix:** one `ui/constants.py` (or bless `internal/draw_constants.py`) + `layout_rowflow.py`. FABLE recommends adding Move 4e explicitly to `docs/ROADMAP.md` so it doesn't drift.
- **F7 — Ranked big-file splits** (M). Beyond `paint_ops.py`: `layout_root.py` (735, split orchestrator vs adapter/proxy classes → `layout_adapters.py`), `layout_help_cursor.py` (596, split help builder vs cursor builder → `layout_cursor.py`), `layout_tokens.py` (614, optional split of hat/shape assignment vs geometry). Explicit **don't split** for `layout.py` (609) — it's a pure schema and fragmenting it hurts self-documentation.
- **F8 — Naming: `layout.py` is the schema, `layout_root.py` is the orchestrator** (S, opportunistic). "root" suggests root-of-schema, which is `layout.py`'s job. Recommend renaming: `layout.py` → `layout_model.py`, `layout_root.py` → `layout_compose.py`.
- **F12 — Dead code sweep result: essentially none found**. Explicitly checked `paint_ops.__all__`, `HELP_PAGES`, `LayoutModel` re-export, `svg/` — all live. Only true dead artifact is F2's root prefs file.

## OPUS-only findings (FABLE didn't surface)

- **§1 — Stale flat-layout `.pyc` files**. `prose_overlay_draw.cpython-313.pyc`, `prose_overlay_state.*`, etc. in `__pycache__/`. Gitignored so harmless, but archaeological evidence of the pre-package flat layout. `find . -name '__pycache__' -exec rm -rf {} +` clears the confusion.
- **§4 — Retire Python resolver (ISC-9) — but extract `_state` FIRST**. The Python re-impl in `cursorless/resolve.py:278-294` is unreachable on the default branch. But `cursorless/resolve.py` also owns shared `_state` (imported by `prose_overlay.py:17`, `shim/actions_core.py:20`, `shim/actions_cursorless.py:17`, `shim/targets_js.py:25`, `ui/actions_cursor.py:12`). **Blocker:** `rm resolve.py` breaks every dispatcher. **Fix:** first fold `_state` into `internal/instance.py` (or `internal/resolve_state.py`), repoint the 5 importers, THEN delete the resolver body. Doing the other order breaks everything.
- **§5.1 — `shim/actions_cursorless_edit.py:12` → `ui/actions_cursor` boundary violation**. Cursorless dispatch depends on UI. **Fix:** extract cursor-move primitives (`_prose_overlay_set_cursor`, `_clear_cursor`, `_auto_scroll_to_cursor`) into `internal/cursor_ops.py` (pure); import from both sides.
- **§5.2 — `ui/canvas.py:75-118` mixes canvas lifecycle with inline action calls**. `actions.user.prose_overlay_get_cursor()` etc. threaded through draw makes the canvas untestable in isolation. **Fix:** a thin `ui/render/state_fetcher.py` that does `fetch_all()` once; canvas reads from it.
- **§5.3 — `shim/shapes.py` holds a module-level mutable `_shapes_enabled` toggle** that duplicates `user.prose_overlay_homophone_shapes` setting. Was the root cause of the default-flip regression (`_shapes_enabled` True vs setting False → commit `2afc173` — CHANGELOG 2026-07-01). **Fix:** hoist the flag to `instance.state.shapes_enabled`; `shapes.set_shapes_enabled(v)` writes central state. One source of truth kills that whole class of regression.
- **§6 — `instance` field sprawl in `_State`** (25+ flat fields). Recommend nested `instance.state.hats` sub-struct grouping `hat_assignments`, `hat_to_token`, `shape_assignments`, `next_alt_assignments`, `position_assignments`. Not urgent, but every new feature adds a field here.
- **§8 — Generated JS bundles need "GENERATED — do not edit" header comments**. `js/prose_allocate_hats.js` (12,874 LOC) + `js/prose_resolve_targets.js` (19,554 LOC) are built by `scripts/build-js.ts`. Add a one-liner so nobody hand-patches a bundle.

---

## Combined priority (both reviews' recommendations in one queue)

**Quick wins (both agree, do this week):**

| # | Action | Source | Effort |
|---|---|---|---|
| 1 | Delete `.claude/worktrees/` + add `.claude/`, `.ruff_cache/` to `.gitignore` | S1 | 5 min |
| 2 | Settle the prefs location — delete the losing copy | S2 | 15 min |
| 3 | Clear stale `__pycache__/` files | OPUS §1 | 2 min |
| 4 | Audit CLAUDE.md sync doctrine per D1 | D1 | 15 min |
| 5 | Add "GENERATED" header to `js/*.js` bundles | OPUS §8 | 5 min |
| 6 | Add Move 4e explicitly to `docs/ROADMAP.md` queue | F6 | 2 min |

**Structural (each its own PR, sequence after PR #14 merges):**

| # | Action | Source | Effort |
|---|---|---|---|
| 7 | Extract `_state` to `internal/` (unblocks ISC-9) | OPUS §4 | 1–2 h |
| 8 | Extract cursor-move primitives → `internal/cursor_ops.py` | OPUS §5.1 | 1 h |
| 9 | `ui/actions/` + `ui/render/` split (move flash helpers first) | S3 | 1–2 h |
| 10 | `internal/kit.py` indirection for `overlay_kit` (6 sites → 1) | F3 | 1 h |
| 11 | Move 4e: `layout_rowflow.py` + constants consolidation | F6 | 2 h |
| 12 | Split `paint_ops.py` at pure/impure seam (into `ui/render/`) | S7, F7 | 2 h |
| 13 | Hoist `_shapes_enabled` to `instance.state.shapes_enabled` | OPUS §5.3 | 30 min |
| 14 | `shim/` → `core/` (mislabeled domain core) | S4 | 3 h |
| 15 | Nested `instance.state.hats` sub-struct | OPUS §6 | 1 h |
| 16 | Retire Python resolver body (after step 7) | OPUS §4 | 30 min |
| 17 | Doc archive pass (with docstring reference rewrites per D2) | D2, S5 | 2 h |

**Policy (both reviews say):**
- New verification asserts on `LayoutModel` / paint-op snapshots, not `layer1_python.py` additions. Let `layer1` shrink as the pure pipeline absorbs its concerns.

---

## Meta

The two reviews independently converged on the load-bearing signals — hygiene, prefs duplication, `ui/` split seam, `paint_ops` seam, big-file concerns, praise for the pipeline. Where they diverged (CLAUDE.md sync doctrine; doc-move mechanics), OPUS surfaced a concrete blocker FABLE missed (docstring reference counts). Where FABLE went deeper (four-dot import structural pin, cycle admission, dead-code sweep, big-file ranking), OPUS complemented with concrete cross-layer violations (three specific files) and a state-extraction sequence for ISC-9.

Neither review is redundant. Their overlap is real (S1–S8), their disagreements are honest judgment calls (D1–D2), and their unique findings map to different concerns — FABLE at the structural/naming level, OPUS at the boundary/violation level. Read them together, not in either order.
