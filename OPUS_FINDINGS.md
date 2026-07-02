# OPUS_FINDINGS — Code Organization & Refactoring Review

> Read-only review of `~/code/prose-overlay` (the source-of-truth tree, not the
> Talon mirror). Scope: structure, module boundaries, dead/dual-path code, repo
> hygiene, doc sprawl. Excludes `tests/cursorless-upstream/` (vendored submodule)
> and `.claude/worktrees/` (agent cruft). Generated 2026-07-01.
>
> **Framing:** This is a *mature, well-disciplined* codebase mid-refactor. The
> ROADMAP + ISA already track a "retirement" campaign, a pure-function layout
> extraction (Move 4a–4e), and grammar consolidation (R1–R3). I deliberately do
> **not** re-flag work already queued there. These findings target debt that is
> *not* already on a card, ordered by leverage-to-effort.

---

## TL;DR — priority table

| # | Finding | Effort | Leverage | Already queued? |
|---|---------|--------|----------|-----------------|
| 1 | Repo hygiene: delete worktree cruft, tighten `.gitignore` | 5 min | Med | No |
| 2 | Duplicate `prose_overlay_prefs.json` (root + `ui/`) = path-resolution bug | 15 min | Med | No |
| 3 | Split `ui/` into `ui/actions/` + `ui/render/` (clean seam exists today) | 1–2 hr | High | Partially (implied by Move 4) |
| 4 | Retire the Python resolver fallback — but untangle `_state` first | 1–2 hr | High | Yes (ISC-9) — with a caveat below |
| 5 | Three cross-layer boundary violations (shim→ui, canvas→actions, shapes flag) | 1–2 hr | Med | No |
| 6 | `instance` service-locator: group the 25+ `_State` fields into sub-structs | 1 hr | Med | No |
| 7 | Documentation sprawl: 9 top-level `.md` + 32 `docs/` — archive tier (NOT a plain git mv; docs are cross-referenced from source docstrings) | 1 hr | Med | No |
| 8 | Large-file hotspots (`layer1_python.py` 5362, `paint_ops.py` 1025) | varies | Low | No |

---

## 1. Repo hygiene (fastest wins)

- **`.claude/worktrees/agent-ab5ee81302c0b55b7/` (748K) is leftover agent cruft.**
  A background worktree agent died without cleaning up (this is the known
  FRICTION-log failure mode). It holds a stale duplicate `prose_overlay.py`
  (1284 lines vs the live 291) and `docs/archive/FORMAT_AT_PLAN.md`. It's untracked, so
  it's invisible to git but pollutes `find`/grep and every tool that walks the
  tree. **Delete `.claude/worktrees/`.**

- **`.gitignore` is missing entries for things currently on disk.**
  It ignores `__pycache__/` and `prose_overlay_prefs.json` but **not** `.claude/`
  or `.ruff_cache/`. Neither is tracked today, but one stray `git add -A` lands
  them. Add:
  ```gitignore
  .claude/
  .ruff_cache/
  ```

- **Stale flat-layout `.pyc` files in `__pycache__/`.**
  `prose_overlay_draw.cpython-313.pyc`, `prose_overlay_state.*`, `prose_overlay_shapes.*`,
  etc. are compiled artifacts from the *pre-package* flat layout (before the
  `ui/` `internal/` `shim/` split). They're gitignored so harmless, but they're
  archaeological evidence that the flat→package migration is done and nothing
  should reference `prose_overlay_*.py` module names anymore. A `find . -name '__pycache__' -exec rm -rf {} +`
  clears the confusion.

- **README ↔ CLAUDE.md symlink "contradiction" is fine — leave it.**
  `README.md:42` tells *public users* to `ln -s`; `CLAUDE.md:11` tells *the
  maintainer* never to symlink (because the dev workflow uses the rsync watcher).
  Different audiences. No action, but worth a one-line note in README so a future
  reader doesn't "fix" it.

---

## 2. Duplicate `prose_overlay_prefs.json` — a real path bug

There are two runtime prefs files on disk: `./prose_overlay_prefs.json` and
`./ui/prose_overlay_prefs.json`. Both match the bare-name `.gitignore` pattern
so neither is tracked — which is *why the split went unnoticed*. Two files means
two modules resolve the prefs path relative to different `__file__` anchors (one
writes from repo root, one from `ui/`). Whichever module *reads* prefs may not
see what the other *wrote*, so `overlay top`/`overlay bottom` persistence can
silently desync depending on which code path last ran.

