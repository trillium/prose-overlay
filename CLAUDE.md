# prose-overlay — Project Rules

## Source of Truth

All edits happen in `~/code/prose-overlay/`. The live Talon plugin path

```
~/.talon/user/trillium_talon/trillium/plugin/prose_overlay/
```

is a symlink to this repo (created 2026-05-23). Same directory, same inodes —
edits to files in the repo appear in Talon immediately with no watcher. There
is no sync step.

## Verify Load

```bash
bun ~/.talon/tools/talon-check-reload.ts \
  ~/.talon/user/trillium_talon/trillium/plugin/prose_overlay/prose_overlay.py
```

Expected: `LOADED`.
