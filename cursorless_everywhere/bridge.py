"""Bridge that loads the Cursorless "everywhere" engine bundle into Talon's
embedded QuickJS engine and wires the JS<->Python callback boundary.

OFF BY DEFAULT. Importing this module has ZERO side effects on the running
overlay: no JS context is created, no bundle is read, nothing is registered.
Everything happens only when a public function here is explicitly called
(by ``probe.py`` or by a tag-gated command the user enables). Every operation
is wrapped in try/except and records diagnostics rather than raising.

WHY THIS IS HARD (read before editing)
--------------------------------------
The engine bundle at ``BUNDLE_PATH`` is built by cursorless's
``packages/app-talonjs/scripts/esbuild.sh`` with ``--format=esm``,
``--platform=neutral``, ``--external:talon``. Two consequences:

1. It is an **ES module** whose first line is
   ``import { Context as DefaultContext } from "talon";`` and whose entry
   (``mainProduction.ts``) ends with a top-level ``await activate("production")``.
   So the bundle:
     - must be evaluated in **module mode** (``ctx.eval(src, module=True)``),
     - needs a host-provided ``talon`` module to satisfy the import,
     - **self-activates on evaluation** (it does NOT export ``activate`` for us
       to call — activation is a side effect of loading).

2. During ``activate``, ``registerCommands`` (see cursorless
   ``packages/lib-talonjs-core/src/registerCommands.ts``) does
   ``new talon.Context()`` then ``ctx.action_class("user", {...})`` to register
   the RPC methods ``private_cursorless_talonjs_run_and_wait`` /
   ``private_cursorless_talonjs_get_response_json``. Our ``talon`` shim's
   ``Context`` must capture that object so we can invoke those RPC methods
   later.

3. When a command runs, the engine synchronously calls
   ``talon.actions.user.cursorless_everywhere_get_editor_state()`` — a
   **JS -> Python callback**. The prose overlay's existing JS bridges
   (``core/targets_js.py``, ``core/hats_js.py``) deliberately AVOID JS->Python
   callbacks because crossing the boundary via ``JS.NewProxy`` has historically
   blown QuickJS's C call stack on deep/recursive object graphs (documented
   2026-05-21). This bridge MUST attempt that callback path (the engine
   requires it) but be fully defensive and REPORT whether it survived. That
   report is the whole point of ``probe.py``.

This module therefore does not promise success. It promises: attempt the real
integration, never corrupt the running overlay, and surface an unambiguous
diagnostic about exactly which step succeeded or failed.
"""

import json
import os
from typing import Any, Optional

# The Cursorless core command id. Source of truth:
# cursorless/packages/lib-common/src/cursorlessCommandIds.ts:
#     export const CURSORLESS_COMMAND_ID = "cursorless.command" satisfies ...
# Hardcoded here (with this comment) because the bundle does not export it in a
# way we can read across the boundary. Verified present in the bundle string.
CURSORLESS_COMMAND_ID = "cursorless.command"

# The run mode passed to the engine's activate(). "test" enables the real
# HatTokenMapImpl (vs DisabledHatTokenMap in "production") so hat-based targets
# resolve. The test-mode TalonJsTestHats instance tracks hat allocation; CE
# reallocates on every command after updateTextEditors() via a bundle patch.
RUN_MODE = "test"

# Path to the compiled engine bundle (~745 KB). Investigated and fixed; if the
# cursorless checkout moves, update here. Absence is handled gracefully.
BUNDLE_PATH = (
    "/Users/trilliumsmith/code/cursorless/packages/app-talonjs/out/talon.js"
)


# ---------------------------------------------------------------------------
# Module-level lazily-initialized state. NOTHING here runs at import time.
# ---------------------------------------------------------------------------

_ctx: Any = None                 # js.Context, created on first load()
_loaded: bool = False            # True once the bundle evaluated without raising
_load_error: Optional[str] = None
_load_strategy: Optional[str] = None   # which eval strategy succeeded

