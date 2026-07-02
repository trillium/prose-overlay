#!/usr/bin/env python3
"""Layer overfit audit — see docs/LAYER_AUDIT.md.

Asserts the structural invariants that keep prose-overlay portable. Each .py
module is assigned to one of four layers by the directory it lives in; the
auditor then checks that the layer's import rules hold. Failures are "overfit"
— code that has leaked across a boundary it shouldn't have.

Layers (top → bottom in dependency direction):

  4. UI         (ui/)         Talon canvas, voice grammar, action classes.
                              Q9 (2026-07-02) split ui/ into two sublayers:
                                UI-ACTIONS (ui/actions/) — Talon action classes,
                                              voice command surface, event
                                              handlers. Wires user speech to
                                              state mutations + refresh calls.
                                UI-RENDER  (ui/render/) — pure/near-pure paint
                                              + layout code. Never imports from
                                              UI-ACTIONS. Invariant I6 enforces
                                              this direction so render can be
                                              lifted into headless tests.
                              The root prose_overlay.py also counts as UI —
                              it's the Talon entry point that wires settings,
                              tags, contexts, and imports every action module.
  3. SHIM       (shim/)       Talon ↔ {INTERNAL, CURSORLESS} bridges; the
                              only layer allowed to import from both above
                              and below.
  2. CURSORLESS (cursorless/) Python re-impl of cursorless logic; ports
                              anywhere with a token/text buffer.
  1. INTERNAL   (internal/)   Pure substrate — ProseBuffer, undo/redo,
                              homophone CSV, viewport math; ports anywhere
                              with no Talon.

The meta-test: this script asserts the layering is honest. If it passes, the
INTERNAL + CURSORLESS layers are viable primitives in another environment
(VS Code, Vim, web, …) — drop in a different SHIM and a different UI and
the buffer logic + cursorless resolution come for free.

Maintenance rule: a new .py file MUST live in one of the four layer
directories (or be `prose_overlay.py` at the root). New files inherit their
layer from the directory they sit in — no manual allowlist edit needed.

Exits 0 on pass, 1 on overfit findings.

Run standalone: `python3 scripts/layer-audit.py`
Or as part of the full suite: `python3 scripts/headless-verify.py`
"""

import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent

# -----------------------------------------------------------------------------
# Directory → layer mapping. Files inherit their layer from their parent dir.
# The root prose_overlay.py is classified as UI (Talon entry point).
# -----------------------------------------------------------------------------

LAYER_DIRS: dict[str, str] = {
    "internal":   "INTERNAL",
    "cursorless": "CURSORLESS",
    "shim":       "SHIM",
    "ui":         "UI",
}

# Q9 — sublayers inside ui/. Files inside ui/actions/ classify as
# UI-ACTIONS; files inside ui/render/ classify as UI-RENDER. Both roll up
# into UI for the existing invariants (I1-I5), and the direction between
# them is enforced by I6 (render must not import from actions).
UI_SUBLAYERS: dict[str, str] = {
    "actions": "UI-ACTIONS",
    "render":  "UI-RENDER",
}

ROOT_UI_FILES: set[str] = {
    "prose_overlay.py",   # Talon entry point — settings/tags/contexts wiring
}


def layer_of(path: pathlib.Path) -> str | None:
    """Return the layer name for a given .py path, or None if uncategorized.

    Layers are the coarse buckets used by invariants I1-I5 (INTERNAL,
    CURSORLESS, SHIM, UI). Files inside ui/actions/ and ui/render/ both
    return "UI" here so those invariants apply uniformly across the
    entire ui/ tree. Use ``ui_sublayer_of`` for the finer-grained
    UI-ACTIONS vs UI-RENDER distinction that I6 enforces.
    """
    rel = path.relative_to(REPO)
    if rel.parent == pathlib.Path("."):
        if rel.name == "__init__.py":
            return None  # ignore package marker at root
        if rel.name in ROOT_UI_FILES:
            return "UI"
        return None
    # Nested inside ui/actions/ or ui/render/ (Q9 split).
    if len(rel.parts) >= 3 and rel.parts[0] == "ui" and rel.parts[1] in UI_SUBLAYERS:
        if rel.name == "__init__.py":
            return None
        return "UI"
    layer = LAYER_DIRS.get(rel.parent.name)
    if layer is None:
        return None
    if rel.name == "__init__.py":
        return None  # ignore empty package markers inside layer dirs
    return layer


