"""Unit tests for bridge.py JSON bridge.

Tests the pure-Python parts without a live Talon process.
Run with: python3 cursorless_everywhere/test_bridge_json.py

Covers:
  1. _patch_bundle_src applies both patches to the real bundle
  2. Command dicts (hat, numeric scope, bring/move) serialize to valid JSON
  3. get_editor_state_json returns correct shape (text, languageId, selections)
  4. run_command routes through _run_and_wait_json, passing JSON string not dict
"""
import importlib.util
import json
import sys
import types

# Stub talon so bridge.py can import without a live Talon process
_talon = types.ModuleType("talon")
_talon_lib = types.ModuleType("talon.lib")
_talon_lib_js = types.ModuleType("talon.lib.js")
sys.modules["talon"] = _talon
sys.modules["talon.lib"] = _talon_lib
sys.modules["talon.lib.js"] = _talon_lib_js

import pathlib
_BRIDGE = pathlib.Path(__file__).parent / "bridge.py"
_spec = importlib.util.spec_from_file_location("bridge", _BRIDGE)
_bridge = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_bridge)

_patch_bundle_src = _bridge._patch_bundle_src
command_as_json = _bridge.command_as_json
build_trivial_command = _bridge.build_trivial_command
_PythonHost = _bridge._PythonHost
BUNDLE_PATH = _bridge.BUNDLE_PATH

_failures: list[str] = []


def check(name: str, cond: bool, detail: str = "") -> None:
    if cond:
        print(f"  PASS: {name}")
    else:
        msg = f"  FAIL: {name}"
        if detail:
            msg += f" — {detail}"
        print(msg)
        _failures.append(name)


# ---------------------------------------------------------------------------
# 1. Bundle patches
# ---------------------------------------------------------------------------
print("\n--- 1. _patch_bundle_src ---")
with open(BUNDLE_PATH) as f:
    src = f.read()

patched = _patch_bundle_src(src)
check("Patch 1 replaces production activate call",
      'globalThis.__prose_ce_result=await c$(v2,"test");' in patched)
check("Patch 1 removes old production call",
      'await l$("production");' not in patched)
check("Patch 2 inserts allocateHats",
      "await(globalThis.__prose_ce_result?.testHelpers?.hatTokenMap?.allocateHats?.())" in patched)
check("Patch 2 preserves updateTextEditors", "e.updateTextEditors(c)" in patched)
check("Patch 2 preserves runCommandSafe", "r.runCommandSafe(s)" in patched)
check("Bundle grew (patches added content)", len(patched) > len(src))

# ---------------------------------------------------------------------------
# 2. Command JSON serialization
# ---------------------------------------------------------------------------
print("\n--- 2. Command JSON serialization ---")

cmd = build_trivial_command()
parsed = json.loads(command_as_json(cmd))
check("build_trivial_command produces valid JSON", True)
check("trivial command version=7", parsed["version"] == 7)
check("trivial command action.name=getText", parsed["action"]["name"] == "getText")
check("trivial command usePrePhraseSnapshot=False", parsed["usePrePhraseSnapshot"] is False)

hat_cmd = {"version": 7, "usePrePhraseSnapshot": False, "action": {
    "name": "setSelection",
    "target": {"type": "primitive",
               "mark": {"type": "decoratedSymbol", "symbolColor": "default", "character": "a"},
               "modifiers": []}}}
p2 = json.loads(json.dumps(hat_cmd))
check("hat command action.name preserved", p2["action"]["name"] == "setSelection")
check("hat command mark.character preserved", p2["action"]["target"]["mark"]["character"] == "a")

scope_cmd = {"version": 7, "usePrePhraseSnapshot": False, "action": {
    "name": "remove",
    "target": {"type": "primitive", "mark": {"type": "cursor"},
               "modifiers": [{"type": "relativeScope", "scopeType": {"type": "token"},
                               "offset": 1, "length": 2, "direction": "forward"}]}}}
p3 = json.loads(json.dumps(scope_cmd))
check("scope command serializes without error", p3["action"]["name"] == "remove")
check("scope modifiers length=2 preserved", p3["action"]["target"]["modifiers"][0]["length"] == 2)

bring_cmd = {"version": 7, "usePrePhraseSnapshot": False, "action": {
    "name": "replaceWithTarget",
    "source": {"type": "primitive",
               "mark": {"type": "decoratedSymbol", "symbolColor": "default", "character": "b"}},
    "destination": {"type": "implicit"}}}
p4 = json.loads(json.dumps(bring_cmd))
check("bring/move command has source field", "source" in p4["action"])
check("bring/move destination=implicit", p4["action"]["destination"]["type"] == "implicit")

# ---------------------------------------------------------------------------
# 3. get_editor_state_json shape
# ---------------------------------------------------------------------------
print("\n--- 3. get_editor_state_json ---")


class _MockUserActions:
    @staticmethod
    def cursorless_everywhere_get_editor_state():
        return {"text": "hello world foo bar", "selections": [{"anchor": 6, "active": 6}]}


class _MockActions:
    user = _MockUserActions


_talon.actions = _MockActions()
host = _PythonHost()
result = json.loads(host.get_editor_state_json())
check("returns valid JSON", True)
check("has 'text' field", "text" in result)
check("text matches mock", result["text"] == "hello world foo bar")
check("languageId=plaintext", result.get("languageId") == "plaintext")
check("has 'selections'", "selections" in result and len(result["selections"]) == 1)
check("selections[0].anchor correct", result["selections"][0]["anchor"] == 6)
check("selections[0].active correct", result["selections"][0]["active"] == 6)


class _EmptyActions:
    class user:
        @staticmethod
        def cursorless_everywhere_get_editor_state():
            return {"text": "", "selections": [{"anchor": 0, "active": 0}]}


_talon.actions = _EmptyActions()
empty = json.loads(host.get_editor_state_json())
check("empty buffer: text is ''", empty["text"] == "")
check("empty buffer: languageId still set", empty.get("languageId") == "plaintext")


class _ErrorActions:
    class user:
        @staticmethod
        def cursorless_everywhere_get_editor_state():
            raise RuntimeError("canvas not initialized")


_talon.actions = _ErrorActions()
err = json.loads(host.get_editor_state_json())
check("error: returns JSON fallback", "text" in err)
check("error: fallback text=''", err["text"] == "")

# ---------------------------------------------------------------------------
# 4. run_command routes through _run_and_wait_json
# ---------------------------------------------------------------------------
print("\n--- 4. run_command → _run_and_wait_json ---")

_calls: list[dict] = []


class _MockRPC:
    def _run_and_wait_json(self, command_id: str, command_json: str) -> None:
        _calls.append({"id": command_id, "json": command_json})


_bridge._loaded = True
_bridge._rpc_action_obj = _MockRPC()

_bridge.run_command(hat_cmd)
check("run_command invoked _run_and_wait_json", len(_calls) == 1)
if _calls:
    check("CURSORLESS_COMMAND_ID passed", _calls[0]["id"] == "cursorless.command")
    check("arg is a string", isinstance(_calls[0]["json"], str))
    reparsed = json.loads(_calls[0]["json"])
    check("JSON arg is valid JSON", reparsed["action"]["name"] == "setSelection")
    check("hat character preserved through JSON", reparsed["action"]["target"]["mark"]["character"] == "a")

_bridge._loaded = False
_bridge._rpc_action_obj = None

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
print()
if _failures:
    print(f"{len(_failures)} FAILURE(S):")
    for f in _failures:
        print(f"  - {f}")
    sys.exit(1)
else:
    print("ALL TESTS PASSED")
    sys.exit(0)