# The object captured from `new talon.Context(); ctx.action_class("user", obj)`
# during activate() — holds the RPC methods we call to run commands.
_rpc_action_obj: Any = None

# The return value of the bundle's module eval (for post-mortem inspection).
_last_eval_result: Any = None

# Diagnostics accumulated during the last load()/run, surfaced by probe.py.
_diag: "list[str]" = []

# Count of JS -> Python callbacks the engine actually made into get_editor_state.
# The probe reads this to decide whether the callback boundary was TRULY
# exercised (vs. a no-op path). Reset by reset_diagnostics().
_callback_count: int = 0


def get_callback_count() -> int:
    """How many times the engine called back into get_editor_state since reset."""
    return _callback_count


def _log(msg: str) -> None:
    """Record a diagnostic line (also printed to the Talon log)."""
    _diag.append(msg)
    print(f"prose_overlay CE: {msg}")


def get_diagnostics() -> "list[str]":
    """Return a copy of the diagnostics accumulated since the last reset."""
    return list(_diag)


def reset_diagnostics() -> None:
    global _callback_count
    _diag.clear()
    _callback_count = 0


def is_loaded() -> bool:
    return _loaded


def _patch_bundle_src(src: str) -> str:
    """Patch the compiled bundle before eval to enable real hat map resolution.

    Two targeted string replacements (both unique in the bundle):

    1. Activation mode: change ``await l$("production")`` → ``"test"`` and
       store the return value on globalThis so the allocateHats hook below can
       reach the hatTokenMap reference.  ``l$`` discards the return value, so
       we call ``c$`` directly (which ``l$`` wraps).

    2. allocateHats hook: inside the registerCommands command handler, after
       ``updateTextEditors`` sets up the current document, call
       ``hatTokenMap.allocateHats()`` so the CE engine allocates hats for the
       current text BEFORE ``runCommandSafe`` resolves any hat-based targets.
       Without this call the hat map is empty (allocated only at startup on an
       empty document) and "take air" / "chuck blue bat" would not resolve.
    """
    # Patch 1: switch to test mode and capture helpers globally.
    OLD_ACTIVATE = 'await l$("production");'
    NEW_ACTIVATE = 'globalThis.__prose_ce_result=await c$(v2,"test");'
    if OLD_ACTIVATE in src:
        src = src.replace(OLD_ACTIVATE, NEW_ACTIVATE, 1)
    else:
        _log("WARNING: bundle patch 1 (activation mode) target string not found — bundle may have changed")

    # Patch 2: add allocateHats() call between updateTextEditors and runCommandSafe.
    OLD_CMD = "return e.updateTextEditors(c),await r.runCommandSafe(s)"
    NEW_CMD = (
        "return e.updateTextEditors(c),"
        "await(globalThis.__prose_ce_result?.testHelpers?.hatTokenMap?.allocateHats?.()),"
        "await r.runCommandSafe(s)"
    )
    if OLD_CMD in src:
        src = src.replace(OLD_CMD, NEW_CMD, 1)
    else:
        _log("WARNING: bundle patch 2 (allocateHats hook) target string not found — bundle may have changed")

    return src


def bundle_exists() -> bool:
    """Whether the engine bundle file is present on disk."""
    try:
        return os.path.isfile(BUNDLE_PATH)
    except Exception:
        return False


# ---------------------------------------------------------------------------
# The `talon` module shim source.
#
# The bundle imports from the module name "talon" (both a named `Context`
# export and, via extension.ts, a default export it uses as `talon`). We must
# provide a JS module that exposes:
#   - default export: an object with `.actions`, `.settings`, `.Context`
#   - named export `Context`: the same Context constructor
#
# The cleanest way with QuickJS's Module API is to build a small JS module
# whose bindings reference a Python-proxied host object placed on globalThis.
# We inject `globalThis.__prose_ce_host` (a JS proxy of a Python object) BEFORE
# evaluating the bundle, then the shim module re-exports from it.
# ---------------------------------------------------------------------------