def ui_sublayer_of(path: pathlib.Path) -> str | None:
    """Return "UI-ACTIONS" / "UI-RENDER" for a ui/actions/*.py or
    ui/render/*.py file, otherwise None.

    Used only by I6 to enforce the render-must-not-import-from-actions
    direction. Files at the ui/ root (currently only __init__.py) and
    every non-ui file return None.
    """
    rel = path.relative_to(REPO)
    if len(rel.parts) >= 3 and rel.parts[0] == "ui" and rel.parts[1] in UI_SUBLAYERS:
        if rel.name == "__init__.py":
            return None
        return UI_SUBLAYERS[rel.parts[1]]
    return None


# -----------------------------------------------------------------------------
# Import detection
# -----------------------------------------------------------------------------

TALON_IMPORT_RE = re.compile(
    r"^\s*(?:from\s+talon(?:\.[\w.]+)?\s+import|import\s+talon(?:\.[\w.]+)?)",
    re.MULTILINE,
)

# UI files should not reach into cursorless/ directly — that crosses the SHIM
# layer. We match any relative import that names `cursorless` as the first
# segment after the leading dots, e.g.
#   from .cursorless.resolve import ...       (root prose_overlay.py)
#   from ..cursorless.surrounding_pair ...    (a file inside ui/)
#   from ..cursorless import resolve          (rare, but caught)
UI_BYPASS_RE = re.compile(
    r"^\s*from\s+\.+cursorless(?:\.[\w_]+)*\s+import\b|"
    r"^\s*from\s+\.+\s+import\s+cursorless\b",
    re.MULTILINE,
)

# Q9 — I6 direction: UI-RENDER files (ui/render/*.py) must not import from
# UI-ACTIONS. Render is the pure/near-pure paint + layout code; wiring it to
# actions would make it un-testable in isolation and create an import cycle
# (actions already depends on render via ..render.flash_overlay). Matches any
# relative import that names `actions` as the first segment after the leading
# dots, e.g.
#   from ..actions.foo import ...    (a file inside ui/render/ referencing sibling actions/)
#   from ..actions import foo        (bare submodule reference)
UI_RENDER_IMPORTS_ACTIONS_RE = re.compile(
    r"^\s*from\s+\.+actions(?:\.[\w_]+)*\s+import\b|"
    r"^\s*from\s+\.+\s+import\s+actions\b",
    re.MULTILINE,
)


def top_level_talon_imports(path: pathlib.Path) -> list[tuple[int, str]]:
    """Return (lineno, line) pairs for top-level talon imports."""
    out: list[tuple[int, str]] = []
    for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        if line.startswith(("from talon", "import talon")):
            out.append((i, line.strip()))
    return out


def imports_cursorless_resolver(path: pathlib.Path) -> bool:
    return bool(UI_BYPASS_RE.search(path.read_text(encoding="utf-8")))


def render_imports_from_actions(path: pathlib.Path) -> list[tuple[int, str]]:
    """Return (lineno, line) pairs for every ui/actions import inside a
    UI-RENDER file.

    Used only by I6. Empty list = clean.
    """
    out: list[tuple[int, str]] = []
    text = path.read_text(encoding="utf-8")
    for i, line in enumerate(text.splitlines(), start=1):
        # Skip lines that are entirely comments — the goal is to catch
        # live imports, and a "see ui/actions/foo.py" comment in a
        # docstring shouldn't trip. `UI_RENDER_IMPORTS_ACTIONS_RE`
        # anchors on `from` so blank/comment lines never match, but
        # the belt-and-braces filter also drops leading-# lines.
        if line.lstrip().startswith("#"):
            continue
        if UI_RENDER_IMPORTS_ACTIONS_RE.match(line):
            out.append((i, line.strip()))
    return out