**Fix:** centralize the prefs path in one constant (candidate: `internal/history_persist.py`
already owns a persistence-path pattern, or add `internal/prefs_path.py`) and
have `ui/actions_visibility.py:_load_prefs`/`_save_prefs` and any other writer
import it. Then delete the stray copy.

---

## 3. Split `ui/` into `ui/actions/` and `ui/render/` — the seam already exists

`ui/` is the biggest package (23 files, ~6,800 lines) and mixes two genuinely
different concerns:

- **Side-effecting Talon action registration** — the 8 `actions_*.py` files
  (`actions_cursor`, `actions_flash`, `actions_history`, `actions_help`,
  `actions_layout`, `actions_visibility`, `actions_bring_move`, `actions_delete`).
- **Pure deterministic geometry/paint** — `layout*.py` (6 files, ~3,400 lines),
  `draw*.py`, `paint_ops.py` (1,025), `canvas.py`, `help.py`, `history_panel.py`.

The good news: **the dependency arrow is already unidirectional.** The pure-render
files do **not** import from `actions_*.py`. That means the split is mechanical,
not a rewrite:

```
ui/
  actions/   ← the 8 actions_*.py (Talon @action_class registration)
  render/    ← layout*.py, draw*.py, paint_ops.py, canvas.py, help.py, history_panel.py
```

**One knot to cut first:** `actions_cursor.py` reaches into
`actions_flash._flash_tokens`/`_action_color`, and `shim/actions_cursorless.py`
imports the same flash helpers. Flash is *render feedback*, not an action —
move `_flash_tokens`/`_action_color` into `ui/render/flash_overlay.py` and both
importers get a clean render-layer dependency instead of an action→action one.

This split makes the "which files are pure and testable vs which touch Talon"
boundary legible at the directory level — exactly the property the Move 4a–4e
refactor was chasing, just lifted from function scope to package scope.

---

## 4. Retire the Python resolver fallback — but untangle `_state` first

ISC-9 already plans to retire `cursorless/resolve.py`'s Python re-implementation
once `prose_overlay_use_js_resolver` (default **True** since 2026-06-30) has run
clean for 3 sessions. Two things the ISA card may not capture:

- **The Python path is genuinely dead on the default branch.** `cursorless/resolve.py:278-294`
  (the Python type-dispatch) is unreachable unless the flag is explicitly flipped
  to `False`, and its `relativeScope`/`everyScope`/`containingScope` handlers are
  never called (JS owns those). Retiring it removes ~200 lines of maintained-but-dead code.

- **⚠️ Blocker the flag hides: `cursorless/resolve.py` also owns shared `_state`.**
  It's imported in **5+ modules** (`prose_overlay.py:17`, `shim/actions_core.py:20`,
  `shim/actions_cursorless.py:17`, `shim/targets_js.py:25`, `ui/actions_cursor.py:12`)
  — but most of those import `_state` (the shared `ProseBuffer` holder), *not* the
  resolver function. So you cannot just `rm resolve.py`. **First extract `_state`
  into `internal/` (e.g. fold it into `internal/instance.py` or a small
  `internal/resolve_state.py`), repoint the 5 importers, and only then delete the
  Python resolver body.** Doing it in the other order breaks every dispatcher.

**Secondary flag — leave it.** `prose_overlay_use_cursorless_shape_allocator`
(default False, Slice 3) is a live A/B that's still baking. Not debt yet; don't
touch until the opt-in flips.

---

## 5. Three cross-layer boundary violations

All three are small and share a root cause: a lower layer needs a UI side-effect
after it computes something.

1. **`shim/actions_cursorless_edit.py:12` → `ui/actions_cursor`** (imports
   `_prose_overlay_set_cursor`, `_clear_cursor`, `_auto_scroll_to_cursor`).
   Cursorless dispatch depends on UI. **Fix:** extract the cursor-move primitives
   into `internal/cursor_ops.py` (pure), import from both sides.

2. **`ui/canvas.py:75-118` mixes canvas lifecycle with inline action calls**
   (`actions.user.prose_overlay_get_cursor()` etc. threaded through draw). Hard
   to test the canvas in isolation. **Fix:** a thin `ui/render/state_fetcher.py`
   that does the `fetch_all()` once; canvas calls it, doesn't reach for actions.