_TALON_SHIM_SOURCE = r"""
const __host = globalThis.__prose_ce_host;

// Context constructor: captures action_class registrations so Python can later
// invoke the RPC methods the engine registers under the "user" namespace.
class Context {
  constructor() {
    this.matches = "";
    this.tags = [];
    this.settings = {};
    this.lists = {};
  }
  action_class(name, obj) {
    if (name === "user") {
      // Python can't call JS async functions that receive Python-dict args
      // because Python dict proxy doesn't expose dict keys as JS properties.
      // Wrap run_and_wait so the command payload crosses as a JSON string and
      // is parsed into a real JS object before the engine sees it.
      obj._run_and_wait_json = async function(commandId, commandJson) {
        return await obj.private_cursorless_talonjs_run_and_wait(
          commandId, JSON.parse(String(commandJson))
        );
      };
    }
    // Hand the registered object back to the Python host so it can call
    // _run_and_wait_json / _get_response_json.
    try {
      __host.capture_action_class(name, obj);
    } catch (e) {
      // Never throw during registration.
    }
  }
}

const actions = {
  app: {
    notify(body, title) { try { __host.notify(String(body), String(title)); } catch (e) {} },
  },
  clip: {
    set_text(text) { try { __host.clip_set_text(String(text)); } catch (e) {} },
    text() { try { return String(__host.clip_text()); } catch (e) { return ""; } },
  },
  edit: {
    find(text) { try { __host.edit_find(text === undefined ? "" : String(text)); } catch (e) {} },
  },
  user: {
    cursorless_everywhere_get_editor_state() {
      // Python dict proxy does NOT expose dict keys as JS properties (c.text
      // on a Python dict proxy returns undefined).  Round-trip through JSON so
      // the engine sees a real JS object with .text / .selections / .languageId.
      try {
        return JSON.parse(String(__host.get_editor_state_json()));
      } catch(e) {
        return {text:"",languageId:"plaintext",selections:[{anchor:0,active:0}]};
      }
    },
    cursorless_everywhere_set_selections(selections) {
      try { __host.set_selections(selections); } catch (e) {}
    },
    cursorless_everywhere_edit_text(edit) {
      try { __host.edit_text(edit); } catch (e) {}
    },
    cursorless_everywhere_flash_ranges(ranges) {
      try { __host.flash_ranges(ranges); } catch (e) {}
    },
  },
};

const settings = {
  get(name, defaultValue) {
    try {
      const v = __host.setting_get(String(name));
      if (v === undefined || v === null) {
        return defaultValue === undefined ? null : defaultValue;
      }
      return v;
    } catch (e) {
      return defaultValue === undefined ? null : defaultValue;
    }
  },
};

const talon = { actions, settings, Context };

export { Context, actions, settings };
export default talon;
"""


# ---------------------------------------------------------------------------
# Global bootstrap evaluated BEFORE the bundle.
#
# The engine bundle carries its own polyfill (cursorless
# packages/lib-talonjs-core/src/polyfill.ts) that builds `console`, `process`,
# `performance`, and `setTimeout` — but the `console` branch is gated on
# `typeof globalThis.print === "function"`. Talon's NATIVE TalonJS runtime
# provides `print`; our bare `talon.lib.js` Context does NOT, so without this
# the polyfill skips console, and the engine's first `console.error` during
# activate() throws a ReferenceError, the top-level `await activate()` rejects,
# `registerCommands` never runs, and no RPC surface is captured (the exact
# BLOCKED-at-RPC-registration failure the probe reported).
#
# We inject `print` (so the bundle's own polyfill wires console), and directly
# provide `console` + a fuller `process` (the polyfill only sets `process.env`,
# but the bundle also reads `process.cwd()` / `process.platform`).
# ---------------------------------------------------------------------------