# -----------------------------------------------------------------------------
# Findings infrastructure
# -----------------------------------------------------------------------------

findings: list[tuple[str, str, str]] = []  # (severity, code, message)


def fail(code: str, message: str) -> None:
    findings.append(("FAIL", code, message))


def warn(code: str, message: str) -> None:
    findings.append(("WARN", code, message))


def _rel(path: pathlib.Path) -> str:
    """Path string relative to REPO for human-readable error messages."""
    try:
        return str(path.relative_to(REPO))
    except ValueError:
        return str(path)


# -----------------------------------------------------------------------------
# Invariants
# -----------------------------------------------------------------------------

def check_invariant_1_internal_no_talon(py_files: list[pathlib.Path]) -> None:
    """INTERNAL layer files must not import from talon at top level."""
    for p in py_files:
        if layer_of(p) != "INTERNAL":
            continue
        leaks = top_level_talon_imports(p)
        for lineno, line in leaks:
            fail(
                "I1.INTERNAL_TALON_IMPORT",
                f"{_rel(p)}:{lineno} — INTERNAL layer file imports talon ({line!r}). "
                f"Refactor: move to SHIM, or replace talon.X with a pure-Python equivalent.",
            )


def check_invariant_2_cursorless_no_talon(py_files: list[pathlib.Path]) -> None:
    """CURSORLESS layer files (Python re-impl) must not import from talon."""
    for p in py_files:
        if layer_of(p) != "CURSORLESS":
            continue
        leaks = top_level_talon_imports(p)
        for lineno, line in leaks:
            fail(
                "I2.CURSORLESS_TALON_IMPORT",
                f"{_rel(p)}:{lineno} — CURSORLESS layer file imports talon ({line!r}). "
                f"Refactor: this layer must be portable across editor environments.",
            )


def check_invariant_3_ui_no_resolver(py_files: list[pathlib.Path]) -> None:
    """UI layer files should not import from the cursorless layer directly —
    that crosses through the SHIM layer."""
    for p in py_files:
        if layer_of(p) != "UI":
            continue
        if imports_cursorless_resolver(p):
            warn(
                "I3.UI_BYPASSES_SHIM",
                f"{_rel(p)} — UI layer file imports CURSORLESS layer directly. "
                f"Refactor: route through a SHIM module instead.",
            )


def check_invariant_4_all_files_categorized(py_files: list[pathlib.Path]) -> None:
    """Every .py file must live in a layer directory (or be the root entry
    point prose_overlay.py). Files in unknown locations are uncategorized."""
    for p in py_files:
        if layer_of(p) is None:
            fail(
                "I4.UNCATEGORIZED",
                f"{_rel(p)} — not assigned to any layer. "
                f"Move into internal/, cursorless/, shim/, or ui/, "
                f"or add to ROOT_UI_FILES in scripts/layer-audit.py "
                f"if it is another Talon entry point.",
            )


def check_invariant_6_ui_render_no_actions(py_files: list[pathlib.Path]) -> None:
    """UI-RENDER files (ui/render/*.py) must not import from UI-ACTIONS
    (ui/actions/*.py).

    Q9 direction rule: render is the pure/near-pure paint + layout code that
    should be testable in isolation. Actions depends on render (e.g.
    ui/actions/cursor.py imports from ui/render/flash_overlay.py); reversing
    that direction would create an import cycle AND yoke render to the Talon
    action_class registration surface that makes actions untestable headless.
    """
    for p in py_files:
        if ui_sublayer_of(p) != "UI-RENDER":
            continue
        hits = render_imports_from_actions(p)
        for lineno, line in hits:
            fail(
                "I6.UI_RENDER_IMPORTS_ACTIONS",
                f"{_rel(p)}:{lineno} — UI-RENDER file imports from UI-ACTIONS "
                f"({line!r}). Refactor: move the shared symbol into a "
                f"render-side module (see how ..render.flash_overlay was "
                f"carved out of ui/actions/flash.py in Q9) or, if it's Talon "
                f"state the render truly needs, plumb it in as a function "
                f"argument.",
            )