3. **`shim/shapes.py` holds a module-level mutable `_shapes_enabled` toggle.**
   A vocabulary/SVG-data module shouldn't also hold runtime UI state — and it
   duplicates the `user.prose_overlay_homophone_shapes` setting, which is how the
   default-flip regression (`_shapes_enabled` True vs setting False) happened
   (see CHANGELOG 2026-07-01, commit `2afc173`). **Fix:** hoist the flag to
   `instance.state.shapes_enabled`; expose `shapes.set_shapes_enabled(v)` that
   writes central state. One source of truth kills that whole regression class.

Note: `shim/` is **not** a junk drawer — it's a coherent "Cursorless interop /
JS-bridge" layer. But the name undersells it. Consider renaming to
`cursorless_bridge/` if you ever do a broad rename pass; low priority.

---

## 6. `instance` is a service locator — bound it, don't fear it

`instance` (`internal/instance.py`) is imported in **33 of ~40 Python modules**.
It's the classic service-locator/god-object shape, but it's a *disciplined* one:
already split into `instance.state` (pure, serializable data) and
`instance.runtime` (live Talon objects — canvas, contexts, cron). Pure layout
builders take it as an argument rather than importing it, which is the right
instinct.

The remaining smell is field sprawl: `_State` carries 25+ flat fields
(`buffer`, `hat_assignments`, `hat_to_token`, `shape_assignments`,
`next_alt_assignments`, `position_assignments`, `cursor`, `flash_state`,
`history`, `screen_rect`, `hat_js_fallback`, …). **Group the hat-related ones
into a nested `instance.state.hats` struct** (`hat_assignments`, `hat_to_token`,
`shape_assignments`, `next_alt_assignments`, `position_assignments`). That's ~5
fields collapsing to one namespace, and it makes "what is hat state" a single
grep instead of five. Do the same for the homophone/shape cluster if it grows.

Not urgent — but every new feature adds a field here, so a light grouping now
prevents the god-object from becoming un-navigable.

---

## 7. Documentation sprawl — establish an archive tier

The docs are a direct product of the (excellent) documentation ethos, but the
signal-to-noise for a *newcomer* is now low: **9 top-level `.md` files + 32 in
`docs/`**, many of which are ephemeral working notes that already shipped:

- Pure scoping/plan/investigation notes now landed: `docs/BUNDLE_SHAPE_SCOPE.md`,
  `docs/BUNDLE_REST_SCOPE.md`, `docs/archive/FORMAT_AT_PLAN.md`, `docs/HOMOPHONE_SHAPES_PLAN.md`,
  `docs/archive/HOMOPHONE_UI_PLAN.md`, `docs/archive/SUBWORD_INVESTIGATION.md`,
  `docs/STACK_OVERFLOW_PAPER_TRAIL*.md`, `docs/archive/HISTORY_HIDE_RECURSION.md`,
  `docs/UNDO_REDO_PLAN.md`, `docs/archive/GREEDY_HAT_CURSOR_SCOPE.md`,
  `docs/ADAPTIVE_HELP_ZONE_SCOPE.md`, `docs/archive/CURSORLESS_FIXTURE_HARNESS_SCOPE.md`,
  the three `*REBUTTAL*` / `REBUTTAL_ASSERTIONS` critique docs, `docs/archive/POTENTIALLY_MISSED.md`.
- Durable reference worth keeping top-level/visible: `README.md`, `CHANGELOG.md`,
  `docs/ROADMAP.md`, `docs/SCENARIOS.md`, `docs/PHONES_SPEC.md`,
  `docs/FEATURE_PARITY.md`, `docs/HEADLESS_VERIFY_PLAN.md`,
  `CURSORLESS_DEPENDENCIES.md`, `CURSORLESS_REIMPLEMENTATIONS.md`.

**⚠️ Correction (verified 2026-07-01): this is NOT a zero-risk `git mv`.** These
docs are heavily cross-referenced *from source-file docstrings*, not just from
other docs. Inbound-reference counts: `HOMOPHONE_SHAPES_PLAN` **24** (incl.
`prose_overlay.py`, `internal/instance.py`, `internal/homophones.py`,
`shim/shapes.py`, `shim/actions_core.py`), `BUNDLE_REST_SCOPE` **15** (incl.
`cursorless/resolve.py`, `shim/actions_cursorless.py`, two verify layers),
`BUNDLE_SHAPE_SCOPE` **14**, `UNDO_REDO_PLAN` **12**. A `git mv` silently breaks
every one of those `docs/FOO.md` path references embedded in code.