_BOOTSTRAP_SOURCE = r"""
(function () {
  var host = globalThis.__prose_ce_host;
  function p() {
    try {
      var a = Array.prototype.slice.call(arguments);
      host.console_log(a.map(String).join(" "));
    } catch (e) {}
  }
  globalThis.print = p;
  if (!globalThis.console) {
    globalThis.console = { log: p, error: p, warn: p, debug: p, info: p };
  }
  if (!globalThis.process) {
    globalThis.process = { env: {}, cwd: function () { return "/"; }, platform: "talon" };
  } else {
    if (!globalThis.process.env) { globalThis.process.env = {}; }
    if (!globalThis.process.cwd) { globalThis.process.cwd = function () { return "/"; }; }
    if (!globalThis.process.platform) { globalThis.process.platform = "talon"; }
  }
  if (!globalThis.performance) {
    globalThis.performance = { now: function () { return (globalThis.Date && Date.now) ? Date.now() : 0; } };
  }
  // The bundle carries one leftover CommonJS require("util"). Provide a minimal
  // require so a module-init reference doesn't abort evaluation before activate.
  if (!globalThis.require) {
    globalThis.require = function (name) {
      try { host.console_log("engine require(" + String(name) + ")"); } catch (e) {}
      if (name === "util") {
        return {
          inspect: function (x) { return String(x); },
          promisify: function (f) { return f; },
          TextEncoder: globalThis.TextEncoder,
          TextDecoder: globalThis.TextDecoder,
        };
      }
      return {};
    };
  }
})();
"""


# ---------------------------------------------------------------------------
# The Python host object that the JS shim proxies. Its methods are the actual
# callback targets the engine reaches. Kept tiny + fully guarded.
# ---------------------------------------------------------------------------

class _PythonHost:
    """Python side of the `talon` shim. Methods are called from JS.

    Each method is defensive: any exception is swallowed and logged, returning a
    safe value, because a throw here propagates into the engine's C stack.
    """

    def capture_action_class(self, name: Any, obj: Any) -> None:
        global _rpc_action_obj
        try:
            if str(name) == "user":
                _rpc_action_obj = obj
                _log("captured user action_class (RPC surface registered)")
        except Exception as e:  # noqa: BLE001
            _log(f"capture_action_class error: {e!r}")

    # ---- the 4 host actions, delegating to host.py (the real implementation) ----

    def get_editor_state(self) -> Any:
        """Legacy: returns Python dict. NOT called by the shim — use get_editor_state_json."""
        global _callback_count
        _callback_count += 1
        _log(f"get_editor_state callback FIRED (#{_callback_count}) — JS->Python boundary crossed")
        try:
            from talon import actions as talon_actions

            return talon_actions.user.cursorless_everywhere_get_editor_state()
        except Exception as e:  # noqa: BLE001
            _log(f"get_editor_state callback error: {e!r}")
            return {"text": "", "selections": [{"anchor": 0, "active": 0}]}

    def get_editor_state_json(self) -> str:
        """Return editor state as a JSON string so JS can JSON.parse it into a real object.

        Python dict proxies in QuickJS do NOT expose dict keys as JS properties
        (``proxy.text`` returns undefined for a Python dict with key "text").
        Crossing as a JSON string and parsing on the JS side avoids this.
        """
        global _callback_count
        _callback_count += 1
        _log(f"get_editor_state_json callback FIRED (#{_callback_count})")
        try:
            from talon import actions as talon_actions

            state = talon_actions.user.cursorless_everywhere_get_editor_state()
            if not isinstance(state, dict):
                state = {"text": "", "selections": [{"anchor": 0, "active": 0}]}
            # Add languageId so InMemoryTextEditor uses the generic tokenizer.
            state.setdefault("languageId", "plaintext")
            return json.dumps(state)
        except Exception as e:  # noqa: BLE001
            _log(f"get_editor_state_json error: {e!r}")
            return json.dumps({"text": "", "languageId": "plaintext",
                               "selections": [{"anchor": 0, "active": 0}]})

    def set_selections(self, selections: Any) -> None:
        try:
            from talon import actions as talon_actions

            talon_actions.user.cursorless_everywhere_set_selections(selections)
        except Exception as e:  # noqa: BLE001
            _log(f"set_selections callback error: {e!r}")

    def edit_text(self, edit: Any) -> None:
        try:
            from talon import actions as talon_actions

            talon_actions.user.cursorless_everywhere_edit_text(edit)
        except Exception as e:  # noqa: BLE001
            _log(f"edit_text callback error: {e!r}")

    def flash_ranges(self, ranges: Any) -> None:
        try:
            from talon import actions as talon_actions

            talon_actions.user.cursorless_everywhere_flash_ranges(ranges)
        except Exception as e:  # noqa: BLE001
            _log(f"flash_ranges callback error: {e!r}")

    # ---- misc talon.actions shims the bundle may call ----

    def notify(self, body: str, title: str) -> None:
        _log(f"engine notify: {title}: {body}")

    def console_log(self, msg: Any) -> None:
        # Routed from the injected globalThis.print / console.* — surfaces the
        # engine's own console output (including activate-time errors) into our
        # diagnostics so activation failures are visible instead of swallowed.
        _log(f"[engine console] {msg}")

    def clip_set_text(self, text: str) -> None:
        try:
            from talon import clip

            clip.set_text(text)
        except Exception as e:  # noqa: BLE001
            _log(f"clip.set_text error: {e!r}")

    def clip_text(self) -> str:
        try:
            from talon import clip

            return clip.text() or ""
        except Exception:
            return ""

    def edit_find(self, text: str) -> None:
        # No-op: the prose overlay has no editor find affordance.
        pass

    def setting_get(self, name: str) -> Any:
        # Return None so the engine uses its own defaults. Reading real Talon
        # settings here is possible but unnecessary for the MVP.
        return None


