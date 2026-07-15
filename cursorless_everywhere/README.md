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
  `user.prose_overlay_cursorless_everywhere`. Base declarations (inert no-ops)
  live in `probe.py`; these are the real overrides.
- `bridge.py` — loads the engine bundle into QuickJS and wires the JS↔Python
  callback boundary. Fully lazy and defensive; importing it does nothing.
- `probe.py` — the manual diagnostic action and the base action declarations.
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

OFF by default. Not wired into any resolution or action path. Delete or gate
this subpackage if the probe verdict is negative — per the gate-or-delete rule,
this must not linger in a half-alive state.