**Revised recommendation:** don't delete (the ethos is right — history compounds),
and don't bulk-move either. Archiving must be a *dedicated* pass that (a) `git mv`s
into `docs/archive/`, then (b) grep-rewrites the `docs/NAME.md` → `docs/archive/NAME.md`
path in all inbound referrers (source docstrings included), then (c) re-runs the
headless verify + any DocIntegrity check. Only the genuinely orphaned notes are
cheap: `FORMAT_AT_PLAN` (1 ref, self), `HOMOPHONE_SHAPES_LOCATION` (1 ref). Treat
the archive as its own small task, not part of the hygiene tier.

Also consider relocating the big top-level analysis reports (`PYTHON_REPORT.md`,
`HAT_ALLOC_OVERFLOW_ANALYSIS.md`, `MANUAL_VERIFICATION.md`, the three
`CURSORLESS_*.md`) into `docs/` so the repo root holds only README / CHANGELOG /
CLAUDE / LICENSE-class files. Root currently has **9** `.md` files; a newcomer
can't tell which two matter.

---

## 8. Large-file hotspots (lower priority)

- **`scripts/headless_verify/layer1_python.py` — 5,362 lines**, the single
  largest file in the repo, ~70 tests in one module. Its own docstring calls it
  "the biggest layer… historically the most surface area in one file." Splitting
  by concern (buffer tests / hat-allocation tests / homophone tests /
  persistence tests) would make failures easier to localize. It's test code, so
  low risk and low urgency — but it's the clearest "this grew organically" file.

- **`ui/paint_ops.py` — 1,025 lines.** The `PaintOp` union + executor. If the
  `ui/render/` split (finding 3) happens, this is a natural candidate to divide
  into `paint_ops.py` (the data union) and `paint_exec.py` (the Skia execution),
  matching the pure-data/side-effect seam the rest of the render layer already has.

- **`js/prose_allocate_hats.js` (12,874) + `js/prose_resolve_targets.js` (19,554)**
  are *generated* cursorless bundles (built by `scripts/build-js.ts`), committed
  so Talon's QuickJS has them at runtime. That's a legitimate choice, but 32K
  lines of generated code in git is worth a one-line header comment in each
  ("GENERATED — do not edit, rebuild via `bun scripts/build-js.ts`") if they
  don't already have one, so nobody hand-patches a bundle.

---

## What's already good (so it doesn't get "refactored" away)

- **Unidirectional render dependencies** — pure layout builders never import
  actions. Protect this invariant; it's what makes finding 3 cheap.
- **The Move 4a–4e pure-function layout split** is principled: `layout_root`
  orchestrates, `layout_tokens`/`bubbles`/`help_cursor`/`overlays` are cohesive
  single-concern builders, `layout.py` holds frozen dataclasses. Don't collapse them.
- **`instance.state` vs `instance.runtime`** separation (pure vs live) is the
  right axis. Finding 6 refines it, doesn't undo it.
- **The 7-layer headless verify harness** (141/141 passing) is a real asset —
  it's why aggressive retirement is even safe here.
- **The `shim/` JS-bridge boundary** cleanly isolates QuickJS interop from
  prose-native state. Keep that quarantine.

---

## Suggested sequencing

1. **Now (15 min, zero code risk) — ✅ DONE 2026-07-01:** finding 1 (hygiene:
   worktree cruft deleted, `.gitignore` tightened, stale `.pyc` cleared) +
   finding 2 (prefs path re-anchored to package root, stale `ui/` copy removed).
   Finding 7's archive was pulled OUT of this tier — it is *not* a plain `git mv`
   (see the correction in §7); it needs its own reference-rewriting pass.
2. **Next small PR:** finding 3 (`ui/actions/` + `ui/render/` split) — mechanical,
   high legibility payoff, and it unblocks finding 8's `paint_ops` split.
3. **Then:** finding 5 (extract `internal/cursor_ops.py`, fix the 3 violations)
   and finding 4's `_state` extraction — after which ISC-9 can finally delete the
   dead Python resolver.
4. **Opportunistic:** finding 6 (group `_State.hats`) whenever you next touch hat state.
