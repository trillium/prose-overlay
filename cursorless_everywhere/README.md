# Cursorless Everywhere host (EXPERIMENTAL — OFF BY DEFAULT)

This subpackage is a **disabled-by-default** experiment: hosting the full
**Cursorless "everywhere"** engine inside Talon's embedded QuickJS so
Cursorless's *complete* action set can drive the prose-overlay buffer — instead
of the narrower `processTargets`-only pipeline in `core/targets_js.py`.

**Nothing here affects your running overlay until you manually enable a tag and
run the probe.** Importing these modules (which Talon does on load) has zero
side effects: the engine bundle is never read at import time, and the host
actions only take effect behind a disabled tag.

---

## What it is

The full Cursorless engine is compiled to a single ~745 KB JS bundle:

```
/Users/trilliumsmith/code/cursorless/packages/app-talonjs/out/talon.js
```

That engine runs in a JS engine and drives *any* editor through a tiny host
contract. It synchronously calls back into four host actions, which this package
implements against the prose-overlay token buffer (`instance.state.buffer`):

| Engine callback | Host implementation (`host.py`) |
|---|---|
| `cursorless_everywhere_get_editor_state()` | buffer text + caret/selection as char offsets |
| `cursorless_everywhere_edit_text(edit)` | re-seat buffer from `edit["text"]` (whole new doc) |
| `cursorless_everywhere_set_selections(sel)` | map char offsets back to cursor/selection |
| `cursorless_everywhere_flash_ranges(ranges)` | flash mapped token ranges (best effort) |

The document model is exactly `" ".join(buffer.get_tokens())`, so a character
offset maps deterministically into tokens.

## Files

- `host.py` — the four host actions, **tag-gated** behind
  `user.prose_overlay_cursorless_everywhere`, plus overrides of
  `prose_overlay_run_action` and `prose_overlay_bring_move` that send commands
  to the engine. The four actions currently have no declaration; see Status.
- `bridge.py` — loads the engine bundle into QuickJS and wires the JS↔Python
  callback boundary. Fully lazy and defensive; importing it does nothing.
- `probe.py` — the manual diagnostic action.
- `cursorless_everywhere.talon` — tag-gated context; binds only a diagnostic
  command. The tag is **never auto-enabled**.

## The runtime-gate question this answers

We cannot verify this offline. The open question is whether Talon's embedded
QuickJS can:

1. **Load** the ESM Cursorless bundle in *module mode* (its first line is
   `import { Context as DefaultContext } from "talon";`).
2. **Self-activate** it — the production bundle's entry ends with a top-level
   `await activate("production")`, so activation is a side effect of loading,
   satisfied by the `talon` module shim `bridge.py` injects.
3. **Survive a JS → Python callback** into
   `cursorless_everywhere_get_editor_state` *without blowing QuickJS's C call
   stack*.

Point 3 is the crux. The prose overlay's existing JS bridges
(`core/targets_js.py`, `core/hats_js.py`) deliberately **avoid** JS→Python
callbacks: crossing the boundary via `JS.NewProxy` on deep/recursive object
graphs has historically blown QuickJS's stack (documented 2026-05-21). This
integration *requires* that callback, so the probe measures whether it holds.

## How to run the probe

Enabling the tag is **not** required to probe. In the Talon REPL:

```python
actions.user.prose_overlay_ce_probe()
```

It prints a clearly delimited `PROSE_OVERLAY_CE_PROBE` block to the Talon log
reporting, step by step:

- whether the bundle exists on disk and QuickJS is available,
- the host action in isolation (empty document is **expected** while the tag is
  off — that is the base declaration, not a failure),
- whether the bundle **loaded and self-activated** (and via which load
  strategy),
- whether a trivial read-only command (`getText` on the cursor mark) forced the
  **JS → Python callback** and completed, or blew the stack.

The probe is read-only and safe to run repeatedly. It never enables the tag and
never destructively mutates the buffer.

To then exercise the *real* buffer-backed host actions (not the base no-ops),
manually enable the tag and re-run:

```talon
tag(): user.prose_overlay_cursorless_everywhere
```

(or add that tag in a context you control), then
`actions.user.prose_overlay_ce_probe()` again — or say **`prose engine probe`**.

## Known risk

**JS → Python callback stack depth.** This is the reason the feature is a
probe-gated experiment rather than a wired-in path. If the probe reports a
QuickJS stack/recursion error during activation or the round-trip command, the
callback boundary is not viable in this Talon build as-is, and the engine would
need to be reworked to avoid synchronous host callbacks (e.g. a pull-based
editor-state cache injected before each command) before this can ship.

`CURSORLESS_COMMAND_ID` is hardcoded in `bridge.py` as `"cursorless.command"`
(source: `cursorless/packages/lib-common/src/cursorlessCommandIds.ts`).

## Status

**Off since 2026-12-23: the engine's four host actions have no declaration.**

What happened:

- Commit ce91cb1 removed this package's own declarations of the four
  `cursorless_everywhere_*` actions from `probe.py`, because the vendored
  cursorless copy at `tests/cursorless-upstream` already declared them in
  `cursorless-everywhere-talon/cursorless_everywhere_talon.py`, and Talon
  loaded that copy from the plugin folder.
- Talon loading the vendored copy also loaded a second, older cursorless-talon
  and its playground files, which put import and type-check errors in every
  boot log. On GitHub main the submodule now lives at
  `tests/.cursorless-upstream` (pull request #15); Talon skips dot-named
  folders.
- On the MacBook the vendored folder was moved, not deleted, to
  `~/code/prose-overlay-cursorless-upstream-aside`. An empty
  `tests/cursorless-upstream` stays behind, so git reads an unloaded submodule.
- With the folder gone, Talon answers
  `KeyError: Action 'user.cursorless_everywhere_get_editor_state' is not declared`.
  While `user.prose_overlay_cursorless_everywhere` was on, `host.py`'s
  `prose_overlay_run_action` override was the active one, so every hat command
  in the open overlay would have gone to an engine that cannot read the buffer.
  `_sync_tags()` in `core/actions_core.py` therefore no longer turns that tag
  on; the overlay's own JS bundle path in `core/actions_cursorless.py` handles
  hat commands again.

To restore the engine path:

1. Declare the four actions again in `probe.py`, inside `Actions`, as they were
   before ce91cb1 (`git show ce91cb1^:cursorless_everywhere/probe.py` holds the
   exact text): `cursorless_everywhere_get_editor_state() -> dict` returning
   `{"text": "", "selections": [{"anchor": 0, "active": 0}]}`, and no-op
   `cursorless_everywhere_set_selections(selections: Any)`,
   `cursorless_everywhere_edit_text(edit: Any)` and
   `cursorless_everywhere_flash_ranges(ranges: Any)`. Keep `host.py`'s
   overrides unannotated, so they match any prototype.
   Do not also load upstream's `cursorless-everywhere-talon` folder (for
   example by linking `~/code/cursorless/cursorless-everywhere-talon` into
   `~/.talon/user`): two declarations of one action collide. Linking that
   folder instead of step 1 also works, and brings upstream's browser and
   Windows host contexts with it.
2. Put `"user.prose_overlay_cursorless_everywhere"` back in the tag list in
   `_sync_tags()` (`core/actions_core.py`), and delete the comment above it.
3. In the Talon REPL, check that
   `actions.user.cursorless_everywhere_get_editor_state()` returns a dict
   instead of the KeyError, then run `actions.user.prose_overlay_ce_probe()`
   and read its `PROSE_OVERLAY_CE_PROBE` block in the Talon log.
4. Restart Talon and check the boot log shows no `ActionImplError` for
   `cursorless_everywhere/host.py`.

To put the vendored copy back exactly as it was instead, move
`~/code/prose-overlay-cursorless-upstream-aside` back to `tests/cursorless-upstream`
(remove the empty folder first) and revert this commit. That brings back the
boot-log errors too.