_host = _PythonHost()


# ---------------------------------------------------------------------------
# Loading the bundle.
# ---------------------------------------------------------------------------

def load() -> bool:
    """Create the JS context, inject the `talon` shim, evaluate the bundle.

    Returns True if the bundle evaluated without raising (engine self-activated).
    Idempotent: a second call is a no-op if already loaded. Never raises — all
    failures are captured in the diagnostics and ``_load_error``.

    Because the exact QuickJS module-loading contract in this Talon build is not
    something we can verify offline, this tries multiple strategies in order and
    records which (if any) worked:

      strategy A: js.Context(module_loader=...) + eval(module=True), the shim
                  provided as a real named module "talon".
      strategy B: js.Context() with globalThis-injected shim + eval(module=True).
      strategy C: eval as a plain script (module=False) — expected to fail on
                  the top-level import, but recorded for completeness.

    The engine bundle uses ESM `import ... from "talon"` and top-level await, so
    strategy A is the only one with a real chance; B and C exist so the probe can
    report *how* it failed rather than a bare exception.
    """
    global _ctx, _loaded, _load_error, _load_strategy

    if _loaded:
        return True

    reset_diagnostics()

    if not bundle_exists():
        _load_error = f"bundle not found at {BUNDLE_PATH}"
        _log(_load_error)
        return False

    try:
        import talon.lib.js as js  # noqa: F401
    except Exception as e:  # noqa: BLE001
        _load_error = f"talon.lib.js unavailable: {e!r}"
        _log(_load_error)
        return False

    try:
        with open(BUNDLE_PATH, "r", encoding="utf-8") as f:
            bundle_src = f.read()
    except Exception as e:  # noqa: BLE001
        _load_error = f"could not read bundle: {e!r}"
        _log(_load_error)
        return False

    _log(f"bundle read: {len(bundle_src)} bytes; CURSORLESS_COMMAND_ID={CURSORLESS_COMMAND_ID!r}")
    bundle_src = _patch_bundle_src(bundle_src)
    _log(f"bundle patched (test mode + allocateHats hook)")

    # ---- Strategy A: module_loader providing a "talon" module ----
    try:
        if _try_load_with_module_loader(js, bundle_src):
            _loaded = True
            _load_strategy = "A:module_loader"
            _log("strategy A (module_loader) succeeded — engine activated")
            return True
    except Exception as e:  # noqa: BLE001
        _log(f"strategy A raised: {e!r}")

    # ---- Strategy B: globalThis-injected shim ----
    try:
        if _try_load_with_globalthis(js, bundle_src):
            _loaded = True
            _load_strategy = "B:globalThis"
            _log("strategy B (globalThis shim) succeeded — engine activated")
            return True
    except Exception as e:  # noqa: BLE001
        _log(f"strategy B raised: {e!r}")

    # ---- Strategy C: plain script eval (diagnostic only) ----
    try:
        _try_load_as_script(js, bundle_src)
    except Exception as e:  # noqa: BLE001
        _log(f"strategy C (script eval) raised as expected: {e!r}")

    _load_error = "all load strategies failed; see diagnostics"
    _log(_load_error)
    return False