def check_invariant_5_internal_has_no_lazy_talon(py_files: list[pathlib.Path]) -> None:
    """INTERNAL layer files should not have lazy-imported talon either —
    even a function-local talon import means the function can't run in a
    non-Talon environment."""
    for p in py_files:
        if layer_of(p) != "INTERNAL":
            continue
        for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), start=1):
            # Skip top-level matches (caught by I1)
            if line.startswith(("from talon", "import talon")):
                continue
            stripped = line.lstrip()
            if (stripped.startswith("from talon") or stripped.startswith("import talon")) and len(line) > len(stripped):
                fail(
                    "I5.INTERNAL_LAZY_TALON",
                    f"{_rel(p)}:{i} — INTERNAL layer has a lazy talon import ({line.strip()!r}). "
                    f"Pure layer must not depend on talon at any call site.",
                )


# -----------------------------------------------------------------------------
# Driver
# -----------------------------------------------------------------------------

def collect_py_files() -> list[pathlib.Path]:
    """Collect every .py file in the four layer directories and at the root.

    Skips:
      - __init__.py (empty package markers carry no logic to audit)
      - Anything outside the four layer dirs or root prose_overlay.py
        (those are flagged by I4 if they look like project files)

    Q9: recurses into ui/actions/ and ui/render/ so the ui/ tree audit
    covers the sublayer split. Every other layer dir (internal/, shim/,
    cursorless/) remains flat and uses a non-recursive glob.
    """
    out: list[pathlib.Path] = []
    # Layer directories
    for layer_dir in LAYER_DIRS:
        d = REPO / layer_dir
        if not d.is_dir():
            continue
        if layer_dir == "ui":
            # Q9: ui/ has actions/ + render/ subpackages. Collect the ui/
            # root .py files (currently only __init__.py, filtered below)
            # plus every .py inside the sublayer dirs.
            out.extend(p for p in sorted(d.glob("*.py")) if p.name != "__init__.py")
            for sub in sorted(UI_SUBLAYERS.keys()):
                sub_d = d / sub
                if not sub_d.is_dir():
                    continue
                out.extend(
                    p for p in sorted(sub_d.glob("*.py")) if p.name != "__init__.py"
                )
        else:
            out.extend(p for p in sorted(d.glob("*.py")) if p.name != "__init__.py")
    # Root entry point
    for name in sorted(ROOT_UI_FILES):
        p = REPO / name
        if p.is_file():
            out.append(p)
    return out


def print_report(passed: bool) -> None:
    fails = [f for f in findings if f[0] == "FAIL"]
    warns = [f for f in findings if f[0] == "WARN"]
    print(f"\n=== Layer Audit — {len(fails)} fail, {len(warns)} warn ===\n")
    if fails:
        print("FAIL findings:")
        for sev, code, msg in fails:
            print(f"  [{code}] {msg}")
        print()
    if warns:
        print("WARN findings (advisory, not blocking):")
        for sev, code, msg in warns:
            print(f"  [{code}] {msg}")
        print()
    if not findings:
        print("All layer invariants hold. INTERNAL + CURSORLESS are portable.")


def main() -> int:
    py_files = collect_py_files()
    check_invariant_4_all_files_categorized(py_files)
    check_invariant_1_internal_no_talon(py_files)
    check_invariant_2_cursorless_no_talon(py_files)
    check_invariant_3_ui_no_resolver(py_files)
    check_invariant_5_internal_has_no_lazy_talon(py_files)
    check_invariant_6_ui_render_no_actions(py_files)
    print_report(passed=not any(f[0] == "FAIL" for f in findings))
    return 0 if not any(f[0] == "FAIL" for f in findings) else 1


if __name__ == "__main__":
    sys.exit(main())