def _install_host_proxy(js: Any, ctx: Any) -> None:
    """Place a JS proxy of the Python host object on ``globalThis.__prose_ce_host``.

    Uses ``JS.NewProxy`` — the same mechanism whose deep-recursion behavior blew
    QuickJS's stack historically. That risk is exactly what the probe measures.
    """
    proxy = js.JS.NewProxy(ctx, _host)
    ctx.globals.__prose_ce_host = proxy


def _try_load_with_module_loader(js: Any, bundle_src: str) -> bool:
    """Strategy A: register a `talon` module via a module_loader callback."""
    global _ctx

    def _module_loader(module: Any):
        # module.name is the requested specifier ("talon", "node:crypto", ...).
        try:
            name = getattr(module, "name", None)
        except Exception:
            name = None
        _log(f"module_loader asked for {name!r}")
        if name == "talon":
            return module.source(_TALON_SHIM_SOURCE, filename="talon-shim.js")
        # Any other specifier (e.g. node:crypto) — let the engine handle/ignore.
        return None

    # BigInt is NOT in js.DEFAULT_BUILTINS but the engine bundle uses it (~13x);
    # without it the module init throws "BigInt is not defined" before activate()
    # runs, and Talon's module eval swallows the rejection. Enabling the intrinsic
    # is what lets activation proceed.
    ctx = js.Context(
        builtins=list(js.DEFAULT_BUILTINS) + ["BigInt"],
        modules=["talon"],
        module_loader=_module_loader,
    )
    _install_host_proxy(js, ctx)
    # Provide print/console/process BEFORE the bundle so its polyfill wires
    # console and activate() doesn't throw on the first console.error.
    ctx.eval(_BOOTSTRAP_SOURCE, filename="ce-bootstrap.js")
    _ctx = ctx

    # Evaluate the bundle in MODULE mode so `import` + top-level await resolve.
    global _last_eval_result
    _last_eval_result = ctx.eval(
        bundle_src, filename="cursorless-everywhere-bundle.js", module=True
    )
    _log(f"bundle eval returned: {type(_last_eval_result).__name__}")
    return True


def _try_load_with_globalthis(js: Any, bundle_src: str) -> bool:
    """Strategy B: inject shim as a global, still eval in module mode.

    This is a fallback in case ``module_loader``/``modules=`` are not honored in
    this build. It first evaluates the shim source to populate a global `talon`,
    then evaluates the bundle. Likely to fail because the bundle's static
    `import ... from "talon"` cannot be satisfied by a global — but we try and
    record the outcome.
    """
    global _ctx

    ctx = js.Context(builtins=list(js.DEFAULT_BUILTINS) + ["BigInt"])
    _install_host_proxy(js, ctx)
    ctx.eval(_BOOTSTRAP_SOURCE, filename="ce-bootstrap.js")
    _ctx = ctx

    # Best-effort: expose a `talon` global mirroring the shim's default export.
    ctx.eval(
        "globalThis.talon = (function(){"
        + _TALON_SHIM_SOURCE.replace("export { Context, actions, settings };", "")
        .replace("export default talon;", "return talon;")
        + "})();",
        filename="talon-global-shim.js",
    )
    ctx.eval(bundle_src, filename="cursorless-everywhere-bundle.js", module=True)
    return True


def _try_load_as_script(js: Any, bundle_src: str) -> bool:
    """Strategy C: eval as a plain (non-module) script. Expected to fail.

    Recorded so the probe can distinguish "module mode unsupported" from other
    failures. The bundle's line-1 `import` makes this fail in a well-defined way.
    """
    ctx = js.Context(builtins=list(js.DEFAULT_BUILTINS) + ["BigInt"])
    _install_host_proxy(js, ctx)
    ctx.eval(bundle_src, filename="cursorless-everywhere-bundle-script.js")
    return True


# ---------------------------------------------------------------------------
# Running a command through the engine's RPC surface.
# ---------------------------------------------------------------------------

def run_command(command_dict: dict) -> None:
    """Run a Cursorless command through the engine and wait for completion.

    ``command_dict`` is the Cursorless command payload (the same shape the Talon
    grammar produces for ``cursorless.command``). This calls the RPC method the
    engine registered during activate:
    ``private_cursorless_talonjs_run_and_wait(CURSORLESS_COMMAND_ID, command)``.

    Never raises. On any failure, logs a diagnostic and returns. Callers read
    the result via ``get_response_json()``.
    """
    if not _loaded and not load():
        _log("run_command: engine not loaded; aborting")
        return
    if _rpc_action_obj is None:
        _log("run_command: no RPC action object captured; engine did not register")
        return
    try:
        # Serialize the command to JSON so the JS side can JSON.parse it into a
        # real JS object.  Passing a Python dict directly makes the engine read
        # e.g. e.action.name as undefined (Python dict proxy doesn't expose dict
        # keys as JS property names).  The _run_and_wait_json wrapper in the
        # Context.action_class shim handles the JSON.parse call on the JS side.
        command_json = json.dumps(command_dict)
        _rpc_action_obj._run_and_wait_json(CURSORLESS_COMMAND_ID, command_json)
        _log("run_command: _run_and_wait_json returned")
    except Exception as e:  # noqa: BLE001
        _log(f"run_command failed: {e!r}")


def get_response_json() -> str:
    """Return the JSON-serialized response from the last command, or '' on error."""
    if _rpc_action_obj is None:
        _log("get_response_json: no RPC action object; returning ''")
        return ""
    try:
        raw = _rpc_action_obj.private_cursorless_talonjs_get_response_json()
        return "" if raw is None else str(raw)
    except Exception as e:  # noqa: BLE001
        _log(f"get_response_json failed: {e!r}")
        return ""


def force_editor_state_roundtrip() -> dict:
    """Directly invoke the host's get_editor_state via the Python side.

    This does NOT cross into JS; it exercises the host action in isolation so the
    probe can separate "host action works" from "JS->Python callback works". The
    engine round-trip is a separate probe step.
    """
    try:
        from talon import actions as talon_actions

        state = talon_actions.user.cursorless_everywhere_get_editor_state()
        return state if isinstance(state, dict) else {"raw": str(state)}
    except Exception as e:  # noqa: BLE001
        _log(f"force_editor_state_roundtrip failed: {e!r}")
        return {"error": repr(e)}


def build_trivial_command() -> dict:
    """Build a minimal, side-effect-light Cursorless command payload for probing.

    Uses the ``get`` action targeting the primitive cursor mark, which forces the
    engine to fetch editor state (triggering the JS->Python callback we want to
    measure) without mutating the document. This mirrors the command shape the
    Cursorless grammar produces; if the engine rejects it, the probe still learns
    that activation + the callback path were reached.
    """
    return {
        "version": 7,
        "usePrePhraseSnapshot": False,
        "action": {
            "name": "getText",
            "target": {
                "type": "primitive",
                "mark": {"type": "cursor"},
                "modifiers": [],
            },
        },
    }


def command_as_json(command_dict: dict) -> str:
    """Serialize a command dict to JSON (helper for diagnostics/logging)."""
    try:
        return json.dumps(command_dict)
    except Exception as e:  # noqa: BLE001
        return f"<unserializable: {e!r}>"
