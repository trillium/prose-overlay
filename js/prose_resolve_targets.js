// GENERATED — do not edit. Rebuild via `bun scripts/build-js.ts` from ~/code/cursorless.
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };

  // node_modules/.pnpm/lodash@4.17.21/node_modules/lodash/lodash.js
  var require_lodash = __commonJS({
    "node_modules/.pnpm/lodash@4.17.21/node_modules/lodash/lodash.js"(exports, module) {
      (function() {
        var undefined2;
        var VERSION = "4.17.21";
        var LARGE_ARRAY_SIZE = 200;
        var CORE_ERROR_TEXT = "Unsupported core-js use. Try https://npms.io/search?q=ponyfill.", FUNC_ERROR_TEXT = "Expected a function", INVALID_TEMPL_VAR_ERROR_TEXT = "Invalid `variable` option passed into `_.template`";
        var HASH_UNDEFINED = "__lodash_hash_undefined__";
        var MAX_MEMOIZE_SIZE = 500;
        var PLACEHOLDER = "__lodash_placeholder__";
        var CLONE_DEEP_FLAG = 1, CLONE_FLAT_FLAG = 2, CLONE_SYMBOLS_FLAG = 4;
        var COMPARE_PARTIAL_FLAG = 1, COMPARE_UNORDERED_FLAG = 2;
        var WRAP_BIND_FLAG = 1, WRAP_BIND_KEY_FLAG = 2, WRAP_CURRY_BOUND_FLAG = 4, WRAP_CURRY_FLAG = 8, WRAP_CURRY_RIGHT_FLAG = 16, WRAP_PARTIAL_FLAG = 32, WRAP_PARTIAL_RIGHT_FLAG = 64, WRAP_ARY_FLAG = 128, WRAP_REARG_FLAG = 256, WRAP_FLIP_FLAG = 512;
        var DEFAULT_TRUNC_LENGTH = 30, DEFAULT_TRUNC_OMISSION = "...";
        var HOT_COUNT = 800, HOT_SPAN = 16;
        var LAZY_FILTER_FLAG = 1, LAZY_MAP_FLAG = 2, LAZY_WHILE_FLAG = 3;
        var INFINITY = 1 / 0, MAX_SAFE_INTEGER = 9007199254740991, MAX_INTEGER = 17976931348623157e292, NAN = 0 / 0;
        var MAX_ARRAY_LENGTH = 4294967295, MAX_ARRAY_INDEX = MAX_ARRAY_LENGTH - 1, HALF_MAX_ARRAY_LENGTH = MAX_ARRAY_LENGTH >>> 1;
        var wrapFlags = [
          ["ary", WRAP_ARY_FLAG],
          ["bind", WRAP_BIND_FLAG],
          ["bindKey", WRAP_BIND_KEY_FLAG],
          ["curry", WRAP_CURRY_FLAG],
          ["curryRight", WRAP_CURRY_RIGHT_FLAG],
          ["flip", WRAP_FLIP_FLAG],
          ["partial", WRAP_PARTIAL_FLAG],
          ["partialRight", WRAP_PARTIAL_RIGHT_FLAG],
          ["rearg", WRAP_REARG_FLAG]
        ];
        var argsTag = "[object Arguments]", arrayTag = "[object Array]", asyncTag = "[object AsyncFunction]", boolTag = "[object Boolean]", dateTag = "[object Date]", domExcTag = "[object DOMException]", errorTag = "[object Error]", funcTag = "[object Function]", genTag = "[object GeneratorFunction]", mapTag = "[object Map]", numberTag = "[object Number]", nullTag = "[object Null]", objectTag = "[object Object]", promiseTag = "[object Promise]", proxyTag = "[object Proxy]", regexpTag = "[object RegExp]", setTag = "[object Set]", stringTag = "[object String]", symbolTag = "[object Symbol]", undefinedTag = "[object Undefined]", weakMapTag = "[object WeakMap]", weakSetTag = "[object WeakSet]";
        var arrayBufferTag = "[object ArrayBuffer]", dataViewTag = "[object DataView]", float32Tag = "[object Float32Array]", float64Tag = "[object Float64Array]", int8Tag = "[object Int8Array]", int16Tag = "[object Int16Array]", int32Tag = "[object Int32Array]", uint8Tag = "[object Uint8Array]", uint8ClampedTag = "[object Uint8ClampedArray]", uint16Tag = "[object Uint16Array]", uint32Tag = "[object Uint32Array]";
        var reEmptyStringLeading = /\b__p \+= '';/g, reEmptyStringMiddle = /\b(__p \+=) '' \+/g, reEmptyStringTrailing = /(__e\(.*?\)|\b__t\)) \+\n'';/g;
        var reEscapedHtml = /&(?:amp|lt|gt|quot|#39);/g, reUnescapedHtml = /[&<>"']/g, reHasEscapedHtml = RegExp(reEscapedHtml.source), reHasUnescapedHtml = RegExp(reUnescapedHtml.source);
        var reEscape = /<%-([\s\S]+?)%>/g, reEvaluate = /<%([\s\S]+?)%>/g, reInterpolate = /<%=([\s\S]+?)%>/g;
        var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, reIsPlainProp = /^\w*$/, rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
        var reRegExpChar = /[\\^$.*+?()[\]{}|]/g, reHasRegExpChar = RegExp(reRegExpChar.source);
        var reTrimStart = /^\s+/;
        var reWhitespace = /\s/;
        var reWrapComment = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/, reWrapDetails = /\{\n\/\* \[wrapped with (.+)\] \*/, reSplitDetails = /,? & /;
        var reAsciiWord = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
        var reForbiddenIdentifierChars = /[()=,{}\[\]\/\s]/;
        var reEscapeChar = /\\(\\)?/g;
        var reEsTemplate = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g;
        var reFlags = /\w*$/;
        var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
        var reIsBinary = /^0b[01]+$/i;
        var reIsHostCtor = /^\[object .+?Constructor\]$/;
        var reIsOctal = /^0o[0-7]+$/i;
        var reIsUint = /^(?:0|[1-9]\d*)$/;
        var reLatin = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g;
        var reNoMatch = /($^)/;
        var reUnescapedString = /['\n\r\u2028\u2029\\]/g;
        var rsAstralRange = "\\ud800-\\udfff", rsComboMarksRange = "\\u0300-\\u036f", reComboHalfMarksRange = "\\ufe20-\\ufe2f", rsComboSymbolsRange = "\\u20d0-\\u20ff", rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange, rsDingbatRange = "\\u2700-\\u27bf", rsLowerRange = "a-z\\xdf-\\xf6\\xf8-\\xff", rsMathOpRange = "\\xac\\xb1\\xd7\\xf7", rsNonCharRange = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", rsPunctuationRange = "\\u2000-\\u206f", rsSpaceRange = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", rsUpperRange = "A-Z\\xc0-\\xd6\\xd8-\\xde", rsVarRange = "\\ufe0e\\ufe0f", rsBreakRange = rsMathOpRange + rsNonCharRange + rsPunctuationRange + rsSpaceRange;
        var rsApos = "['\u2019]", rsAstral = "[" + rsAstralRange + "]", rsBreak = "[" + rsBreakRange + "]", rsCombo = "[" + rsComboRange + "]", rsDigits = "\\d+", rsDingbat = "[" + rsDingbatRange + "]", rsLower = "[" + rsLowerRange + "]", rsMisc = "[^" + rsAstralRange + rsBreakRange + rsDigits + rsDingbatRange + rsLowerRange + rsUpperRange + "]", rsFitz = "\\ud83c[\\udffb-\\udfff]", rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")", rsNonAstral = "[^" + rsAstralRange + "]", rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}", rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]", rsUpper = "[" + rsUpperRange + "]", rsZWJ = "\\u200d";
        var rsMiscLower = "(?:" + rsLower + "|" + rsMisc + ")", rsMiscUpper = "(?:" + rsUpper + "|" + rsMisc + ")", rsOptContrLower = "(?:" + rsApos + "(?:d|ll|m|re|s|t|ve))?", rsOptContrUpper = "(?:" + rsApos + "(?:D|LL|M|RE|S|T|VE))?", reOptMod = rsModifier + "?", rsOptVar = "[" + rsVarRange + "]?", rsOptJoin = "(?:" + rsZWJ + "(?:" + [rsNonAstral, rsRegional, rsSurrPair].join("|") + ")" + rsOptVar + reOptMod + ")*", rsOrdLower = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", rsOrdUpper = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", rsSeq = rsOptVar + reOptMod + rsOptJoin, rsEmoji = "(?:" + [rsDingbat, rsRegional, rsSurrPair].join("|") + ")" + rsSeq, rsSymbol = "(?:" + [rsNonAstral + rsCombo + "?", rsCombo, rsRegional, rsSurrPair, rsAstral].join("|") + ")";
        var reApos = RegExp(rsApos, "g");
        var reComboMark = RegExp(rsCombo, "g");
        var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
        var reUnicodeWord = RegExp([
          rsUpper + "?" + rsLower + "+" + rsOptContrLower + "(?=" + [rsBreak, rsUpper, "$"].join("|") + ")",
          rsMiscUpper + "+" + rsOptContrUpper + "(?=" + [rsBreak, rsUpper + rsMiscLower, "$"].join("|") + ")",
          rsUpper + "?" + rsMiscLower + "+" + rsOptContrLower,
          rsUpper + "+" + rsOptContrUpper,
          rsOrdUpper,
          rsOrdLower,
          rsDigits,
          rsEmoji
        ].join("|"), "g");
        var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboRange + rsVarRange + "]");
        var reHasUnicodeWord = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
        var contextProps = [
          "Array",
          "Buffer",
          "DataView",
          "Date",
          "Error",
          "Float32Array",
          "Float64Array",
          "Function",
          "Int8Array",
          "Int16Array",
          "Int32Array",
          "Map",
          "Math",
          "Object",
          "Promise",
          "RegExp",
          "Set",
          "String",
          "Symbol",
          "TypeError",
          "Uint8Array",
          "Uint8ClampedArray",
          "Uint16Array",
          "Uint32Array",
          "WeakMap",
          "_",
          "clearTimeout",
          "isFinite",
          "parseInt",
          "setTimeout"
        ];
        var templateCounter = -1;
        var typedArrayTags = {};
        typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
        typedArrayTags[argsTag] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
        var cloneableTags = {};
        cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
        cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
        var deburredLetters = {
          // Latin-1 Supplement block.
          "\xC0": "A",
          "\xC1": "A",
          "\xC2": "A",
          "\xC3": "A",
          "\xC4": "A",
          "\xC5": "A",
          "\xE0": "a",
          "\xE1": "a",
          "\xE2": "a",
          "\xE3": "a",
          "\xE4": "a",
          "\xE5": "a",
          "\xC7": "C",
          "\xE7": "c",
          "\xD0": "D",
          "\xF0": "d",
          "\xC8": "E",
          "\xC9": "E",
          "\xCA": "E",
          "\xCB": "E",
          "\xE8": "e",
          "\xE9": "e",
          "\xEA": "e",
          "\xEB": "e",
          "\xCC": "I",
          "\xCD": "I",
          "\xCE": "I",
          "\xCF": "I",
          "\xEC": "i",
          "\xED": "i",
          "\xEE": "i",
          "\xEF": "i",
          "\xD1": "N",
          "\xF1": "n",
          "\xD2": "O",
          "\xD3": "O",
          "\xD4": "O",
          "\xD5": "O",
          "\xD6": "O",
          "\xD8": "O",
          "\xF2": "o",
          "\xF3": "o",
          "\xF4": "o",
          "\xF5": "o",
          "\xF6": "o",
          "\xF8": "o",
          "\xD9": "U",
          "\xDA": "U",
          "\xDB": "U",
          "\xDC": "U",
          "\xF9": "u",
          "\xFA": "u",
          "\xFB": "u",
          "\xFC": "u",
          "\xDD": "Y",
          "\xFD": "y",
          "\xFF": "y",
          "\xC6": "Ae",
          "\xE6": "ae",
          "\xDE": "Th",
          "\xFE": "th",
          "\xDF": "ss",
          // Latin Extended-A block.
          "\u0100": "A",
          "\u0102": "A",
          "\u0104": "A",
          "\u0101": "a",
          "\u0103": "a",
          "\u0105": "a",
          "\u0106": "C",
          "\u0108": "C",
          "\u010A": "C",
          "\u010C": "C",
          "\u0107": "c",
          "\u0109": "c",
          "\u010B": "c",
          "\u010D": "c",
          "\u010E": "D",
          "\u0110": "D",
          "\u010F": "d",
          "\u0111": "d",
          "\u0112": "E",
          "\u0114": "E",
          "\u0116": "E",
          "\u0118": "E",
          "\u011A": "E",
          "\u0113": "e",
          "\u0115": "e",
          "\u0117": "e",
          "\u0119": "e",
          "\u011B": "e",
          "\u011C": "G",
          "\u011E": "G",
          "\u0120": "G",
          "\u0122": "G",
          "\u011D": "g",
          "\u011F": "g",
          "\u0121": "g",
          "\u0123": "g",
          "\u0124": "H",
          "\u0126": "H",
          "\u0125": "h",
          "\u0127": "h",
          "\u0128": "I",
          "\u012A": "I",
          "\u012C": "I",
          "\u012E": "I",
          "\u0130": "I",
          "\u0129": "i",
          "\u012B": "i",
          "\u012D": "i",
          "\u012F": "i",
          "\u0131": "i",
          "\u0134": "J",
          "\u0135": "j",
          "\u0136": "K",
          "\u0137": "k",
          "\u0138": "k",
          "\u0139": "L",
          "\u013B": "L",
          "\u013D": "L",
          "\u013F": "L",
          "\u0141": "L",
          "\u013A": "l",
          "\u013C": "l",
          "\u013E": "l",
          "\u0140": "l",
          "\u0142": "l",
          "\u0143": "N",
          "\u0145": "N",
          "\u0147": "N",
          "\u014A": "N",
          "\u0144": "n",
          "\u0146": "n",
          "\u0148": "n",
          "\u014B": "n",
          "\u014C": "O",
          "\u014E": "O",
          "\u0150": "O",
          "\u014D": "o",
          "\u014F": "o",
          "\u0151": "o",
          "\u0154": "R",
          "\u0156": "R",
          "\u0158": "R",
          "\u0155": "r",
          "\u0157": "r",
          "\u0159": "r",
          "\u015A": "S",
          "\u015C": "S",
          "\u015E": "S",
          "\u0160": "S",
          "\u015B": "s",
          "\u015D": "s",
          "\u015F": "s",
          "\u0161": "s",
          "\u0162": "T",
          "\u0164": "T",
          "\u0166": "T",
          "\u0163": "t",
          "\u0165": "t",
          "\u0167": "t",
          "\u0168": "U",
          "\u016A": "U",
          "\u016C": "U",
          "\u016E": "U",
          "\u0170": "U",
          "\u0172": "U",
          "\u0169": "u",
          "\u016B": "u",
          "\u016D": "u",
          "\u016F": "u",
          "\u0171": "u",
          "\u0173": "u",
          "\u0174": "W",
          "\u0175": "w",
          "\u0176": "Y",
          "\u0177": "y",
          "\u0178": "Y",
          "\u0179": "Z",
          "\u017B": "Z",
          "\u017D": "Z",
          "\u017A": "z",
          "\u017C": "z",
          "\u017E": "z",
          "\u0132": "IJ",
          "\u0133": "ij",
          "\u0152": "Oe",
          "\u0153": "oe",
          "\u0149": "'n",
          "\u017F": "s"
        };
        var htmlEscapes = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        };
        var htmlUnescapes = {
          "&amp;": "&",
          "&lt;": "<",
          "&gt;": ">",
          "&quot;": '"',
          "&#39;": "'"
        };
        var stringEscapes = {
          "\\": "\\",
          "'": "'",
          "\n": "n",
          "\r": "r",
          "\u2028": "u2028",
          "\u2029": "u2029"
        };
        var freeParseFloat = parseFloat, freeParseInt = parseInt;
        var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
        var freeSelf = typeof self == "object" && self && self.Object === Object && self;
        var root = freeGlobal || freeSelf || Function("return this")();
        var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
        var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
        var moduleExports = freeModule && freeModule.exports === freeExports;
        var freeProcess = moduleExports && freeGlobal.process;
        var nodeUtil = function() {
          try {
            var types = freeModule && freeModule.require && freeModule.require("util").types;
            if (types) {
              return types;
            }
            return freeProcess && freeProcess.binding && freeProcess.binding("util");
          } catch (e) {
          }
        }();
        var nodeIsArrayBuffer = nodeUtil && nodeUtil.isArrayBuffer, nodeIsDate = nodeUtil && nodeUtil.isDate, nodeIsMap = nodeUtil && nodeUtil.isMap, nodeIsRegExp = nodeUtil && nodeUtil.isRegExp, nodeIsSet = nodeUtil && nodeUtil.isSet, nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
        function apply(func, thisArg, args) {
          switch (args.length) {
            case 0:
              return func.call(thisArg);
            case 1:
              return func.call(thisArg, args[0]);
            case 2:
              return func.call(thisArg, args[0], args[1]);
            case 3:
              return func.call(thisArg, args[0], args[1], args[2]);
          }
          return func.apply(thisArg, args);
        }
        function arrayAggregator(array, setter, iteratee, accumulator) {
          var index = -1, length = array == null ? 0 : array.length;
          while (++index < length) {
            var value = array[index];
            setter(accumulator, value, iteratee(value), array);
          }
          return accumulator;
        }
        function arrayEach(array, iteratee) {
          var index = -1, length = array == null ? 0 : array.length;
          while (++index < length) {
            if (iteratee(array[index], index, array) === false) {
              break;
            }
          }
          return array;
        }
        function arrayEachRight(array, iteratee) {
          var length = array == null ? 0 : array.length;
          while (length--) {
            if (iteratee(array[length], length, array) === false) {
              break;
            }
          }
          return array;
        }
        function arrayEvery(array, predicate) {
          var index = -1, length = array == null ? 0 : array.length;
          while (++index < length) {
            if (!predicate(array[index], index, array)) {
              return false;
            }
          }
          return true;
        }
        function arrayFilter(array, predicate) {
          var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result = [];
          while (++index < length) {
            var value = array[index];
            if (predicate(value, index, array)) {
              result[resIndex++] = value;
            }
          }
          return result;
        }
        function arrayIncludes(array, value) {
          var length = array == null ? 0 : array.length;
          return !!length && baseIndexOf(array, value, 0) > -1;
        }
        function arrayIncludesWith(array, value, comparator) {
          var index = -1, length = array == null ? 0 : array.length;
          while (++index < length) {
            if (comparator(value, array[index])) {
              return true;
            }
          }
          return false;
        }
        function arrayMap(array, iteratee) {
          var index = -1, length = array == null ? 0 : array.length, result = Array(length);
          while (++index < length) {
            result[index] = iteratee(array[index], index, array);
          }
          return result;
        }
        function arrayPush(array, values2) {
          var index = -1, length = values2.length, offset = array.length;
          while (++index < length) {
            array[offset + index] = values2[index];
          }
          return array;
        }
        function arrayReduce(array, iteratee, accumulator, initAccum) {
          var index = -1, length = array == null ? 0 : array.length;
          if (initAccum && length) {
            accumulator = array[++index];
          }
          while (++index < length) {
            accumulator = iteratee(accumulator, array[index], index, array);
          }
          return accumulator;
        }
        function arrayReduceRight(array, iteratee, accumulator, initAccum) {
          var length = array == null ? 0 : array.length;
          if (initAccum && length) {
            accumulator = array[--length];
          }
          while (length--) {
            accumulator = iteratee(accumulator, array[length], length, array);
          }
          return accumulator;
        }
        function arraySome(array, predicate) {
          var index = -1, length = array == null ? 0 : array.length;
          while (++index < length) {
            if (predicate(array[index], index, array)) {
              return true;
            }
          }
          return false;
        }
        var asciiSize = baseProperty("length");
        function asciiToArray(string) {
          return string.split("");
        }
        function asciiWords(string) {
          return string.match(reAsciiWord) || [];
        }
        function baseFindKey(collection, predicate, eachFunc) {
          var result;
          eachFunc(collection, function(value, key, collection2) {
            if (predicate(value, key, collection2)) {
              result = key;
              return false;
            }
          });
          return result;
        }
        function baseFindIndex(array, predicate, fromIndex, fromRight) {
          var length = array.length, index = fromIndex + (fromRight ? 1 : -1);
          while (fromRight ? index-- : ++index < length) {
            if (predicate(array[index], index, array)) {
              return index;
            }
          }
          return -1;
        }
        function baseIndexOf(array, value, fromIndex) {
          return value === value ? strictIndexOf(array, value, fromIndex) : baseFindIndex(array, baseIsNaN, fromIndex);
        }
        function baseIndexOfWith(array, value, fromIndex, comparator) {
          var index = fromIndex - 1, length = array.length;
          while (++index < length) {
            if (comparator(array[index], value)) {
              return index;
            }
          }
          return -1;
        }
        function baseIsNaN(value) {
          return value !== value;
        }
        function baseMean(array, iteratee) {
          var length = array == null ? 0 : array.length;
          return length ? baseSum(array, iteratee) / length : NAN;
        }
        function baseProperty(key) {
          return function(object) {
            return object == null ? undefined2 : object[key];
          };
        }
        function basePropertyOf(object) {
          return function(key) {
            return object == null ? undefined2 : object[key];
          };
        }
        function baseReduce(collection, iteratee, accumulator, initAccum, eachFunc) {
          eachFunc(collection, function(value, index, collection2) {
            accumulator = initAccum ? (initAccum = false, value) : iteratee(accumulator, value, index, collection2);
          });
          return accumulator;
        }
        function baseSortBy(array, comparer) {
          var length = array.length;
          array.sort(comparer);
          while (length--) {
            array[length] = array[length].value;
          }
          return array;
        }
        function baseSum(array, iteratee) {
          var result, index = -1, length = array.length;
          while (++index < length) {
            var current = iteratee(array[index]);
            if (current !== undefined2) {
              result = result === undefined2 ? current : result + current;
            }
          }
          return result;
        }
        function baseTimes(n, iteratee) {
          var index = -1, result = Array(n);
          while (++index < n) {
            result[index] = iteratee(index);
          }
          return result;
        }
        function baseToPairs(object, props) {
          return arrayMap(props, function(key) {
            return [key, object[key]];
          });
        }
        function baseTrim(string) {
          return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
        }
        function baseUnary(func) {
          return function(value) {
            return func(value);
          };
        }
        function baseValues(object, props) {
          return arrayMap(props, function(key) {
            return object[key];
          });
        }
        function cacheHas(cache, key) {
          return cache.has(key);
        }
        function charsStartIndex(strSymbols, chrSymbols) {
          var index = -1, length = strSymbols.length;
          while (++index < length && baseIndexOf(chrSymbols, strSymbols[index], 0) > -1) {
          }
          return index;
        }
        function charsEndIndex(strSymbols, chrSymbols) {
          var index = strSymbols.length;
          while (index-- && baseIndexOf(chrSymbols, strSymbols[index], 0) > -1) {
          }
          return index;
        }
        function countHolders(array, placeholder) {
          var length = array.length, result = 0;
          while (length--) {
            if (array[length] === placeholder) {
              ++result;
            }
          }
          return result;
        }
        var deburrLetter = basePropertyOf(deburredLetters);
        var escapeHtmlChar = basePropertyOf(htmlEscapes);
        function escapeStringChar(chr) {
          return "\\" + stringEscapes[chr];
        }
        function getValue(object, key) {
          return object == null ? undefined2 : object[key];
        }
        function hasUnicode(string) {
          return reHasUnicode.test(string);
        }
        function hasUnicodeWord(string) {
          return reHasUnicodeWord.test(string);
        }
        function iteratorToArray(iterator) {
          var data, result = [];
          while (!(data = iterator.next()).done) {
            result.push(data.value);
          }
          return result;
        }
        function mapToArray(map2) {
          var index = -1, result = Array(map2.size);
          map2.forEach(function(value, key) {
            result[++index] = [key, value];
          });
          return result;
        }
        function overArg(func, transform) {
          return function(arg) {
            return func(transform(arg));
          };
        }
        function replaceHolders(array, placeholder) {
          var index = -1, length = array.length, resIndex = 0, result = [];
          while (++index < length) {
            var value = array[index];
            if (value === placeholder || value === PLACEHOLDER) {
              array[index] = PLACEHOLDER;
              result[resIndex++] = index;
            }
          }
          return result;
        }
        function setToArray(set2) {
          var index = -1, result = Array(set2.size);
          set2.forEach(function(value) {
            result[++index] = value;
          });
          return result;
        }
        function setToPairs(set2) {
          var index = -1, result = Array(set2.size);
          set2.forEach(function(value) {
            result[++index] = [value, value];
          });
          return result;
        }
        function strictIndexOf(array, value, fromIndex) {
          var index = fromIndex - 1, length = array.length;
          while (++index < length) {
            if (array[index] === value) {
              return index;
            }
          }
          return -1;
        }
        function strictLastIndexOf(array, value, fromIndex) {
          var index = fromIndex + 1;
          while (index--) {
            if (array[index] === value) {
              return index;
            }
          }
          return index;
        }
        function stringSize(string) {
          return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
        }
        function stringToArray(string) {
          return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
        }
        function trimmedEndIndex(string) {
          var index = string.length;
          while (index-- && reWhitespace.test(string.charAt(index))) {
          }
          return index;
        }
        var unescapeHtmlChar = basePropertyOf(htmlUnescapes);
        function unicodeSize(string) {
          var result = reUnicode.lastIndex = 0;
          while (reUnicode.test(string)) {
            ++result;
          }
          return result;
        }
        function unicodeToArray(string) {
          return string.match(reUnicode) || [];
        }
        function unicodeWords(string) {
          return string.match(reUnicodeWord) || [];
        }
        var runInContext = function runInContext2(context) {
          context = context == null ? root : _.defaults(root.Object(), context, _.pick(root, contextProps));
          var Array2 = context.Array, Date2 = context.Date, Error2 = context.Error, Function2 = context.Function, Math2 = context.Math, Object2 = context.Object, RegExp2 = context.RegExp, String2 = context.String, TypeError2 = context.TypeError;
          var arrayProto = Array2.prototype, funcProto = Function2.prototype, objectProto = Object2.prototype;
          var coreJsData = context["__core-js_shared__"];
          var funcToString = funcProto.toString;
          var hasOwnProperty = objectProto.hasOwnProperty;
          var idCounter = 0;
          var maskSrcKey = function() {
            var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
            return uid ? "Symbol(src)_1." + uid : "";
          }();
          var nativeObjectToString = objectProto.toString;
          var objectCtorString = funcToString.call(Object2);
          var oldDash = root._;
          var reIsNative = RegExp2(
            "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
          );
          var Buffer2 = moduleExports ? context.Buffer : undefined2, Symbol2 = context.Symbol, Uint8Array2 = context.Uint8Array, allocUnsafe = Buffer2 ? Buffer2.allocUnsafe : undefined2, getPrototype = overArg(Object2.getPrototypeOf, Object2), objectCreate = Object2.create, propertyIsEnumerable = objectProto.propertyIsEnumerable, splice = arrayProto.splice, spreadableSymbol = Symbol2 ? Symbol2.isConcatSpreadable : undefined2, symIterator = Symbol2 ? Symbol2.iterator : undefined2, symToStringTag = Symbol2 ? Symbol2.toStringTag : undefined2;
          var defineProperty = function() {
            try {
              var func = getNative(Object2, "defineProperty");
              func({}, "", {});
              return func;
            } catch (e) {
            }
          }();
          var ctxClearTimeout = context.clearTimeout !== root.clearTimeout && context.clearTimeout, ctxNow = Date2 && Date2.now !== root.Date.now && Date2.now, ctxSetTimeout = context.setTimeout !== root.setTimeout && context.setTimeout;
          var nativeCeil = Math2.ceil, nativeFloor = Math2.floor, nativeGetSymbols = Object2.getOwnPropertySymbols, nativeIsBuffer = Buffer2 ? Buffer2.isBuffer : undefined2, nativeIsFinite = context.isFinite, nativeJoin = arrayProto.join, nativeKeys = overArg(Object2.keys, Object2), nativeMax = Math2.max, nativeMin = Math2.min, nativeNow = Date2.now, nativeParseInt = context.parseInt, nativeRandom = Math2.random, nativeReverse = arrayProto.reverse;
          var DataView = getNative(context, "DataView"), Map2 = getNative(context, "Map"), Promise2 = getNative(context, "Promise"), Set2 = getNative(context, "Set"), WeakMap = getNative(context, "WeakMap"), nativeCreate = getNative(Object2, "create");
          var metaMap = WeakMap && new WeakMap();
          var realNames = {};
          var dataViewCtorString = toSource(DataView), mapCtorString = toSource(Map2), promiseCtorString = toSource(Promise2), setCtorString = toSource(Set2), weakMapCtorString = toSource(WeakMap);
          var symbolProto = Symbol2 ? Symbol2.prototype : undefined2, symbolValueOf = symbolProto ? symbolProto.valueOf : undefined2, symbolToString = symbolProto ? symbolProto.toString : undefined2;
          function lodash(value) {
            if (isObjectLike(value) && !isArray(value) && !(value instanceof LazyWrapper)) {
              if (value instanceof LodashWrapper) {
                return value;
              }
              if (hasOwnProperty.call(value, "__wrapped__")) {
                return wrapperClone(value);
              }
            }
            return new LodashWrapper(value);
          }
          var baseCreate = /* @__PURE__ */ function() {
            function object() {
            }
            return function(proto) {
              if (!isObject3(proto)) {
                return {};
              }
              if (objectCreate) {
                return objectCreate(proto);
              }
              object.prototype = proto;
              var result2 = new object();
              object.prototype = undefined2;
              return result2;
            };
          }();
          function baseLodash() {
          }
          function LodashWrapper(value, chainAll) {
            this.__wrapped__ = value;
            this.__actions__ = [];
            this.__chain__ = !!chainAll;
            this.__index__ = 0;
            this.__values__ = undefined2;
          }
          lodash.templateSettings = {
            /**
             * Used to detect `data` property values to be HTML-escaped.
             *
             * @memberOf _.templateSettings
             * @type {RegExp}
             */
            "escape": reEscape,
            /**
             * Used to detect code to be evaluated.
             *
             * @memberOf _.templateSettings
             * @type {RegExp}
             */
            "evaluate": reEvaluate,
            /**
             * Used to detect `data` property values to inject.
             *
             * @memberOf _.templateSettings
             * @type {RegExp}
             */
            "interpolate": reInterpolate,
            /**
             * Used to reference the data object in the template text.
             *
             * @memberOf _.templateSettings
             * @type {string}
             */
            "variable": "",
            /**
             * Used to import variables into the compiled template.
             *
             * @memberOf _.templateSettings
             * @type {Object}
             */
            "imports": {
              /**
               * A reference to the `lodash` function.
               *
               * @memberOf _.templateSettings.imports
               * @type {Function}
               */
              "_": lodash
            }
          };
          lodash.prototype = baseLodash.prototype;
          lodash.prototype.constructor = lodash;
          LodashWrapper.prototype = baseCreate(baseLodash.prototype);
          LodashWrapper.prototype.constructor = LodashWrapper;
          function LazyWrapper(value) {
            this.__wrapped__ = value;
            this.__actions__ = [];
            this.__dir__ = 1;
            this.__filtered__ = false;
            this.__iteratees__ = [];
            this.__takeCount__ = MAX_ARRAY_LENGTH;
            this.__views__ = [];
          }
          function lazyClone() {
            var result2 = new LazyWrapper(this.__wrapped__);
            result2.__actions__ = copyArray(this.__actions__);
            result2.__dir__ = this.__dir__;
            result2.__filtered__ = this.__filtered__;
            result2.__iteratees__ = copyArray(this.__iteratees__);
            result2.__takeCount__ = this.__takeCount__;
            result2.__views__ = copyArray(this.__views__);
            return result2;
          }
          function lazyReverse() {
            if (this.__filtered__) {
              var result2 = new LazyWrapper(this);
              result2.__dir__ = -1;
              result2.__filtered__ = true;
            } else {
              result2 = this.clone();
              result2.__dir__ *= -1;
            }
            return result2;
          }
          function lazyValue() {
            var array = this.__wrapped__.value(), dir = this.__dir__, isArr = isArray(array), isRight = dir < 0, arrLength = isArr ? array.length : 0, view = getView(0, arrLength, this.__views__), start = view.start, end = view.end, length = end - start, index = isRight ? end : start - 1, iteratees = this.__iteratees__, iterLength = iteratees.length, resIndex = 0, takeCount = nativeMin(length, this.__takeCount__);
            if (!isArr || !isRight && arrLength == length && takeCount == length) {
              return baseWrapperValue(array, this.__actions__);
            }
            var result2 = [];
            outer:
              while (length-- && resIndex < takeCount) {
                index += dir;
                var iterIndex = -1, value = array[index];
                while (++iterIndex < iterLength) {
                  var data = iteratees[iterIndex], iteratee2 = data.iteratee, type2 = data.type, computed = iteratee2(value);
                  if (type2 == LAZY_MAP_FLAG) {
                    value = computed;
                  } else if (!computed) {
                    if (type2 == LAZY_FILTER_FLAG) {
                      continue outer;
                    } else {
                      break outer;
                    }
                  }
                }
                result2[resIndex++] = value;
              }
            return result2;
          }
          LazyWrapper.prototype = baseCreate(baseLodash.prototype);
          LazyWrapper.prototype.constructor = LazyWrapper;
          function Hash(entries) {
            var index = -1, length = entries == null ? 0 : entries.length;
            this.clear();
            while (++index < length) {
              var entry = entries[index];
              this.set(entry[0], entry[1]);
            }
          }
          function hashClear() {
            this.__data__ = nativeCreate ? nativeCreate(null) : {};
            this.size = 0;
          }
          function hashDelete(key) {
            var result2 = this.has(key) && delete this.__data__[key];
            this.size -= result2 ? 1 : 0;
            return result2;
          }
          function hashGet(key) {
            var data = this.__data__;
            if (nativeCreate) {
              var result2 = data[key];
              return result2 === HASH_UNDEFINED ? undefined2 : result2;
            }
            return hasOwnProperty.call(data, key) ? data[key] : undefined2;
          }
          function hashHas(key) {
            var data = this.__data__;
            return nativeCreate ? data[key] !== undefined2 : hasOwnProperty.call(data, key);
          }
          function hashSet(key, value) {
            var data = this.__data__;
            this.size += this.has(key) ? 0 : 1;
            data[key] = nativeCreate && value === undefined2 ? HASH_UNDEFINED : value;
            return this;
          }
          Hash.prototype.clear = hashClear;
          Hash.prototype["delete"] = hashDelete;
          Hash.prototype.get = hashGet;
          Hash.prototype.has = hashHas;
          Hash.prototype.set = hashSet;
          function ListCache(entries) {
            var index = -1, length = entries == null ? 0 : entries.length;
            this.clear();
            while (++index < length) {
              var entry = entries[index];
              this.set(entry[0], entry[1]);
            }
          }
          function listCacheClear() {
            this.__data__ = [];
            this.size = 0;
          }
          function listCacheDelete(key) {
            var data = this.__data__, index = assocIndexOf(data, key);
            if (index < 0) {
              return false;
            }
            var lastIndex = data.length - 1;
            if (index == lastIndex) {
              data.pop();
            } else {
              splice.call(data, index, 1);
            }
            --this.size;
            return true;
          }
          function listCacheGet(key) {
            var data = this.__data__, index = assocIndexOf(data, key);
            return index < 0 ? undefined2 : data[index][1];
          }
          function listCacheHas(key) {
            return assocIndexOf(this.__data__, key) > -1;
          }
          function listCacheSet(key, value) {
            var data = this.__data__, index = assocIndexOf(data, key);
            if (index < 0) {
              ++this.size;
              data.push([key, value]);
            } else {
              data[index][1] = value;
            }
            return this;
          }
          ListCache.prototype.clear = listCacheClear;
          ListCache.prototype["delete"] = listCacheDelete;
          ListCache.prototype.get = listCacheGet;
          ListCache.prototype.has = listCacheHas;
          ListCache.prototype.set = listCacheSet;
          function MapCache(entries) {
            var index = -1, length = entries == null ? 0 : entries.length;
            this.clear();
            while (++index < length) {
              var entry = entries[index];
              this.set(entry[0], entry[1]);
            }
          }
          function mapCacheClear() {
            this.size = 0;
            this.__data__ = {
              "hash": new Hash(),
              "map": new (Map2 || ListCache)(),
              "string": new Hash()
            };
          }
          function mapCacheDelete(key) {
            var result2 = getMapData(this, key)["delete"](key);
            this.size -= result2 ? 1 : 0;
            return result2;
          }
          function mapCacheGet(key) {
            return getMapData(this, key).get(key);
          }
          function mapCacheHas(key) {
            return getMapData(this, key).has(key);
          }
          function mapCacheSet(key, value) {
            var data = getMapData(this, key), size2 = data.size;
            data.set(key, value);
            this.size += data.size == size2 ? 0 : 1;
            return this;
          }
          MapCache.prototype.clear = mapCacheClear;
          MapCache.prototype["delete"] = mapCacheDelete;
          MapCache.prototype.get = mapCacheGet;
          MapCache.prototype.has = mapCacheHas;
          MapCache.prototype.set = mapCacheSet;
          function SetCache(values3) {
            var index = -1, length = values3 == null ? 0 : values3.length;
            this.__data__ = new MapCache();
            while (++index < length) {
              this.add(values3[index]);
            }
          }
          function setCacheAdd(value) {
            this.__data__.set(value, HASH_UNDEFINED);
            return this;
          }
          function setCacheHas(value) {
            return this.__data__.has(value);
          }
          SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
          SetCache.prototype.has = setCacheHas;
          function Stack(entries) {
            var data = this.__data__ = new ListCache(entries);
            this.size = data.size;
          }
          function stackClear() {
            this.__data__ = new ListCache();
            this.size = 0;
          }
          function stackDelete(key) {
            var data = this.__data__, result2 = data["delete"](key);
            this.size = data.size;
            return result2;
          }
          function stackGet(key) {
            return this.__data__.get(key);
          }
          function stackHas(key) {
            return this.__data__.has(key);
          }
          function stackSet(key, value) {
            var data = this.__data__;
            if (data instanceof ListCache) {
              var pairs2 = data.__data__;
              if (!Map2 || pairs2.length < LARGE_ARRAY_SIZE - 1) {
                pairs2.push([key, value]);
                this.size = ++data.size;
                return this;
              }
              data = this.__data__ = new MapCache(pairs2);
            }
            data.set(key, value);
            this.size = data.size;
            return this;
          }
          Stack.prototype.clear = stackClear;
          Stack.prototype["delete"] = stackDelete;
          Stack.prototype.get = stackGet;
          Stack.prototype.has = stackHas;
          Stack.prototype.set = stackSet;
          function arrayLikeKeys(value, inherited) {
            var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result2 = skipIndexes ? baseTimes(value.length, String2) : [], length = result2.length;
            for (var key in value) {
              if ((inherited || hasOwnProperty.call(value, key)) && !(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
              (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
              isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
              isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
              isIndex(key, length)))) {
                result2.push(key);
              }
            }
            return result2;
          }
          function arraySample(array) {
            var length = array.length;
            return length ? array[baseRandom(0, length - 1)] : undefined2;
          }
          function arraySampleSize(array, n) {
            return shuffleSelf(copyArray(array), baseClamp(n, 0, array.length));
          }
          function arrayShuffle(array) {
            return shuffleSelf(copyArray(array));
          }
          function assignMergeValue(object, key, value) {
            if (value !== undefined2 && !eq(object[key], value) || value === undefined2 && !(key in object)) {
              baseAssignValue(object, key, value);
            }
          }
          function assignValue(object, key, value) {
            var objValue = object[key];
            if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) || value === undefined2 && !(key in object)) {
              baseAssignValue(object, key, value);
            }
          }
          function assocIndexOf(array, key) {
            var length = array.length;
            while (length--) {
              if (eq(array[length][0], key)) {
                return length;
              }
            }
            return -1;
          }
          function baseAggregator(collection, setter, iteratee2, accumulator) {
            baseEach(collection, function(value, key, collection2) {
              setter(accumulator, value, iteratee2(value), collection2);
            });
            return accumulator;
          }
          function baseAssign(object, source) {
            return object && copyObject(source, keys(source), object);
          }
          function baseAssignIn(object, source) {
            return object && copyObject(source, keysIn(source), object);
          }
          function baseAssignValue(object, key, value) {
            if (key == "__proto__" && defineProperty) {
              defineProperty(object, key, {
                "configurable": true,
                "enumerable": true,
                "value": value,
                "writable": true
              });
            } else {
              object[key] = value;
            }
          }
          function baseAt(object, paths) {
            var index = -1, length = paths.length, result2 = Array2(length), skip = object == null;
            while (++index < length) {
              result2[index] = skip ? undefined2 : get2(object, paths[index]);
            }
            return result2;
          }
          function baseClamp(number, lower, upper) {
            if (number === number) {
              if (upper !== undefined2) {
                number = number <= upper ? number : upper;
              }
              if (lower !== undefined2) {
                number = number >= lower ? number : lower;
              }
            }
            return number;
          }
          function baseClone(value, bitmask, customizer, key, object, stack) {
            var result2, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
            if (customizer) {
              result2 = object ? customizer(value, key, object, stack) : customizer(value);
            }
            if (result2 !== undefined2) {
              return result2;
            }
            if (!isObject3(value)) {
              return value;
            }
            var isArr = isArray(value);
            if (isArr) {
              result2 = initCloneArray(value);
              if (!isDeep) {
                return copyArray(value, result2);
              }
            } else {
              var tag = getTag(value), isFunc = tag == funcTag || tag == genTag;
              if (isBuffer(value)) {
                return cloneBuffer(value, isDeep);
              }
              if (tag == objectTag || tag == argsTag || isFunc && !object) {
                result2 = isFlat || isFunc ? {} : initCloneObject(value);
                if (!isDeep) {
                  return isFlat ? copySymbolsIn(value, baseAssignIn(result2, value)) : copySymbols(value, baseAssign(result2, value));
                }
              } else {
                if (!cloneableTags[tag]) {
                  return object ? value : {};
                }
                result2 = initCloneByTag(value, tag, isDeep);
              }
            }
            stack || (stack = new Stack());
            var stacked = stack.get(value);
            if (stacked) {
              return stacked;
            }
            stack.set(value, result2);
            if (isSet(value)) {
              value.forEach(function(subValue) {
                result2.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
              });
            } else if (isMap(value)) {
              value.forEach(function(subValue, key2) {
                result2.set(key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
              });
            }
            var keysFunc = isFull ? isFlat ? getAllKeysIn : getAllKeys : isFlat ? keysIn : keys;
            var props = isArr ? undefined2 : keysFunc(value);
            arrayEach(props || value, function(subValue, key2) {
              if (props) {
                key2 = subValue;
                subValue = value[key2];
              }
              assignValue(result2, key2, baseClone(subValue, bitmask, customizer, key2, value, stack));
            });
            return result2;
          }
          function baseConforms(source) {
            var props = keys(source);
            return function(object) {
              return baseConformsTo(object, source, props);
            };
          }
          function baseConformsTo(object, source, props) {
            var length = props.length;
            if (object == null) {
              return !length;
            }
            object = Object2(object);
            while (length--) {
              var key = props[length], predicate = source[key], value = object[key];
              if (value === undefined2 && !(key in object) || !predicate(value)) {
                return false;
              }
            }
            return true;
          }
          function baseDelay(func, wait, args) {
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            return setTimeout2(function() {
              func.apply(undefined2, args);
            }, wait);
          }
          function baseDifference(array, values3, iteratee2, comparator) {
            var index = -1, includes2 = arrayIncludes, isCommon = true, length = array.length, result2 = [], valuesLength = values3.length;
            if (!length) {
              return result2;
            }
            if (iteratee2) {
              values3 = arrayMap(values3, baseUnary(iteratee2));
            }
            if (comparator) {
              includes2 = arrayIncludesWith;
              isCommon = false;
            } else if (values3.length >= LARGE_ARRAY_SIZE) {
              includes2 = cacheHas;
              isCommon = false;
              values3 = new SetCache(values3);
            }
            outer:
              while (++index < length) {
                var value = array[index], computed = iteratee2 == null ? value : iteratee2(value);
                value = comparator || value !== 0 ? value : 0;
                if (isCommon && computed === computed) {
                  var valuesIndex = valuesLength;
                  while (valuesIndex--) {
                    if (values3[valuesIndex] === computed) {
                      continue outer;
                    }
                  }
                  result2.push(value);
                } else if (!includes2(values3, computed, comparator)) {
                  result2.push(value);
                }
              }
            return result2;
          }
          var baseEach = createBaseEach(baseForOwn);
          var baseEachRight = createBaseEach(baseForOwnRight, true);
          function baseEvery(collection, predicate) {
            var result2 = true;
            baseEach(collection, function(value, index, collection2) {
              result2 = !!predicate(value, index, collection2);
              return result2;
            });
            return result2;
          }
          function baseExtremum(array, iteratee2, comparator) {
            var index = -1, length = array.length;
            while (++index < length) {
              var value = array[index], current = iteratee2(value);
              if (current != null && (computed === undefined2 ? current === current && !isSymbol(current) : comparator(current, computed))) {
                var computed = current, result2 = value;
              }
            }
            return result2;
          }
          function baseFill(array, value, start, end) {
            var length = array.length;
            start = toInteger(start);
            if (start < 0) {
              start = -start > length ? 0 : length + start;
            }
            end = end === undefined2 || end > length ? length : toInteger(end);
            if (end < 0) {
              end += length;
            }
            end = start > end ? 0 : toLength(end);
            while (start < end) {
              array[start++] = value;
            }
            return array;
          }
          function baseFilter(collection, predicate) {
            var result2 = [];
            baseEach(collection, function(value, index, collection2) {
              if (predicate(value, index, collection2)) {
                result2.push(value);
              }
            });
            return result2;
          }
          function baseFlatten(array, depth, predicate, isStrict, result2) {
            var index = -1, length = array.length;
            predicate || (predicate = isFlattenable);
            result2 || (result2 = []);
            while (++index < length) {
              var value = array[index];
              if (depth > 0 && predicate(value)) {
                if (depth > 1) {
                  baseFlatten(value, depth - 1, predicate, isStrict, result2);
                } else {
                  arrayPush(result2, value);
                }
              } else if (!isStrict) {
                result2[result2.length] = value;
              }
            }
            return result2;
          }
          var baseFor = createBaseFor();
          var baseForRight = createBaseFor(true);
          function baseForOwn(object, iteratee2) {
            return object && baseFor(object, iteratee2, keys);
          }
          function baseForOwnRight(object, iteratee2) {
            return object && baseForRight(object, iteratee2, keys);
          }
          function baseFunctions(object, props) {
            return arrayFilter(props, function(key) {
              return isFunction(object[key]);
            });
          }
          function baseGet(object, path) {
            path = castPath(path, object);
            var index = 0, length = path.length;
            while (object != null && index < length) {
              object = object[toKey(path[index++])];
            }
            return index && index == length ? object : undefined2;
          }
          function baseGetAllKeys(object, keysFunc, symbolsFunc) {
            var result2 = keysFunc(object);
            return isArray(object) ? result2 : arrayPush(result2, symbolsFunc(object));
          }
          function baseGetTag(value) {
            if (value == null) {
              return value === undefined2 ? undefinedTag : nullTag;
            }
            return symToStringTag && symToStringTag in Object2(value) ? getRawTag(value) : objectToString(value);
          }
          function baseGt(value, other) {
            return value > other;
          }
          function baseHas(object, key) {
            return object != null && hasOwnProperty.call(object, key);
          }
          function baseHasIn(object, key) {
            return object != null && key in Object2(object);
          }
          function baseInRange(number, start, end) {
            return number >= nativeMin(start, end) && number < nativeMax(start, end);
          }
          function baseIntersection(arrays, iteratee2, comparator) {
            var includes2 = comparator ? arrayIncludesWith : arrayIncludes, length = arrays[0].length, othLength = arrays.length, othIndex = othLength, caches = Array2(othLength), maxLength = Infinity, result2 = [];
            while (othIndex--) {
              var array = arrays[othIndex];
              if (othIndex && iteratee2) {
                array = arrayMap(array, baseUnary(iteratee2));
              }
              maxLength = nativeMin(array.length, maxLength);
              caches[othIndex] = !comparator && (iteratee2 || length >= 120 && array.length >= 120) ? new SetCache(othIndex && array) : undefined2;
            }
            array = arrays[0];
            var index = -1, seen = caches[0];
            outer:
              while (++index < length && result2.length < maxLength) {
                var value = array[index], computed = iteratee2 ? iteratee2(value) : value;
                value = comparator || value !== 0 ? value : 0;
                if (!(seen ? cacheHas(seen, computed) : includes2(result2, computed, comparator))) {
                  othIndex = othLength;
                  while (--othIndex) {
                    var cache = caches[othIndex];
                    if (!(cache ? cacheHas(cache, computed) : includes2(arrays[othIndex], computed, comparator))) {
                      continue outer;
                    }
                  }
                  if (seen) {
                    seen.push(computed);
                  }
                  result2.push(value);
                }
              }
            return result2;
          }
          function baseInverter(object, setter, iteratee2, accumulator) {
            baseForOwn(object, function(value, key, object2) {
              setter(accumulator, iteratee2(value), key, object2);
            });
            return accumulator;
          }
          function baseInvoke(object, path, args) {
            path = castPath(path, object);
            object = parent(object, path);
            var func = object == null ? object : object[toKey(last(path))];
            return func == null ? undefined2 : apply(func, object, args);
          }
          function baseIsArguments(value) {
            return isObjectLike(value) && baseGetTag(value) == argsTag;
          }
          function baseIsArrayBuffer(value) {
            return isObjectLike(value) && baseGetTag(value) == arrayBufferTag;
          }
          function baseIsDate(value) {
            return isObjectLike(value) && baseGetTag(value) == dateTag;
          }
          function baseIsEqual(value, other, bitmask, customizer, stack) {
            if (value === other) {
              return true;
            }
            if (value == null || other == null || !isObjectLike(value) && !isObjectLike(other)) {
              return value !== value && other !== other;
            }
            return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
          }
          function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
            var objIsArr = isArray(object), othIsArr = isArray(other), objTag = objIsArr ? arrayTag : getTag(object), othTag = othIsArr ? arrayTag : getTag(other);
            objTag = objTag == argsTag ? objectTag : objTag;
            othTag = othTag == argsTag ? objectTag : othTag;
            var objIsObj = objTag == objectTag, othIsObj = othTag == objectTag, isSameTag = objTag == othTag;
            if (isSameTag && isBuffer(object)) {
              if (!isBuffer(other)) {
                return false;
              }
              objIsArr = true;
              objIsObj = false;
            }
            if (isSameTag && !objIsObj) {
              stack || (stack = new Stack());
              return objIsArr || isTypedArray(object) ? equalArrays(object, other, bitmask, customizer, equalFunc, stack) : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
            }
            if (!(bitmask & COMPARE_PARTIAL_FLAG)) {
              var objIsWrapped = objIsObj && hasOwnProperty.call(object, "__wrapped__"), othIsWrapped = othIsObj && hasOwnProperty.call(other, "__wrapped__");
              if (objIsWrapped || othIsWrapped) {
                var objUnwrapped = objIsWrapped ? object.value() : object, othUnwrapped = othIsWrapped ? other.value() : other;
                stack || (stack = new Stack());
                return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
              }
            }
            if (!isSameTag) {
              return false;
            }
            stack || (stack = new Stack());
            return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
          }
          function baseIsMap(value) {
            return isObjectLike(value) && getTag(value) == mapTag;
          }
          function baseIsMatch(object, source, matchData, customizer) {
            var index = matchData.length, length = index, noCustomizer = !customizer;
            if (object == null) {
              return !length;
            }
            object = Object2(object);
            while (index--) {
              var data = matchData[index];
              if (noCustomizer && data[2] ? data[1] !== object[data[0]] : !(data[0] in object)) {
                return false;
              }
            }
            while (++index < length) {
              data = matchData[index];
              var key = data[0], objValue = object[key], srcValue = data[1];
              if (noCustomizer && data[2]) {
                if (objValue === undefined2 && !(key in object)) {
                  return false;
                }
              } else {
                var stack = new Stack();
                if (customizer) {
                  var result2 = customizer(objValue, srcValue, key, object, source, stack);
                }
                if (!(result2 === undefined2 ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG, customizer, stack) : result2)) {
                  return false;
                }
              }
            }
            return true;
          }
          function baseIsNative(value) {
            if (!isObject3(value) || isMasked(value)) {
              return false;
            }
            var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
            return pattern.test(toSource(value));
          }
          function baseIsRegExp(value) {
            return isObjectLike(value) && baseGetTag(value) == regexpTag;
          }
          function baseIsSet(value) {
            return isObjectLike(value) && getTag(value) == setTag;
          }
          function baseIsTypedArray(value) {
            return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
          }
          function baseIteratee(value) {
            if (typeof value == "function") {
              return value;
            }
            if (value == null) {
              return identity3;
            }
            if (typeof value == "object") {
              return isArray(value) ? baseMatchesProperty(value[0], value[1]) : baseMatches(value);
            }
            return property(value);
          }
          function baseKeys(object) {
            if (!isPrototype(object)) {
              return nativeKeys(object);
            }
            var result2 = [];
            for (var key in Object2(object)) {
              if (hasOwnProperty.call(object, key) && key != "constructor") {
                result2.push(key);
              }
            }
            return result2;
          }
          function baseKeysIn(object) {
            if (!isObject3(object)) {
              return nativeKeysIn(object);
            }
            var isProto = isPrototype(object), result2 = [];
            for (var key in object) {
              if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
                result2.push(key);
              }
            }
            return result2;
          }
          function baseLt(value, other) {
            return value < other;
          }
          function baseMap(collection, iteratee2) {
            var index = -1, result2 = isArrayLike(collection) ? Array2(collection.length) : [];
            baseEach(collection, function(value, key, collection2) {
              result2[++index] = iteratee2(value, key, collection2);
            });
            return result2;
          }
          function baseMatches(source) {
            var matchData = getMatchData(source);
            if (matchData.length == 1 && matchData[0][2]) {
              return matchesStrictComparable(matchData[0][0], matchData[0][1]);
            }
            return function(object) {
              return object === source || baseIsMatch(object, source, matchData);
            };
          }
          function baseMatchesProperty(path, srcValue) {
            if (isKey(path) && isStrictComparable(srcValue)) {
              return matchesStrictComparable(toKey(path), srcValue);
            }
            return function(object) {
              var objValue = get2(object, path);
              return objValue === undefined2 && objValue === srcValue ? hasIn(object, path) : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
            };
          }
          function baseMerge(object, source, srcIndex, customizer, stack) {
            if (object === source) {
              return;
            }
            baseFor(source, function(srcValue, key) {
              stack || (stack = new Stack());
              if (isObject3(srcValue)) {
                baseMergeDeep(object, source, key, srcIndex, baseMerge, customizer, stack);
              } else {
                var newValue = customizer ? customizer(safeGet(object, key), srcValue, key + "", object, source, stack) : undefined2;
                if (newValue === undefined2) {
                  newValue = srcValue;
                }
                assignMergeValue(object, key, newValue);
              }
            }, keysIn);
          }
          function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
            var objValue = safeGet(object, key), srcValue = safeGet(source, key), stacked = stack.get(srcValue);
            if (stacked) {
              assignMergeValue(object, key, stacked);
              return;
            }
            var newValue = customizer ? customizer(objValue, srcValue, key + "", object, source, stack) : undefined2;
            var isCommon = newValue === undefined2;
            if (isCommon) {
              var isArr = isArray(srcValue), isBuff = !isArr && isBuffer(srcValue), isTyped = !isArr && !isBuff && isTypedArray(srcValue);
              newValue = srcValue;
              if (isArr || isBuff || isTyped) {
                if (isArray(objValue)) {
                  newValue = objValue;
                } else if (isArrayLikeObject(objValue)) {
                  newValue = copyArray(objValue);
                } else if (isBuff) {
                  isCommon = false;
                  newValue = cloneBuffer(srcValue, true);
                } else if (isTyped) {
                  isCommon = false;
                  newValue = cloneTypedArray(srcValue, true);
                } else {
                  newValue = [];
                }
              } else if (isPlainObject2(srcValue) || isArguments(srcValue)) {
                newValue = objValue;
                if (isArguments(objValue)) {
                  newValue = toPlainObject(objValue);
                } else if (!isObject3(objValue) || isFunction(objValue)) {
                  newValue = initCloneObject(srcValue);
                }
              } else {
                isCommon = false;
              }
            }
            if (isCommon) {
              stack.set(srcValue, newValue);
              mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
              stack["delete"](srcValue);
            }
            assignMergeValue(object, key, newValue);
          }
          function baseNth(array, n) {
            var length = array.length;
            if (!length) {
              return;
            }
            n += n < 0 ? length : 0;
            return isIndex(n, length) ? array[n] : undefined2;
          }
          function baseOrderBy(collection, iteratees, orders) {
            if (iteratees.length) {
              iteratees = arrayMap(iteratees, function(iteratee2) {
                if (isArray(iteratee2)) {
                  return function(value) {
                    return baseGet(value, iteratee2.length === 1 ? iteratee2[0] : iteratee2);
                  };
                }
                return iteratee2;
              });
            } else {
              iteratees = [identity3];
            }
            var index = -1;
            iteratees = arrayMap(iteratees, baseUnary(getIteratee()));
            var result2 = baseMap(collection, function(value, key, collection2) {
              var criteria = arrayMap(iteratees, function(iteratee2) {
                return iteratee2(value);
              });
              return { "criteria": criteria, "index": ++index, "value": value };
            });
            return baseSortBy(result2, function(object, other) {
              return compareMultiple(object, other, orders);
            });
          }
          function basePick(object, paths) {
            return basePickBy(object, paths, function(value, path) {
              return hasIn(object, path);
            });
          }
          function basePickBy(object, paths, predicate) {
            var index = -1, length = paths.length, result2 = {};
            while (++index < length) {
              var path = paths[index], value = baseGet(object, path);
              if (predicate(value, path)) {
                baseSet(result2, castPath(path, object), value);
              }
            }
            return result2;
          }
          function basePropertyDeep(path) {
            return function(object) {
              return baseGet(object, path);
            };
          }
          function basePullAll(array, values3, iteratee2, comparator) {
            var indexOf2 = comparator ? baseIndexOfWith : baseIndexOf, index = -1, length = values3.length, seen = array;
            if (array === values3) {
              values3 = copyArray(values3);
            }
            if (iteratee2) {
              seen = arrayMap(array, baseUnary(iteratee2));
            }
            while (++index < length) {
              var fromIndex = 0, value = values3[index], computed = iteratee2 ? iteratee2(value) : value;
              while ((fromIndex = indexOf2(seen, computed, fromIndex, comparator)) > -1) {
                if (seen !== array) {
                  splice.call(seen, fromIndex, 1);
                }
                splice.call(array, fromIndex, 1);
              }
            }
            return array;
          }
          function basePullAt(array, indexes) {
            var length = array ? indexes.length : 0, lastIndex = length - 1;
            while (length--) {
              var index = indexes[length];
              if (length == lastIndex || index !== previous) {
                var previous = index;
                if (isIndex(index)) {
                  splice.call(array, index, 1);
                } else {
                  baseUnset(array, index);
                }
              }
            }
            return array;
          }
          function baseRandom(lower, upper) {
            return lower + nativeFloor(nativeRandom() * (upper - lower + 1));
          }
          function baseRange(start, end, step, fromRight) {
            var index = -1, length = nativeMax(nativeCeil((end - start) / (step || 1)), 0), result2 = Array2(length);
            while (length--) {
              result2[fromRight ? length : ++index] = start;
              start += step;
            }
            return result2;
          }
          function baseRepeat(string, n) {
            var result2 = "";
            if (!string || n < 1 || n > MAX_SAFE_INTEGER) {
              return result2;
            }
            do {
              if (n % 2) {
                result2 += string;
              }
              n = nativeFloor(n / 2);
              if (n) {
                string += string;
              }
            } while (n);
            return result2;
          }
          function baseRest(func, start) {
            return setToString(overRest(func, start, identity3), func + "");
          }
          function baseSample(collection) {
            return arraySample(values2(collection));
          }
          function baseSampleSize(collection, n) {
            var array = values2(collection);
            return shuffleSelf(array, baseClamp(n, 0, array.length));
          }
          function baseSet(object, path, value, customizer) {
            if (!isObject3(object)) {
              return object;
            }
            path = castPath(path, object);
            var index = -1, length = path.length, lastIndex = length - 1, nested = object;
            while (nested != null && ++index < length) {
              var key = toKey(path[index]), newValue = value;
              if (key === "__proto__" || key === "constructor" || key === "prototype") {
                return object;
              }
              if (index != lastIndex) {
                var objValue = nested[key];
                newValue = customizer ? customizer(objValue, key, nested) : undefined2;
                if (newValue === undefined2) {
                  newValue = isObject3(objValue) ? objValue : isIndex(path[index + 1]) ? [] : {};
                }
              }
              assignValue(nested, key, newValue);
              nested = nested[key];
            }
            return object;
          }
          var baseSetData = !metaMap ? identity3 : function(func, data) {
            metaMap.set(func, data);
            return func;
          };
          var baseSetToString = !defineProperty ? identity3 : function(func, string) {
            return defineProperty(func, "toString", {
              "configurable": true,
              "enumerable": false,
              "value": constant(string),
              "writable": true
            });
          };
          function baseShuffle(collection) {
            return shuffleSelf(values2(collection));
          }
          function baseSlice(array, start, end) {
            var index = -1, length = array.length;
            if (start < 0) {
              start = -start > length ? 0 : length + start;
            }
            end = end > length ? length : end;
            if (end < 0) {
              end += length;
            }
            length = start > end ? 0 : end - start >>> 0;
            start >>>= 0;
            var result2 = Array2(length);
            while (++index < length) {
              result2[index] = array[index + start];
            }
            return result2;
          }
          function baseSome(collection, predicate) {
            var result2;
            baseEach(collection, function(value, index, collection2) {
              result2 = predicate(value, index, collection2);
              return !result2;
            });
            return !!result2;
          }
          function baseSortedIndex(array, value, retHighest) {
            var low = 0, high = array == null ? low : array.length;
            if (typeof value == "number" && value === value && high <= HALF_MAX_ARRAY_LENGTH) {
              while (low < high) {
                var mid = low + high >>> 1, computed = array[mid];
                if (computed !== null && !isSymbol(computed) && (retHighest ? computed <= value : computed < value)) {
                  low = mid + 1;
                } else {
                  high = mid;
                }
              }
              return high;
            }
            return baseSortedIndexBy(array, value, identity3, retHighest);
          }
          function baseSortedIndexBy(array, value, iteratee2, retHighest) {
            var low = 0, high = array == null ? 0 : array.length;
            if (high === 0) {
              return 0;
            }
            value = iteratee2(value);
            var valIsNaN = value !== value, valIsNull = value === null, valIsSymbol = isSymbol(value), valIsUndefined = value === undefined2;
            while (low < high) {
              var mid = nativeFloor((low + high) / 2), computed = iteratee2(array[mid]), othIsDefined = computed !== undefined2, othIsNull = computed === null, othIsReflexive = computed === computed, othIsSymbol = isSymbol(computed);
              if (valIsNaN) {
                var setLow = retHighest || othIsReflexive;
              } else if (valIsUndefined) {
                setLow = othIsReflexive && (retHighest || othIsDefined);
              } else if (valIsNull) {
                setLow = othIsReflexive && othIsDefined && (retHighest || !othIsNull);
              } else if (valIsSymbol) {
                setLow = othIsReflexive && othIsDefined && !othIsNull && (retHighest || !othIsSymbol);
              } else if (othIsNull || othIsSymbol) {
                setLow = false;
              } else {
                setLow = retHighest ? computed <= value : computed < value;
              }
              if (setLow) {
                low = mid + 1;
              } else {
                high = mid;
              }
            }
            return nativeMin(high, MAX_ARRAY_INDEX);
          }
          function baseSortedUniq(array, iteratee2) {
            var index = -1, length = array.length, resIndex = 0, result2 = [];
            while (++index < length) {
              var value = array[index], computed = iteratee2 ? iteratee2(value) : value;
              if (!index || !eq(computed, seen)) {
                var seen = computed;
                result2[resIndex++] = value === 0 ? 0 : value;
              }
            }
            return result2;
          }
          function baseToNumber(value) {
            if (typeof value == "number") {
              return value;
            }
            if (isSymbol(value)) {
              return NAN;
            }
            return +value;
          }
          function baseToString(value) {
            if (typeof value == "string") {
              return value;
            }
            if (isArray(value)) {
              return arrayMap(value, baseToString) + "";
            }
            if (isSymbol(value)) {
              return symbolToString ? symbolToString.call(value) : "";
            }
            var result2 = value + "";
            return result2 == "0" && 1 / value == -INFINITY ? "-0" : result2;
          }
          function baseUniq(array, iteratee2, comparator) {
            var index = -1, includes2 = arrayIncludes, length = array.length, isCommon = true, result2 = [], seen = result2;
            if (comparator) {
              isCommon = false;
              includes2 = arrayIncludesWith;
            } else if (length >= LARGE_ARRAY_SIZE) {
              var set3 = iteratee2 ? null : createSet(array);
              if (set3) {
                return setToArray(set3);
              }
              isCommon = false;
              includes2 = cacheHas;
              seen = new SetCache();
            } else {
              seen = iteratee2 ? [] : result2;
            }
            outer:
              while (++index < length) {
                var value = array[index], computed = iteratee2 ? iteratee2(value) : value;
                value = comparator || value !== 0 ? value : 0;
                if (isCommon && computed === computed) {
                  var seenIndex = seen.length;
                  while (seenIndex--) {
                    if (seen[seenIndex] === computed) {
                      continue outer;
                    }
                  }
                  if (iteratee2) {
                    seen.push(computed);
                  }
                  result2.push(value);
                } else if (!includes2(seen, computed, comparator)) {
                  if (seen !== result2) {
                    seen.push(computed);
                  }
                  result2.push(value);
                }
              }
            return result2;
          }
          function baseUnset(object, path) {
            path = castPath(path, object);
            object = parent(object, path);
            return object == null || delete object[toKey(last(path))];
          }
          function baseUpdate(object, path, updater, customizer) {
            return baseSet(object, path, updater(baseGet(object, path)), customizer);
          }
          function baseWhile(array, predicate, isDrop, fromRight) {
            var length = array.length, index = fromRight ? length : -1;
            while ((fromRight ? index-- : ++index < length) && predicate(array[index], index, array)) {
            }
            return isDrop ? baseSlice(array, fromRight ? 0 : index, fromRight ? index + 1 : length) : baseSlice(array, fromRight ? index + 1 : 0, fromRight ? length : index);
          }
          function baseWrapperValue(value, actions) {
            var result2 = value;
            if (result2 instanceof LazyWrapper) {
              result2 = result2.value();
            }
            return arrayReduce(actions, function(result3, action) {
              return action.func.apply(action.thisArg, arrayPush([result3], action.args));
            }, result2);
          }
          function baseXor(arrays, iteratee2, comparator) {
            var length = arrays.length;
            if (length < 2) {
              return length ? baseUniq(arrays[0]) : [];
            }
            var index = -1, result2 = Array2(length);
            while (++index < length) {
              var array = arrays[index], othIndex = -1;
              while (++othIndex < length) {
                if (othIndex != index) {
                  result2[index] = baseDifference(result2[index] || array, arrays[othIndex], iteratee2, comparator);
                }
              }
            }
            return baseUniq(baseFlatten(result2, 1), iteratee2, comparator);
          }
          function baseZipObject(props, values3, assignFunc) {
            var index = -1, length = props.length, valsLength = values3.length, result2 = {};
            while (++index < length) {
              var value = index < valsLength ? values3[index] : undefined2;
              assignFunc(result2, props[index], value);
            }
            return result2;
          }
          function castArrayLikeObject(value) {
            return isArrayLikeObject(value) ? value : [];
          }
          function castFunction(value) {
            return typeof value == "function" ? value : identity3;
          }
          function castPath(value, object) {
            if (isArray(value)) {
              return value;
            }
            return isKey(value, object) ? [value] : stringToPath(toString3(value));
          }
          var castRest = baseRest;
          function castSlice(array, start, end) {
            var length = array.length;
            end = end === undefined2 ? length : end;
            return !start && end >= length ? array : baseSlice(array, start, end);
          }
          var clearTimeout2 = ctxClearTimeout || function(id) {
            return root.clearTimeout(id);
          };
          function cloneBuffer(buffer, isDeep) {
            if (isDeep) {
              return buffer.slice();
            }
            var length = buffer.length, result2 = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
            buffer.copy(result2);
            return result2;
          }
          function cloneArrayBuffer(arrayBuffer) {
            var result2 = new arrayBuffer.constructor(arrayBuffer.byteLength);
            new Uint8Array2(result2).set(new Uint8Array2(arrayBuffer));
            return result2;
          }
          function cloneDataView(dataView, isDeep) {
            var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
            return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
          }
          function cloneRegExp(regexp) {
            var result2 = new regexp.constructor(regexp.source, reFlags.exec(regexp));
            result2.lastIndex = regexp.lastIndex;
            return result2;
          }
          function cloneSymbol(symbol) {
            return symbolValueOf ? Object2(symbolValueOf.call(symbol)) : {};
          }
          function cloneTypedArray(typedArray, isDeep) {
            var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
            return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
          }
          function compareAscending(value, other) {
            if (value !== other) {
              var valIsDefined = value !== undefined2, valIsNull = value === null, valIsReflexive = value === value, valIsSymbol = isSymbol(value);
              var othIsDefined = other !== undefined2, othIsNull = other === null, othIsReflexive = other === other, othIsSymbol = isSymbol(other);
              if (!othIsNull && !othIsSymbol && !valIsSymbol && value > other || valIsSymbol && othIsDefined && othIsReflexive && !othIsNull && !othIsSymbol || valIsNull && othIsDefined && othIsReflexive || !valIsDefined && othIsReflexive || !valIsReflexive) {
                return 1;
              }
              if (!valIsNull && !valIsSymbol && !othIsSymbol && value < other || othIsSymbol && valIsDefined && valIsReflexive && !valIsNull && !valIsSymbol || othIsNull && valIsDefined && valIsReflexive || !othIsDefined && valIsReflexive || !othIsReflexive) {
                return -1;
              }
            }
            return 0;
          }
          function compareMultiple(object, other, orders) {
            var index = -1, objCriteria = object.criteria, othCriteria = other.criteria, length = objCriteria.length, ordersLength = orders.length;
            while (++index < length) {
              var result2 = compareAscending(objCriteria[index], othCriteria[index]);
              if (result2) {
                if (index >= ordersLength) {
                  return result2;
                }
                var order = orders[index];
                return result2 * (order == "desc" ? -1 : 1);
              }
            }
            return object.index - other.index;
          }
          function composeArgs(args, partials, holders, isCurried) {
            var argsIndex = -1, argsLength = args.length, holdersLength = holders.length, leftIndex = -1, leftLength = partials.length, rangeLength = nativeMax(argsLength - holdersLength, 0), result2 = Array2(leftLength + rangeLength), isUncurried = !isCurried;
            while (++leftIndex < leftLength) {
              result2[leftIndex] = partials[leftIndex];
            }
            while (++argsIndex < holdersLength) {
              if (isUncurried || argsIndex < argsLength) {
                result2[holders[argsIndex]] = args[argsIndex];
              }
            }
            while (rangeLength--) {
              result2[leftIndex++] = args[argsIndex++];
            }
            return result2;
          }
          function composeArgsRight(args, partials, holders, isCurried) {
            var argsIndex = -1, argsLength = args.length, holdersIndex = -1, holdersLength = holders.length, rightIndex = -1, rightLength = partials.length, rangeLength = nativeMax(argsLength - holdersLength, 0), result2 = Array2(rangeLength + rightLength), isUncurried = !isCurried;
            while (++argsIndex < rangeLength) {
              result2[argsIndex] = args[argsIndex];
            }
            var offset = argsIndex;
            while (++rightIndex < rightLength) {
              result2[offset + rightIndex] = partials[rightIndex];
            }
            while (++holdersIndex < holdersLength) {
              if (isUncurried || argsIndex < argsLength) {
                result2[offset + holders[holdersIndex]] = args[argsIndex++];
              }
            }
            return result2;
          }
          function copyArray(source, array) {
            var index = -1, length = source.length;
            array || (array = Array2(length));
            while (++index < length) {
              array[index] = source[index];
            }
            return array;
          }
          function copyObject(source, props, object, customizer) {
            var isNew = !object;
            object || (object = {});
            var index = -1, length = props.length;
            while (++index < length) {
              var key = props[index];
              var newValue = customizer ? customizer(object[key], source[key], key, object, source) : undefined2;
              if (newValue === undefined2) {
                newValue = source[key];
              }
              if (isNew) {
                baseAssignValue(object, key, newValue);
              } else {
                assignValue(object, key, newValue);
              }
            }
            return object;
          }
          function copySymbols(source, object) {
            return copyObject(source, getSymbols(source), object);
          }
          function copySymbolsIn(source, object) {
            return copyObject(source, getSymbolsIn(source), object);
          }
          function createAggregator(setter, initializer) {
            return function(collection, iteratee2) {
              var func = isArray(collection) ? arrayAggregator : baseAggregator, accumulator = initializer ? initializer() : {};
              return func(collection, setter, getIteratee(iteratee2, 2), accumulator);
            };
          }
          function createAssigner(assigner) {
            return baseRest(function(object, sources) {
              var index = -1, length = sources.length, customizer = length > 1 ? sources[length - 1] : undefined2, guard = length > 2 ? sources[2] : undefined2;
              customizer = assigner.length > 3 && typeof customizer == "function" ? (length--, customizer) : undefined2;
              if (guard && isIterateeCall(sources[0], sources[1], guard)) {
                customizer = length < 3 ? undefined2 : customizer;
                length = 1;
              }
              object = Object2(object);
              while (++index < length) {
                var source = sources[index];
                if (source) {
                  assigner(object, source, index, customizer);
                }
              }
              return object;
            });
          }
          function createBaseEach(eachFunc, fromRight) {
            return function(collection, iteratee2) {
              if (collection == null) {
                return collection;
              }
              if (!isArrayLike(collection)) {
                return eachFunc(collection, iteratee2);
              }
              var length = collection.length, index = fromRight ? length : -1, iterable = Object2(collection);
              while (fromRight ? index-- : ++index < length) {
                if (iteratee2(iterable[index], index, iterable) === false) {
                  break;
                }
              }
              return collection;
            };
          }
          function createBaseFor(fromRight) {
            return function(object, iteratee2, keysFunc) {
              var index = -1, iterable = Object2(object), props = keysFunc(object), length = props.length;
              while (length--) {
                var key = props[fromRight ? length : ++index];
                if (iteratee2(iterable[key], key, iterable) === false) {
                  break;
                }
              }
              return object;
            };
          }
          function createBind(func, bitmask, thisArg) {
            var isBind = bitmask & WRAP_BIND_FLAG, Ctor = createCtor(func);
            function wrapper() {
              var fn = this && this !== root && this instanceof wrapper ? Ctor : func;
              return fn.apply(isBind ? thisArg : this, arguments);
            }
            return wrapper;
          }
          function createCaseFirst(methodName) {
            return function(string) {
              string = toString3(string);
              var strSymbols = hasUnicode(string) ? stringToArray(string) : undefined2;
              var chr = strSymbols ? strSymbols[0] : string.charAt(0);
              var trailing = strSymbols ? castSlice(strSymbols, 1).join("") : string.slice(1);
              return chr[methodName]() + trailing;
            };
          }
          function createCompounder(callback) {
            return function(string) {
              return arrayReduce(words(deburr(string).replace(reApos, "")), callback, "");
            };
          }
          function createCtor(Ctor) {
            return function() {
              var args = arguments;
              switch (args.length) {
                case 0:
                  return new Ctor();
                case 1:
                  return new Ctor(args[0]);
                case 2:
                  return new Ctor(args[0], args[1]);
                case 3:
                  return new Ctor(args[0], args[1], args[2]);
                case 4:
                  return new Ctor(args[0], args[1], args[2], args[3]);
                case 5:
                  return new Ctor(args[0], args[1], args[2], args[3], args[4]);
                case 6:
                  return new Ctor(args[0], args[1], args[2], args[3], args[4], args[5]);
                case 7:
                  return new Ctor(args[0], args[1], args[2], args[3], args[4], args[5], args[6]);
              }
              var thisBinding = baseCreate(Ctor.prototype), result2 = Ctor.apply(thisBinding, args);
              return isObject3(result2) ? result2 : thisBinding;
            };
          }
          function createCurry(func, bitmask, arity) {
            var Ctor = createCtor(func);
            function wrapper() {
              var length = arguments.length, args = Array2(length), index = length, placeholder = getHolder(wrapper);
              while (index--) {
                args[index] = arguments[index];
              }
              var holders = length < 3 && args[0] !== placeholder && args[length - 1] !== placeholder ? [] : replaceHolders(args, placeholder);
              length -= holders.length;
              if (length < arity) {
                return createRecurry(
                  func,
                  bitmask,
                  createHybrid,
                  wrapper.placeholder,
                  undefined2,
                  args,
                  holders,
                  undefined2,
                  undefined2,
                  arity - length
                );
              }
              var fn = this && this !== root && this instanceof wrapper ? Ctor : func;
              return apply(fn, this, args);
            }
            return wrapper;
          }
          function createFind(findIndexFunc) {
            return function(collection, predicate, fromIndex) {
              var iterable = Object2(collection);
              if (!isArrayLike(collection)) {
                var iteratee2 = getIteratee(predicate, 3);
                collection = keys(collection);
                predicate = function(key) {
                  return iteratee2(iterable[key], key, iterable);
                };
              }
              var index = findIndexFunc(collection, predicate, fromIndex);
              return index > -1 ? iterable[iteratee2 ? collection[index] : index] : undefined2;
            };
          }
          function createFlow(fromRight) {
            return flatRest(function(funcs) {
              var length = funcs.length, index = length, prereq = LodashWrapper.prototype.thru;
              if (fromRight) {
                funcs.reverse();
              }
              while (index--) {
                var func = funcs[index];
                if (typeof func != "function") {
                  throw new TypeError2(FUNC_ERROR_TEXT);
                }
                if (prereq && !wrapper && getFuncName(func) == "wrapper") {
                  var wrapper = new LodashWrapper([], true);
                }
              }
              index = wrapper ? index : length;
              while (++index < length) {
                func = funcs[index];
                var funcName = getFuncName(func), data = funcName == "wrapper" ? getData(func) : undefined2;
                if (data && isLaziable(data[0]) && data[1] == (WRAP_ARY_FLAG | WRAP_CURRY_FLAG | WRAP_PARTIAL_FLAG | WRAP_REARG_FLAG) && !data[4].length && data[9] == 1) {
                  wrapper = wrapper[getFuncName(data[0])].apply(wrapper, data[3]);
                } else {
                  wrapper = func.length == 1 && isLaziable(func) ? wrapper[funcName]() : wrapper.thru(func);
                }
              }
              return function() {
                var args = arguments, value = args[0];
                if (wrapper && args.length == 1 && isArray(value)) {
                  return wrapper.plant(value).value();
                }
                var index2 = 0, result2 = length ? funcs[index2].apply(this, args) : value;
                while (++index2 < length) {
                  result2 = funcs[index2].call(this, result2);
                }
                return result2;
              };
            });
          }
          function createHybrid(func, bitmask, thisArg, partials, holders, partialsRight, holdersRight, argPos, ary2, arity) {
            var isAry = bitmask & WRAP_ARY_FLAG, isBind = bitmask & WRAP_BIND_FLAG, isBindKey = bitmask & WRAP_BIND_KEY_FLAG, isCurried = bitmask & (WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG), isFlip = bitmask & WRAP_FLIP_FLAG, Ctor = isBindKey ? undefined2 : createCtor(func);
            function wrapper() {
              var length = arguments.length, args = Array2(length), index = length;
              while (index--) {
                args[index] = arguments[index];
              }
              if (isCurried) {
                var placeholder = getHolder(wrapper), holdersCount = countHolders(args, placeholder);
              }
              if (partials) {
                args = composeArgs(args, partials, holders, isCurried);
              }
              if (partialsRight) {
                args = composeArgsRight(args, partialsRight, holdersRight, isCurried);
              }
              length -= holdersCount;
              if (isCurried && length < arity) {
                var newHolders = replaceHolders(args, placeholder);
                return createRecurry(
                  func,
                  bitmask,
                  createHybrid,
                  wrapper.placeholder,
                  thisArg,
                  args,
                  newHolders,
                  argPos,
                  ary2,
                  arity - length
                );
              }
              var thisBinding = isBind ? thisArg : this, fn = isBindKey ? thisBinding[func] : func;
              length = args.length;
              if (argPos) {
                args = reorder(args, argPos);
              } else if (isFlip && length > 1) {
                args.reverse();
              }
              if (isAry && ary2 < length) {
                args.length = ary2;
              }
              if (this && this !== root && this instanceof wrapper) {
                fn = Ctor || createCtor(fn);
              }
              return fn.apply(thisBinding, args);
            }
            return wrapper;
          }
          function createInverter(setter, toIteratee) {
            return function(object, iteratee2) {
              return baseInverter(object, setter, toIteratee(iteratee2), {});
            };
          }
          function createMathOperation(operator, defaultValue) {
            return function(value, other) {
              var result2;
              if (value === undefined2 && other === undefined2) {
                return defaultValue;
              }
              if (value !== undefined2) {
                result2 = value;
              }
              if (other !== undefined2) {
                if (result2 === undefined2) {
                  return other;
                }
                if (typeof value == "string" || typeof other == "string") {
                  value = baseToString(value);
                  other = baseToString(other);
                } else {
                  value = baseToNumber(value);
                  other = baseToNumber(other);
                }
                result2 = operator(value, other);
              }
              return result2;
            };
          }
          function createOver(arrayFunc) {
            return flatRest(function(iteratees) {
              iteratees = arrayMap(iteratees, baseUnary(getIteratee()));
              return baseRest(function(args) {
                var thisArg = this;
                return arrayFunc(iteratees, function(iteratee2) {
                  return apply(iteratee2, thisArg, args);
                });
              });
            });
          }
          function createPadding(length, chars) {
            chars = chars === undefined2 ? " " : baseToString(chars);
            var charsLength = chars.length;
            if (charsLength < 2) {
              return charsLength ? baseRepeat(chars, length) : chars;
            }
            var result2 = baseRepeat(chars, nativeCeil(length / stringSize(chars)));
            return hasUnicode(chars) ? castSlice(stringToArray(result2), 0, length).join("") : result2.slice(0, length);
          }
          function createPartial(func, bitmask, thisArg, partials) {
            var isBind = bitmask & WRAP_BIND_FLAG, Ctor = createCtor(func);
            function wrapper() {
              var argsIndex = -1, argsLength = arguments.length, leftIndex = -1, leftLength = partials.length, args = Array2(leftLength + argsLength), fn = this && this !== root && this instanceof wrapper ? Ctor : func;
              while (++leftIndex < leftLength) {
                args[leftIndex] = partials[leftIndex];
              }
              while (argsLength--) {
                args[leftIndex++] = arguments[++argsIndex];
              }
              return apply(fn, isBind ? thisArg : this, args);
            }
            return wrapper;
          }
          function createRange(fromRight) {
            return function(start, end, step) {
              if (step && typeof step != "number" && isIterateeCall(start, end, step)) {
                end = step = undefined2;
              }
              start = toFinite(start);
              if (end === undefined2) {
                end = start;
                start = 0;
              } else {
                end = toFinite(end);
              }
              step = step === undefined2 ? start < end ? 1 : -1 : toFinite(step);
              return baseRange(start, end, step, fromRight);
            };
          }
          function createRelationalOperation(operator) {
            return function(value, other) {
              if (!(typeof value == "string" && typeof other == "string")) {
                value = toNumber(value);
                other = toNumber(other);
              }
              return operator(value, other);
            };
          }
          function createRecurry(func, bitmask, wrapFunc, placeholder, thisArg, partials, holders, argPos, ary2, arity) {
            var isCurry = bitmask & WRAP_CURRY_FLAG, newHolders = isCurry ? holders : undefined2, newHoldersRight = isCurry ? undefined2 : holders, newPartials = isCurry ? partials : undefined2, newPartialsRight = isCurry ? undefined2 : partials;
            bitmask |= isCurry ? WRAP_PARTIAL_FLAG : WRAP_PARTIAL_RIGHT_FLAG;
            bitmask &= ~(isCurry ? WRAP_PARTIAL_RIGHT_FLAG : WRAP_PARTIAL_FLAG);
            if (!(bitmask & WRAP_CURRY_BOUND_FLAG)) {
              bitmask &= ~(WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG);
            }
            var newData = [
              func,
              bitmask,
              thisArg,
              newPartials,
              newHolders,
              newPartialsRight,
              newHoldersRight,
              argPos,
              ary2,
              arity
            ];
            var result2 = wrapFunc.apply(undefined2, newData);
            if (isLaziable(func)) {
              setData(result2, newData);
            }
            result2.placeholder = placeholder;
            return setWrapToString(result2, func, bitmask);
          }
          function createRound(methodName) {
            var func = Math2[methodName];
            return function(number, precision) {
              number = toNumber(number);
              precision = precision == null ? 0 : nativeMin(toInteger(precision), 292);
              if (precision && nativeIsFinite(number)) {
                var pair = (toString3(number) + "e").split("e"), value = func(pair[0] + "e" + (+pair[1] + precision));
                pair = (toString3(value) + "e").split("e");
                return +(pair[0] + "e" + (+pair[1] - precision));
              }
              return func(number);
            };
          }
          var createSet = !(Set2 && 1 / setToArray(new Set2([, -0]))[1] == INFINITY) ? noop : function(values3) {
            return new Set2(values3);
          };
          function createToPairs(keysFunc) {
            return function(object) {
              var tag = getTag(object);
              if (tag == mapTag) {
                return mapToArray(object);
              }
              if (tag == setTag) {
                return setToPairs(object);
              }
              return baseToPairs(object, keysFunc(object));
            };
          }
          function createWrap(func, bitmask, thisArg, partials, holders, argPos, ary2, arity) {
            var isBindKey = bitmask & WRAP_BIND_KEY_FLAG;
            if (!isBindKey && typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            var length = partials ? partials.length : 0;
            if (!length) {
              bitmask &= ~(WRAP_PARTIAL_FLAG | WRAP_PARTIAL_RIGHT_FLAG);
              partials = holders = undefined2;
            }
            ary2 = ary2 === undefined2 ? ary2 : nativeMax(toInteger(ary2), 0);
            arity = arity === undefined2 ? arity : toInteger(arity);
            length -= holders ? holders.length : 0;
            if (bitmask & WRAP_PARTIAL_RIGHT_FLAG) {
              var partialsRight = partials, holdersRight = holders;
              partials = holders = undefined2;
            }
            var data = isBindKey ? undefined2 : getData(func);
            var newData = [
              func,
              bitmask,
              thisArg,
              partials,
              holders,
              partialsRight,
              holdersRight,
              argPos,
              ary2,
              arity
            ];
            if (data) {
              mergeData(newData, data);
            }
            func = newData[0];
            bitmask = newData[1];
            thisArg = newData[2];
            partials = newData[3];
            holders = newData[4];
            arity = newData[9] = newData[9] === undefined2 ? isBindKey ? 0 : func.length : nativeMax(newData[9] - length, 0);
            if (!arity && bitmask & (WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG)) {
              bitmask &= ~(WRAP_CURRY_FLAG | WRAP_CURRY_RIGHT_FLAG);
            }
            if (!bitmask || bitmask == WRAP_BIND_FLAG) {
              var result2 = createBind(func, bitmask, thisArg);
            } else if (bitmask == WRAP_CURRY_FLAG || bitmask == WRAP_CURRY_RIGHT_FLAG) {
              result2 = createCurry(func, bitmask, arity);
            } else if ((bitmask == WRAP_PARTIAL_FLAG || bitmask == (WRAP_BIND_FLAG | WRAP_PARTIAL_FLAG)) && !holders.length) {
              result2 = createPartial(func, bitmask, thisArg, partials);
            } else {
              result2 = createHybrid.apply(undefined2, newData);
            }
            var setter = data ? baseSetData : setData;
            return setWrapToString(setter(result2, newData), func, bitmask);
          }
          function customDefaultsAssignIn(objValue, srcValue, key, object) {
            if (objValue === undefined2 || eq(objValue, objectProto[key]) && !hasOwnProperty.call(object, key)) {
              return srcValue;
            }
            return objValue;
          }
          function customDefaultsMerge(objValue, srcValue, key, object, source, stack) {
            if (isObject3(objValue) && isObject3(srcValue)) {
              stack.set(srcValue, objValue);
              baseMerge(objValue, srcValue, undefined2, customDefaultsMerge, stack);
              stack["delete"](srcValue);
            }
            return objValue;
          }
          function customOmitClone(value) {
            return isPlainObject2(value) ? undefined2 : value;
          }
          function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
            var isPartial = bitmask & COMPARE_PARTIAL_FLAG, arrLength = array.length, othLength = other.length;
            if (arrLength != othLength && !(isPartial && othLength > arrLength)) {
              return false;
            }
            var arrStacked = stack.get(array);
            var othStacked = stack.get(other);
            if (arrStacked && othStacked) {
              return arrStacked == other && othStacked == array;
            }
            var index = -1, result2 = true, seen = bitmask & COMPARE_UNORDERED_FLAG ? new SetCache() : undefined2;
            stack.set(array, other);
            stack.set(other, array);
            while (++index < arrLength) {
              var arrValue = array[index], othValue = other[index];
              if (customizer) {
                var compared = isPartial ? customizer(othValue, arrValue, index, other, array, stack) : customizer(arrValue, othValue, index, array, other, stack);
              }
              if (compared !== undefined2) {
                if (compared) {
                  continue;
                }
                result2 = false;
                break;
              }
              if (seen) {
                if (!arraySome(other, function(othValue2, othIndex) {
                  if (!cacheHas(seen, othIndex) && (arrValue === othValue2 || equalFunc(arrValue, othValue2, bitmask, customizer, stack))) {
                    return seen.push(othIndex);
                  }
                })) {
                  result2 = false;
                  break;
                }
              } else if (!(arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
                result2 = false;
                break;
              }
            }
            stack["delete"](array);
            stack["delete"](other);
            return result2;
          }
          function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
            switch (tag) {
              case dataViewTag:
                if (object.byteLength != other.byteLength || object.byteOffset != other.byteOffset) {
                  return false;
                }
                object = object.buffer;
                other = other.buffer;
              case arrayBufferTag:
                if (object.byteLength != other.byteLength || !equalFunc(new Uint8Array2(object), new Uint8Array2(other))) {
                  return false;
                }
                return true;
              case boolTag:
              case dateTag:
              case numberTag:
                return eq(+object, +other);
              case errorTag:
                return object.name == other.name && object.message == other.message;
              case regexpTag:
              case stringTag:
                return object == other + "";
              case mapTag:
                var convert = mapToArray;
              case setTag:
                var isPartial = bitmask & COMPARE_PARTIAL_FLAG;
                convert || (convert = setToArray);
                if (object.size != other.size && !isPartial) {
                  return false;
                }
                var stacked = stack.get(object);
                if (stacked) {
                  return stacked == other;
                }
                bitmask |= COMPARE_UNORDERED_FLAG;
                stack.set(object, other);
                var result2 = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
                stack["delete"](object);
                return result2;
              case symbolTag:
                if (symbolValueOf) {
                  return symbolValueOf.call(object) == symbolValueOf.call(other);
                }
            }
            return false;
          }
          function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
            var isPartial = bitmask & COMPARE_PARTIAL_FLAG, objProps = getAllKeys(object), objLength = objProps.length, othProps = getAllKeys(other), othLength = othProps.length;
            if (objLength != othLength && !isPartial) {
              return false;
            }
            var index = objLength;
            while (index--) {
              var key = objProps[index];
              if (!(isPartial ? key in other : hasOwnProperty.call(other, key))) {
                return false;
              }
            }
            var objStacked = stack.get(object);
            var othStacked = stack.get(other);
            if (objStacked && othStacked) {
              return objStacked == other && othStacked == object;
            }
            var result2 = true;
            stack.set(object, other);
            stack.set(other, object);
            var skipCtor = isPartial;
            while (++index < objLength) {
              key = objProps[index];
              var objValue = object[key], othValue = other[key];
              if (customizer) {
                var compared = isPartial ? customizer(othValue, objValue, key, other, object, stack) : customizer(objValue, othValue, key, object, other, stack);
              }
              if (!(compared === undefined2 ? objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack) : compared)) {
                result2 = false;
                break;
              }
              skipCtor || (skipCtor = key == "constructor");
            }
            if (result2 && !skipCtor) {
              var objCtor = object.constructor, othCtor = other.constructor;
              if (objCtor != othCtor && ("constructor" in object && "constructor" in other) && !(typeof objCtor == "function" && objCtor instanceof objCtor && typeof othCtor == "function" && othCtor instanceof othCtor)) {
                result2 = false;
              }
            }
            stack["delete"](object);
            stack["delete"](other);
            return result2;
          }
          function flatRest(func) {
            return setToString(overRest(func, undefined2, flatten2), func + "");
          }
          function getAllKeys(object) {
            return baseGetAllKeys(object, keys, getSymbols);
          }
          function getAllKeysIn(object) {
            return baseGetAllKeys(object, keysIn, getSymbolsIn);
          }
          var getData = !metaMap ? noop : function(func) {
            return metaMap.get(func);
          };
          function getFuncName(func) {
            var result2 = func.name + "", array = realNames[result2], length = hasOwnProperty.call(realNames, result2) ? array.length : 0;
            while (length--) {
              var data = array[length], otherFunc = data.func;
              if (otherFunc == null || otherFunc == func) {
                return data.name;
              }
            }
            return result2;
          }
          function getHolder(func) {
            var object = hasOwnProperty.call(lodash, "placeholder") ? lodash : func;
            return object.placeholder;
          }
          function getIteratee() {
            var result2 = lodash.iteratee || iteratee;
            result2 = result2 === iteratee ? baseIteratee : result2;
            return arguments.length ? result2(arguments[0], arguments[1]) : result2;
          }
          function getMapData(map3, key) {
            var data = map3.__data__;
            return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
          }
          function getMatchData(object) {
            var result2 = keys(object), length = result2.length;
            while (length--) {
              var key = result2[length], value = object[key];
              result2[length] = [key, value, isStrictComparable(value)];
            }
            return result2;
          }
          function getNative(object, key) {
            var value = getValue(object, key);
            return baseIsNative(value) ? value : undefined2;
          }
          function getRawTag(value) {
            var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
            try {
              value[symToStringTag] = undefined2;
              var unmasked = true;
            } catch (e) {
            }
            var result2 = nativeObjectToString.call(value);
            if (unmasked) {
              if (isOwn) {
                value[symToStringTag] = tag;
              } else {
                delete value[symToStringTag];
              }
            }
            return result2;
          }
          var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
            if (object == null) {
              return [];
            }
            object = Object2(object);
            return arrayFilter(nativeGetSymbols(object), function(symbol) {
              return propertyIsEnumerable.call(object, symbol);
            });
          };
          var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
            var result2 = [];
            while (object) {
              arrayPush(result2, getSymbols(object));
              object = getPrototype(object);
            }
            return result2;
          };
          var getTag = baseGetTag;
          if (DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag || Map2 && getTag(new Map2()) != mapTag || Promise2 && getTag(Promise2.resolve()) != promiseTag || Set2 && getTag(new Set2()) != setTag || WeakMap && getTag(new WeakMap()) != weakMapTag) {
            getTag = function(value) {
              var result2 = baseGetTag(value), Ctor = result2 == objectTag ? value.constructor : undefined2, ctorString = Ctor ? toSource(Ctor) : "";
              if (ctorString) {
                switch (ctorString) {
                  case dataViewCtorString:
                    return dataViewTag;
                  case mapCtorString:
                    return mapTag;
                  case promiseCtorString:
                    return promiseTag;
                  case setCtorString:
                    return setTag;
                  case weakMapCtorString:
                    return weakMapTag;
                }
              }
              return result2;
            };
          }
          function getView(start, end, transforms) {
            var index = -1, length = transforms.length;
            while (++index < length) {
              var data = transforms[index], size2 = data.size;
              switch (data.type) {
                case "drop":
                  start += size2;
                  break;
                case "dropRight":
                  end -= size2;
                  break;
                case "take":
                  end = nativeMin(end, start + size2);
                  break;
                case "takeRight":
                  start = nativeMax(start, end - size2);
                  break;
              }
            }
            return { "start": start, "end": end };
          }
          function getWrapDetails(source) {
            var match = source.match(reWrapDetails);
            return match ? match[1].split(reSplitDetails) : [];
          }
          function hasPath(object, path, hasFunc) {
            path = castPath(path, object);
            var index = -1, length = path.length, result2 = false;
            while (++index < length) {
              var key = toKey(path[index]);
              if (!(result2 = object != null && hasFunc(object, key))) {
                break;
              }
              object = object[key];
            }
            if (result2 || ++index != length) {
              return result2;
            }
            length = object == null ? 0 : object.length;
            return !!length && isLength(length) && isIndex(key, length) && (isArray(object) || isArguments(object));
          }
          function initCloneArray(array) {
            var length = array.length, result2 = new array.constructor(length);
            if (length && typeof array[0] == "string" && hasOwnProperty.call(array, "index")) {
              result2.index = array.index;
              result2.input = array.input;
            }
            return result2;
          }
          function initCloneObject(object) {
            return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
          }
          function initCloneByTag(object, tag, isDeep) {
            var Ctor = object.constructor;
            switch (tag) {
              case arrayBufferTag:
                return cloneArrayBuffer(object);
              case boolTag:
              case dateTag:
                return new Ctor(+object);
              case dataViewTag:
                return cloneDataView(object, isDeep);
              case float32Tag:
              case float64Tag:
              case int8Tag:
              case int16Tag:
              case int32Tag:
              case uint8Tag:
              case uint8ClampedTag:
              case uint16Tag:
              case uint32Tag:
                return cloneTypedArray(object, isDeep);
              case mapTag:
                return new Ctor();
              case numberTag:
              case stringTag:
                return new Ctor(object);
              case regexpTag:
                return cloneRegExp(object);
              case setTag:
                return new Ctor();
              case symbolTag:
                return cloneSymbol(object);
            }
          }
          function insertWrapDetails(source, details) {
            var length = details.length;
            if (!length) {
              return source;
            }
            var lastIndex = length - 1;
            details[lastIndex] = (length > 1 ? "& " : "") + details[lastIndex];
            details = details.join(length > 2 ? ", " : " ");
            return source.replace(reWrapComment, "{\n/* [wrapped with " + details + "] */\n");
          }
          function isFlattenable(value) {
            return isArray(value) || isArguments(value) || !!(spreadableSymbol && value && value[spreadableSymbol]);
          }
          function isIndex(value, length) {
            var type2 = typeof value;
            length = length == null ? MAX_SAFE_INTEGER : length;
            return !!length && (type2 == "number" || type2 != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
          }
          function isIterateeCall(value, index, object) {
            if (!isObject3(object)) {
              return false;
            }
            var type2 = typeof index;
            if (type2 == "number" ? isArrayLike(object) && isIndex(index, object.length) : type2 == "string" && index in object) {
              return eq(object[index], value);
            }
            return false;
          }
          function isKey(value, object) {
            if (isArray(value)) {
              return false;
            }
            var type2 = typeof value;
            if (type2 == "number" || type2 == "symbol" || type2 == "boolean" || value == null || isSymbol(value)) {
              return true;
            }
            return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object2(object);
          }
          function isKeyable(value) {
            var type2 = typeof value;
            return type2 == "string" || type2 == "number" || type2 == "symbol" || type2 == "boolean" ? value !== "__proto__" : value === null;
          }
          function isLaziable(func) {
            var funcName = getFuncName(func), other = lodash[funcName];
            if (typeof other != "function" || !(funcName in LazyWrapper.prototype)) {
              return false;
            }
            if (func === other) {
              return true;
            }
            var data = getData(other);
            return !!data && func === data[0];
          }
          function isMasked(func) {
            return !!maskSrcKey && maskSrcKey in func;
          }
          var isMaskable = coreJsData ? isFunction : stubFalse;
          function isPrototype(value) {
            var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto;
            return value === proto;
          }
          function isStrictComparable(value) {
            return value === value && !isObject3(value);
          }
          function matchesStrictComparable(key, srcValue) {
            return function(object) {
              if (object == null) {
                return false;
              }
              return object[key] === srcValue && (srcValue !== undefined2 || key in Object2(object));
            };
          }
          function memoizeCapped(func) {
            var result2 = memoize(func, function(key) {
              if (cache.size === MAX_MEMOIZE_SIZE) {
                cache.clear();
              }
              return key;
            });
            var cache = result2.cache;
            return result2;
          }
          function mergeData(data, source) {
            var bitmask = data[1], srcBitmask = source[1], newBitmask = bitmask | srcBitmask, isCommon = newBitmask < (WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG | WRAP_ARY_FLAG);
            var isCombo = srcBitmask == WRAP_ARY_FLAG && bitmask == WRAP_CURRY_FLAG || srcBitmask == WRAP_ARY_FLAG && bitmask == WRAP_REARG_FLAG && data[7].length <= source[8] || srcBitmask == (WRAP_ARY_FLAG | WRAP_REARG_FLAG) && source[7].length <= source[8] && bitmask == WRAP_CURRY_FLAG;
            if (!(isCommon || isCombo)) {
              return data;
            }
            if (srcBitmask & WRAP_BIND_FLAG) {
              data[2] = source[2];
              newBitmask |= bitmask & WRAP_BIND_FLAG ? 0 : WRAP_CURRY_BOUND_FLAG;
            }
            var value = source[3];
            if (value) {
              var partials = data[3];
              data[3] = partials ? composeArgs(partials, value, source[4]) : value;
              data[4] = partials ? replaceHolders(data[3], PLACEHOLDER) : source[4];
            }
            value = source[5];
            if (value) {
              partials = data[5];
              data[5] = partials ? composeArgsRight(partials, value, source[6]) : value;
              data[6] = partials ? replaceHolders(data[5], PLACEHOLDER) : source[6];
            }
            value = source[7];
            if (value) {
              data[7] = value;
            }
            if (srcBitmask & WRAP_ARY_FLAG) {
              data[8] = data[8] == null ? source[8] : nativeMin(data[8], source[8]);
            }
            if (data[9] == null) {
              data[9] = source[9];
            }
            data[0] = source[0];
            data[1] = newBitmask;
            return data;
          }
          function nativeKeysIn(object) {
            var result2 = [];
            if (object != null) {
              for (var key in Object2(object)) {
                result2.push(key);
              }
            }
            return result2;
          }
          function objectToString(value) {
            return nativeObjectToString.call(value);
          }
          function overRest(func, start, transform2) {
            start = nativeMax(start === undefined2 ? func.length - 1 : start, 0);
            return function() {
              var args = arguments, index = -1, length = nativeMax(args.length - start, 0), array = Array2(length);
              while (++index < length) {
                array[index] = args[start + index];
              }
              index = -1;
              var otherArgs = Array2(start + 1);
              while (++index < start) {
                otherArgs[index] = args[index];
              }
              otherArgs[start] = transform2(array);
              return apply(func, this, otherArgs);
            };
          }
          function parent(object, path) {
            return path.length < 2 ? object : baseGet(object, baseSlice(path, 0, -1));
          }
          function reorder(array, indexes) {
            var arrLength = array.length, length = nativeMin(indexes.length, arrLength), oldArray = copyArray(array);
            while (length--) {
              var index = indexes[length];
              array[length] = isIndex(index, arrLength) ? oldArray[index] : undefined2;
            }
            return array;
          }
          function safeGet(object, key) {
            if (key === "constructor" && typeof object[key] === "function") {
              return;
            }
            if (key == "__proto__") {
              return;
            }
            return object[key];
          }
          var setData = shortOut(baseSetData);
          var setTimeout2 = ctxSetTimeout || function(func, wait) {
            return root.setTimeout(func, wait);
          };
          var setToString = shortOut(baseSetToString);
          function setWrapToString(wrapper, reference, bitmask) {
            var source = reference + "";
            return setToString(wrapper, insertWrapDetails(source, updateWrapDetails(getWrapDetails(source), bitmask)));
          }
          function shortOut(func) {
            var count = 0, lastCalled = 0;
            return function() {
              var stamp = nativeNow(), remaining = HOT_SPAN - (stamp - lastCalled);
              lastCalled = stamp;
              if (remaining > 0) {
                if (++count >= HOT_COUNT) {
                  return arguments[0];
                }
              } else {
                count = 0;
              }
              return func.apply(undefined2, arguments);
            };
          }
          function shuffleSelf(array, size2) {
            var index = -1, length = array.length, lastIndex = length - 1;
            size2 = size2 === undefined2 ? length : size2;
            while (++index < size2) {
              var rand = baseRandom(index, lastIndex), value = array[rand];
              array[rand] = array[index];
              array[index] = value;
            }
            array.length = size2;
            return array;
          }
          var stringToPath = memoizeCapped(function(string) {
            var result2 = [];
            if (string.charCodeAt(0) === 46) {
              result2.push("");
            }
            string.replace(rePropName, function(match, number, quote, subString) {
              result2.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
            });
            return result2;
          });
          function toKey(value) {
            if (typeof value == "string" || isSymbol(value)) {
              return value;
            }
            var result2 = value + "";
            return result2 == "0" && 1 / value == -INFINITY ? "-0" : result2;
          }
          function toSource(func) {
            if (func != null) {
              try {
                return funcToString.call(func);
              } catch (e) {
              }
              try {
                return func + "";
              } catch (e) {
              }
            }
            return "";
          }
          function updateWrapDetails(details, bitmask) {
            arrayEach(wrapFlags, function(pair) {
              var value = "_." + pair[0];
              if (bitmask & pair[1] && !arrayIncludes(details, value)) {
                details.push(value);
              }
            });
            return details.sort();
          }
          function wrapperClone(wrapper) {
            if (wrapper instanceof LazyWrapper) {
              return wrapper.clone();
            }
            var result2 = new LodashWrapper(wrapper.__wrapped__, wrapper.__chain__);
            result2.__actions__ = copyArray(wrapper.__actions__);
            result2.__index__ = wrapper.__index__;
            result2.__values__ = wrapper.__values__;
            return result2;
          }
          function chunk(array, size2, guard) {
            if (guard ? isIterateeCall(array, size2, guard) : size2 === undefined2) {
              size2 = 1;
            } else {
              size2 = nativeMax(toInteger(size2), 0);
            }
            var length = array == null ? 0 : array.length;
            if (!length || size2 < 1) {
              return [];
            }
            var index = 0, resIndex = 0, result2 = Array2(nativeCeil(length / size2));
            while (index < length) {
              result2[resIndex++] = baseSlice(array, index, index += size2);
            }
            return result2;
          }
          function compact(array) {
            var index = -1, length = array == null ? 0 : array.length, resIndex = 0, result2 = [];
            while (++index < length) {
              var value = array[index];
              if (value) {
                result2[resIndex++] = value;
              }
            }
            return result2;
          }
          function concat2() {
            var length = arguments.length;
            if (!length) {
              return [];
            }
            var args = Array2(length - 1), array = arguments[0], index = length;
            while (index--) {
              args[index - 1] = arguments[index];
            }
            return arrayPush(isArray(array) ? copyArray(array) : [array], baseFlatten(args, 1));
          }
          var difference = baseRest(function(array, values3) {
            return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values3, 1, isArrayLikeObject, true)) : [];
          });
          var differenceBy = baseRest(function(array, values3) {
            var iteratee2 = last(values3);
            if (isArrayLikeObject(iteratee2)) {
              iteratee2 = undefined2;
            }
            return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values3, 1, isArrayLikeObject, true), getIteratee(iteratee2, 2)) : [];
          });
          var differenceWith = baseRest(function(array, values3) {
            var comparator = last(values3);
            if (isArrayLikeObject(comparator)) {
              comparator = undefined2;
            }
            return isArrayLikeObject(array) ? baseDifference(array, baseFlatten(values3, 1, isArrayLikeObject, true), undefined2, comparator) : [];
          });
          function drop(array, n, guard) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            n = guard || n === undefined2 ? 1 : toInteger(n);
            return baseSlice(array, n < 0 ? 0 : n, length);
          }
          function dropRight(array, n, guard) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            n = guard || n === undefined2 ? 1 : toInteger(n);
            n = length - n;
            return baseSlice(array, 0, n < 0 ? 0 : n);
          }
          function dropRightWhile(array, predicate) {
            return array && array.length ? baseWhile(array, getIteratee(predicate, 3), true, true) : [];
          }
          function dropWhile(array, predicate) {
            return array && array.length ? baseWhile(array, getIteratee(predicate, 3), true) : [];
          }
          function fill(array, value, start, end) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            if (start && typeof start != "number" && isIterateeCall(array, value, start)) {
              start = 0;
              end = length;
            }
            return baseFill(array, value, start, end);
          }
          function findIndex(array, predicate, fromIndex) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return -1;
            }
            var index = fromIndex == null ? 0 : toInteger(fromIndex);
            if (index < 0) {
              index = nativeMax(length + index, 0);
            }
            return baseFindIndex(array, getIteratee(predicate, 3), index);
          }
          function findLastIndex2(array, predicate, fromIndex) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return -1;
            }
            var index = length - 1;
            if (fromIndex !== undefined2) {
              index = toInteger(fromIndex);
              index = fromIndex < 0 ? nativeMax(length + index, 0) : nativeMin(index, length - 1);
            }
            return baseFindIndex(array, getIteratee(predicate, 3), index, true);
          }
          function flatten2(array) {
            var length = array == null ? 0 : array.length;
            return length ? baseFlatten(array, 1) : [];
          }
          function flattenDeep(array) {
            var length = array == null ? 0 : array.length;
            return length ? baseFlatten(array, INFINITY) : [];
          }
          function flattenDepth(array, depth) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            depth = depth === undefined2 ? 1 : toInteger(depth);
            return baseFlatten(array, depth);
          }
          function fromPairs(pairs2) {
            var index = -1, length = pairs2 == null ? 0 : pairs2.length, result2 = {};
            while (++index < length) {
              var pair = pairs2[index];
              result2[pair[0]] = pair[1];
            }
            return result2;
          }
          function head(array) {
            return array && array.length ? array[0] : undefined2;
          }
          function indexOf(array, value, fromIndex) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return -1;
            }
            var index = fromIndex == null ? 0 : toInteger(fromIndex);
            if (index < 0) {
              index = nativeMax(length + index, 0);
            }
            return baseIndexOf(array, value, index);
          }
          function initial(array) {
            var length = array == null ? 0 : array.length;
            return length ? baseSlice(array, 0, -1) : [];
          }
          var intersection = baseRest(function(arrays) {
            var mapped = arrayMap(arrays, castArrayLikeObject);
            return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped) : [];
          });
          var intersectionBy = baseRest(function(arrays) {
            var iteratee2 = last(arrays), mapped = arrayMap(arrays, castArrayLikeObject);
            if (iteratee2 === last(mapped)) {
              iteratee2 = undefined2;
            } else {
              mapped.pop();
            }
            return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped, getIteratee(iteratee2, 2)) : [];
          });
          var intersectionWith = baseRest(function(arrays) {
            var comparator = last(arrays), mapped = arrayMap(arrays, castArrayLikeObject);
            comparator = typeof comparator == "function" ? comparator : undefined2;
            if (comparator) {
              mapped.pop();
            }
            return mapped.length && mapped[0] === arrays[0] ? baseIntersection(mapped, undefined2, comparator) : [];
          });
          function join(array, separator2) {
            return array == null ? "" : nativeJoin.call(array, separator2);
          }
          function last(array) {
            var length = array == null ? 0 : array.length;
            return length ? array[length - 1] : undefined2;
          }
          function lastIndexOf(array, value, fromIndex) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return -1;
            }
            var index = length;
            if (fromIndex !== undefined2) {
              index = toInteger(fromIndex);
              index = index < 0 ? nativeMax(length + index, 0) : nativeMin(index, length - 1);
            }
            return value === value ? strictLastIndexOf(array, value, index) : baseFindIndex(array, baseIsNaN, index, true);
          }
          function nth(array, n) {
            return array && array.length ? baseNth(array, toInteger(n)) : undefined2;
          }
          var pull3 = baseRest(pullAll);
          function pullAll(array, values3) {
            return array && array.length && values3 && values3.length ? basePullAll(array, values3) : array;
          }
          function pullAllBy(array, values3, iteratee2) {
            return array && array.length && values3 && values3.length ? basePullAll(array, values3, getIteratee(iteratee2, 2)) : array;
          }
          function pullAllWith(array, values3, comparator) {
            return array && array.length && values3 && values3.length ? basePullAll(array, values3, undefined2, comparator) : array;
          }
          var pullAt = flatRest(function(array, indexes) {
            var length = array == null ? 0 : array.length, result2 = baseAt(array, indexes);
            basePullAt(array, arrayMap(indexes, function(index) {
              return isIndex(index, length) ? +index : index;
            }).sort(compareAscending));
            return result2;
          });
          function remove(array, predicate) {
            var result2 = [];
            if (!(array && array.length)) {
              return result2;
            }
            var index = -1, indexes = [], length = array.length;
            predicate = getIteratee(predicate, 3);
            while (++index < length) {
              var value = array[index];
              if (predicate(value, index, array)) {
                result2.push(value);
                indexes.push(index);
              }
            }
            basePullAt(array, indexes);
            return result2;
          }
          function reverse(array) {
            return array == null ? array : nativeReverse.call(array);
          }
          function slice(array, start, end) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            if (end && typeof end != "number" && isIterateeCall(array, start, end)) {
              start = 0;
              end = length;
            } else {
              start = start == null ? 0 : toInteger(start);
              end = end === undefined2 ? length : toInteger(end);
            }
            return baseSlice(array, start, end);
          }
          function sortedIndex(array, value) {
            return baseSortedIndex(array, value);
          }
          function sortedIndexBy2(array, value, iteratee2) {
            return baseSortedIndexBy(array, value, getIteratee(iteratee2, 2));
          }
          function sortedIndexOf(array, value) {
            var length = array == null ? 0 : array.length;
            if (length) {
              var index = baseSortedIndex(array, value);
              if (index < length && eq(array[index], value)) {
                return index;
              }
            }
            return -1;
          }
          function sortedLastIndex(array, value) {
            return baseSortedIndex(array, value, true);
          }
          function sortedLastIndexBy(array, value, iteratee2) {
            return baseSortedIndexBy(array, value, getIteratee(iteratee2, 2), true);
          }
          function sortedLastIndexOf(array, value) {
            var length = array == null ? 0 : array.length;
            if (length) {
              var index = baseSortedIndex(array, value, true) - 1;
              if (eq(array[index], value)) {
                return index;
              }
            }
            return -1;
          }
          function sortedUniq(array) {
            return array && array.length ? baseSortedUniq(array) : [];
          }
          function sortedUniqBy(array, iteratee2) {
            return array && array.length ? baseSortedUniq(array, getIteratee(iteratee2, 2)) : [];
          }
          function tail(array) {
            var length = array == null ? 0 : array.length;
            return length ? baseSlice(array, 1, length) : [];
          }
          function take(array, n, guard) {
            if (!(array && array.length)) {
              return [];
            }
            n = guard || n === undefined2 ? 1 : toInteger(n);
            return baseSlice(array, 0, n < 0 ? 0 : n);
          }
          function takeRight(array, n, guard) {
            var length = array == null ? 0 : array.length;
            if (!length) {
              return [];
            }
            n = guard || n === undefined2 ? 1 : toInteger(n);
            n = length - n;
            return baseSlice(array, n < 0 ? 0 : n, length);
          }
          function takeRightWhile(array, predicate) {
            return array && array.length ? baseWhile(array, getIteratee(predicate, 3), false, true) : [];
          }
          function takeWhile(array, predicate) {
            return array && array.length ? baseWhile(array, getIteratee(predicate, 3)) : [];
          }
          var union2 = baseRest(function(arrays) {
            return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true));
          });
          var unionBy = baseRest(function(arrays) {
            var iteratee2 = last(arrays);
            if (isArrayLikeObject(iteratee2)) {
              iteratee2 = undefined2;
            }
            return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true), getIteratee(iteratee2, 2));
          });
          var unionWith = baseRest(function(arrays) {
            var comparator = last(arrays);
            comparator = typeof comparator == "function" ? comparator : undefined2;
            return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true), undefined2, comparator);
          });
          function uniq3(array) {
            return array && array.length ? baseUniq(array) : [];
          }
          function uniqBy(array, iteratee2) {
            return array && array.length ? baseUniq(array, getIteratee(iteratee2, 2)) : [];
          }
          function uniqWith3(array, comparator) {
            comparator = typeof comparator == "function" ? comparator : undefined2;
            return array && array.length ? baseUniq(array, undefined2, comparator) : [];
          }
          function unzip(array) {
            if (!(array && array.length)) {
              return [];
            }
            var length = 0;
            array = arrayFilter(array, function(group) {
              if (isArrayLikeObject(group)) {
                length = nativeMax(group.length, length);
                return true;
              }
            });
            return baseTimes(length, function(index) {
              return arrayMap(array, baseProperty(index));
            });
          }
          function unzipWith(array, iteratee2) {
            if (!(array && array.length)) {
              return [];
            }
            var result2 = unzip(array);
            if (iteratee2 == null) {
              return result2;
            }
            return arrayMap(result2, function(group) {
              return apply(iteratee2, undefined2, group);
            });
          }
          var without = baseRest(function(array, values3) {
            return isArrayLikeObject(array) ? baseDifference(array, values3) : [];
          });
          var xor = baseRest(function(arrays) {
            return baseXor(arrayFilter(arrays, isArrayLikeObject));
          });
          var xorBy = baseRest(function(arrays) {
            var iteratee2 = last(arrays);
            if (isArrayLikeObject(iteratee2)) {
              iteratee2 = undefined2;
            }
            return baseXor(arrayFilter(arrays, isArrayLikeObject), getIteratee(iteratee2, 2));
          });
          var xorWith = baseRest(function(arrays) {
            var comparator = last(arrays);
            comparator = typeof comparator == "function" ? comparator : undefined2;
            return baseXor(arrayFilter(arrays, isArrayLikeObject), undefined2, comparator);
          });
          var zip2 = baseRest(unzip);
          function zipObject(props, values3) {
            return baseZipObject(props || [], values3 || [], assignValue);
          }
          function zipObjectDeep(props, values3) {
            return baseZipObject(props || [], values3 || [], baseSet);
          }
          var zipWith = baseRest(function(arrays) {
            var length = arrays.length, iteratee2 = length > 1 ? arrays[length - 1] : undefined2;
            iteratee2 = typeof iteratee2 == "function" ? (arrays.pop(), iteratee2) : undefined2;
            return unzipWith(arrays, iteratee2);
          });
          function chain(value) {
            var result2 = lodash(value);
            result2.__chain__ = true;
            return result2;
          }
          function tap(value, interceptor) {
            interceptor(value);
            return value;
          }
          function thru(value, interceptor) {
            return interceptor(value);
          }
          var wrapperAt = flatRest(function(paths) {
            var length = paths.length, start = length ? paths[0] : 0, value = this.__wrapped__, interceptor = function(object) {
              return baseAt(object, paths);
            };
            if (length > 1 || this.__actions__.length || !(value instanceof LazyWrapper) || !isIndex(start)) {
              return this.thru(interceptor);
            }
            value = value.slice(start, +start + (length ? 1 : 0));
            value.__actions__.push({
              "func": thru,
              "args": [interceptor],
              "thisArg": undefined2
            });
            return new LodashWrapper(value, this.__chain__).thru(function(array) {
              if (length && !array.length) {
                array.push(undefined2);
              }
              return array;
            });
          });
          function wrapperChain() {
            return chain(this);
          }
          function wrapperCommit() {
            return new LodashWrapper(this.value(), this.__chain__);
          }
          function wrapperNext() {
            if (this.__values__ === undefined2) {
              this.__values__ = toArray2(this.value());
            }
            var done = this.__index__ >= this.__values__.length, value = done ? undefined2 : this.__values__[this.__index__++];
            return { "done": done, "value": value };
          }
          function wrapperToIterator() {
            return this;
          }
          function wrapperPlant(value) {
            var result2, parent2 = this;
            while (parent2 instanceof baseLodash) {
              var clone3 = wrapperClone(parent2);
              clone3.__index__ = 0;
              clone3.__values__ = undefined2;
              if (result2) {
                previous.__wrapped__ = clone3;
              } else {
                result2 = clone3;
              }
              var previous = clone3;
              parent2 = parent2.__wrapped__;
            }
            previous.__wrapped__ = value;
            return result2;
          }
          function wrapperReverse() {
            var value = this.__wrapped__;
            if (value instanceof LazyWrapper) {
              var wrapped = value;
              if (this.__actions__.length) {
                wrapped = new LazyWrapper(this);
              }
              wrapped = wrapped.reverse();
              wrapped.__actions__.push({
                "func": thru,
                "args": [reverse],
                "thisArg": undefined2
              });
              return new LodashWrapper(wrapped, this.__chain__);
            }
            return this.thru(reverse);
          }
          function wrapperValue() {
            return baseWrapperValue(this.__wrapped__, this.__actions__);
          }
          var countBy = createAggregator(function(result2, value, key) {
            if (hasOwnProperty.call(result2, key)) {
              ++result2[key];
            } else {
              baseAssignValue(result2, key, 1);
            }
          });
          function every(collection, predicate, guard) {
            var func = isArray(collection) ? arrayEvery : baseEvery;
            if (guard && isIterateeCall(collection, predicate, guard)) {
              predicate = undefined2;
            }
            return func(collection, getIteratee(predicate, 3));
          }
          function filter(collection, predicate) {
            var func = isArray(collection) ? arrayFilter : baseFilter;
            return func(collection, getIteratee(predicate, 3));
          }
          var find = createFind(findIndex);
          var findLast2 = createFind(findLastIndex2);
          function flatMap(collection, iteratee2) {
            return baseFlatten(map2(collection, iteratee2), 1);
          }
          function flatMapDeep(collection, iteratee2) {
            return baseFlatten(map2(collection, iteratee2), INFINITY);
          }
          function flatMapDepth(collection, iteratee2, depth) {
            depth = depth === undefined2 ? 1 : toInteger(depth);
            return baseFlatten(map2(collection, iteratee2), depth);
          }
          function forEach(collection, iteratee2) {
            var func = isArray(collection) ? arrayEach : baseEach;
            return func(collection, getIteratee(iteratee2, 3));
          }
          function forEachRight(collection, iteratee2) {
            var func = isArray(collection) ? arrayEachRight : baseEachRight;
            return func(collection, getIteratee(iteratee2, 3));
          }
          var groupBy = createAggregator(function(result2, value, key) {
            if (hasOwnProperty.call(result2, key)) {
              result2[key].push(value);
            } else {
              baseAssignValue(result2, key, [value]);
            }
          });
          function includes(collection, value, fromIndex, guard) {
            collection = isArrayLike(collection) ? collection : values2(collection);
            fromIndex = fromIndex && !guard ? toInteger(fromIndex) : 0;
            var length = collection.length;
            if (fromIndex < 0) {
              fromIndex = nativeMax(length + fromIndex, 0);
            }
            return isString2(collection) ? fromIndex <= length && collection.indexOf(value, fromIndex) > -1 : !!length && baseIndexOf(collection, value, fromIndex) > -1;
          }
          var invokeMap = baseRest(function(collection, path, args) {
            var index = -1, isFunc = typeof path == "function", result2 = isArrayLike(collection) ? Array2(collection.length) : [];
            baseEach(collection, function(value) {
              result2[++index] = isFunc ? apply(path, value, args) : baseInvoke(value, path, args);
            });
            return result2;
          });
          var keyBy = createAggregator(function(result2, value, key) {
            baseAssignValue(result2, key, value);
          });
          function map2(collection, iteratee2) {
            var func = isArray(collection) ? arrayMap : baseMap;
            return func(collection, getIteratee(iteratee2, 3));
          }
          function orderBy(collection, iteratees, orders, guard) {
            if (collection == null) {
              return [];
            }
            if (!isArray(iteratees)) {
              iteratees = iteratees == null ? [] : [iteratees];
            }
            orders = guard ? undefined2 : orders;
            if (!isArray(orders)) {
              orders = orders == null ? [] : [orders];
            }
            return baseOrderBy(collection, iteratees, orders);
          }
          var partition = createAggregator(function(result2, value, key) {
            result2[key ? 0 : 1].push(value);
          }, function() {
            return [[], []];
          });
          function reduce(collection, iteratee2, accumulator) {
            var func = isArray(collection) ? arrayReduce : baseReduce, initAccum = arguments.length < 3;
            return func(collection, getIteratee(iteratee2, 4), accumulator, initAccum, baseEach);
          }
          function reduceRight(collection, iteratee2, accumulator) {
            var func = isArray(collection) ? arrayReduceRight : baseReduce, initAccum = arguments.length < 3;
            return func(collection, getIteratee(iteratee2, 4), accumulator, initAccum, baseEachRight);
          }
          function reject(collection, predicate) {
            var func = isArray(collection) ? arrayFilter : baseFilter;
            return func(collection, negate(getIteratee(predicate, 3)));
          }
          function sample(collection) {
            var func = isArray(collection) ? arraySample : baseSample;
            return func(collection);
          }
          function sampleSize(collection, n, guard) {
            if (guard ? isIterateeCall(collection, n, guard) : n === undefined2) {
              n = 1;
            } else {
              n = toInteger(n);
            }
            var func = isArray(collection) ? arraySampleSize : baseSampleSize;
            return func(collection, n);
          }
          function shuffle(collection) {
            var func = isArray(collection) ? arrayShuffle : baseShuffle;
            return func(collection);
          }
          function size(collection) {
            if (collection == null) {
              return 0;
            }
            if (isArrayLike(collection)) {
              return isString2(collection) ? stringSize(collection) : collection.length;
            }
            var tag = getTag(collection);
            if (tag == mapTag || tag == setTag) {
              return collection.size;
            }
            return baseKeys(collection).length;
          }
          function some(collection, predicate, guard) {
            var func = isArray(collection) ? arraySome : baseSome;
            if (guard && isIterateeCall(collection, predicate, guard)) {
              predicate = undefined2;
            }
            return func(collection, getIteratee(predicate, 3));
          }
          var sortBy = baseRest(function(collection, iteratees) {
            if (collection == null) {
              return [];
            }
            var length = iteratees.length;
            if (length > 1 && isIterateeCall(collection, iteratees[0], iteratees[1])) {
              iteratees = [];
            } else if (length > 2 && isIterateeCall(iteratees[0], iteratees[1], iteratees[2])) {
              iteratees = [iteratees[0]];
            }
            return baseOrderBy(collection, baseFlatten(iteratees, 1), []);
          });
          var now = ctxNow || function() {
            return root.Date.now();
          };
          function after(n, func) {
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            n = toInteger(n);
            return function() {
              if (--n < 1) {
                return func.apply(this, arguments);
              }
            };
          }
          function ary(func, n, guard) {
            n = guard ? undefined2 : n;
            n = func && n == null ? func.length : n;
            return createWrap(func, WRAP_ARY_FLAG, undefined2, undefined2, undefined2, undefined2, n);
          }
          function before(n, func) {
            var result2;
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            n = toInteger(n);
            return function() {
              if (--n > 0) {
                result2 = func.apply(this, arguments);
              }
              if (n <= 1) {
                func = undefined2;
              }
              return result2;
            };
          }
          var bind = baseRest(function(func, thisArg, partials) {
            var bitmask = WRAP_BIND_FLAG;
            if (partials.length) {
              var holders = replaceHolders(partials, getHolder(bind));
              bitmask |= WRAP_PARTIAL_FLAG;
            }
            return createWrap(func, bitmask, thisArg, partials, holders);
          });
          var bindKey = baseRest(function(object, key, partials) {
            var bitmask = WRAP_BIND_FLAG | WRAP_BIND_KEY_FLAG;
            if (partials.length) {
              var holders = replaceHolders(partials, getHolder(bindKey));
              bitmask |= WRAP_PARTIAL_FLAG;
            }
            return createWrap(key, bitmask, object, partials, holders);
          });
          function curry(func, arity, guard) {
            arity = guard ? undefined2 : arity;
            var result2 = createWrap(func, WRAP_CURRY_FLAG, undefined2, undefined2, undefined2, undefined2, undefined2, arity);
            result2.placeholder = curry.placeholder;
            return result2;
          }
          function curryRight(func, arity, guard) {
            arity = guard ? undefined2 : arity;
            var result2 = createWrap(func, WRAP_CURRY_RIGHT_FLAG, undefined2, undefined2, undefined2, undefined2, undefined2, arity);
            result2.placeholder = curryRight.placeholder;
            return result2;
          }
          function debounce(func, wait, options2) {
            var lastArgs, lastThis, maxWait, result2, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            wait = toNumber(wait) || 0;
            if (isObject3(options2)) {
              leading = !!options2.leading;
              maxing = "maxWait" in options2;
              maxWait = maxing ? nativeMax(toNumber(options2.maxWait) || 0, wait) : maxWait;
              trailing = "trailing" in options2 ? !!options2.trailing : trailing;
            }
            function invokeFunc(time) {
              var args = lastArgs, thisArg = lastThis;
              lastArgs = lastThis = undefined2;
              lastInvokeTime = time;
              result2 = func.apply(thisArg, args);
              return result2;
            }
            function leadingEdge(time) {
              lastInvokeTime = time;
              timerId = setTimeout2(timerExpired, wait);
              return leading ? invokeFunc(time) : result2;
            }
            function remainingWait(time) {
              var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
              return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
            }
            function shouldInvoke(time) {
              var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
              return lastCallTime === undefined2 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
            }
            function timerExpired() {
              var time = now();
              if (shouldInvoke(time)) {
                return trailingEdge(time);
              }
              timerId = setTimeout2(timerExpired, remainingWait(time));
            }
            function trailingEdge(time) {
              timerId = undefined2;
              if (trailing && lastArgs) {
                return invokeFunc(time);
              }
              lastArgs = lastThis = undefined2;
              return result2;
            }
            function cancel() {
              if (timerId !== undefined2) {
                clearTimeout2(timerId);
              }
              lastInvokeTime = 0;
              lastArgs = lastCallTime = lastThis = timerId = undefined2;
            }
            function flush() {
              return timerId === undefined2 ? result2 : trailingEdge(now());
            }
            function debounced() {
              var time = now(), isInvoking = shouldInvoke(time);
              lastArgs = arguments;
              lastThis = this;
              lastCallTime = time;
              if (isInvoking) {
                if (timerId === undefined2) {
                  return leadingEdge(lastCallTime);
                }
                if (maxing) {
                  clearTimeout2(timerId);
                  timerId = setTimeout2(timerExpired, wait);
                  return invokeFunc(lastCallTime);
                }
              }
              if (timerId === undefined2) {
                timerId = setTimeout2(timerExpired, wait);
              }
              return result2;
            }
            debounced.cancel = cancel;
            debounced.flush = flush;
            return debounced;
          }
          var defer = baseRest(function(func, args) {
            return baseDelay(func, 1, args);
          });
          var delay = baseRest(function(func, wait, args) {
            return baseDelay(func, toNumber(wait) || 0, args);
          });
          function flip2(func) {
            return createWrap(func, WRAP_FLIP_FLAG);
          }
          function memoize(func, resolver) {
            if (typeof func != "function" || resolver != null && typeof resolver != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            var memoized = function() {
              var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
              if (cache.has(key)) {
                return cache.get(key);
              }
              var result2 = func.apply(this, args);
              memoized.cache = cache.set(key, result2) || cache;
              return result2;
            };
            memoized.cache = new (memoize.Cache || MapCache)();
            return memoized;
          }
          memoize.Cache = MapCache;
          function negate(predicate) {
            if (typeof predicate != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            return function() {
              var args = arguments;
              switch (args.length) {
                case 0:
                  return !predicate.call(this);
                case 1:
                  return !predicate.call(this, args[0]);
                case 2:
                  return !predicate.call(this, args[0], args[1]);
                case 3:
                  return !predicate.call(this, args[0], args[1], args[2]);
              }
              return !predicate.apply(this, args);
            };
          }
          function once(func) {
            return before(2, func);
          }
          var overArgs = castRest(function(func, transforms) {
            transforms = transforms.length == 1 && isArray(transforms[0]) ? arrayMap(transforms[0], baseUnary(getIteratee())) : arrayMap(baseFlatten(transforms, 1), baseUnary(getIteratee()));
            var funcsLength = transforms.length;
            return baseRest(function(args) {
              var index = -1, length = nativeMin(args.length, funcsLength);
              while (++index < length) {
                args[index] = transforms[index].call(this, args[index]);
              }
              return apply(func, this, args);
            });
          });
          var partial = baseRest(function(func, partials) {
            var holders = replaceHolders(partials, getHolder(partial));
            return createWrap(func, WRAP_PARTIAL_FLAG, undefined2, partials, holders);
          });
          var partialRight = baseRest(function(func, partials) {
            var holders = replaceHolders(partials, getHolder(partialRight));
            return createWrap(func, WRAP_PARTIAL_RIGHT_FLAG, undefined2, partials, holders);
          });
          var rearg = flatRest(function(func, indexes) {
            return createWrap(func, WRAP_REARG_FLAG, undefined2, undefined2, undefined2, indexes);
          });
          function rest(func, start) {
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            start = start === undefined2 ? start : toInteger(start);
            return baseRest(func, start);
          }
          function spread(func, start) {
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            start = start == null ? 0 : nativeMax(toInteger(start), 0);
            return baseRest(function(args) {
              var array = args[start], otherArgs = castSlice(args, 0, start);
              if (array) {
                arrayPush(otherArgs, array);
              }
              return apply(func, this, otherArgs);
            });
          }
          function throttle(func, wait, options2) {
            var leading = true, trailing = true;
            if (typeof func != "function") {
              throw new TypeError2(FUNC_ERROR_TEXT);
            }
            if (isObject3(options2)) {
              leading = "leading" in options2 ? !!options2.leading : leading;
              trailing = "trailing" in options2 ? !!options2.trailing : trailing;
            }
            return debounce(func, wait, {
              "leading": leading,
              "maxWait": wait,
              "trailing": trailing
            });
          }
          function unary(func) {
            return ary(func, 1);
          }
          function wrap(value, wrapper) {
            return partial(castFunction(wrapper), value);
          }
          function castArray() {
            if (!arguments.length) {
              return [];
            }
            var value = arguments[0];
            return isArray(value) ? value : [value];
          }
          function clone2(value) {
            return baseClone(value, CLONE_SYMBOLS_FLAG);
          }
          function cloneWith(value, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            return baseClone(value, CLONE_SYMBOLS_FLAG, customizer);
          }
          function cloneDeep(value) {
            return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
          }
          function cloneDeepWith(value, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG, customizer);
          }
          function conformsTo(object, source) {
            return source == null || baseConformsTo(object, source, keys(source));
          }
          function eq(value, other) {
            return value === other || value !== value && other !== other;
          }
          var gt = createRelationalOperation(baseGt);
          var gte = createRelationalOperation(function(value, other) {
            return value >= other;
          });
          var isArguments = baseIsArguments(/* @__PURE__ */ function() {
            return arguments;
          }()) ? baseIsArguments : function(value) {
            return isObjectLike(value) && hasOwnProperty.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
          };
          var isArray = Array2.isArray;
          var isArrayBuffer = nodeIsArrayBuffer ? baseUnary(nodeIsArrayBuffer) : baseIsArrayBuffer;
          function isArrayLike(value) {
            return value != null && isLength(value.length) && !isFunction(value);
          }
          function isArrayLikeObject(value) {
            return isObjectLike(value) && isArrayLike(value);
          }
          function isBoolean2(value) {
            return value === true || value === false || isObjectLike(value) && baseGetTag(value) == boolTag;
          }
          var isBuffer = nativeIsBuffer || stubFalse;
          var isDate = nodeIsDate ? baseUnary(nodeIsDate) : baseIsDate;
          function isElement(value) {
            return isObjectLike(value) && value.nodeType === 1 && !isPlainObject2(value);
          }
          function isEmpty(value) {
            if (value == null) {
              return true;
            }
            if (isArrayLike(value) && (isArray(value) || typeof value == "string" || typeof value.splice == "function" || isBuffer(value) || isTypedArray(value) || isArguments(value))) {
              return !value.length;
            }
            var tag = getTag(value);
            if (tag == mapTag || tag == setTag) {
              return !value.size;
            }
            if (isPrototype(value)) {
              return !baseKeys(value).length;
            }
            for (var key in value) {
              if (hasOwnProperty.call(value, key)) {
                return false;
              }
            }
            return true;
          }
          function isEqual2(value, other) {
            return baseIsEqual(value, other);
          }
          function isEqualWith(value, other, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            var result2 = customizer ? customizer(value, other) : undefined2;
            return result2 === undefined2 ? baseIsEqual(value, other, undefined2, customizer) : !!result2;
          }
          function isError(value) {
            if (!isObjectLike(value)) {
              return false;
            }
            var tag = baseGetTag(value);
            return tag == errorTag || tag == domExcTag || typeof value.message == "string" && typeof value.name == "string" && !isPlainObject2(value);
          }
          function isFinite(value) {
            return typeof value == "number" && nativeIsFinite(value);
          }
          function isFunction(value) {
            if (!isObject3(value)) {
              return false;
            }
            var tag = baseGetTag(value);
            return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
          }
          function isInteger2(value) {
            return typeof value == "number" && value == toInteger(value);
          }
          function isLength(value) {
            return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
          }
          function isObject3(value) {
            var type2 = typeof value;
            return value != null && (type2 == "object" || type2 == "function");
          }
          function isObjectLike(value) {
            return value != null && typeof value == "object";
          }
          var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;
          function isMatch(object, source) {
            return object === source || baseIsMatch(object, source, getMatchData(source));
          }
          function isMatchWith(object, source, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            return baseIsMatch(object, source, getMatchData(source), customizer);
          }
          function isNaN2(value) {
            return isNumber(value) && value != +value;
          }
          function isNative(value) {
            if (isMaskable(value)) {
              throw new Error2(CORE_ERROR_TEXT);
            }
            return baseIsNative(value);
          }
          function isNull2(value) {
            return value === null;
          }
          function isNil(value) {
            return value == null;
          }
          function isNumber(value) {
            return typeof value == "number" || isObjectLike(value) && baseGetTag(value) == numberTag;
          }
          function isPlainObject2(value) {
            if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
              return false;
            }
            var proto = getPrototype(value);
            if (proto === null) {
              return true;
            }
            var Ctor = hasOwnProperty.call(proto, "constructor") && proto.constructor;
            return typeof Ctor == "function" && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
          }
          var isRegExp = nodeIsRegExp ? baseUnary(nodeIsRegExp) : baseIsRegExp;
          function isSafeInteger(value) {
            return isInteger2(value) && value >= -MAX_SAFE_INTEGER && value <= MAX_SAFE_INTEGER;
          }
          var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;
          function isString2(value) {
            return typeof value == "string" || !isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag;
          }
          function isSymbol(value) {
            return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
          }
          var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
          function isUndefined(value) {
            return value === undefined2;
          }
          function isWeakMap(value) {
            return isObjectLike(value) && getTag(value) == weakMapTag;
          }
          function isWeakSet(value) {
            return isObjectLike(value) && baseGetTag(value) == weakSetTag;
          }
          var lt = createRelationalOperation(baseLt);
          var lte = createRelationalOperation(function(value, other) {
            return value <= other;
          });
          function toArray2(value) {
            if (!value) {
              return [];
            }
            if (isArrayLike(value)) {
              return isString2(value) ? stringToArray(value) : copyArray(value);
            }
            if (symIterator && value[symIterator]) {
              return iteratorToArray(value[symIterator]());
            }
            var tag = getTag(value), func = tag == mapTag ? mapToArray : tag == setTag ? setToArray : values2;
            return func(value);
          }
          function toFinite(value) {
            if (!value) {
              return value === 0 ? value : 0;
            }
            value = toNumber(value);
            if (value === INFINITY || value === -INFINITY) {
              var sign = value < 0 ? -1 : 1;
              return sign * MAX_INTEGER;
            }
            return value === value ? value : 0;
          }
          function toInteger(value) {
            var result2 = toFinite(value), remainder = result2 % 1;
            return result2 === result2 ? remainder ? result2 - remainder : result2 : 0;
          }
          function toLength(value) {
            return value ? baseClamp(toInteger(value), 0, MAX_ARRAY_LENGTH) : 0;
          }
          function toNumber(value) {
            if (typeof value == "number") {
              return value;
            }
            if (isSymbol(value)) {
              return NAN;
            }
            if (isObject3(value)) {
              var other = typeof value.valueOf == "function" ? value.valueOf() : value;
              value = isObject3(other) ? other + "" : other;
            }
            if (typeof value != "string") {
              return value === 0 ? value : +value;
            }
            value = baseTrim(value);
            var isBinary2 = reIsBinary.test(value);
            return isBinary2 || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary2 ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
          }
          function toPlainObject(value) {
            return copyObject(value, keysIn(value));
          }
          function toSafeInteger(value) {
            return value ? baseClamp(toInteger(value), -MAX_SAFE_INTEGER, MAX_SAFE_INTEGER) : value === 0 ? value : 0;
          }
          function toString3(value) {
            return value == null ? "" : baseToString(value);
          }
          var assign = createAssigner(function(object, source) {
            if (isPrototype(source) || isArrayLike(source)) {
              copyObject(source, keys(source), object);
              return;
            }
            for (var key in source) {
              if (hasOwnProperty.call(source, key)) {
                assignValue(object, key, source[key]);
              }
            }
          });
          var assignIn = createAssigner(function(object, source) {
            copyObject(source, keysIn(source), object);
          });
          var assignInWith = createAssigner(function(object, source, srcIndex, customizer) {
            copyObject(source, keysIn(source), object, customizer);
          });
          var assignWith = createAssigner(function(object, source, srcIndex, customizer) {
            copyObject(source, keys(source), object, customizer);
          });
          var at = flatRest(baseAt);
          function create(prototype, properties) {
            var result2 = baseCreate(prototype);
            return properties == null ? result2 : baseAssign(result2, properties);
          }
          var defaults = baseRest(function(object, sources) {
            object = Object2(object);
            var index = -1;
            var length = sources.length;
            var guard = length > 2 ? sources[2] : undefined2;
            if (guard && isIterateeCall(sources[0], sources[1], guard)) {
              length = 1;
            }
            while (++index < length) {
              var source = sources[index];
              var props = keysIn(source);
              var propsIndex = -1;
              var propsLength = props.length;
              while (++propsIndex < propsLength) {
                var key = props[propsIndex];
                var value = object[key];
                if (value === undefined2 || eq(value, objectProto[key]) && !hasOwnProperty.call(object, key)) {
                  object[key] = source[key];
                }
              }
            }
            return object;
          });
          var defaultsDeep = baseRest(function(args) {
            args.push(undefined2, customDefaultsMerge);
            return apply(mergeWith, undefined2, args);
          });
          function findKey(object, predicate) {
            return baseFindKey(object, getIteratee(predicate, 3), baseForOwn);
          }
          function findLastKey(object, predicate) {
            return baseFindKey(object, getIteratee(predicate, 3), baseForOwnRight);
          }
          function forIn(object, iteratee2) {
            return object == null ? object : baseFor(object, getIteratee(iteratee2, 3), keysIn);
          }
          function forInRight(object, iteratee2) {
            return object == null ? object : baseForRight(object, getIteratee(iteratee2, 3), keysIn);
          }
          function forOwn(object, iteratee2) {
            return object && baseForOwn(object, getIteratee(iteratee2, 3));
          }
          function forOwnRight(object, iteratee2) {
            return object && baseForOwnRight(object, getIteratee(iteratee2, 3));
          }
          function functions(object) {
            return object == null ? [] : baseFunctions(object, keys(object));
          }
          function functionsIn(object) {
            return object == null ? [] : baseFunctions(object, keysIn(object));
          }
          function get2(object, path, defaultValue) {
            var result2 = object == null ? undefined2 : baseGet(object, path);
            return result2 === undefined2 ? defaultValue : result2;
          }
          function has(object, path) {
            return object != null && hasPath(object, path, baseHas);
          }
          function hasIn(object, path) {
            return object != null && hasPath(object, path, baseHasIn);
          }
          var invert = createInverter(function(result2, value, key) {
            if (value != null && typeof value.toString != "function") {
              value = nativeObjectToString.call(value);
            }
            result2[value] = key;
          }, constant(identity3));
          var invertBy = createInverter(function(result2, value, key) {
            if (value != null && typeof value.toString != "function") {
              value = nativeObjectToString.call(value);
            }
            if (hasOwnProperty.call(result2, value)) {
              result2[value].push(key);
            } else {
              result2[value] = [key];
            }
          }, getIteratee);
          var invoke = baseRest(baseInvoke);
          function keys(object) {
            return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
          }
          function keysIn(object) {
            return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
          }
          function mapKeys(object, iteratee2) {
            var result2 = {};
            iteratee2 = getIteratee(iteratee2, 3);
            baseForOwn(object, function(value, key, object2) {
              baseAssignValue(result2, iteratee2(value, key, object2), value);
            });
            return result2;
          }
          function mapValues(object, iteratee2) {
            var result2 = {};
            iteratee2 = getIteratee(iteratee2, 3);
            baseForOwn(object, function(value, key, object2) {
              baseAssignValue(result2, key, iteratee2(value, key, object2));
            });
            return result2;
          }
          var merge2 = createAssigner(function(object, source, srcIndex) {
            baseMerge(object, source, srcIndex);
          });
          var mergeWith = createAssigner(function(object, source, srcIndex, customizer) {
            baseMerge(object, source, srcIndex, customizer);
          });
          var omit = flatRest(function(object, paths) {
            var result2 = {};
            if (object == null) {
              return result2;
            }
            var isDeep = false;
            paths = arrayMap(paths, function(path) {
              path = castPath(path, object);
              isDeep || (isDeep = path.length > 1);
              return path;
            });
            copyObject(object, getAllKeysIn(object), result2);
            if (isDeep) {
              result2 = baseClone(result2, CLONE_DEEP_FLAG | CLONE_FLAT_FLAG | CLONE_SYMBOLS_FLAG, customOmitClone);
            }
            var length = paths.length;
            while (length--) {
              baseUnset(result2, paths[length]);
            }
            return result2;
          });
          function omitBy(object, predicate) {
            return pickBy2(object, negate(getIteratee(predicate)));
          }
          var pick = flatRest(function(object, paths) {
            return object == null ? {} : basePick(object, paths);
          });
          function pickBy2(object, predicate) {
            if (object == null) {
              return {};
            }
            var props = arrayMap(getAllKeysIn(object), function(prop) {
              return [prop];
            });
            predicate = getIteratee(predicate);
            return basePickBy(object, props, function(value, path) {
              return predicate(value, path[0]);
            });
          }
          function result(object, path, defaultValue) {
            path = castPath(path, object);
            var index = -1, length = path.length;
            if (!length) {
              length = 1;
              object = undefined2;
            }
            while (++index < length) {
              var value = object == null ? undefined2 : object[toKey(path[index])];
              if (value === undefined2) {
                index = length;
                value = defaultValue;
              }
              object = isFunction(value) ? value.call(object) : value;
            }
            return object;
          }
          function set2(object, path, value) {
            return object == null ? object : baseSet(object, path, value);
          }
          function setWith(object, path, value, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            return object == null ? object : baseSet(object, path, value, customizer);
          }
          var toPairs = createToPairs(keys);
          var toPairsIn = createToPairs(keysIn);
          function transform(object, iteratee2, accumulator) {
            var isArr = isArray(object), isArrLike = isArr || isBuffer(object) || isTypedArray(object);
            iteratee2 = getIteratee(iteratee2, 4);
            if (accumulator == null) {
              var Ctor = object && object.constructor;
              if (isArrLike) {
                accumulator = isArr ? new Ctor() : [];
              } else if (isObject3(object)) {
                accumulator = isFunction(Ctor) ? baseCreate(getPrototype(object)) : {};
              } else {
                accumulator = {};
              }
            }
            (isArrLike ? arrayEach : baseForOwn)(object, function(value, index, object2) {
              return iteratee2(accumulator, value, index, object2);
            });
            return accumulator;
          }
          function unset(object, path) {
            return object == null ? true : baseUnset(object, path);
          }
          function update(object, path, updater) {
            return object == null ? object : baseUpdate(object, path, castFunction(updater));
          }
          function updateWith(object, path, updater, customizer) {
            customizer = typeof customizer == "function" ? customizer : undefined2;
            return object == null ? object : baseUpdate(object, path, castFunction(updater), customizer);
          }
          function values2(object) {
            return object == null ? [] : baseValues(object, keys(object));
          }
          function valuesIn(object) {
            return object == null ? [] : baseValues(object, keysIn(object));
          }
          function clamp(number, lower, upper) {
            if (upper === undefined2) {
              upper = lower;
              lower = undefined2;
            }
            if (upper !== undefined2) {
              upper = toNumber(upper);
              upper = upper === upper ? upper : 0;
            }
            if (lower !== undefined2) {
              lower = toNumber(lower);
              lower = lower === lower ? lower : 0;
            }
            return baseClamp(toNumber(number), lower, upper);
          }
          function inRange(number, start, end) {
            start = toFinite(start);
            if (end === undefined2) {
              end = start;
              start = 0;
            } else {
              end = toFinite(end);
            }
            number = toNumber(number);
            return baseInRange(number, start, end);
          }
          function random(lower, upper, floating) {
            if (floating && typeof floating != "boolean" && isIterateeCall(lower, upper, floating)) {
              upper = floating = undefined2;
            }
            if (floating === undefined2) {
              if (typeof upper == "boolean") {
                floating = upper;
                upper = undefined2;
              } else if (typeof lower == "boolean") {
                floating = lower;
                lower = undefined2;
              }
            }
            if (lower === undefined2 && upper === undefined2) {
              lower = 0;
              upper = 1;
            } else {
              lower = toFinite(lower);
              if (upper === undefined2) {
                upper = lower;
                lower = 0;
              } else {
                upper = toFinite(upper);
              }
            }
            if (lower > upper) {
              var temp = lower;
              lower = upper;
              upper = temp;
            }
            if (floating || lower % 1 || upper % 1) {
              var rand = nativeRandom();
              return nativeMin(lower + rand * (upper - lower + freeParseFloat("1e-" + ((rand + "").length - 1))), upper);
            }
            return baseRandom(lower, upper);
          }
          var camelCase = createCompounder(function(result2, word, index) {
            word = word.toLowerCase();
            return result2 + (index ? capitalize(word) : word);
          });
          function capitalize(string) {
            return upperFirst(toString3(string).toLowerCase());
          }
          function deburr(string) {
            string = toString3(string);
            return string && string.replace(reLatin, deburrLetter).replace(reComboMark, "");
          }
          function endsWith(string, target, position) {
            string = toString3(string);
            target = baseToString(target);
            var length = string.length;
            position = position === undefined2 ? length : baseClamp(toInteger(position), 0, length);
            var end = position;
            position -= target.length;
            return position >= 0 && string.slice(position, end) == target;
          }
          function escape(string) {
            string = toString3(string);
            return string && reHasUnescapedHtml.test(string) ? string.replace(reUnescapedHtml, escapeHtmlChar) : string;
          }
          function escapeRegExp5(string) {
            string = toString3(string);
            return string && reHasRegExpChar.test(string) ? string.replace(reRegExpChar, "\\$&") : string;
          }
          var kebabCase = createCompounder(function(result2, word, index) {
            return result2 + (index ? "-" : "") + word.toLowerCase();
          });
          var lowerCase = createCompounder(function(result2, word, index) {
            return result2 + (index ? " " : "") + word.toLowerCase();
          });
          var lowerFirst = createCaseFirst("toLowerCase");
          function pad(string, length, chars) {
            string = toString3(string);
            length = toInteger(length);
            var strLength = length ? stringSize(string) : 0;
            if (!length || strLength >= length) {
              return string;
            }
            var mid = (length - strLength) / 2;
            return createPadding(nativeFloor(mid), chars) + string + createPadding(nativeCeil(mid), chars);
          }
          function padEnd(string, length, chars) {
            string = toString3(string);
            length = toInteger(length);
            var strLength = length ? stringSize(string) : 0;
            return length && strLength < length ? string + createPadding(length - strLength, chars) : string;
          }
          function padStart2(string, length, chars) {
            string = toString3(string);
            length = toInteger(length);
            var strLength = length ? stringSize(string) : 0;
            return length && strLength < length ? createPadding(length - strLength, chars) + string : string;
          }
          function parseInt2(string, radix, guard) {
            if (guard || radix == null) {
              radix = 0;
            } else if (radix) {
              radix = +radix;
            }
            return nativeParseInt(toString3(string).replace(reTrimStart, ""), radix || 0);
          }
          function repeat2(string, n, guard) {
            if (guard ? isIterateeCall(string, n, guard) : n === undefined2) {
              n = 1;
            } else {
              n = toInteger(n);
            }
            return baseRepeat(toString3(string), n);
          }
          function replace() {
            var args = arguments, string = toString3(args[0]);
            return args.length < 3 ? string : string.replace(args[1], args[2]);
          }
          var snakeCase = createCompounder(function(result2, word, index) {
            return result2 + (index ? "_" : "") + word.toLowerCase();
          });
          function split(string, separator2, limit) {
            if (limit && typeof limit != "number" && isIterateeCall(string, separator2, limit)) {
              separator2 = limit = undefined2;
            }
            limit = limit === undefined2 ? MAX_ARRAY_LENGTH : limit >>> 0;
            if (!limit) {
              return [];
            }
            string = toString3(string);
            if (string && (typeof separator2 == "string" || separator2 != null && !isRegExp(separator2))) {
              separator2 = baseToString(separator2);
              if (!separator2 && hasUnicode(string)) {
                return castSlice(stringToArray(string), 0, limit);
              }
            }
            return string.split(separator2, limit);
          }
          var startCase = createCompounder(function(result2, word, index) {
            return result2 + (index ? " " : "") + upperFirst(word);
          });
          function startsWith(string, target, position) {
            string = toString3(string);
            position = position == null ? 0 : baseClamp(toInteger(position), 0, string.length);
            target = baseToString(target);
            return string.slice(position, position + target.length) == target;
          }
          function template(string, options2, guard) {
            var settings = lodash.templateSettings;
            if (guard && isIterateeCall(string, options2, guard)) {
              options2 = undefined2;
            }
            string = toString3(string);
            options2 = assignInWith({}, options2, settings, customDefaultsAssignIn);
            var imports = assignInWith({}, options2.imports, settings.imports, customDefaultsAssignIn), importsKeys = keys(imports), importsValues = baseValues(imports, importsKeys);
            var isEscaping, isEvaluating, index = 0, interpolate = options2.interpolate || reNoMatch, source = "__p += '";
            var reDelimiters = RegExp2(
              (options2.escape || reNoMatch).source + "|" + interpolate.source + "|" + (interpolate === reInterpolate ? reEsTemplate : reNoMatch).source + "|" + (options2.evaluate || reNoMatch).source + "|$",
              "g"
            );
            var sourceURL = "//# sourceURL=" + (hasOwnProperty.call(options2, "sourceURL") ? (options2.sourceURL + "").replace(/\s/g, " ") : "lodash.templateSources[" + ++templateCounter + "]") + "\n";
            string.replace(reDelimiters, function(match, escapeValue, interpolateValue, esTemplateValue, evaluateValue, offset) {
              interpolateValue || (interpolateValue = esTemplateValue);
              source += string.slice(index, offset).replace(reUnescapedString, escapeStringChar);
              if (escapeValue) {
                isEscaping = true;
                source += "' +\n__e(" + escapeValue + ") +\n'";
              }
              if (evaluateValue) {
                isEvaluating = true;
                source += "';\n" + evaluateValue + ";\n__p += '";
              }
              if (interpolateValue) {
                source += "' +\n((__t = (" + interpolateValue + ")) == null ? '' : __t) +\n'";
              }
              index = offset + match.length;
              return match;
            });
            source += "';\n";
            var variable = hasOwnProperty.call(options2, "variable") && options2.variable;
            if (!variable) {
              source = "with (obj) {\n" + source + "\n}\n";
            } else if (reForbiddenIdentifierChars.test(variable)) {
              throw new Error2(INVALID_TEMPL_VAR_ERROR_TEXT);
            }
            source = (isEvaluating ? source.replace(reEmptyStringLeading, "") : source).replace(reEmptyStringMiddle, "$1").replace(reEmptyStringTrailing, "$1;");
            source = "function(" + (variable || "obj") + ") {\n" + (variable ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (isEscaping ? ", __e = _.escape" : "") + (isEvaluating ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + source + "return __p\n}";
            var result2 = attempt(function() {
              return Function2(importsKeys, sourceURL + "return " + source).apply(undefined2, importsValues);
            });
            result2.source = source;
            if (isError(result2)) {
              throw result2;
            }
            return result2;
          }
          function toLower(value) {
            return toString3(value).toLowerCase();
          }
          function toUpper(value) {
            return toString3(value).toUpperCase();
          }
          function trim(string, chars, guard) {
            string = toString3(string);
            if (string && (guard || chars === undefined2)) {
              return baseTrim(string);
            }
            if (!string || !(chars = baseToString(chars))) {
              return string;
            }
            var strSymbols = stringToArray(string), chrSymbols = stringToArray(chars), start = charsStartIndex(strSymbols, chrSymbols), end = charsEndIndex(strSymbols, chrSymbols) + 1;
            return castSlice(strSymbols, start, end).join("");
          }
          function trimEnd(string, chars, guard) {
            string = toString3(string);
            if (string && (guard || chars === undefined2)) {
              return string.slice(0, trimmedEndIndex(string) + 1);
            }
            if (!string || !(chars = baseToString(chars))) {
              return string;
            }
            var strSymbols = stringToArray(string), end = charsEndIndex(strSymbols, stringToArray(chars)) + 1;
            return castSlice(strSymbols, 0, end).join("");
          }
          function trimStart(string, chars, guard) {
            string = toString3(string);
            if (string && (guard || chars === undefined2)) {
              return string.replace(reTrimStart, "");
            }
            if (!string || !(chars = baseToString(chars))) {
              return string;
            }
            var strSymbols = stringToArray(string), start = charsStartIndex(strSymbols, stringToArray(chars));
            return castSlice(strSymbols, start).join("");
          }
          function truncate(string, options2) {
            var length = DEFAULT_TRUNC_LENGTH, omission = DEFAULT_TRUNC_OMISSION;
            if (isObject3(options2)) {
              var separator2 = "separator" in options2 ? options2.separator : separator2;
              length = "length" in options2 ? toInteger(options2.length) : length;
              omission = "omission" in options2 ? baseToString(options2.omission) : omission;
            }
            string = toString3(string);
            var strLength = string.length;
            if (hasUnicode(string)) {
              var strSymbols = stringToArray(string);
              strLength = strSymbols.length;
            }
            if (length >= strLength) {
              return string;
            }
            var end = length - stringSize(omission);
            if (end < 1) {
              return omission;
            }
            var result2 = strSymbols ? castSlice(strSymbols, 0, end).join("") : string.slice(0, end);
            if (separator2 === undefined2) {
              return result2 + omission;
            }
            if (strSymbols) {
              end += result2.length - end;
            }
            if (isRegExp(separator2)) {
              if (string.slice(end).search(separator2)) {
                var match, substring = result2;
                if (!separator2.global) {
                  separator2 = RegExp2(separator2.source, toString3(reFlags.exec(separator2)) + "g");
                }
                separator2.lastIndex = 0;
                while (match = separator2.exec(substring)) {
                  var newEnd = match.index;
                }
                result2 = result2.slice(0, newEnd === undefined2 ? end : newEnd);
              }
            } else if (string.indexOf(baseToString(separator2), end) != end) {
              var index = result2.lastIndexOf(separator2);
              if (index > -1) {
                result2 = result2.slice(0, index);
              }
            }
            return result2 + omission;
          }
          function unescape(string) {
            string = toString3(string);
            return string && reHasEscapedHtml.test(string) ? string.replace(reEscapedHtml, unescapeHtmlChar) : string;
          }
          var upperCase = createCompounder(function(result2, word, index) {
            return result2 + (index ? " " : "") + word.toUpperCase();
          });
          var upperFirst = createCaseFirst("toUpperCase");
          function words(string, pattern, guard) {
            string = toString3(string);
            pattern = guard ? undefined2 : pattern;
            if (pattern === undefined2) {
              return hasUnicodeWord(string) ? unicodeWords(string) : asciiWords(string);
            }
            return string.match(pattern) || [];
          }
          var attempt = baseRest(function(func, args) {
            try {
              return apply(func, undefined2, args);
            } catch (e) {
              return isError(e) ? e : new Error2(e);
            }
          });
          var bindAll = flatRest(function(object, methodNames) {
            arrayEach(methodNames, function(key) {
              key = toKey(key);
              baseAssignValue(object, key, bind(object[key], object));
            });
            return object;
          });
          function cond(pairs2) {
            var length = pairs2 == null ? 0 : pairs2.length, toIteratee = getIteratee();
            pairs2 = !length ? [] : arrayMap(pairs2, function(pair) {
              if (typeof pair[1] != "function") {
                throw new TypeError2(FUNC_ERROR_TEXT);
              }
              return [toIteratee(pair[0]), pair[1]];
            });
            return baseRest(function(args) {
              var index = -1;
              while (++index < length) {
                var pair = pairs2[index];
                if (apply(pair[0], this, args)) {
                  return apply(pair[1], this, args);
                }
              }
            });
          }
          function conforms(source) {
            return baseConforms(baseClone(source, CLONE_DEEP_FLAG));
          }
          function constant(value) {
            return function() {
              return value;
            };
          }
          function defaultTo(value, defaultValue) {
            return value == null || value !== value ? defaultValue : value;
          }
          var flow = createFlow();
          var flowRight = createFlow(true);
          function identity3(value) {
            return value;
          }
          function iteratee(func) {
            return baseIteratee(typeof func == "function" ? func : baseClone(func, CLONE_DEEP_FLAG));
          }
          function matches(source) {
            return baseMatches(baseClone(source, CLONE_DEEP_FLAG));
          }
          function matchesProperty(path, srcValue) {
            return baseMatchesProperty(path, baseClone(srcValue, CLONE_DEEP_FLAG));
          }
          var method = baseRest(function(path, args) {
            return function(object) {
              return baseInvoke(object, path, args);
            };
          });
          var methodOf = baseRest(function(object, args) {
            return function(path) {
              return baseInvoke(object, path, args);
            };
          });
          function mixin(object, source, options2) {
            var props = keys(source), methodNames = baseFunctions(source, props);
            if (options2 == null && !(isObject3(source) && (methodNames.length || !props.length))) {
              options2 = source;
              source = object;
              object = this;
              methodNames = baseFunctions(source, keys(source));
            }
            var chain2 = !(isObject3(options2) && "chain" in options2) || !!options2.chain, isFunc = isFunction(object);
            arrayEach(methodNames, function(methodName) {
              var func = source[methodName];
              object[methodName] = func;
              if (isFunc) {
                object.prototype[methodName] = function() {
                  var chainAll = this.__chain__;
                  if (chain2 || chainAll) {
                    var result2 = object(this.__wrapped__), actions = result2.__actions__ = copyArray(this.__actions__);
                    actions.push({ "func": func, "args": arguments, "thisArg": object });
                    result2.__chain__ = chainAll;
                    return result2;
                  }
                  return func.apply(object, arrayPush([this.value()], arguments));
                };
              }
            });
            return object;
          }
          function noConflict() {
            if (root._ === this) {
              root._ = oldDash;
            }
            return this;
          }
          function noop() {
          }
          function nthArg(n) {
            n = toInteger(n);
            return baseRest(function(args) {
              return baseNth(args, n);
            });
          }
          var over = createOver(arrayMap);
          var overEvery = createOver(arrayEvery);
          var overSome = createOver(arraySome);
          function property(path) {
            return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
          }
          function propertyOf(object) {
            return function(path) {
              return object == null ? undefined2 : baseGet(object, path);
            };
          }
          var range2 = createRange();
          var rangeRight = createRange(true);
          function stubArray() {
            return [];
          }
          function stubFalse() {
            return false;
          }
          function stubObject() {
            return {};
          }
          function stubString() {
            return "";
          }
          function stubTrue() {
            return true;
          }
          function times(n, iteratee2) {
            n = toInteger(n);
            if (n < 1 || n > MAX_SAFE_INTEGER) {
              return [];
            }
            var index = MAX_ARRAY_LENGTH, length = nativeMin(n, MAX_ARRAY_LENGTH);
            iteratee2 = getIteratee(iteratee2);
            n -= MAX_ARRAY_LENGTH;
            var result2 = baseTimes(length, iteratee2);
            while (++index < n) {
              iteratee2(index);
            }
            return result2;
          }
          function toPath(value) {
            if (isArray(value)) {
              return arrayMap(value, toKey);
            }
            return isSymbol(value) ? [value] : copyArray(stringToPath(toString3(value)));
          }
          function uniqueId(prefix) {
            var id = ++idCounter;
            return toString3(prefix) + id;
          }
          var add = createMathOperation(function(augend, addend) {
            return augend + addend;
          }, 0);
          var ceil = createRound("ceil");
          var divide = createMathOperation(function(dividend, divisor) {
            return dividend / divisor;
          }, 1);
          var floor = createRound("floor");
          function max(array) {
            return array && array.length ? baseExtremum(array, identity3, baseGt) : undefined2;
          }
          function maxBy2(array, iteratee2) {
            return array && array.length ? baseExtremum(array, getIteratee(iteratee2, 2), baseGt) : undefined2;
          }
          function mean(array) {
            return baseMean(array, identity3);
          }
          function meanBy(array, iteratee2) {
            return baseMean(array, getIteratee(iteratee2, 2));
          }
          function min(array) {
            return array && array.length ? baseExtremum(array, identity3, baseLt) : undefined2;
          }
          function minBy(array, iteratee2) {
            return array && array.length ? baseExtremum(array, getIteratee(iteratee2, 2), baseLt) : undefined2;
          }
          var multiply = createMathOperation(function(multiplier, multiplicand) {
            return multiplier * multiplicand;
          }, 1);
          var round = createRound("round");
          var subtract = createMathOperation(function(minuend, subtrahend) {
            return minuend - subtrahend;
          }, 0);
          function sum(array) {
            return array && array.length ? baseSum(array, identity3) : 0;
          }
          function sumBy(array, iteratee2) {
            return array && array.length ? baseSum(array, getIteratee(iteratee2, 2)) : 0;
          }
          lodash.after = after;
          lodash.ary = ary;
          lodash.assign = assign;
          lodash.assignIn = assignIn;
          lodash.assignInWith = assignInWith;
          lodash.assignWith = assignWith;
          lodash.at = at;
          lodash.before = before;
          lodash.bind = bind;
          lodash.bindAll = bindAll;
          lodash.bindKey = bindKey;
          lodash.castArray = castArray;
          lodash.chain = chain;
          lodash.chunk = chunk;
          lodash.compact = compact;
          lodash.concat = concat2;
          lodash.cond = cond;
          lodash.conforms = conforms;
          lodash.constant = constant;
          lodash.countBy = countBy;
          lodash.create = create;
          lodash.curry = curry;
          lodash.curryRight = curryRight;
          lodash.debounce = debounce;
          lodash.defaults = defaults;
          lodash.defaultsDeep = defaultsDeep;
          lodash.defer = defer;
          lodash.delay = delay;
          lodash.difference = difference;
          lodash.differenceBy = differenceBy;
          lodash.differenceWith = differenceWith;
          lodash.drop = drop;
          lodash.dropRight = dropRight;
          lodash.dropRightWhile = dropRightWhile;
          lodash.dropWhile = dropWhile;
          lodash.fill = fill;
          lodash.filter = filter;
          lodash.flatMap = flatMap;
          lodash.flatMapDeep = flatMapDeep;
          lodash.flatMapDepth = flatMapDepth;
          lodash.flatten = flatten2;
          lodash.flattenDeep = flattenDeep;
          lodash.flattenDepth = flattenDepth;
          lodash.flip = flip2;
          lodash.flow = flow;
          lodash.flowRight = flowRight;
          lodash.fromPairs = fromPairs;
          lodash.functions = functions;
          lodash.functionsIn = functionsIn;
          lodash.groupBy = groupBy;
          lodash.initial = initial;
          lodash.intersection = intersection;
          lodash.intersectionBy = intersectionBy;
          lodash.intersectionWith = intersectionWith;
          lodash.invert = invert;
          lodash.invertBy = invertBy;
          lodash.invokeMap = invokeMap;
          lodash.iteratee = iteratee;
          lodash.keyBy = keyBy;
          lodash.keys = keys;
          lodash.keysIn = keysIn;
          lodash.map = map2;
          lodash.mapKeys = mapKeys;
          lodash.mapValues = mapValues;
          lodash.matches = matches;
          lodash.matchesProperty = matchesProperty;
          lodash.memoize = memoize;
          lodash.merge = merge2;
          lodash.mergeWith = mergeWith;
          lodash.method = method;
          lodash.methodOf = methodOf;
          lodash.mixin = mixin;
          lodash.negate = negate;
          lodash.nthArg = nthArg;
          lodash.omit = omit;
          lodash.omitBy = omitBy;
          lodash.once = once;
          lodash.orderBy = orderBy;
          lodash.over = over;
          lodash.overArgs = overArgs;
          lodash.overEvery = overEvery;
          lodash.overSome = overSome;
          lodash.partial = partial;
          lodash.partialRight = partialRight;
          lodash.partition = partition;
          lodash.pick = pick;
          lodash.pickBy = pickBy2;
          lodash.property = property;
          lodash.propertyOf = propertyOf;
          lodash.pull = pull3;
          lodash.pullAll = pullAll;
          lodash.pullAllBy = pullAllBy;
          lodash.pullAllWith = pullAllWith;
          lodash.pullAt = pullAt;
          lodash.range = range2;
          lodash.rangeRight = rangeRight;
          lodash.rearg = rearg;
          lodash.reject = reject;
          lodash.remove = remove;
          lodash.rest = rest;
          lodash.reverse = reverse;
          lodash.sampleSize = sampleSize;
          lodash.set = set2;
          lodash.setWith = setWith;
          lodash.shuffle = shuffle;
          lodash.slice = slice;
          lodash.sortBy = sortBy;
          lodash.sortedUniq = sortedUniq;
          lodash.sortedUniqBy = sortedUniqBy;
          lodash.split = split;
          lodash.spread = spread;
          lodash.tail = tail;
          lodash.take = take;
          lodash.takeRight = takeRight;
          lodash.takeRightWhile = takeRightWhile;
          lodash.takeWhile = takeWhile;
          lodash.tap = tap;
          lodash.throttle = throttle;
          lodash.thru = thru;
          lodash.toArray = toArray2;
          lodash.toPairs = toPairs;
          lodash.toPairsIn = toPairsIn;
          lodash.toPath = toPath;
          lodash.toPlainObject = toPlainObject;
          lodash.transform = transform;
          lodash.unary = unary;
          lodash.union = union2;
          lodash.unionBy = unionBy;
          lodash.unionWith = unionWith;
          lodash.uniq = uniq3;
          lodash.uniqBy = uniqBy;
          lodash.uniqWith = uniqWith3;
          lodash.unset = unset;
          lodash.unzip = unzip;
          lodash.unzipWith = unzipWith;
          lodash.update = update;
          lodash.updateWith = updateWith;
          lodash.values = values2;
          lodash.valuesIn = valuesIn;
          lodash.without = without;
          lodash.words = words;
          lodash.wrap = wrap;
          lodash.xor = xor;
          lodash.xorBy = xorBy;
          lodash.xorWith = xorWith;
          lodash.zip = zip2;
          lodash.zipObject = zipObject;
          lodash.zipObjectDeep = zipObjectDeep;
          lodash.zipWith = zipWith;
          lodash.entries = toPairs;
          lodash.entriesIn = toPairsIn;
          lodash.extend = assignIn;
          lodash.extendWith = assignInWith;
          mixin(lodash, lodash);
          lodash.add = add;
          lodash.attempt = attempt;
          lodash.camelCase = camelCase;
          lodash.capitalize = capitalize;
          lodash.ceil = ceil;
          lodash.clamp = clamp;
          lodash.clone = clone2;
          lodash.cloneDeep = cloneDeep;
          lodash.cloneDeepWith = cloneDeepWith;
          lodash.cloneWith = cloneWith;
          lodash.conformsTo = conformsTo;
          lodash.deburr = deburr;
          lodash.defaultTo = defaultTo;
          lodash.divide = divide;
          lodash.endsWith = endsWith;
          lodash.eq = eq;
          lodash.escape = escape;
          lodash.escapeRegExp = escapeRegExp5;
          lodash.every = every;
          lodash.find = find;
          lodash.findIndex = findIndex;
          lodash.findKey = findKey;
          lodash.findLast = findLast2;
          lodash.findLastIndex = findLastIndex2;
          lodash.findLastKey = findLastKey;
          lodash.floor = floor;
          lodash.forEach = forEach;
          lodash.forEachRight = forEachRight;
          lodash.forIn = forIn;
          lodash.forInRight = forInRight;
          lodash.forOwn = forOwn;
          lodash.forOwnRight = forOwnRight;
          lodash.get = get2;
          lodash.gt = gt;
          lodash.gte = gte;
          lodash.has = has;
          lodash.hasIn = hasIn;
          lodash.head = head;
          lodash.identity = identity3;
          lodash.includes = includes;
          lodash.indexOf = indexOf;
          lodash.inRange = inRange;
          lodash.invoke = invoke;
          lodash.isArguments = isArguments;
          lodash.isArray = isArray;
          lodash.isArrayBuffer = isArrayBuffer;
          lodash.isArrayLike = isArrayLike;
          lodash.isArrayLikeObject = isArrayLikeObject;
          lodash.isBoolean = isBoolean2;
          lodash.isBuffer = isBuffer;
          lodash.isDate = isDate;
          lodash.isElement = isElement;
          lodash.isEmpty = isEmpty;
          lodash.isEqual = isEqual2;
          lodash.isEqualWith = isEqualWith;
          lodash.isError = isError;
          lodash.isFinite = isFinite;
          lodash.isFunction = isFunction;
          lodash.isInteger = isInteger2;
          lodash.isLength = isLength;
          lodash.isMap = isMap;
          lodash.isMatch = isMatch;
          lodash.isMatchWith = isMatchWith;
          lodash.isNaN = isNaN2;
          lodash.isNative = isNative;
          lodash.isNil = isNil;
          lodash.isNull = isNull2;
          lodash.isNumber = isNumber;
          lodash.isObject = isObject3;
          lodash.isObjectLike = isObjectLike;
          lodash.isPlainObject = isPlainObject2;
          lodash.isRegExp = isRegExp;
          lodash.isSafeInteger = isSafeInteger;
          lodash.isSet = isSet;
          lodash.isString = isString2;
          lodash.isSymbol = isSymbol;
          lodash.isTypedArray = isTypedArray;
          lodash.isUndefined = isUndefined;
          lodash.isWeakMap = isWeakMap;
          lodash.isWeakSet = isWeakSet;
          lodash.join = join;
          lodash.kebabCase = kebabCase;
          lodash.last = last;
          lodash.lastIndexOf = lastIndexOf;
          lodash.lowerCase = lowerCase;
          lodash.lowerFirst = lowerFirst;
          lodash.lt = lt;
          lodash.lte = lte;
          lodash.max = max;
          lodash.maxBy = maxBy2;
          lodash.mean = mean;
          lodash.meanBy = meanBy;
          lodash.min = min;
          lodash.minBy = minBy;
          lodash.stubArray = stubArray;
          lodash.stubFalse = stubFalse;
          lodash.stubObject = stubObject;
          lodash.stubString = stubString;
          lodash.stubTrue = stubTrue;
          lodash.multiply = multiply;
          lodash.nth = nth;
          lodash.noConflict = noConflict;
          lodash.noop = noop;
          lodash.now = now;
          lodash.pad = pad;
          lodash.padEnd = padEnd;
          lodash.padStart = padStart2;
          lodash.parseInt = parseInt2;
          lodash.random = random;
          lodash.reduce = reduce;
          lodash.reduceRight = reduceRight;
          lodash.repeat = repeat2;
          lodash.replace = replace;
          lodash.result = result;
          lodash.round = round;
          lodash.runInContext = runInContext2;
          lodash.sample = sample;
          lodash.size = size;
          lodash.snakeCase = snakeCase;
          lodash.some = some;
          lodash.sortedIndex = sortedIndex;
          lodash.sortedIndexBy = sortedIndexBy2;
          lodash.sortedIndexOf = sortedIndexOf;
          lodash.sortedLastIndex = sortedLastIndex;
          lodash.sortedLastIndexBy = sortedLastIndexBy;
          lodash.sortedLastIndexOf = sortedLastIndexOf;
          lodash.startCase = startCase;
          lodash.startsWith = startsWith;
          lodash.subtract = subtract;
          lodash.sum = sum;
          lodash.sumBy = sumBy;
          lodash.template = template;
          lodash.times = times;
          lodash.toFinite = toFinite;
          lodash.toInteger = toInteger;
          lodash.toLength = toLength;
          lodash.toLower = toLower;
          lodash.toNumber = toNumber;
          lodash.toSafeInteger = toSafeInteger;
          lodash.toString = toString3;
          lodash.toUpper = toUpper;
          lodash.trim = trim;
          lodash.trimEnd = trimEnd;
          lodash.trimStart = trimStart;
          lodash.truncate = truncate;
          lodash.unescape = unescape;
          lodash.uniqueId = uniqueId;
          lodash.upperCase = upperCase;
          lodash.upperFirst = upperFirst;
          lodash.each = forEach;
          lodash.eachRight = forEachRight;
          lodash.first = head;
          mixin(lodash, function() {
            var source = {};
            baseForOwn(lodash, function(func, methodName) {
              if (!hasOwnProperty.call(lodash.prototype, methodName)) {
                source[methodName] = func;
              }
            });
            return source;
          }(), { "chain": false });
          lodash.VERSION = VERSION;
          arrayEach(["bind", "bindKey", "curry", "curryRight", "partial", "partialRight"], function(methodName) {
            lodash[methodName].placeholder = lodash;
          });
          arrayEach(["drop", "take"], function(methodName, index) {
            LazyWrapper.prototype[methodName] = function(n) {
              n = n === undefined2 ? 1 : nativeMax(toInteger(n), 0);
              var result2 = this.__filtered__ && !index ? new LazyWrapper(this) : this.clone();
              if (result2.__filtered__) {
                result2.__takeCount__ = nativeMin(n, result2.__takeCount__);
              } else {
                result2.__views__.push({
                  "size": nativeMin(n, MAX_ARRAY_LENGTH),
                  "type": methodName + (result2.__dir__ < 0 ? "Right" : "")
                });
              }
              return result2;
            };
            LazyWrapper.prototype[methodName + "Right"] = function(n) {
              return this.reverse()[methodName](n).reverse();
            };
          });
          arrayEach(["filter", "map", "takeWhile"], function(methodName, index) {
            var type2 = index + 1, isFilter = type2 == LAZY_FILTER_FLAG || type2 == LAZY_WHILE_FLAG;
            LazyWrapper.prototype[methodName] = function(iteratee2) {
              var result2 = this.clone();
              result2.__iteratees__.push({
                "iteratee": getIteratee(iteratee2, 3),
                "type": type2
              });
              result2.__filtered__ = result2.__filtered__ || isFilter;
              return result2;
            };
          });
          arrayEach(["head", "last"], function(methodName, index) {
            var takeName = "take" + (index ? "Right" : "");
            LazyWrapper.prototype[methodName] = function() {
              return this[takeName](1).value()[0];
            };
          });
          arrayEach(["initial", "tail"], function(methodName, index) {
            var dropName = "drop" + (index ? "" : "Right");
            LazyWrapper.prototype[methodName] = function() {
              return this.__filtered__ ? new LazyWrapper(this) : this[dropName](1);
            };
          });
          LazyWrapper.prototype.compact = function() {
            return this.filter(identity3);
          };
          LazyWrapper.prototype.find = function(predicate) {
            return this.filter(predicate).head();
          };
          LazyWrapper.prototype.findLast = function(predicate) {
            return this.reverse().find(predicate);
          };
          LazyWrapper.prototype.invokeMap = baseRest(function(path, args) {
            if (typeof path == "function") {
              return new LazyWrapper(this);
            }
            return this.map(function(value) {
              return baseInvoke(value, path, args);
            });
          });
          LazyWrapper.prototype.reject = function(predicate) {
            return this.filter(negate(getIteratee(predicate)));
          };
          LazyWrapper.prototype.slice = function(start, end) {
            start = toInteger(start);
            var result2 = this;
            if (result2.__filtered__ && (start > 0 || end < 0)) {
              return new LazyWrapper(result2);
            }
            if (start < 0) {
              result2 = result2.takeRight(-start);
            } else if (start) {
              result2 = result2.drop(start);
            }
            if (end !== undefined2) {
              end = toInteger(end);
              result2 = end < 0 ? result2.dropRight(-end) : result2.take(end - start);
            }
            return result2;
          };
          LazyWrapper.prototype.takeRightWhile = function(predicate) {
            return this.reverse().takeWhile(predicate).reverse();
          };
          LazyWrapper.prototype.toArray = function() {
            return this.take(MAX_ARRAY_LENGTH);
          };
          baseForOwn(LazyWrapper.prototype, function(func, methodName) {
            var checkIteratee = /^(?:filter|find|map|reject)|While$/.test(methodName), isTaker = /^(?:head|last)$/.test(methodName), lodashFunc = lodash[isTaker ? "take" + (methodName == "last" ? "Right" : "") : methodName], retUnwrapped = isTaker || /^find/.test(methodName);
            if (!lodashFunc) {
              return;
            }
            lodash.prototype[methodName] = function() {
              var value = this.__wrapped__, args = isTaker ? [1] : arguments, isLazy = value instanceof LazyWrapper, iteratee2 = args[0], useLazy = isLazy || isArray(value);
              var interceptor = function(value2) {
                var result3 = lodashFunc.apply(lodash, arrayPush([value2], args));
                return isTaker && chainAll ? result3[0] : result3;
              };
              if (useLazy && checkIteratee && typeof iteratee2 == "function" && iteratee2.length != 1) {
                isLazy = useLazy = false;
              }
              var chainAll = this.__chain__, isHybrid = !!this.__actions__.length, isUnwrapped = retUnwrapped && !chainAll, onlyLazy = isLazy && !isHybrid;
              if (!retUnwrapped && useLazy) {
                value = onlyLazy ? value : new LazyWrapper(this);
                var result2 = func.apply(value, args);
                result2.__actions__.push({ "func": thru, "args": [interceptor], "thisArg": undefined2 });
                return new LodashWrapper(result2, chainAll);
              }
              if (isUnwrapped && onlyLazy) {
                return func.apply(this, args);
              }
              result2 = this.thru(interceptor);
              return isUnwrapped ? isTaker ? result2.value()[0] : result2.value() : result2;
            };
          });
          arrayEach(["pop", "push", "shift", "sort", "splice", "unshift"], function(methodName) {
            var func = arrayProto[methodName], chainName = /^(?:push|sort|unshift)$/.test(methodName) ? "tap" : "thru", retUnwrapped = /^(?:pop|shift)$/.test(methodName);
            lodash.prototype[methodName] = function() {
              var args = arguments;
              if (retUnwrapped && !this.__chain__) {
                var value = this.value();
                return func.apply(isArray(value) ? value : [], args);
              }
              return this[chainName](function(value2) {
                return func.apply(isArray(value2) ? value2 : [], args);
              });
            };
          });
          baseForOwn(LazyWrapper.prototype, function(func, methodName) {
            var lodashFunc = lodash[methodName];
            if (lodashFunc) {
              var key = lodashFunc.name + "";
              if (!hasOwnProperty.call(realNames, key)) {
                realNames[key] = [];
              }
              realNames[key].push({ "name": methodName, "func": lodashFunc });
            }
          });
          realNames[createHybrid(undefined2, WRAP_BIND_KEY_FLAG).name] = [{
            "name": "wrapper",
            "func": undefined2
          }];
          LazyWrapper.prototype.clone = lazyClone;
          LazyWrapper.prototype.reverse = lazyReverse;
          LazyWrapper.prototype.value = lazyValue;
          lodash.prototype.at = wrapperAt;
          lodash.prototype.chain = wrapperChain;
          lodash.prototype.commit = wrapperCommit;
          lodash.prototype.next = wrapperNext;
          lodash.prototype.plant = wrapperPlant;
          lodash.prototype.reverse = wrapperReverse;
          lodash.prototype.toJSON = lodash.prototype.valueOf = lodash.prototype.value = wrapperValue;
          lodash.prototype.first = lodash.prototype.head;
          if (symIterator) {
            lodash.prototype[symIterator] = wrapperToIterator;
          }
          return lodash;
        };
        var _ = runInContext();
        if (typeof define == "function" && typeof define.amd == "object" && define.amd) {
          root._ = _;
          define(function() {
            return _;
          });
        } else if (freeModule) {
          (freeModule.exports = _)._ = _;
          freeExports._ = _;
        } else {
          root._ = _;
        }
      }).call(exports);
    }
  });

  // node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/sanitize-html-browser.js
  var require_sanitize_html_browser = __commonJS({
    "node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/sanitize-html-browser.js"(exports, module) {
      module.exports = function sanitizeHtml(text, opts) {
        if ((typeof text == "string" || text instanceof String) && typeof document !== "undefined") {
          var $div = document.createElement("DIV");
          $div.innerHTML = text;
          text = ($div.textContent || "").trim();
        } else if (typeof text === "object" && text.textContent) {
          text = (text.textContent || "").trim();
        }
        return text;
      };
    }
  });

  // node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/stringHelper.js
  var require_stringHelper = __commonJS({
    "node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/stringHelper.js"(exports) {
      exports.endsWithChar = function ends_with_char(word, c) {
        if (c.length > 1) {
          return c.indexOf(word.slice(-1)) > -1;
        }
        return word.slice(-1) === c;
      };
      exports.endsWith = function ends_with(word, end) {
        return word.slice(word.length - end.length) === end;
      };
    }
  });

  // node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/Match.js
  var require_Match = __commonJS({
    "node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/Match.js"(exports) {
      var abbreviations;
      var englishAbbreviations = [
        "al",
        "adj",
        "assn",
        "Ave",
        "BSc",
        "MSc",
        "Cell",
        "Ch",
        "Co",
        "cc",
        "Corp",
        "Dem",
        "Dept",
        "ed",
        "eg",
        "Eq",
        "Eqs",
        "est",
        "est",
        "etc",
        "Ex",
        "ext",
        // + number?
        "Fig",
        "fig",
        "Figs",
        "figs",
        "i.e",
        "ie",
        "Inc",
        "inc",
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Sept",
        "Oct",
        "Nov",
        "Dec",
        "jr",
        "mi",
        "Miss",
        "Mrs",
        "Mr",
        "Ms",
        "Mol",
        "mt",
        "mts",
        "no",
        "Nos",
        "PhD",
        "MD",
        "BA",
        "MA",
        "MM",
        "pl",
        "pop",
        "pp",
        "Prof",
        "Dr",
        "pt",
        "Ref",
        "Refs",
        "Rep",
        "repr",
        "rev",
        "Sec",
        "Secs",
        "Sgt",
        "Col",
        "Gen",
        "Rep",
        "Sen",
        "Gov",
        "Lt",
        "Maj",
        "Capt",
        "St",
        "Sr",
        "sr",
        "Jr",
        "jr",
        "Rev",
        "Sun",
        "Mon",
        "Tu",
        "Tue",
        "Tues",
        "Wed",
        "Th",
        "Thu",
        "Thur",
        "Thurs",
        "Fri",
        "Sat",
        "trans",
        "Univ",
        "Viz",
        "Vol",
        "vs",
        "v"
      ];
      exports.setAbbreviations = function(abbr) {
        if (abbr) {
          abbreviations = abbr;
        } else {
          abbreviations = englishAbbreviations;
        }
      };
      var isCapitalized = exports.isCapitalized = function(str2) {
        return /^[A-Z][a-z].*/.test(str2) || isNumber(str2);
      };
      exports.isSentenceStarter = function(str2) {
        return isCapitalized(str2) || /``|"|'/.test(str2.substring(0, 2));
      };
      exports.isCommonAbbreviation = function(str2) {
        var noSymbols = str2.replace(/[-'`~!@#$%^&*()_|+=?;:'",.<>\{\}\[\]\\\/]/gi, "");
        return ~abbreviations.indexOf(noSymbols);
      };
      exports.isTimeAbbreviation = function(word, next) {
        if (word === "a.m." || word === "p.m.") {
          var tmp = next.replace(/\W+/g, "").slice(-3).toLowerCase();
          if (tmp === "day") {
            return true;
          }
        }
        return false;
      };
      exports.isDottedAbbreviation = function(word) {
        var matches = word.replace(/[\(\)\[\]\{\}]/g, "").match(/(.\.)*/);
        return matches && matches[0].length > 0;
      };
      exports.isCustomAbbreviation = function(str2) {
        if (str2.length <= 3) {
          return true;
        }
        return isCapitalized(str2);
      };
      exports.isNameAbbreviation = function(wordCount, words) {
        if (words.length > 0) {
          if (wordCount < 5 && words[0].length < 6 && isCapitalized(words[0])) {
            return true;
          }
          var capitalized = words.filter(function(str2) {
            return /[A-Z]/.test(str2.charAt(0));
          });
          return capitalized.length >= 3;
        }
        return false;
      };
      var isNumber = exports.isNumber = function(str2, dotPos) {
        if (dotPos) {
          str2 = str2.slice(dotPos - 1, dotPos + 2);
        }
        return !isNaN(str2);
      };
      exports.isPhoneNr = function(str2) {
        return str2.match(/^(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?$/);
      };
      exports.isURL = function(str2) {
        return str2.match(/[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/);
      };
      exports.isConcatenated = function(word) {
        var i = 0;
        if ((i = word.indexOf(".")) > -1 || (i = word.indexOf("!")) > -1 || (i = word.indexOf("?")) > -1) {
          var c = word.charAt(i + 1);
          if (c.match(/[a-zA-Z].*/)) {
            return [word.slice(0, i), word.slice(i + 1)];
          }
        }
        return false;
      };
      exports.isBoundaryChar = function(word) {
        return word === "." || word === "!" || word === "?";
      };
    }
  });

  // node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/tokenizer.js
  var require_tokenizer = __commonJS({
    "node_modules/.pnpm/sbd@1.0.19/node_modules/sbd/lib/tokenizer.js"(exports) {
      var sanitizeHtml = require_sanitize_html_browser();
      var stringHelper = require_stringHelper();
      var Match = require_Match();
      var newline_placeholder = " @~@ ";
      var newline_placeholder_t = newline_placeholder.trim();
      var whiteSpaceCheck = new RegExp("\\S", "");
      var addNewLineBoundaries = new RegExp("\\n+|[-#=_+*]{4,}", "g");
      var splitIntoWords = new RegExp("\\S+|\\n", "g");
      exports.sentences = function(text, user_options) {
        if (!text || typeof text !== "string" || !text.length) {
          return [];
        }
        if (!whiteSpaceCheck.test(text)) {
          return [];
        }
        var options2 = {
          "newline_boundaries": false,
          "html_boundaries": false,
          "html_boundaries_tags": ["p", "div", "ul", "ol"],
          "sanitize": false,
          "allowed_tags": false,
          "preserve_whitespace": false,
          "abbreviations": null
        };
        if (typeof user_options === "boolean") {
          options2.newline_boundaries = true;
        } else {
          for (var k in user_options) {
            options2[k] = user_options[k];
          }
        }
        Match.setAbbreviations(options2.abbreviations);
        if (options2.newline_boundaries) {
          text = text.replace(addNewLineBoundaries, newline_placeholder);
        }
        if (options2.html_boundaries) {
          var html_boundaries_regexp = "(<br\\s*\\/?>|<\\/(" + options2.html_boundaries_tags.join("|") + ")>)";
          var re = new RegExp(html_boundaries_regexp, "g");
          text = text.replace(re, "$1" + newline_placeholder);
        }
        if (options2.sanitize || options2.allowed_tags) {
          if (!options2.allowed_tags) {
            options2.allowed_tags = [""];
          }
          text = sanitizeHtml(text, { "allowedTags": options2.allowed_tags });
        }
        var words;
        var tokens;
        if (options2.preserve_whitespace) {
          tokens = text.split(/(<br\s*\/?>|\S+|\n+)/);
          words = tokens.filter(function(token, ii) {
            return ii % 2;
          });
        } else {
          words = text.trim().match(splitIntoWords);
        }
        var wordCount = 0;
        var index = 0;
        var temp = [];
        var sentences2 = [];
        var current = [];
        if (!words || !words.length) {
          return [];
        }
        for (var i = 0, L = words.length; i < L; i++) {
          wordCount++;
          current.push(words[i]);
          if (~words[i].indexOf(",")) {
            wordCount = 0;
          }
          if (Match.isBoundaryChar(words[i]) || stringHelper.endsWithChar(words[i], "?!") || words[i] === newline_placeholder_t) {
            if ((options2.newline_boundaries || options2.html_boundaries) && words[i] === newline_placeholder_t) {
              current.pop();
            }
            sentences2.push(current);
            wordCount = 0;
            current = [];
            continue;
          }
          if (stringHelper.endsWithChar(words[i], '"') || stringHelper.endsWithChar(words[i], "\u201D")) {
            words[i] = words[i].slice(0, -1);
          }
          if (stringHelper.endsWithChar(words[i], ".")) {
            if (i + 1 < L) {
              if (words[i].length === 2 && isNaN(words[i].charAt(0))) {
                continue;
              }
              if (Match.isCommonAbbreviation(words[i])) {
                continue;
              }
              if (Match.isSentenceStarter(words[i + 1])) {
                if (Match.isTimeAbbreviation(words[i], words[i + 1])) {
                  continue;
                }
                if (Match.isNameAbbreviation(wordCount, words.slice(i, 6))) {
                  continue;
                }
                if (Match.isNumber(words[i + 1])) {
                  if (Match.isCustomAbbreviation(words[i])) {
                    continue;
                  }
                }
              } else {
                if (stringHelper.endsWith(words[i], "..")) {
                  continue;
                }
                if (Match.isDottedAbbreviation(words[i])) {
                  continue;
                }
                if (Match.isNameAbbreviation(wordCount, words.slice(i, 5))) {
                  continue;
                }
              }
            }
            sentences2.push(current);
            current = [];
            wordCount = 0;
            continue;
          }
          if ((index = words[i].indexOf(".")) > -1) {
            if (Match.isNumber(words[i], index)) {
              continue;
            }
            if (Match.isDottedAbbreviation(words[i])) {
              continue;
            }
            if (Match.isURL(words[i]) || Match.isPhoneNr(words[i])) {
              continue;
            }
          }
          if (temp = Match.isConcatenated(words[i])) {
            current.pop();
            current.push(temp[0]);
            sentences2.push(current);
            current = [];
            wordCount = 0;
            current.push(temp[1]);
          }
        }
        if (current.length) {
          sentences2.push(current);
        }
        sentences2 = sentences2.filter(function(s) {
          return s.length > 0;
        });
        var result = sentences2.slice(1).reduce(function(out, sentence) {
          var lastSentence = out[out.length - 1];
          if (lastSentence.length === 1 && /^.{1,2}[.]$/.test(lastSentence[0])) {
            if (!/[.]/.test(sentence[0])) {
              out.pop();
              out.push(lastSentence.concat(sentence));
              return out;
            }
          }
          out.push(sentence);
          return out;
        }, [sentences2[0]]);
        return result.map(function(sentence, ii) {
          if (options2.preserve_whitespace && !options2.newline_boundaries && !options2.html_boundaries) {
            var tokenCount = sentence.length * 2;
            if (ii === 0) {
              tokenCount += 1;
            }
            return tokens.splice(0, tokenCount).join("");
          }
          return sentence.join(" ");
        });
      };
    }
  });

  // packages/common/out/index.js
  var import_lodash_es = __toESM(require_lodash(), 1);
  var import_lodash_es2 = __toESM(require_lodash(), 1);
  var import_lodash_es3 = __toESM(require_lodash(), 1);
  var import_lodash_es4 = __toESM(require_lodash(), 1);

  // node_modules/.pnpm/itertools@2.2.5/node_modules/itertools/dist/index.js
  function* flatten(iterableOfIterables) {
    for (const iterable of iterableOfIterables) {
      for (const item of iterable) {
        yield item;
      }
    }
  }
  function* itake(n, iterable) {
    const it = iter(iterable);
    let count2 = n;
    while (count2-- > 0) {
      const s = it.next();
      if (!s.done) {
        yield s.value;
      } else {
        return;
      }
    }
  }
  var SENTINEL = Symbol();
  function* ifilter(iterable, predicate) {
    for (const value of iterable) {
      if (predicate(value)) {
        yield value;
      }
    }
  }
  function* imap(iterable, mapper) {
    for (const value of iterable) {
      yield mapper(value);
    }
  }
  function* islice(iterable, stopOrStart, possiblyStop, step = 1) {
    let start, stop;
    if (possiblyStop !== void 0) {
      start = stopOrStart;
      stop = possiblyStop;
    } else {
      start = 0;
      stop = stopOrStart;
    }
    if (start < 0)
      throw new Error("start cannot be negative");
    if (stop !== null && stop < 0)
      throw new Error("stop cannot be negative");
    if (step <= 0)
      throw new Error("step cannot be negative");
    let i = -1;
    const it = iter(iterable);
    let res;
    while (true) {
      i++;
      if (stop !== null && i >= stop)
        return;
      res = it.next();
      if (res.done)
        return;
      if (i < start)
        continue;
      if ((i - start) % step === 0) {
        yield res.value;
      }
    }
  }
  function iter(iterable) {
    return iterable[Symbol.iterator]();
  }
  function flatmap(iterable, mapper) {
    return flatten(imap(iterable, mapper));
  }

  // node_modules/.pnpm/js-yaml@4.1.0/node_modules/js-yaml/dist/js-yaml.mjs
  function isNothing(subject) {
    return typeof subject === "undefined" || subject === null;
  }
  function isObject(subject) {
    return typeof subject === "object" && subject !== null;
  }
  function toArray(sequence) {
    if (Array.isArray(sequence))
      return sequence;
    else if (isNothing(sequence))
      return [];
    return [sequence];
  }
  function extend(target, source) {
    var index, length, key, sourceKeys;
    if (source) {
      sourceKeys = Object.keys(source);
      for (index = 0, length = sourceKeys.length; index < length; index += 1) {
        key = sourceKeys[index];
        target[key] = source[key];
      }
    }
    return target;
  }
  function repeat(string, count) {
    var result = "", cycle;
    for (cycle = 0; cycle < count; cycle += 1) {
      result += string;
    }
    return result;
  }
  function isNegativeZero(number) {
    return number === 0 && Number.NEGATIVE_INFINITY === 1 / number;
  }
  var isNothing_1 = isNothing;
  var isObject_1 = isObject;
  var toArray_1 = toArray;
  var repeat_1 = repeat;
  var isNegativeZero_1 = isNegativeZero;
  var extend_1 = extend;
  var common = {
    isNothing: isNothing_1,
    isObject: isObject_1,
    toArray: toArray_1,
    repeat: repeat_1,
    isNegativeZero: isNegativeZero_1,
    extend: extend_1
  };
  function formatError(exception2, compact) {
    var where = "", message = exception2.reason || "(unknown reason)";
    if (!exception2.mark)
      return message;
    if (exception2.mark.name) {
      where += 'in "' + exception2.mark.name + '" ';
    }
    where += "(" + (exception2.mark.line + 1) + ":" + (exception2.mark.column + 1) + ")";
    if (!compact && exception2.mark.snippet) {
      where += "\n\n" + exception2.mark.snippet;
    }
    return message + " " + where;
  }
  function YAMLException$1(reason, mark) {
    Error.call(this);
    this.name = "YAMLException";
    this.reason = reason;
    this.mark = mark;
    this.message = formatError(this, false);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error().stack || "";
    }
  }
  YAMLException$1.prototype = Object.create(Error.prototype);
  YAMLException$1.prototype.constructor = YAMLException$1;
  YAMLException$1.prototype.toString = function toString(compact) {
    return this.name + ": " + formatError(this, compact);
  };
  var exception = YAMLException$1;
  function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
    var head = "";
    var tail = "";
    var maxHalfLength = Math.floor(maxLineLength / 2) - 1;
    if (position - lineStart > maxHalfLength) {
      head = " ... ";
      lineStart = position - maxHalfLength + head.length;
    }
    if (lineEnd - position > maxHalfLength) {
      tail = " ...";
      lineEnd = position + maxHalfLength - tail.length;
    }
    return {
      str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "\u2192") + tail,
      pos: position - lineStart + head.length
      // relative position
    };
  }
  function padStart(string, max) {
    return common.repeat(" ", max - string.length) + string;
  }
  function makeSnippet(mark, options2) {
    options2 = Object.create(options2 || null);
    if (!mark.buffer)
      return null;
    if (!options2.maxLength)
      options2.maxLength = 79;
    if (typeof options2.indent !== "number")
      options2.indent = 1;
    if (typeof options2.linesBefore !== "number")
      options2.linesBefore = 3;
    if (typeof options2.linesAfter !== "number")
      options2.linesAfter = 2;
    var re = /\r?\n|\r|\0/g;
    var lineStarts = [0];
    var lineEnds = [];
    var match;
    var foundLineNo = -1;
    while (match = re.exec(mark.buffer)) {
      lineEnds.push(match.index);
      lineStarts.push(match.index + match[0].length);
      if (mark.position <= match.index && foundLineNo < 0) {
        foundLineNo = lineStarts.length - 2;
      }
    }
    if (foundLineNo < 0)
      foundLineNo = lineStarts.length - 1;
    var result = "", i, line;
    var lineNoLength = Math.min(mark.line + options2.linesAfter, lineEnds.length).toString().length;
    var maxLineLength = options2.maxLength - (options2.indent + lineNoLength + 3);
    for (i = 1; i <= options2.linesBefore; i++) {
      if (foundLineNo - i < 0)
        break;
      line = getLine(
        mark.buffer,
        lineStarts[foundLineNo - i],
        lineEnds[foundLineNo - i],
        mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]),
        maxLineLength
      );
      result = common.repeat(" ", options2.indent) + padStart((mark.line - i + 1).toString(), lineNoLength) + " | " + line.str + "\n" + result;
    }
    line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
    result += common.repeat(" ", options2.indent) + padStart((mark.line + 1).toString(), lineNoLength) + " | " + line.str + "\n";
    result += common.repeat("-", options2.indent + lineNoLength + 3 + line.pos) + "^\n";
    for (i = 1; i <= options2.linesAfter; i++) {
      if (foundLineNo + i >= lineEnds.length)
        break;
      line = getLine(
        mark.buffer,
        lineStarts[foundLineNo + i],
        lineEnds[foundLineNo + i],
        mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]),
        maxLineLength
      );
      result += common.repeat(" ", options2.indent) + padStart((mark.line + i + 1).toString(), lineNoLength) + " | " + line.str + "\n";
    }
    return result.replace(/\n$/, "");
  }
  var snippet = makeSnippet;
  var TYPE_CONSTRUCTOR_OPTIONS = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ];
  var YAML_NODE_KINDS = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function compileStyleAliases(map2) {
    var result = {};
    if (map2 !== null) {
      Object.keys(map2).forEach(function(style) {
        map2[style].forEach(function(alias) {
          result[String(alias)] = style;
        });
      });
    }
    return result;
  }
  function Type$1(tag, options2) {
    options2 = options2 || {};
    Object.keys(options2).forEach(function(name) {
      if (TYPE_CONSTRUCTOR_OPTIONS.indexOf(name) === -1) {
        throw new exception('Unknown option "' + name + '" is met in definition of "' + tag + '" YAML type.');
      }
    });
    this.options = options2;
    this.tag = tag;
    this.kind = options2["kind"] || null;
    this.resolve = options2["resolve"] || function() {
      return true;
    };
    this.construct = options2["construct"] || function(data) {
      return data;
    };
    this.instanceOf = options2["instanceOf"] || null;
    this.predicate = options2["predicate"] || null;
    this.represent = options2["represent"] || null;
    this.representName = options2["representName"] || null;
    this.defaultStyle = options2["defaultStyle"] || null;
    this.multi = options2["multi"] || false;
    this.styleAliases = compileStyleAliases(options2["styleAliases"] || null);
    if (YAML_NODE_KINDS.indexOf(this.kind) === -1) {
      throw new exception('Unknown kind "' + this.kind + '" is specified for "' + tag + '" YAML type.');
    }
  }
  var type = Type$1;
  function compileList(schema3, name) {
    var result = [];
    schema3[name].forEach(function(currentType) {
      var newIndex = result.length;
      result.forEach(function(previousType, previousIndex) {
        if (previousType.tag === currentType.tag && previousType.kind === currentType.kind && previousType.multi === currentType.multi) {
          newIndex = previousIndex;
        }
      });
      result[newIndex] = currentType;
    });
    return result;
  }
  function compileMap() {
    var result = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    }, index, length;
    function collectType(type2) {
      if (type2.multi) {
        result.multi[type2.kind].push(type2);
        result.multi["fallback"].push(type2);
      } else {
        result[type2.kind][type2.tag] = result["fallback"][type2.tag] = type2;
      }
    }
    for (index = 0, length = arguments.length; index < length; index += 1) {
      arguments[index].forEach(collectType);
    }
    return result;
  }
  function Schema$1(definition) {
    return this.extend(definition);
  }
  Schema$1.prototype.extend = function extend2(definition) {
    var implicit = [];
    var explicit = [];
    if (definition instanceof type) {
      explicit.push(definition);
    } else if (Array.isArray(definition)) {
      explicit = explicit.concat(definition);
    } else if (definition && (Array.isArray(definition.implicit) || Array.isArray(definition.explicit))) {
      if (definition.implicit)
        implicit = implicit.concat(definition.implicit);
      if (definition.explicit)
        explicit = explicit.concat(definition.explicit);
    } else {
      throw new exception("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    }
    implicit.forEach(function(type$1) {
      if (!(type$1 instanceof type)) {
        throw new exception("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      }
      if (type$1.loadKind && type$1.loadKind !== "scalar") {
        throw new exception("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      }
      if (type$1.multi) {
        throw new exception("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
      }
    });
    explicit.forEach(function(type$1) {
      if (!(type$1 instanceof type)) {
        throw new exception("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      }
    });
    var result = Object.create(Schema$1.prototype);
    result.implicit = (this.implicit || []).concat(implicit);
    result.explicit = (this.explicit || []).concat(explicit);
    result.compiledImplicit = compileList(result, "implicit");
    result.compiledExplicit = compileList(result, "explicit");
    result.compiledTypeMap = compileMap(result.compiledImplicit, result.compiledExplicit);
    return result;
  };
  var schema = Schema$1;
  var str = new type("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(data) {
      return data !== null ? data : "";
    }
  });
  var seq = new type("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(data) {
      return data !== null ? data : [];
    }
  });
  var map = new type("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(data) {
      return data !== null ? data : {};
    }
  });
  var failsafe = new schema({
    explicit: [
      str,
      seq,
      map
    ]
  });
  function resolveYamlNull(data) {
    if (data === null)
      return true;
    var max = data.length;
    return max === 1 && data === "~" || max === 4 && (data === "null" || data === "Null" || data === "NULL");
  }
  function constructYamlNull() {
    return null;
  }
  function isNull(object) {
    return object === null;
  }
  var _null = new type("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: resolveYamlNull,
    construct: constructYamlNull,
    predicate: isNull,
    represent: {
      canonical: function() {
        return "~";
      },
      lowercase: function() {
        return "null";
      },
      uppercase: function() {
        return "NULL";
      },
      camelcase: function() {
        return "Null";
      },
      empty: function() {
        return "";
      }
    },
    defaultStyle: "lowercase"
  });
  function resolveYamlBoolean(data) {
    if (data === null)
      return false;
    var max = data.length;
    return max === 4 && (data === "true" || data === "True" || data === "TRUE") || max === 5 && (data === "false" || data === "False" || data === "FALSE");
  }
  function constructYamlBoolean(data) {
    return data === "true" || data === "True" || data === "TRUE";
  }
  function isBoolean(object) {
    return Object.prototype.toString.call(object) === "[object Boolean]";
  }
  var bool = new type("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: resolveYamlBoolean,
    construct: constructYamlBoolean,
    predicate: isBoolean,
    represent: {
      lowercase: function(object) {
        return object ? "true" : "false";
      },
      uppercase: function(object) {
        return object ? "TRUE" : "FALSE";
      },
      camelcase: function(object) {
        return object ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  });
  function isHexCode(c) {
    return 48 <= c && c <= 57 || 65 <= c && c <= 70 || 97 <= c && c <= 102;
  }
  function isOctCode(c) {
    return 48 <= c && c <= 55;
  }
  function isDecCode(c) {
    return 48 <= c && c <= 57;
  }
  function resolveYamlInteger(data) {
    if (data === null)
      return false;
    var max = data.length, index = 0, hasDigits = false, ch;
    if (!max)
      return false;
    ch = data[index];
    if (ch === "-" || ch === "+") {
      ch = data[++index];
    }
    if (ch === "0") {
      if (index + 1 === max)
        return true;
      ch = data[++index];
      if (ch === "b") {
        index++;
        for (; index < max; index++) {
          ch = data[index];
          if (ch === "_")
            continue;
          if (ch !== "0" && ch !== "1")
            return false;
          hasDigits = true;
        }
        return hasDigits && ch !== "_";
      }
      if (ch === "x") {
        index++;
        for (; index < max; index++) {
          ch = data[index];
          if (ch === "_")
            continue;
          if (!isHexCode(data.charCodeAt(index)))
            return false;
          hasDigits = true;
        }
        return hasDigits && ch !== "_";
      }
      if (ch === "o") {
        index++;
        for (; index < max; index++) {
          ch = data[index];
          if (ch === "_")
            continue;
          if (!isOctCode(data.charCodeAt(index)))
            return false;
          hasDigits = true;
        }
        return hasDigits && ch !== "_";
      }
    }
    if (ch === "_")
      return false;
    for (; index < max; index++) {
      ch = data[index];
      if (ch === "_")
        continue;
      if (!isDecCode(data.charCodeAt(index))) {
        return false;
      }
      hasDigits = true;
    }
    if (!hasDigits || ch === "_")
      return false;
    return true;
  }
  function constructYamlInteger(data) {
    var value = data, sign = 1, ch;
    if (value.indexOf("_") !== -1) {
      value = value.replace(/_/g, "");
    }
    ch = value[0];
    if (ch === "-" || ch === "+") {
      if (ch === "-")
        sign = -1;
      value = value.slice(1);
      ch = value[0];
    }
    if (value === "0")
      return 0;
    if (ch === "0") {
      if (value[1] === "b")
        return sign * parseInt(value.slice(2), 2);
      if (value[1] === "x")
        return sign * parseInt(value.slice(2), 16);
      if (value[1] === "o")
        return sign * parseInt(value.slice(2), 8);
    }
    return sign * parseInt(value, 10);
  }
  function isInteger(object) {
    return Object.prototype.toString.call(object) === "[object Number]" && (object % 1 === 0 && !common.isNegativeZero(object));
  }
  var int = new type("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: resolveYamlInteger,
    construct: constructYamlInteger,
    predicate: isInteger,
    represent: {
      binary: function(obj) {
        return obj >= 0 ? "0b" + obj.toString(2) : "-0b" + obj.toString(2).slice(1);
      },
      octal: function(obj) {
        return obj >= 0 ? "0o" + obj.toString(8) : "-0o" + obj.toString(8).slice(1);
      },
      decimal: function(obj) {
        return obj.toString(10);
      },
      /* eslint-disable max-len */
      hexadecimal: function(obj) {
        return obj >= 0 ? "0x" + obj.toString(16).toUpperCase() : "-0x" + obj.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  });
  var YAML_FLOAT_PATTERN = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function resolveYamlFloat(data) {
    if (data === null)
      return false;
    if (!YAML_FLOAT_PATTERN.test(data) || // Quick hack to not allow integers end with `_`
    // Probably should update regexp & check speed
    data[data.length - 1] === "_") {
      return false;
    }
    return true;
  }
  function constructYamlFloat(data) {
    var value, sign;
    value = data.replace(/_/g, "").toLowerCase();
    sign = value[0] === "-" ? -1 : 1;
    if ("+-".indexOf(value[0]) >= 0) {
      value = value.slice(1);
    }
    if (value === ".inf") {
      return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    } else if (value === ".nan") {
      return NaN;
    }
    return sign * parseFloat(value, 10);
  }
  var SCIENTIFIC_WITHOUT_DOT = /^[-+]?[0-9]+e/;
  function representYamlFloat(object, style) {
    var res;
    if (isNaN(object)) {
      switch (style) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    } else if (Number.POSITIVE_INFINITY === object) {
      switch (style) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    } else if (Number.NEGATIVE_INFINITY === object) {
      switch (style) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    } else if (common.isNegativeZero(object)) {
      return "-0.0";
    }
    res = object.toString(10);
    return SCIENTIFIC_WITHOUT_DOT.test(res) ? res.replace("e", ".e") : res;
  }
  function isFloat(object) {
    return Object.prototype.toString.call(object) === "[object Number]" && (object % 1 !== 0 || common.isNegativeZero(object));
  }
  var float = new type("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: resolveYamlFloat,
    construct: constructYamlFloat,
    predicate: isFloat,
    represent: representYamlFloat,
    defaultStyle: "lowercase"
  });
  var json = failsafe.extend({
    implicit: [
      _null,
      bool,
      int,
      float
    ]
  });
  var core = json;
  var YAML_DATE_REGEXP = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  );
  var YAML_TIMESTAMP_REGEXP = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function resolveYamlTimestamp(data) {
    if (data === null)
      return false;
    if (YAML_DATE_REGEXP.exec(data) !== null)
      return true;
    if (YAML_TIMESTAMP_REGEXP.exec(data) !== null)
      return true;
    return false;
  }
  function constructYamlTimestamp(data) {
    var match, year, month, day, hour, minute, second, fraction = 0, delta = null, tz_hour, tz_minute, date;
    match = YAML_DATE_REGEXP.exec(data);
    if (match === null)
      match = YAML_TIMESTAMP_REGEXP.exec(data);
    if (match === null)
      throw new Error("Date resolve error");
    year = +match[1];
    month = +match[2] - 1;
    day = +match[3];
    if (!match[4]) {
      return new Date(Date.UTC(year, month, day));
    }
    hour = +match[4];
    minute = +match[5];
    second = +match[6];
    if (match[7]) {
      fraction = match[7].slice(0, 3);
      while (fraction.length < 3) {
        fraction += "0";
      }
      fraction = +fraction;
    }
    if (match[9]) {
      tz_hour = +match[10];
      tz_minute = +(match[11] || 0);
      delta = (tz_hour * 60 + tz_minute) * 6e4;
      if (match[9] === "-")
        delta = -delta;
    }
    date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
    if (delta)
      date.setTime(date.getTime() - delta);
    return date;
  }
  function representYamlTimestamp(object) {
    return object.toISOString();
  }
  var timestamp = new type("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: resolveYamlTimestamp,
    construct: constructYamlTimestamp,
    instanceOf: Date,
    represent: representYamlTimestamp
  });
  function resolveYamlMerge(data) {
    return data === "<<" || data === null;
  }
  var merge = new type("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: resolveYamlMerge
  });
  var BASE64_MAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
  function resolveYamlBinary(data) {
    if (data === null)
      return false;
    var code, idx, bitlen = 0, max = data.length, map2 = BASE64_MAP;
    for (idx = 0; idx < max; idx++) {
      code = map2.indexOf(data.charAt(idx));
      if (code > 64)
        continue;
      if (code < 0)
        return false;
      bitlen += 6;
    }
    return bitlen % 8 === 0;
  }
  function constructYamlBinary(data) {
    var idx, tailbits, input = data.replace(/[\r\n=]/g, ""), max = input.length, map2 = BASE64_MAP, bits = 0, result = [];
    for (idx = 0; idx < max; idx++) {
      if (idx % 4 === 0 && idx) {
        result.push(bits >> 16 & 255);
        result.push(bits >> 8 & 255);
        result.push(bits & 255);
      }
      bits = bits << 6 | map2.indexOf(input.charAt(idx));
    }
    tailbits = max % 4 * 6;
    if (tailbits === 0) {
      result.push(bits >> 16 & 255);
      result.push(bits >> 8 & 255);
      result.push(bits & 255);
    } else if (tailbits === 18) {
      result.push(bits >> 10 & 255);
      result.push(bits >> 2 & 255);
    } else if (tailbits === 12) {
      result.push(bits >> 4 & 255);
    }
    return new Uint8Array(result);
  }
  function representYamlBinary(object) {
    var result = "", bits = 0, idx, tail, max = object.length, map2 = BASE64_MAP;
    for (idx = 0; idx < max; idx++) {
      if (idx % 3 === 0 && idx) {
        result += map2[bits >> 18 & 63];
        result += map2[bits >> 12 & 63];
        result += map2[bits >> 6 & 63];
        result += map2[bits & 63];
      }
      bits = (bits << 8) + object[idx];
    }
    tail = max % 3;
    if (tail === 0) {
      result += map2[bits >> 18 & 63];
      result += map2[bits >> 12 & 63];
      result += map2[bits >> 6 & 63];
      result += map2[bits & 63];
    } else if (tail === 2) {
      result += map2[bits >> 10 & 63];
      result += map2[bits >> 4 & 63];
      result += map2[bits << 2 & 63];
      result += map2[64];
    } else if (tail === 1) {
      result += map2[bits >> 2 & 63];
      result += map2[bits << 4 & 63];
      result += map2[64];
      result += map2[64];
    }
    return result;
  }
  function isBinary(obj) {
    return Object.prototype.toString.call(obj) === "[object Uint8Array]";
  }
  var binary = new type("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: resolveYamlBinary,
    construct: constructYamlBinary,
    predicate: isBinary,
    represent: representYamlBinary
  });
  var _hasOwnProperty$3 = Object.prototype.hasOwnProperty;
  var _toString$2 = Object.prototype.toString;
  function resolveYamlOmap(data) {
    if (data === null)
      return true;
    var objectKeys = [], index, length, pair, pairKey, pairHasKey, object = data;
    for (index = 0, length = object.length; index < length; index += 1) {
      pair = object[index];
      pairHasKey = false;
      if (_toString$2.call(pair) !== "[object Object]")
        return false;
      for (pairKey in pair) {
        if (_hasOwnProperty$3.call(pair, pairKey)) {
          if (!pairHasKey)
            pairHasKey = true;
          else
            return false;
        }
      }
      if (!pairHasKey)
        return false;
      if (objectKeys.indexOf(pairKey) === -1)
        objectKeys.push(pairKey);
      else
        return false;
    }
    return true;
  }
  function constructYamlOmap(data) {
    return data !== null ? data : [];
  }
  var omap = new type("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: resolveYamlOmap,
    construct: constructYamlOmap
  });
  var _toString$1 = Object.prototype.toString;
  function resolveYamlPairs(data) {
    if (data === null)
      return true;
    var index, length, pair, keys, result, object = data;
    result = new Array(object.length);
    for (index = 0, length = object.length; index < length; index += 1) {
      pair = object[index];
      if (_toString$1.call(pair) !== "[object Object]")
        return false;
      keys = Object.keys(pair);
      if (keys.length !== 1)
        return false;
      result[index] = [keys[0], pair[keys[0]]];
    }
    return true;
  }
  function constructYamlPairs(data) {
    if (data === null)
      return [];
    var index, length, pair, keys, result, object = data;
    result = new Array(object.length);
    for (index = 0, length = object.length; index < length; index += 1) {
      pair = object[index];
      keys = Object.keys(pair);
      result[index] = [keys[0], pair[keys[0]]];
    }
    return result;
  }
  var pairs = new type("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: resolveYamlPairs,
    construct: constructYamlPairs
  });
  var _hasOwnProperty$2 = Object.prototype.hasOwnProperty;
  function resolveYamlSet(data) {
    if (data === null)
      return true;
    var key, object = data;
    for (key in object) {
      if (_hasOwnProperty$2.call(object, key)) {
        if (object[key] !== null)
          return false;
      }
    }
    return true;
  }
  function constructYamlSet(data) {
    return data !== null ? data : {};
  }
  var set = new type("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: resolveYamlSet,
    construct: constructYamlSet
  });
  var _default = core.extend({
    implicit: [
      timestamp,
      merge
    ],
    explicit: [
      binary,
      omap,
      pairs,
      set
    ]
  });
  var _hasOwnProperty$1 = Object.prototype.hasOwnProperty;
  var CONTEXT_FLOW_IN = 1;
  var CONTEXT_FLOW_OUT = 2;
  var CONTEXT_BLOCK_IN = 3;
  var CONTEXT_BLOCK_OUT = 4;
  var CHOMPING_CLIP = 1;
  var CHOMPING_STRIP = 2;
  var CHOMPING_KEEP = 3;
  var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
  var PATTERN_NON_ASCII_LINE_BREAKS = /[\x85\u2028\u2029]/;
  var PATTERN_FLOW_INDICATORS = /[,\[\]\{\}]/;
  var PATTERN_TAG_HANDLE = /^(?:!|!!|![a-z\-]+!)$/i;
  var PATTERN_TAG_URI = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
  function _class(obj) {
    return Object.prototype.toString.call(obj);
  }
  function is_EOL(c) {
    return c === 10 || c === 13;
  }
  function is_WHITE_SPACE(c) {
    return c === 9 || c === 32;
  }
  function is_WS_OR_EOL(c) {
    return c === 9 || c === 32 || c === 10 || c === 13;
  }
  function is_FLOW_INDICATOR(c) {
    return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
  }
  function fromHexCode(c) {
    var lc;
    if (48 <= c && c <= 57) {
      return c - 48;
    }
    lc = c | 32;
    if (97 <= lc && lc <= 102) {
      return lc - 97 + 10;
    }
    return -1;
  }
  function escapedHexLen(c) {
    if (c === 120) {
      return 2;
    }
    if (c === 117) {
      return 4;
    }
    if (c === 85) {
      return 8;
    }
    return 0;
  }
  function fromDecimalCode(c) {
    if (48 <= c && c <= 57) {
      return c - 48;
    }
    return -1;
  }
  function simpleEscapeSequence(c) {
    return c === 48 ? "\0" : c === 97 ? "\x07" : c === 98 ? "\b" : c === 116 ? "	" : c === 9 ? "	" : c === 110 ? "\n" : c === 118 ? "\v" : c === 102 ? "\f" : c === 114 ? "\r" : c === 101 ? "\x1B" : c === 32 ? " " : c === 34 ? '"' : c === 47 ? "/" : c === 92 ? "\\" : c === 78 ? "\x85" : c === 95 ? "\xA0" : c === 76 ? "\u2028" : c === 80 ? "\u2029" : "";
  }
  function charFromCodepoint(c) {
    if (c <= 65535) {
      return String.fromCharCode(c);
    }
    return String.fromCharCode(
      (c - 65536 >> 10) + 55296,
      (c - 65536 & 1023) + 56320
    );
  }
  var simpleEscapeCheck = new Array(256);
  var simpleEscapeMap = new Array(256);
  for (i = 0; i < 256; i++) {
    simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
    simpleEscapeMap[i] = simpleEscapeSequence(i);
  }
  var i;
  function State$1(input, options2) {
    this.input = input;
    this.filename = options2["filename"] || null;
    this.schema = options2["schema"] || _default;
    this.onWarning = options2["onWarning"] || null;
    this.legacy = options2["legacy"] || false;
    this.json = options2["json"] || false;
    this.listener = options2["listener"] || null;
    this.implicitTypes = this.schema.compiledImplicit;
    this.typeMap = this.schema.compiledTypeMap;
    this.length = input.length;
    this.position = 0;
    this.line = 0;
    this.lineStart = 0;
    this.lineIndent = 0;
    this.firstTabInLine = -1;
    this.documents = [];
  }
  function generateError(state, message) {
    var mark = {
      name: state.filename,
      buffer: state.input.slice(0, -1),
      // omit trailing \0
      position: state.position,
      line: state.line,
      column: state.position - state.lineStart
    };
    mark.snippet = snippet(mark);
    return new exception(message, mark);
  }
  function throwError(state, message) {
    throw generateError(state, message);
  }
  function throwWarning(state, message) {
    if (state.onWarning) {
      state.onWarning.call(null, generateError(state, message));
    }
  }
  var directiveHandlers = {
    YAML: function handleYamlDirective(state, name, args) {
      var match, major, minor;
      if (state.version !== null) {
        throwError(state, "duplication of %YAML directive");
      }
      if (args.length !== 1) {
        throwError(state, "YAML directive accepts exactly one argument");
      }
      match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
      if (match === null) {
        throwError(state, "ill-formed argument of the YAML directive");
      }
      major = parseInt(match[1], 10);
      minor = parseInt(match[2], 10);
      if (major !== 1) {
        throwError(state, "unacceptable YAML version of the document");
      }
      state.version = args[0];
      state.checkLineBreaks = minor < 2;
      if (minor !== 1 && minor !== 2) {
        throwWarning(state, "unsupported YAML version of the document");
      }
    },
    TAG: function handleTagDirective(state, name, args) {
      var handle, prefix;
      if (args.length !== 2) {
        throwError(state, "TAG directive accepts exactly two arguments");
      }
      handle = args[0];
      prefix = args[1];
      if (!PATTERN_TAG_HANDLE.test(handle)) {
        throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
      }
      if (_hasOwnProperty$1.call(state.tagMap, handle)) {
        throwError(state, 'there is a previously declared suffix for "' + handle + '" tag handle');
      }
      if (!PATTERN_TAG_URI.test(prefix)) {
        throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
      }
      try {
        prefix = decodeURIComponent(prefix);
      } catch (err) {
        throwError(state, "tag prefix is malformed: " + prefix);
      }
      state.tagMap[handle] = prefix;
    }
  };
  function captureSegment(state, start, end, checkJson) {
    var _position, _length, _character, _result;
    if (start < end) {
      _result = state.input.slice(start, end);
      if (checkJson) {
        for (_position = 0, _length = _result.length; _position < _length; _position += 1) {
          _character = _result.charCodeAt(_position);
          if (!(_character === 9 || 32 <= _character && _character <= 1114111)) {
            throwError(state, "expected valid JSON character");
          }
        }
      } else if (PATTERN_NON_PRINTABLE.test(_result)) {
        throwError(state, "the stream contains non-printable characters");
      }
      state.result += _result;
    }
  }
  function mergeMappings(state, destination, source, overridableKeys) {
    var sourceKeys, key, index, quantity;
    if (!common.isObject(source)) {
      throwError(state, "cannot merge mappings; the provided source object is unacceptable");
    }
    sourceKeys = Object.keys(source);
    for (index = 0, quantity = sourceKeys.length; index < quantity; index += 1) {
      key = sourceKeys[index];
      if (!_hasOwnProperty$1.call(destination, key)) {
        destination[key] = source[key];
        overridableKeys[key] = true;
      }
    }
  }
  function storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode, startLine, startLineStart, startPos) {
    var index, quantity;
    if (Array.isArray(keyNode)) {
      keyNode = Array.prototype.slice.call(keyNode);
      for (index = 0, quantity = keyNode.length; index < quantity; index += 1) {
        if (Array.isArray(keyNode[index])) {
          throwError(state, "nested arrays are not supported inside keys");
        }
        if (typeof keyNode === "object" && _class(keyNode[index]) === "[object Object]") {
          keyNode[index] = "[object Object]";
        }
      }
    }
    if (typeof keyNode === "object" && _class(keyNode) === "[object Object]") {
      keyNode = "[object Object]";
    }
    keyNode = String(keyNode);
    if (_result === null) {
      _result = {};
    }
    if (keyTag === "tag:yaml.org,2002:merge") {
      if (Array.isArray(valueNode)) {
        for (index = 0, quantity = valueNode.length; index < quantity; index += 1) {
          mergeMappings(state, _result, valueNode[index], overridableKeys);
        }
      } else {
        mergeMappings(state, _result, valueNode, overridableKeys);
      }
    } else {
      if (!state.json && !_hasOwnProperty$1.call(overridableKeys, keyNode) && _hasOwnProperty$1.call(_result, keyNode)) {
        state.line = startLine || state.line;
        state.lineStart = startLineStart || state.lineStart;
        state.position = startPos || state.position;
        throwError(state, "duplicated mapping key");
      }
      if (keyNode === "__proto__") {
        Object.defineProperty(_result, keyNode, {
          configurable: true,
          enumerable: true,
          writable: true,
          value: valueNode
        });
      } else {
        _result[keyNode] = valueNode;
      }
      delete overridableKeys[keyNode];
    }
    return _result;
  }
  function readLineBreak(state) {
    var ch;
    ch = state.input.charCodeAt(state.position);
    if (ch === 10) {
      state.position++;
    } else if (ch === 13) {
      state.position++;
      if (state.input.charCodeAt(state.position) === 10) {
        state.position++;
      }
    } else {
      throwError(state, "a line break is expected");
    }
    state.line += 1;
    state.lineStart = state.position;
    state.firstTabInLine = -1;
  }
  function skipSeparationSpace(state, allowComments, checkIndent) {
    var lineBreaks = 0, ch = state.input.charCodeAt(state.position);
    while (ch !== 0) {
      while (is_WHITE_SPACE(ch)) {
        if (ch === 9 && state.firstTabInLine === -1) {
          state.firstTabInLine = state.position;
        }
        ch = state.input.charCodeAt(++state.position);
      }
      if (allowComments && ch === 35) {
        do {
          ch = state.input.charCodeAt(++state.position);
        } while (ch !== 10 && ch !== 13 && ch !== 0);
      }
      if (is_EOL(ch)) {
        readLineBreak(state);
        ch = state.input.charCodeAt(state.position);
        lineBreaks++;
        state.lineIndent = 0;
        while (ch === 32) {
          state.lineIndent++;
          ch = state.input.charCodeAt(++state.position);
        }
      } else {
        break;
      }
    }
    if (checkIndent !== -1 && lineBreaks !== 0 && state.lineIndent < checkIndent) {
      throwWarning(state, "deficient indentation");
    }
    return lineBreaks;
  }
  function testDocumentSeparator(state) {
    var _position = state.position, ch;
    ch = state.input.charCodeAt(_position);
    if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(_position + 1) && ch === state.input.charCodeAt(_position + 2)) {
      _position += 3;
      ch = state.input.charCodeAt(_position);
      if (ch === 0 || is_WS_OR_EOL(ch)) {
        return true;
      }
    }
    return false;
  }
  function writeFoldedLines(state, count) {
    if (count === 1) {
      state.result += " ";
    } else if (count > 1) {
      state.result += common.repeat("\n", count - 1);
    }
  }
  function readPlainScalar(state, nodeIndent, withinFlowCollection) {
    var preceding, following, captureStart, captureEnd, hasPendingContent, _line, _lineStart, _lineIndent, _kind = state.kind, _result = state.result, ch;
    ch = state.input.charCodeAt(state.position);
    if (is_WS_OR_EOL(ch) || is_FLOW_INDICATOR(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96) {
      return false;
    }
    if (ch === 63 || ch === 45) {
      following = state.input.charCodeAt(state.position + 1);
      if (is_WS_OR_EOL(following) || withinFlowCollection && is_FLOW_INDICATOR(following)) {
        return false;
      }
    }
    state.kind = "scalar";
    state.result = "";
    captureStart = captureEnd = state.position;
    hasPendingContent = false;
    while (ch !== 0) {
      if (ch === 58) {
        following = state.input.charCodeAt(state.position + 1);
        if (is_WS_OR_EOL(following) || withinFlowCollection && is_FLOW_INDICATOR(following)) {
          break;
        }
      } else if (ch === 35) {
        preceding = state.input.charCodeAt(state.position - 1);
        if (is_WS_OR_EOL(preceding)) {
          break;
        }
      } else if (state.position === state.lineStart && testDocumentSeparator(state) || withinFlowCollection && is_FLOW_INDICATOR(ch)) {
        break;
      } else if (is_EOL(ch)) {
        _line = state.line;
        _lineStart = state.lineStart;
        _lineIndent = state.lineIndent;
        skipSeparationSpace(state, false, -1);
        if (state.lineIndent >= nodeIndent) {
          hasPendingContent = true;
          ch = state.input.charCodeAt(state.position);
          continue;
        } else {
          state.position = captureEnd;
          state.line = _line;
          state.lineStart = _lineStart;
          state.lineIndent = _lineIndent;
          break;
        }
      }
      if (hasPendingContent) {
        captureSegment(state, captureStart, captureEnd, false);
        writeFoldedLines(state, state.line - _line);
        captureStart = captureEnd = state.position;
        hasPendingContent = false;
      }
      if (!is_WHITE_SPACE(ch)) {
        captureEnd = state.position + 1;
      }
      ch = state.input.charCodeAt(++state.position);
    }
    captureSegment(state, captureStart, captureEnd, false);
    if (state.result) {
      return true;
    }
    state.kind = _kind;
    state.result = _result;
    return false;
  }
  function readSingleQuotedScalar(state, nodeIndent) {
    var ch, captureStart, captureEnd;
    ch = state.input.charCodeAt(state.position);
    if (ch !== 39) {
      return false;
    }
    state.kind = "scalar";
    state.result = "";
    state.position++;
    captureStart = captureEnd = state.position;
    while ((ch = state.input.charCodeAt(state.position)) !== 0) {
      if (ch === 39) {
        captureSegment(state, captureStart, state.position, true);
        ch = state.input.charCodeAt(++state.position);
        if (ch === 39) {
          captureStart = state.position;
          state.position++;
          captureEnd = state.position;
        } else {
          return true;
        }
      } else if (is_EOL(ch)) {
        captureSegment(state, captureStart, captureEnd, true);
        writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
        captureStart = captureEnd = state.position;
      } else if (state.position === state.lineStart && testDocumentSeparator(state)) {
        throwError(state, "unexpected end of the document within a single quoted scalar");
      } else {
        state.position++;
        captureEnd = state.position;
      }
    }
    throwError(state, "unexpected end of the stream within a single quoted scalar");
  }
  function readDoubleQuotedScalar(state, nodeIndent) {
    var captureStart, captureEnd, hexLength, hexResult, tmp, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch !== 34) {
      return false;
    }
    state.kind = "scalar";
    state.result = "";
    state.position++;
    captureStart = captureEnd = state.position;
    while ((ch = state.input.charCodeAt(state.position)) !== 0) {
      if (ch === 34) {
        captureSegment(state, captureStart, state.position, true);
        state.position++;
        return true;
      } else if (ch === 92) {
        captureSegment(state, captureStart, state.position, true);
        ch = state.input.charCodeAt(++state.position);
        if (is_EOL(ch)) {
          skipSeparationSpace(state, false, nodeIndent);
        } else if (ch < 256 && simpleEscapeCheck[ch]) {
          state.result += simpleEscapeMap[ch];
          state.position++;
        } else if ((tmp = escapedHexLen(ch)) > 0) {
          hexLength = tmp;
          hexResult = 0;
          for (; hexLength > 0; hexLength--) {
            ch = state.input.charCodeAt(++state.position);
            if ((tmp = fromHexCode(ch)) >= 0) {
              hexResult = (hexResult << 4) + tmp;
            } else {
              throwError(state, "expected hexadecimal character");
            }
          }
          state.result += charFromCodepoint(hexResult);
          state.position++;
        } else {
          throwError(state, "unknown escape sequence");
        }
        captureStart = captureEnd = state.position;
      } else if (is_EOL(ch)) {
        captureSegment(state, captureStart, captureEnd, true);
        writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
        captureStart = captureEnd = state.position;
      } else if (state.position === state.lineStart && testDocumentSeparator(state)) {
        throwError(state, "unexpected end of the document within a double quoted scalar");
      } else {
        state.position++;
        captureEnd = state.position;
      }
    }
    throwError(state, "unexpected end of the stream within a double quoted scalar");
  }
  function readFlowCollection(state, nodeIndent) {
    var readNext = true, _line, _lineStart, _pos, _tag = state.tag, _result, _anchor = state.anchor, following, terminator, isPair, isExplicitPair, isMapping, overridableKeys = /* @__PURE__ */ Object.create(null), keyNode, keyTag, valueNode, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch === 91) {
      terminator = 93;
      isMapping = false;
      _result = [];
    } else if (ch === 123) {
      terminator = 125;
      isMapping = true;
      _result = {};
    } else {
      return false;
    }
    if (state.anchor !== null) {
      state.anchorMap[state.anchor] = _result;
    }
    ch = state.input.charCodeAt(++state.position);
    while (ch !== 0) {
      skipSeparationSpace(state, true, nodeIndent);
      ch = state.input.charCodeAt(state.position);
      if (ch === terminator) {
        state.position++;
        state.tag = _tag;
        state.anchor = _anchor;
        state.kind = isMapping ? "mapping" : "sequence";
        state.result = _result;
        return true;
      } else if (!readNext) {
        throwError(state, "missed comma between flow collection entries");
      } else if (ch === 44) {
        throwError(state, "expected the node content, but found ','");
      }
      keyTag = keyNode = valueNode = null;
      isPair = isExplicitPair = false;
      if (ch === 63) {
        following = state.input.charCodeAt(state.position + 1);
        if (is_WS_OR_EOL(following)) {
          isPair = isExplicitPair = true;
          state.position++;
          skipSeparationSpace(state, true, nodeIndent);
        }
      }
      _line = state.line;
      _lineStart = state.lineStart;
      _pos = state.position;
      composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
      keyTag = state.tag;
      keyNode = state.result;
      skipSeparationSpace(state, true, nodeIndent);
      ch = state.input.charCodeAt(state.position);
      if ((isExplicitPair || state.line === _line) && ch === 58) {
        isPair = true;
        ch = state.input.charCodeAt(++state.position);
        skipSeparationSpace(state, true, nodeIndent);
        composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
        valueNode = state.result;
      }
      if (isMapping) {
        storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode, _line, _lineStart, _pos);
      } else if (isPair) {
        _result.push(storeMappingPair(state, null, overridableKeys, keyTag, keyNode, valueNode, _line, _lineStart, _pos));
      } else {
        _result.push(keyNode);
      }
      skipSeparationSpace(state, true, nodeIndent);
      ch = state.input.charCodeAt(state.position);
      if (ch === 44) {
        readNext = true;
        ch = state.input.charCodeAt(++state.position);
      } else {
        readNext = false;
      }
    }
    throwError(state, "unexpected end of the stream within a flow collection");
  }
  function readBlockScalar(state, nodeIndent) {
    var captureStart, folding, chomping = CHOMPING_CLIP, didReadContent = false, detectedIndent = false, textIndent = nodeIndent, emptyLines = 0, atMoreIndented = false, tmp, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch === 124) {
      folding = false;
    } else if (ch === 62) {
      folding = true;
    } else {
      return false;
    }
    state.kind = "scalar";
    state.result = "";
    while (ch !== 0) {
      ch = state.input.charCodeAt(++state.position);
      if (ch === 43 || ch === 45) {
        if (CHOMPING_CLIP === chomping) {
          chomping = ch === 43 ? CHOMPING_KEEP : CHOMPING_STRIP;
        } else {
          throwError(state, "repeat of a chomping mode identifier");
        }
      } else if ((tmp = fromDecimalCode(ch)) >= 0) {
        if (tmp === 0) {
          throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
        } else if (!detectedIndent) {
          textIndent = nodeIndent + tmp - 1;
          detectedIndent = true;
        } else {
          throwError(state, "repeat of an indentation width identifier");
        }
      } else {
        break;
      }
    }
    if (is_WHITE_SPACE(ch)) {
      do {
        ch = state.input.charCodeAt(++state.position);
      } while (is_WHITE_SPACE(ch));
      if (ch === 35) {
        do {
          ch = state.input.charCodeAt(++state.position);
        } while (!is_EOL(ch) && ch !== 0);
      }
    }
    while (ch !== 0) {
      readLineBreak(state);
      state.lineIndent = 0;
      ch = state.input.charCodeAt(state.position);
      while ((!detectedIndent || state.lineIndent < textIndent) && ch === 32) {
        state.lineIndent++;
        ch = state.input.charCodeAt(++state.position);
      }
      if (!detectedIndent && state.lineIndent > textIndent) {
        textIndent = state.lineIndent;
      }
      if (is_EOL(ch)) {
        emptyLines++;
        continue;
      }
      if (state.lineIndent < textIndent) {
        if (chomping === CHOMPING_KEEP) {
          state.result += common.repeat("\n", didReadContent ? 1 + emptyLines : emptyLines);
        } else if (chomping === CHOMPING_CLIP) {
          if (didReadContent) {
            state.result += "\n";
          }
        }
        break;
      }
      if (folding) {
        if (is_WHITE_SPACE(ch)) {
          atMoreIndented = true;
          state.result += common.repeat("\n", didReadContent ? 1 + emptyLines : emptyLines);
        } else if (atMoreIndented) {
          atMoreIndented = false;
          state.result += common.repeat("\n", emptyLines + 1);
        } else if (emptyLines === 0) {
          if (didReadContent) {
            state.result += " ";
          }
        } else {
          state.result += common.repeat("\n", emptyLines);
        }
      } else {
        state.result += common.repeat("\n", didReadContent ? 1 + emptyLines : emptyLines);
      }
      didReadContent = true;
      detectedIndent = true;
      emptyLines = 0;
      captureStart = state.position;
      while (!is_EOL(ch) && ch !== 0) {
        ch = state.input.charCodeAt(++state.position);
      }
      captureSegment(state, captureStart, state.position, false);
    }
    return true;
  }
  function readBlockSequence(state, nodeIndent) {
    var _line, _tag = state.tag, _anchor = state.anchor, _result = [], following, detected = false, ch;
    if (state.firstTabInLine !== -1)
      return false;
    if (state.anchor !== null) {
      state.anchorMap[state.anchor] = _result;
    }
    ch = state.input.charCodeAt(state.position);
    while (ch !== 0) {
      if (state.firstTabInLine !== -1) {
        state.position = state.firstTabInLine;
        throwError(state, "tab characters must not be used in indentation");
      }
      if (ch !== 45) {
        break;
      }
      following = state.input.charCodeAt(state.position + 1);
      if (!is_WS_OR_EOL(following)) {
        break;
      }
      detected = true;
      state.position++;
      if (skipSeparationSpace(state, true, -1)) {
        if (state.lineIndent <= nodeIndent) {
          _result.push(null);
          ch = state.input.charCodeAt(state.position);
          continue;
        }
      }
      _line = state.line;
      composeNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
      _result.push(state.result);
      skipSeparationSpace(state, true, -1);
      ch = state.input.charCodeAt(state.position);
      if ((state.line === _line || state.lineIndent > nodeIndent) && ch !== 0) {
        throwError(state, "bad indentation of a sequence entry");
      } else if (state.lineIndent < nodeIndent) {
        break;
      }
    }
    if (detected) {
      state.tag = _tag;
      state.anchor = _anchor;
      state.kind = "sequence";
      state.result = _result;
      return true;
    }
    return false;
  }
  function readBlockMapping(state, nodeIndent, flowIndent) {
    var following, allowCompact, _line, _keyLine, _keyLineStart, _keyPos, _tag = state.tag, _anchor = state.anchor, _result = {}, overridableKeys = /* @__PURE__ */ Object.create(null), keyTag = null, keyNode = null, valueNode = null, atExplicitKey = false, detected = false, ch;
    if (state.firstTabInLine !== -1)
      return false;
    if (state.anchor !== null) {
      state.anchorMap[state.anchor] = _result;
    }
    ch = state.input.charCodeAt(state.position);
    while (ch !== 0) {
      if (!atExplicitKey && state.firstTabInLine !== -1) {
        state.position = state.firstTabInLine;
        throwError(state, "tab characters must not be used in indentation");
      }
      following = state.input.charCodeAt(state.position + 1);
      _line = state.line;
      if ((ch === 63 || ch === 58) && is_WS_OR_EOL(following)) {
        if (ch === 63) {
          if (atExplicitKey) {
            storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
            keyTag = keyNode = valueNode = null;
          }
          detected = true;
          atExplicitKey = true;
          allowCompact = true;
        } else if (atExplicitKey) {
          atExplicitKey = false;
          allowCompact = true;
        } else {
          throwError(state, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line");
        }
        state.position += 1;
        ch = following;
      } else {
        _keyLine = state.line;
        _keyLineStart = state.lineStart;
        _keyPos = state.position;
        if (!composeNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) {
          break;
        }
        if (state.line === _line) {
          ch = state.input.charCodeAt(state.position);
          while (is_WHITE_SPACE(ch)) {
            ch = state.input.charCodeAt(++state.position);
          }
          if (ch === 58) {
            ch = state.input.charCodeAt(++state.position);
            if (!is_WS_OR_EOL(ch)) {
              throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
            }
            if (atExplicitKey) {
              storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
              keyTag = keyNode = valueNode = null;
            }
            detected = true;
            atExplicitKey = false;
            allowCompact = false;
            keyTag = state.tag;
            keyNode = state.result;
          } else if (detected) {
            throwError(state, "can not read an implicit mapping pair; a colon is missed");
          } else {
            state.tag = _tag;
            state.anchor = _anchor;
            return true;
          }
        } else if (detected) {
          throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
        } else {
          state.tag = _tag;
          state.anchor = _anchor;
          return true;
        }
      }
      if (state.line === _line || state.lineIndent > nodeIndent) {
        if (atExplicitKey) {
          _keyLine = state.line;
          _keyLineStart = state.lineStart;
          _keyPos = state.position;
        }
        if (composeNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, allowCompact)) {
          if (atExplicitKey) {
            keyNode = state.result;
          } else {
            valueNode = state.result;
          }
        }
        if (!atExplicitKey) {
          storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, valueNode, _keyLine, _keyLineStart, _keyPos);
          keyTag = keyNode = valueNode = null;
        }
        skipSeparationSpace(state, true, -1);
        ch = state.input.charCodeAt(state.position);
      }
      if ((state.line === _line || state.lineIndent > nodeIndent) && ch !== 0) {
        throwError(state, "bad indentation of a mapping entry");
      } else if (state.lineIndent < nodeIndent) {
        break;
      }
    }
    if (atExplicitKey) {
      storeMappingPair(state, _result, overridableKeys, keyTag, keyNode, null, _keyLine, _keyLineStart, _keyPos);
    }
    if (detected) {
      state.tag = _tag;
      state.anchor = _anchor;
      state.kind = "mapping";
      state.result = _result;
    }
    return detected;
  }
  function readTagProperty(state) {
    var _position, isVerbatim = false, isNamed = false, tagHandle, tagName, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch !== 33)
      return false;
    if (state.tag !== null) {
      throwError(state, "duplication of a tag property");
    }
    ch = state.input.charCodeAt(++state.position);
    if (ch === 60) {
      isVerbatim = true;
      ch = state.input.charCodeAt(++state.position);
    } else if (ch === 33) {
      isNamed = true;
      tagHandle = "!!";
      ch = state.input.charCodeAt(++state.position);
    } else {
      tagHandle = "!";
    }
    _position = state.position;
    if (isVerbatim) {
      do {
        ch = state.input.charCodeAt(++state.position);
      } while (ch !== 0 && ch !== 62);
      if (state.position < state.length) {
        tagName = state.input.slice(_position, state.position);
        ch = state.input.charCodeAt(++state.position);
      } else {
        throwError(state, "unexpected end of the stream within a verbatim tag");
      }
    } else {
      while (ch !== 0 && !is_WS_OR_EOL(ch)) {
        if (ch === 33) {
          if (!isNamed) {
            tagHandle = state.input.slice(_position - 1, state.position + 1);
            if (!PATTERN_TAG_HANDLE.test(tagHandle)) {
              throwError(state, "named tag handle cannot contain such characters");
            }
            isNamed = true;
            _position = state.position + 1;
          } else {
            throwError(state, "tag suffix cannot contain exclamation marks");
          }
        }
        ch = state.input.charCodeAt(++state.position);
      }
      tagName = state.input.slice(_position, state.position);
      if (PATTERN_FLOW_INDICATORS.test(tagName)) {
        throwError(state, "tag suffix cannot contain flow indicator characters");
      }
    }
    if (tagName && !PATTERN_TAG_URI.test(tagName)) {
      throwError(state, "tag name cannot contain such characters: " + tagName);
    }
    try {
      tagName = decodeURIComponent(tagName);
    } catch (err) {
      throwError(state, "tag name is malformed: " + tagName);
    }
    if (isVerbatim) {
      state.tag = tagName;
    } else if (_hasOwnProperty$1.call(state.tagMap, tagHandle)) {
      state.tag = state.tagMap[tagHandle] + tagName;
    } else if (tagHandle === "!") {
      state.tag = "!" + tagName;
    } else if (tagHandle === "!!") {
      state.tag = "tag:yaml.org,2002:" + tagName;
    } else {
      throwError(state, 'undeclared tag handle "' + tagHandle + '"');
    }
    return true;
  }
  function readAnchorProperty(state) {
    var _position, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch !== 38)
      return false;
    if (state.anchor !== null) {
      throwError(state, "duplication of an anchor property");
    }
    ch = state.input.charCodeAt(++state.position);
    _position = state.position;
    while (ch !== 0 && !is_WS_OR_EOL(ch) && !is_FLOW_INDICATOR(ch)) {
      ch = state.input.charCodeAt(++state.position);
    }
    if (state.position === _position) {
      throwError(state, "name of an anchor node must contain at least one character");
    }
    state.anchor = state.input.slice(_position, state.position);
    return true;
  }
  function readAlias(state) {
    var _position, alias, ch;
    ch = state.input.charCodeAt(state.position);
    if (ch !== 42)
      return false;
    ch = state.input.charCodeAt(++state.position);
    _position = state.position;
    while (ch !== 0 && !is_WS_OR_EOL(ch) && !is_FLOW_INDICATOR(ch)) {
      ch = state.input.charCodeAt(++state.position);
    }
    if (state.position === _position) {
      throwError(state, "name of an alias node must contain at least one character");
    }
    alias = state.input.slice(_position, state.position);
    if (!_hasOwnProperty$1.call(state.anchorMap, alias)) {
      throwError(state, 'unidentified alias "' + alias + '"');
    }
    state.result = state.anchorMap[alias];
    skipSeparationSpace(state, true, -1);
    return true;
  }
  function composeNode(state, parentIndent, nodeContext, allowToSeek, allowCompact) {
    var allowBlockStyles, allowBlockScalars, allowBlockCollections, indentStatus = 1, atNewLine = false, hasContent = false, typeIndex, typeQuantity, typeList, type2, flowIndent, blockIndent;
    if (state.listener !== null) {
      state.listener("open", state);
    }
    state.tag = null;
    state.anchor = null;
    state.kind = null;
    state.result = null;
    allowBlockStyles = allowBlockScalars = allowBlockCollections = CONTEXT_BLOCK_OUT === nodeContext || CONTEXT_BLOCK_IN === nodeContext;
    if (allowToSeek) {
      if (skipSeparationSpace(state, true, -1)) {
        atNewLine = true;
        if (state.lineIndent > parentIndent) {
          indentStatus = 1;
        } else if (state.lineIndent === parentIndent) {
          indentStatus = 0;
        } else if (state.lineIndent < parentIndent) {
          indentStatus = -1;
        }
      }
    }
    if (indentStatus === 1) {
      while (readTagProperty(state) || readAnchorProperty(state)) {
        if (skipSeparationSpace(state, true, -1)) {
          atNewLine = true;
          allowBlockCollections = allowBlockStyles;
          if (state.lineIndent > parentIndent) {
            indentStatus = 1;
          } else if (state.lineIndent === parentIndent) {
            indentStatus = 0;
          } else if (state.lineIndent < parentIndent) {
            indentStatus = -1;
          }
        } else {
          allowBlockCollections = false;
        }
      }
    }
    if (allowBlockCollections) {
      allowBlockCollections = atNewLine || allowCompact;
    }
    if (indentStatus === 1 || CONTEXT_BLOCK_OUT === nodeContext) {
      if (CONTEXT_FLOW_IN === nodeContext || CONTEXT_FLOW_OUT === nodeContext) {
        flowIndent = parentIndent;
      } else {
        flowIndent = parentIndent + 1;
      }
      blockIndent = state.position - state.lineStart;
      if (indentStatus === 1) {
        if (allowBlockCollections && (readBlockSequence(state, blockIndent) || readBlockMapping(state, blockIndent, flowIndent)) || readFlowCollection(state, flowIndent)) {
          hasContent = true;
        } else {
          if (allowBlockScalars && readBlockScalar(state, flowIndent) || readSingleQuotedScalar(state, flowIndent) || readDoubleQuotedScalar(state, flowIndent)) {
            hasContent = true;
          } else if (readAlias(state)) {
            hasContent = true;
            if (state.tag !== null || state.anchor !== null) {
              throwError(state, "alias node should not have any properties");
            }
          } else if (readPlainScalar(state, flowIndent, CONTEXT_FLOW_IN === nodeContext)) {
            hasContent = true;
            if (state.tag === null) {
              state.tag = "?";
            }
          }
          if (state.anchor !== null) {
            state.anchorMap[state.anchor] = state.result;
          }
        }
      } else if (indentStatus === 0) {
        hasContent = allowBlockCollections && readBlockSequence(state, blockIndent);
      }
    }
    if (state.tag === null) {
      if (state.anchor !== null) {
        state.anchorMap[state.anchor] = state.result;
      }
    } else if (state.tag === "?") {
      if (state.result !== null && state.kind !== "scalar") {
        throwError(state, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + state.kind + '"');
      }
      for (typeIndex = 0, typeQuantity = state.implicitTypes.length; typeIndex < typeQuantity; typeIndex += 1) {
        type2 = state.implicitTypes[typeIndex];
        if (type2.resolve(state.result)) {
          state.result = type2.construct(state.result);
          state.tag = type2.tag;
          if (state.anchor !== null) {
            state.anchorMap[state.anchor] = state.result;
          }
          break;
        }
      }
    } else if (state.tag !== "!") {
      if (_hasOwnProperty$1.call(state.typeMap[state.kind || "fallback"], state.tag)) {
        type2 = state.typeMap[state.kind || "fallback"][state.tag];
      } else {
        type2 = null;
        typeList = state.typeMap.multi[state.kind || "fallback"];
        for (typeIndex = 0, typeQuantity = typeList.length; typeIndex < typeQuantity; typeIndex += 1) {
          if (state.tag.slice(0, typeList[typeIndex].tag.length) === typeList[typeIndex].tag) {
            type2 = typeList[typeIndex];
            break;
          }
        }
      }
      if (!type2) {
        throwError(state, "unknown tag !<" + state.tag + ">");
      }
      if (state.result !== null && type2.kind !== state.kind) {
        throwError(state, "unacceptable node kind for !<" + state.tag + '> tag; it should be "' + type2.kind + '", not "' + state.kind + '"');
      }
      if (!type2.resolve(state.result, state.tag)) {
        throwError(state, "cannot resolve a node with !<" + state.tag + "> explicit tag");
      } else {
        state.result = type2.construct(state.result, state.tag);
        if (state.anchor !== null) {
          state.anchorMap[state.anchor] = state.result;
        }
      }
    }
    if (state.listener !== null) {
      state.listener("close", state);
    }
    return state.tag !== null || state.anchor !== null || hasContent;
  }
  function readDocument(state) {
    var documentStart = state.position, _position, directiveName, directiveArgs, hasDirectives = false, ch;
    state.version = null;
    state.checkLineBreaks = state.legacy;
    state.tagMap = /* @__PURE__ */ Object.create(null);
    state.anchorMap = /* @__PURE__ */ Object.create(null);
    while ((ch = state.input.charCodeAt(state.position)) !== 0) {
      skipSeparationSpace(state, true, -1);
      ch = state.input.charCodeAt(state.position);
      if (state.lineIndent > 0 || ch !== 37) {
        break;
      }
      hasDirectives = true;
      ch = state.input.charCodeAt(++state.position);
      _position = state.position;
      while (ch !== 0 && !is_WS_OR_EOL(ch)) {
        ch = state.input.charCodeAt(++state.position);
      }
      directiveName = state.input.slice(_position, state.position);
      directiveArgs = [];
      if (directiveName.length < 1) {
        throwError(state, "directive name must not be less than one character in length");
      }
      while (ch !== 0) {
        while (is_WHITE_SPACE(ch)) {
          ch = state.input.charCodeAt(++state.position);
        }
        if (ch === 35) {
          do {
            ch = state.input.charCodeAt(++state.position);
          } while (ch !== 0 && !is_EOL(ch));
          break;
        }
        if (is_EOL(ch))
          break;
        _position = state.position;
        while (ch !== 0 && !is_WS_OR_EOL(ch)) {
          ch = state.input.charCodeAt(++state.position);
        }
        directiveArgs.push(state.input.slice(_position, state.position));
      }
      if (ch !== 0)
        readLineBreak(state);
      if (_hasOwnProperty$1.call(directiveHandlers, directiveName)) {
        directiveHandlers[directiveName](state, directiveName, directiveArgs);
      } else {
        throwWarning(state, 'unknown document directive "' + directiveName + '"');
      }
    }
    skipSeparationSpace(state, true, -1);
    if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45) {
      state.position += 3;
      skipSeparationSpace(state, true, -1);
    } else if (hasDirectives) {
      throwError(state, "directives end mark is expected");
    }
    composeNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, true);
    skipSeparationSpace(state, true, -1);
    if (state.checkLineBreaks && PATTERN_NON_ASCII_LINE_BREAKS.test(state.input.slice(documentStart, state.position))) {
      throwWarning(state, "non-ASCII line breaks are interpreted as content");
    }
    state.documents.push(state.result);
    if (state.position === state.lineStart && testDocumentSeparator(state)) {
      if (state.input.charCodeAt(state.position) === 46) {
        state.position += 3;
        skipSeparationSpace(state, true, -1);
      }
      return;
    }
    if (state.position < state.length - 1) {
      throwError(state, "end of the stream or a document separator is expected");
    } else {
      return;
    }
  }
  function loadDocuments(input, options2) {
    input = String(input);
    options2 = options2 || {};
    if (input.length !== 0) {
      if (input.charCodeAt(input.length - 1) !== 10 && input.charCodeAt(input.length - 1) !== 13) {
        input += "\n";
      }
      if (input.charCodeAt(0) === 65279) {
        input = input.slice(1);
      }
    }
    var state = new State$1(input, options2);
    var nullpos = input.indexOf("\0");
    if (nullpos !== -1) {
      state.position = nullpos;
      throwError(state, "null byte is not allowed in input");
    }
    state.input += "\0";
    while (state.input.charCodeAt(state.position) === 32) {
      state.lineIndent += 1;
      state.position += 1;
    }
    while (state.position < state.length - 1) {
      readDocument(state);
    }
    return state.documents;
  }
  function loadAll$1(input, iterator, options2) {
    if (iterator !== null && typeof iterator === "object" && typeof options2 === "undefined") {
      options2 = iterator;
      iterator = null;
    }
    var documents = loadDocuments(input, options2);
    if (typeof iterator !== "function") {
      return documents;
    }
    for (var index = 0, length = documents.length; index < length; index += 1) {
      iterator(documents[index]);
    }
  }
  function load$1(input, options2) {
    var documents = loadDocuments(input, options2);
    if (documents.length === 0) {
      return void 0;
    } else if (documents.length === 1) {
      return documents[0];
    }
    throw new exception("expected a single document in the stream, but found more");
  }
  var loadAll_1 = loadAll$1;
  var load_1 = load$1;
  var loader = {
    loadAll: loadAll_1,
    load: load_1
  };
  var _toString = Object.prototype.toString;
  var _hasOwnProperty = Object.prototype.hasOwnProperty;
  var CHAR_BOM = 65279;
  var CHAR_TAB = 9;
  var CHAR_LINE_FEED = 10;
  var CHAR_CARRIAGE_RETURN = 13;
  var CHAR_SPACE = 32;
  var CHAR_EXCLAMATION = 33;
  var CHAR_DOUBLE_QUOTE = 34;
  var CHAR_SHARP = 35;
  var CHAR_PERCENT = 37;
  var CHAR_AMPERSAND = 38;
  var CHAR_SINGLE_QUOTE = 39;
  var CHAR_ASTERISK = 42;
  var CHAR_COMMA = 44;
  var CHAR_MINUS = 45;
  var CHAR_COLON = 58;
  var CHAR_EQUALS = 61;
  var CHAR_GREATER_THAN = 62;
  var CHAR_QUESTION = 63;
  var CHAR_COMMERCIAL_AT = 64;
  var CHAR_LEFT_SQUARE_BRACKET = 91;
  var CHAR_RIGHT_SQUARE_BRACKET = 93;
  var CHAR_GRAVE_ACCENT = 96;
  var CHAR_LEFT_CURLY_BRACKET = 123;
  var CHAR_VERTICAL_LINE = 124;
  var CHAR_RIGHT_CURLY_BRACKET = 125;
  var ESCAPE_SEQUENCES = {};
  ESCAPE_SEQUENCES[0] = "\\0";
  ESCAPE_SEQUENCES[7] = "\\a";
  ESCAPE_SEQUENCES[8] = "\\b";
  ESCAPE_SEQUENCES[9] = "\\t";
  ESCAPE_SEQUENCES[10] = "\\n";
  ESCAPE_SEQUENCES[11] = "\\v";
  ESCAPE_SEQUENCES[12] = "\\f";
  ESCAPE_SEQUENCES[13] = "\\r";
  ESCAPE_SEQUENCES[27] = "\\e";
  ESCAPE_SEQUENCES[34] = '\\"';
  ESCAPE_SEQUENCES[92] = "\\\\";
  ESCAPE_SEQUENCES[133] = "\\N";
  ESCAPE_SEQUENCES[160] = "\\_";
  ESCAPE_SEQUENCES[8232] = "\\L";
  ESCAPE_SEQUENCES[8233] = "\\P";
  var DEPRECATED_BOOLEANS_SYNTAX = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ];
  var DEPRECATED_BASE60_SYNTAX = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function compileStyleMap(schema3, map2) {
    var result, keys, index, length, tag, style, type2;
    if (map2 === null)
      return {};
    result = {};
    keys = Object.keys(map2);
    for (index = 0, length = keys.length; index < length; index += 1) {
      tag = keys[index];
      style = String(map2[tag]);
      if (tag.slice(0, 2) === "!!") {
        tag = "tag:yaml.org,2002:" + tag.slice(2);
      }
      type2 = schema3.compiledTypeMap["fallback"][tag];
      if (type2 && _hasOwnProperty.call(type2.styleAliases, style)) {
        style = type2.styleAliases[style];
      }
      result[tag] = style;
    }
    return result;
  }
  function encodeHex(character) {
    var string, handle, length;
    string = character.toString(16).toUpperCase();
    if (character <= 255) {
      handle = "x";
      length = 2;
    } else if (character <= 65535) {
      handle = "u";
      length = 4;
    } else if (character <= 4294967295) {
      handle = "U";
      length = 8;
    } else {
      throw new exception("code point within a string may not be greater than 0xFFFFFFFF");
    }
    return "\\" + handle + common.repeat("0", length - string.length) + string;
  }
  var QUOTING_TYPE_SINGLE = 1;
  var QUOTING_TYPE_DOUBLE = 2;
  function State(options2) {
    this.schema = options2["schema"] || _default;
    this.indent = Math.max(1, options2["indent"] || 2);
    this.noArrayIndent = options2["noArrayIndent"] || false;
    this.skipInvalid = options2["skipInvalid"] || false;
    this.flowLevel = common.isNothing(options2["flowLevel"]) ? -1 : options2["flowLevel"];
    this.styleMap = compileStyleMap(this.schema, options2["styles"] || null);
    this.sortKeys = options2["sortKeys"] || false;
    this.lineWidth = options2["lineWidth"] || 80;
    this.noRefs = options2["noRefs"] || false;
    this.noCompatMode = options2["noCompatMode"] || false;
    this.condenseFlow = options2["condenseFlow"] || false;
    this.quotingType = options2["quotingType"] === '"' ? QUOTING_TYPE_DOUBLE : QUOTING_TYPE_SINGLE;
    this.forceQuotes = options2["forceQuotes"] || false;
    this.replacer = typeof options2["replacer"] === "function" ? options2["replacer"] : null;
    this.implicitTypes = this.schema.compiledImplicit;
    this.explicitTypes = this.schema.compiledExplicit;
    this.tag = null;
    this.result = "";
    this.duplicates = [];
    this.usedDuplicates = null;
  }
  function indentString(string, spaces) {
    var ind = common.repeat(" ", spaces), position = 0, next = -1, result = "", line, length = string.length;
    while (position < length) {
      next = string.indexOf("\n", position);
      if (next === -1) {
        line = string.slice(position);
        position = length;
      } else {
        line = string.slice(position, next + 1);
        position = next + 1;
      }
      if (line.length && line !== "\n")
        result += ind;
      result += line;
    }
    return result;
  }
  function generateNextLine(state, level) {
    return "\n" + common.repeat(" ", state.indent * level);
  }
  function testImplicitResolving(state, str2) {
    var index, length, type2;
    for (index = 0, length = state.implicitTypes.length; index < length; index += 1) {
      type2 = state.implicitTypes[index];
      if (type2.resolve(str2)) {
        return true;
      }
    }
    return false;
  }
  function isWhitespace(c) {
    return c === CHAR_SPACE || c === CHAR_TAB;
  }
  function isPrintable(c) {
    return 32 <= c && c <= 126 || 161 <= c && c <= 55295 && c !== 8232 && c !== 8233 || 57344 <= c && c <= 65533 && c !== CHAR_BOM || 65536 <= c && c <= 1114111;
  }
  function isNsCharOrWhitespace(c) {
    return isPrintable(c) && c !== CHAR_BOM && c !== CHAR_CARRIAGE_RETURN && c !== CHAR_LINE_FEED;
  }
  function isPlainSafe(c, prev, inblock) {
    var cIsNsCharOrWhitespace = isNsCharOrWhitespace(c);
    var cIsNsChar = cIsNsCharOrWhitespace && !isWhitespace(c);
    return (
      // ns-plain-safe
      (inblock ? (
        // c = flow-in
        cIsNsCharOrWhitespace
      ) : cIsNsCharOrWhitespace && c !== CHAR_COMMA && c !== CHAR_LEFT_SQUARE_BRACKET && c !== CHAR_RIGHT_SQUARE_BRACKET && c !== CHAR_LEFT_CURLY_BRACKET && c !== CHAR_RIGHT_CURLY_BRACKET) && c !== CHAR_SHARP && !(prev === CHAR_COLON && !cIsNsChar) || isNsCharOrWhitespace(prev) && !isWhitespace(prev) && c === CHAR_SHARP || prev === CHAR_COLON && cIsNsChar
    );
  }
  function isPlainSafeFirst(c) {
    return isPrintable(c) && c !== CHAR_BOM && !isWhitespace(c) && c !== CHAR_MINUS && c !== CHAR_QUESTION && c !== CHAR_COLON && c !== CHAR_COMMA && c !== CHAR_LEFT_SQUARE_BRACKET && c !== CHAR_RIGHT_SQUARE_BRACKET && c !== CHAR_LEFT_CURLY_BRACKET && c !== CHAR_RIGHT_CURLY_BRACKET && c !== CHAR_SHARP && c !== CHAR_AMPERSAND && c !== CHAR_ASTERISK && c !== CHAR_EXCLAMATION && c !== CHAR_VERTICAL_LINE && c !== CHAR_EQUALS && c !== CHAR_GREATER_THAN && c !== CHAR_SINGLE_QUOTE && c !== CHAR_DOUBLE_QUOTE && c !== CHAR_PERCENT && c !== CHAR_COMMERCIAL_AT && c !== CHAR_GRAVE_ACCENT;
  }
  function isPlainSafeLast(c) {
    return !isWhitespace(c) && c !== CHAR_COLON;
  }
  function codePointAt(string, pos) {
    var first = string.charCodeAt(pos), second;
    if (first >= 55296 && first <= 56319 && pos + 1 < string.length) {
      second = string.charCodeAt(pos + 1);
      if (second >= 56320 && second <= 57343) {
        return (first - 55296) * 1024 + second - 56320 + 65536;
      }
    }
    return first;
  }
  function needIndentIndicator(string) {
    var leadingSpaceRe = /^\n* /;
    return leadingSpaceRe.test(string);
  }
  var STYLE_PLAIN = 1;
  var STYLE_SINGLE = 2;
  var STYLE_LITERAL = 3;
  var STYLE_FOLDED = 4;
  var STYLE_DOUBLE = 5;
  function chooseScalarStyle(string, singleLineOnly, indentPerLevel, lineWidth, testAmbiguousType, quotingType, forceQuotes, inblock) {
    var i;
    var char = 0;
    var prevChar = null;
    var hasLineBreak = false;
    var hasFoldableLine = false;
    var shouldTrackWidth = lineWidth !== -1;
    var previousLineBreak = -1;
    var plain = isPlainSafeFirst(codePointAt(string, 0)) && isPlainSafeLast(codePointAt(string, string.length - 1));
    if (singleLineOnly || forceQuotes) {
      for (i = 0; i < string.length; char >= 65536 ? i += 2 : i++) {
        char = codePointAt(string, i);
        if (!isPrintable(char)) {
          return STYLE_DOUBLE;
        }
        plain = plain && isPlainSafe(char, prevChar, inblock);
        prevChar = char;
      }
    } else {
      for (i = 0; i < string.length; char >= 65536 ? i += 2 : i++) {
        char = codePointAt(string, i);
        if (char === CHAR_LINE_FEED) {
          hasLineBreak = true;
          if (shouldTrackWidth) {
            hasFoldableLine = hasFoldableLine || // Foldable line = too long, and not more-indented.
            i - previousLineBreak - 1 > lineWidth && string[previousLineBreak + 1] !== " ";
            previousLineBreak = i;
          }
        } else if (!isPrintable(char)) {
          return STYLE_DOUBLE;
        }
        plain = plain && isPlainSafe(char, prevChar, inblock);
        prevChar = char;
      }
      hasFoldableLine = hasFoldableLine || shouldTrackWidth && (i - previousLineBreak - 1 > lineWidth && string[previousLineBreak + 1] !== " ");
    }
    if (!hasLineBreak && !hasFoldableLine) {
      if (plain && !forceQuotes && !testAmbiguousType(string)) {
        return STYLE_PLAIN;
      }
      return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
    }
    if (indentPerLevel > 9 && needIndentIndicator(string)) {
      return STYLE_DOUBLE;
    }
    if (!forceQuotes) {
      return hasFoldableLine ? STYLE_FOLDED : STYLE_LITERAL;
    }
    return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
  }
  function writeScalar(state, string, level, iskey, inblock) {
    state.dump = function() {
      if (string.length === 0) {
        return state.quotingType === QUOTING_TYPE_DOUBLE ? '""' : "''";
      }
      if (!state.noCompatMode) {
        if (DEPRECATED_BOOLEANS_SYNTAX.indexOf(string) !== -1 || DEPRECATED_BASE60_SYNTAX.test(string)) {
          return state.quotingType === QUOTING_TYPE_DOUBLE ? '"' + string + '"' : "'" + string + "'";
        }
      }
      var indent = state.indent * Math.max(1, level);
      var lineWidth = state.lineWidth === -1 ? -1 : Math.max(Math.min(state.lineWidth, 40), state.lineWidth - indent);
      var singleLineOnly = iskey || state.flowLevel > -1 && level >= state.flowLevel;
      function testAmbiguity(string2) {
        return testImplicitResolving(state, string2);
      }
      switch (chooseScalarStyle(
        string,
        singleLineOnly,
        state.indent,
        lineWidth,
        testAmbiguity,
        state.quotingType,
        state.forceQuotes && !iskey,
        inblock
      )) {
        case STYLE_PLAIN:
          return string;
        case STYLE_SINGLE:
          return "'" + string.replace(/'/g, "''") + "'";
        case STYLE_LITERAL:
          return "|" + blockHeader(string, state.indent) + dropEndingNewline(indentString(string, indent));
        case STYLE_FOLDED:
          return ">" + blockHeader(string, state.indent) + dropEndingNewline(indentString(foldString(string, lineWidth), indent));
        case STYLE_DOUBLE:
          return '"' + escapeString(string) + '"';
        default:
          throw new exception("impossible error: invalid scalar style");
      }
    }();
  }
  function blockHeader(string, indentPerLevel) {
    var indentIndicator = needIndentIndicator(string) ? String(indentPerLevel) : "";
    var clip = string[string.length - 1] === "\n";
    var keep = clip && (string[string.length - 2] === "\n" || string === "\n");
    var chomp = keep ? "+" : clip ? "" : "-";
    return indentIndicator + chomp + "\n";
  }
  function dropEndingNewline(string) {
    return string[string.length - 1] === "\n" ? string.slice(0, -1) : string;
  }
  function foldString(string, width) {
    var lineRe = /(\n+)([^\n]*)/g;
    var result = function() {
      var nextLF = string.indexOf("\n");
      nextLF = nextLF !== -1 ? nextLF : string.length;
      lineRe.lastIndex = nextLF;
      return foldLine(string.slice(0, nextLF), width);
    }();
    var prevMoreIndented = string[0] === "\n" || string[0] === " ";
    var moreIndented;
    var match;
    while (match = lineRe.exec(string)) {
      var prefix = match[1], line = match[2];
      moreIndented = line[0] === " ";
      result += prefix + (!prevMoreIndented && !moreIndented && line !== "" ? "\n" : "") + foldLine(line, width);
      prevMoreIndented = moreIndented;
    }
    return result;
  }
  function foldLine(line, width) {
    if (line === "" || line[0] === " ")
      return line;
    var breakRe = / [^ ]/g;
    var match;
    var start = 0, end, curr = 0, next = 0;
    var result = "";
    while (match = breakRe.exec(line)) {
      next = match.index;
      if (next - start > width) {
        end = curr > start ? curr : next;
        result += "\n" + line.slice(start, end);
        start = end + 1;
      }
      curr = next;
    }
    result += "\n";
    if (line.length - start > width && curr > start) {
      result += line.slice(start, curr) + "\n" + line.slice(curr + 1);
    } else {
      result += line.slice(start);
    }
    return result.slice(1);
  }
  function escapeString(string) {
    var result = "";
    var char = 0;
    var escapeSeq;
    for (var i = 0; i < string.length; char >= 65536 ? i += 2 : i++) {
      char = codePointAt(string, i);
      escapeSeq = ESCAPE_SEQUENCES[char];
      if (!escapeSeq && isPrintable(char)) {
        result += string[i];
        if (char >= 65536)
          result += string[i + 1];
      } else {
        result += escapeSeq || encodeHex(char);
      }
    }
    return result;
  }
  function writeFlowSequence(state, level, object) {
    var _result = "", _tag = state.tag, index, length, value;
    for (index = 0, length = object.length; index < length; index += 1) {
      value = object[index];
      if (state.replacer) {
        value = state.replacer.call(object, String(index), value);
      }
      if (writeNode(state, level, value, false, false) || typeof value === "undefined" && writeNode(state, level, null, false, false)) {
        if (_result !== "")
          _result += "," + (!state.condenseFlow ? " " : "");
        _result += state.dump;
      }
    }
    state.tag = _tag;
    state.dump = "[" + _result + "]";
  }
  function writeBlockSequence(state, level, object, compact) {
    var _result = "", _tag = state.tag, index, length, value;
    for (index = 0, length = object.length; index < length; index += 1) {
      value = object[index];
      if (state.replacer) {
        value = state.replacer.call(object, String(index), value);
      }
      if (writeNode(state, level + 1, value, true, true, false, true) || typeof value === "undefined" && writeNode(state, level + 1, null, true, true, false, true)) {
        if (!compact || _result !== "") {
          _result += generateNextLine(state, level);
        }
        if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
          _result += "-";
        } else {
          _result += "- ";
        }
        _result += state.dump;
      }
    }
    state.tag = _tag;
    state.dump = _result || "[]";
  }
  function writeFlowMapping(state, level, object) {
    var _result = "", _tag = state.tag, objectKeyList = Object.keys(object), index, length, objectKey, objectValue, pairBuffer;
    for (index = 0, length = objectKeyList.length; index < length; index += 1) {
      pairBuffer = "";
      if (_result !== "")
        pairBuffer += ", ";
      if (state.condenseFlow)
        pairBuffer += '"';
      objectKey = objectKeyList[index];
      objectValue = object[objectKey];
      if (state.replacer) {
        objectValue = state.replacer.call(object, objectKey, objectValue);
      }
      if (!writeNode(state, level, objectKey, false, false)) {
        continue;
      }
      if (state.dump.length > 1024)
        pairBuffer += "? ";
      pairBuffer += state.dump + (state.condenseFlow ? '"' : "") + ":" + (state.condenseFlow ? "" : " ");
      if (!writeNode(state, level, objectValue, false, false)) {
        continue;
      }
      pairBuffer += state.dump;
      _result += pairBuffer;
    }
    state.tag = _tag;
    state.dump = "{" + _result + "}";
  }
  function writeBlockMapping(state, level, object, compact) {
    var _result = "", _tag = state.tag, objectKeyList = Object.keys(object), index, length, objectKey, objectValue, explicitPair, pairBuffer;
    if (state.sortKeys === true) {
      objectKeyList.sort();
    } else if (typeof state.sortKeys === "function") {
      objectKeyList.sort(state.sortKeys);
    } else if (state.sortKeys) {
      throw new exception("sortKeys must be a boolean or a function");
    }
    for (index = 0, length = objectKeyList.length; index < length; index += 1) {
      pairBuffer = "";
      if (!compact || _result !== "") {
        pairBuffer += generateNextLine(state, level);
      }
      objectKey = objectKeyList[index];
      objectValue = object[objectKey];
      if (state.replacer) {
        objectValue = state.replacer.call(object, objectKey, objectValue);
      }
      if (!writeNode(state, level + 1, objectKey, true, true, true)) {
        continue;
      }
      explicitPair = state.tag !== null && state.tag !== "?" || state.dump && state.dump.length > 1024;
      if (explicitPair) {
        if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
          pairBuffer += "?";
        } else {
          pairBuffer += "? ";
        }
      }
      pairBuffer += state.dump;
      if (explicitPair) {
        pairBuffer += generateNextLine(state, level);
      }
      if (!writeNode(state, level + 1, objectValue, true, explicitPair)) {
        continue;
      }
      if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
        pairBuffer += ":";
      } else {
        pairBuffer += ": ";
      }
      pairBuffer += state.dump;
      _result += pairBuffer;
    }
    state.tag = _tag;
    state.dump = _result || "{}";
  }
  function detectType(state, object, explicit) {
    var _result, typeList, index, length, type2, style;
    typeList = explicit ? state.explicitTypes : state.implicitTypes;
    for (index = 0, length = typeList.length; index < length; index += 1) {
      type2 = typeList[index];
      if ((type2.instanceOf || type2.predicate) && (!type2.instanceOf || typeof object === "object" && object instanceof type2.instanceOf) && (!type2.predicate || type2.predicate(object))) {
        if (explicit) {
          if (type2.multi && type2.representName) {
            state.tag = type2.representName(object);
          } else {
            state.tag = type2.tag;
          }
        } else {
          state.tag = "?";
        }
        if (type2.represent) {
          style = state.styleMap[type2.tag] || type2.defaultStyle;
          if (_toString.call(type2.represent) === "[object Function]") {
            _result = type2.represent(object, style);
          } else if (_hasOwnProperty.call(type2.represent, style)) {
            _result = type2.represent[style](object, style);
          } else {
            throw new exception("!<" + type2.tag + '> tag resolver accepts not "' + style + '" style');
          }
          state.dump = _result;
        }
        return true;
      }
    }
    return false;
  }
  function writeNode(state, level, object, block, compact, iskey, isblockseq) {
    state.tag = null;
    state.dump = object;
    if (!detectType(state, object, false)) {
      detectType(state, object, true);
    }
    var type2 = _toString.call(state.dump);
    var inblock = block;
    var tagStr;
    if (block) {
      block = state.flowLevel < 0 || state.flowLevel > level;
    }
    var objectOrArray = type2 === "[object Object]" || type2 === "[object Array]", duplicateIndex, duplicate;
    if (objectOrArray) {
      duplicateIndex = state.duplicates.indexOf(object);
      duplicate = duplicateIndex !== -1;
    }
    if (state.tag !== null && state.tag !== "?" || duplicate || state.indent !== 2 && level > 0) {
      compact = false;
    }
    if (duplicate && state.usedDuplicates[duplicateIndex]) {
      state.dump = "*ref_" + duplicateIndex;
    } else {
      if (objectOrArray && duplicate && !state.usedDuplicates[duplicateIndex]) {
        state.usedDuplicates[duplicateIndex] = true;
      }
      if (type2 === "[object Object]") {
        if (block && Object.keys(state.dump).length !== 0) {
          writeBlockMapping(state, level, state.dump, compact);
          if (duplicate) {
            state.dump = "&ref_" + duplicateIndex + state.dump;
          }
        } else {
          writeFlowMapping(state, level, state.dump);
          if (duplicate) {
            state.dump = "&ref_" + duplicateIndex + " " + state.dump;
          }
        }
      } else if (type2 === "[object Array]") {
        if (block && state.dump.length !== 0) {
          if (state.noArrayIndent && !isblockseq && level > 0) {
            writeBlockSequence(state, level - 1, state.dump, compact);
          } else {
            writeBlockSequence(state, level, state.dump, compact);
          }
          if (duplicate) {
            state.dump = "&ref_" + duplicateIndex + state.dump;
          }
        } else {
          writeFlowSequence(state, level, state.dump);
          if (duplicate) {
            state.dump = "&ref_" + duplicateIndex + " " + state.dump;
          }
        }
      } else if (type2 === "[object String]") {
        if (state.tag !== "?") {
          writeScalar(state, state.dump, level, iskey, inblock);
        }
      } else if (type2 === "[object Undefined]") {
        return false;
      } else {
        if (state.skipInvalid)
          return false;
        throw new exception("unacceptable kind of an object to dump " + type2);
      }
      if (state.tag !== null && state.tag !== "?") {
        tagStr = encodeURI(
          state.tag[0] === "!" ? state.tag.slice(1) : state.tag
        ).replace(/!/g, "%21");
        if (state.tag[0] === "!") {
          tagStr = "!" + tagStr;
        } else if (tagStr.slice(0, 18) === "tag:yaml.org,2002:") {
          tagStr = "!!" + tagStr.slice(18);
        } else {
          tagStr = "!<" + tagStr + ">";
        }
        state.dump = tagStr + " " + state.dump;
      }
    }
    return true;
  }
  function getDuplicateReferences(object, state) {
    var objects = [], duplicatesIndexes = [], index, length;
    inspectNode(object, objects, duplicatesIndexes);
    for (index = 0, length = duplicatesIndexes.length; index < length; index += 1) {
      state.duplicates.push(objects[duplicatesIndexes[index]]);
    }
    state.usedDuplicates = new Array(length);
  }
  function inspectNode(object, objects, duplicatesIndexes) {
    var objectKeyList, index, length;
    if (object !== null && typeof object === "object") {
      index = objects.indexOf(object);
      if (index !== -1) {
        if (duplicatesIndexes.indexOf(index) === -1) {
          duplicatesIndexes.push(index);
        }
      } else {
        objects.push(object);
        if (Array.isArray(object)) {
          for (index = 0, length = object.length; index < length; index += 1) {
            inspectNode(object[index], objects, duplicatesIndexes);
          }
        } else {
          objectKeyList = Object.keys(object);
          for (index = 0, length = objectKeyList.length; index < length; index += 1) {
            inspectNode(object[objectKeyList[index]], objects, duplicatesIndexes);
          }
        }
      }
    }
  }
  function dump$1(input, options2) {
    options2 = options2 || {};
    var state = new State(options2);
    if (!state.noRefs)
      getDuplicateReferences(input, state);
    var value = input;
    if (state.replacer) {
      value = state.replacer.call({ "": value }, "", value);
    }
    if (writeNode(state, 0, value, true, true))
      return state.dump + "\n";
    return "";
  }
  var dump_1 = dump$1;
  var dumper = {
    dump: dump_1
  };
  function renamed(from, to) {
    return function() {
      throw new Error("Function yaml." + from + " is removed in js-yaml 4. Use yaml." + to + " instead, which is now safe by default.");
    };
  }
  var Type = type;
  var DEFAULT_SCHEMA = _default;
  var load = loader.load;
  var loadAll = loader.loadAll;
  var dump = dumper.dump;
  var safeLoad = renamed("safeLoad", "load");
  var safeLoadAll = renamed("safeLoadAll", "loadAll");
  var safeDump = renamed("safeDump", "dump");

  // node_modules/.pnpm/tinycolor2@1.6.0/node_modules/tinycolor2/esm/tinycolor.js
  function _typeof(obj) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(obj2) {
      return typeof obj2;
    } : function(obj2) {
      return obj2 && "function" == typeof Symbol && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
    }, _typeof(obj);
  }
  var trimLeft = /^\s+/;
  var trimRight = /\s+$/;
  function tinycolor(color, opts) {
    color = color ? color : "";
    opts = opts || {};
    if (color instanceof tinycolor) {
      return color;
    }
    if (!(this instanceof tinycolor)) {
      return new tinycolor(color, opts);
    }
    var rgb = inputToRGB(color);
    this._originalInput = color, this._r = rgb.r, this._g = rgb.g, this._b = rgb.b, this._a = rgb.a, this._roundA = Math.round(100 * this._a) / 100, this._format = opts.format || rgb.format;
    this._gradientType = opts.gradientType;
    if (this._r < 1)
      this._r = Math.round(this._r);
    if (this._g < 1)
      this._g = Math.round(this._g);
    if (this._b < 1)
      this._b = Math.round(this._b);
    this._ok = rgb.ok;
  }
  tinycolor.prototype = {
    isDark: function isDark() {
      return this.getBrightness() < 128;
    },
    isLight: function isLight() {
      return !this.isDark();
    },
    isValid: function isValid() {
      return this._ok;
    },
    getOriginalInput: function getOriginalInput() {
      return this._originalInput;
    },
    getFormat: function getFormat() {
      return this._format;
    },
    getAlpha: function getAlpha() {
      return this._a;
    },
    getBrightness: function getBrightness() {
      var rgb = this.toRgb();
      return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3;
    },
    getLuminance: function getLuminance() {
      var rgb = this.toRgb();
      var RsRGB, GsRGB, BsRGB, R, G, B;
      RsRGB = rgb.r / 255;
      GsRGB = rgb.g / 255;
      BsRGB = rgb.b / 255;
      if (RsRGB <= 0.03928)
        R = RsRGB / 12.92;
      else
        R = Math.pow((RsRGB + 0.055) / 1.055, 2.4);
      if (GsRGB <= 0.03928)
        G = GsRGB / 12.92;
      else
        G = Math.pow((GsRGB + 0.055) / 1.055, 2.4);
      if (BsRGB <= 0.03928)
        B = BsRGB / 12.92;
      else
        B = Math.pow((BsRGB + 0.055) / 1.055, 2.4);
      return 0.2126 * R + 0.7152 * G + 0.0722 * B;
    },
    setAlpha: function setAlpha(value) {
      this._a = boundAlpha(value);
      this._roundA = Math.round(100 * this._a) / 100;
      return this;
    },
    toHsv: function toHsv() {
      var hsv = rgbToHsv(this._r, this._g, this._b);
      return {
        h: hsv.h * 360,
        s: hsv.s,
        v: hsv.v,
        a: this._a
      };
    },
    toHsvString: function toHsvString() {
      var hsv = rgbToHsv(this._r, this._g, this._b);
      var h = Math.round(hsv.h * 360), s = Math.round(hsv.s * 100), v = Math.round(hsv.v * 100);
      return this._a == 1 ? "hsv(" + h + ", " + s + "%, " + v + "%)" : "hsva(" + h + ", " + s + "%, " + v + "%, " + this._roundA + ")";
    },
    toHsl: function toHsl() {
      var hsl = rgbToHsl(this._r, this._g, this._b);
      return {
        h: hsl.h * 360,
        s: hsl.s,
        l: hsl.l,
        a: this._a
      };
    },
    toHslString: function toHslString() {
      var hsl = rgbToHsl(this._r, this._g, this._b);
      var h = Math.round(hsl.h * 360), s = Math.round(hsl.s * 100), l = Math.round(hsl.l * 100);
      return this._a == 1 ? "hsl(" + h + ", " + s + "%, " + l + "%)" : "hsla(" + h + ", " + s + "%, " + l + "%, " + this._roundA + ")";
    },
    toHex: function toHex(allow3Char) {
      return rgbToHex(this._r, this._g, this._b, allow3Char);
    },
    toHexString: function toHexString(allow3Char) {
      return "#" + this.toHex(allow3Char);
    },
    toHex8: function toHex8(allow4Char) {
      return rgbaToHex(this._r, this._g, this._b, this._a, allow4Char);
    },
    toHex8String: function toHex8String(allow4Char) {
      return "#" + this.toHex8(allow4Char);
    },
    toRgb: function toRgb() {
      return {
        r: Math.round(this._r),
        g: Math.round(this._g),
        b: Math.round(this._b),
        a: this._a
      };
    },
    toRgbString: function toRgbString() {
      return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
    },
    toPercentageRgb: function toPercentageRgb() {
      return {
        r: Math.round(bound01(this._r, 255) * 100) + "%",
        g: Math.round(bound01(this._g, 255) * 100) + "%",
        b: Math.round(bound01(this._b, 255) * 100) + "%",
        a: this._a
      };
    },
    toPercentageRgbString: function toPercentageRgbString() {
      return this._a == 1 ? "rgb(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%, " + this._roundA + ")";
    },
    toName: function toName() {
      if (this._a === 0) {
        return "transparent";
      }
      if (this._a < 1) {
        return false;
      }
      return hexNames[rgbToHex(this._r, this._g, this._b, true)] || false;
    },
    toFilter: function toFilter(secondColor) {
      var hex8String = "#" + rgbaToArgbHex(this._r, this._g, this._b, this._a);
      var secondHex8String = hex8String;
      var gradientType = this._gradientType ? "GradientType = 1, " : "";
      if (secondColor) {
        var s = tinycolor(secondColor);
        secondHex8String = "#" + rgbaToArgbHex(s._r, s._g, s._b, s._a);
      }
      return "progid:DXImageTransform.Microsoft.gradient(" + gradientType + "startColorstr=" + hex8String + ",endColorstr=" + secondHex8String + ")";
    },
    toString: function toString2(format) {
      var formatSet = !!format;
      format = format || this._format;
      var formattedString = false;
      var hasAlpha = this._a < 1 && this._a >= 0;
      var needsAlphaFormat = !formatSet && hasAlpha && (format === "hex" || format === "hex6" || format === "hex3" || format === "hex4" || format === "hex8" || format === "name");
      if (needsAlphaFormat) {
        if (format === "name" && this._a === 0) {
          return this.toName();
        }
        return this.toRgbString();
      }
      if (format === "rgb") {
        formattedString = this.toRgbString();
      }
      if (format === "prgb") {
        formattedString = this.toPercentageRgbString();
      }
      if (format === "hex" || format === "hex6") {
        formattedString = this.toHexString();
      }
      if (format === "hex3") {
        formattedString = this.toHexString(true);
      }
      if (format === "hex4") {
        formattedString = this.toHex8String(true);
      }
      if (format === "hex8") {
        formattedString = this.toHex8String();
      }
      if (format === "name") {
        formattedString = this.toName();
      }
      if (format === "hsl") {
        formattedString = this.toHslString();
      }
      if (format === "hsv") {
        formattedString = this.toHsvString();
      }
      return formattedString || this.toHexString();
    },
    clone: function clone() {
      return tinycolor(this.toString());
    },
    _applyModification: function _applyModification(fn, args) {
      var color = fn.apply(null, [this].concat([].slice.call(args)));
      this._r = color._r;
      this._g = color._g;
      this._b = color._b;
      this.setAlpha(color._a);
      return this;
    },
    lighten: function lighten() {
      return this._applyModification(_lighten, arguments);
    },
    brighten: function brighten() {
      return this._applyModification(_brighten, arguments);
    },
    darken: function darken() {
      return this._applyModification(_darken, arguments);
    },
    desaturate: function desaturate() {
      return this._applyModification(_desaturate, arguments);
    },
    saturate: function saturate() {
      return this._applyModification(_saturate, arguments);
    },
    greyscale: function greyscale() {
      return this._applyModification(_greyscale, arguments);
    },
    spin: function spin() {
      return this._applyModification(_spin, arguments);
    },
    _applyCombination: function _applyCombination(fn, args) {
      return fn.apply(null, [this].concat([].slice.call(args)));
    },
    analogous: function analogous() {
      return this._applyCombination(_analogous, arguments);
    },
    complement: function complement() {
      return this._applyCombination(_complement, arguments);
    },
    monochromatic: function monochromatic() {
      return this._applyCombination(_monochromatic, arguments);
    },
    splitcomplement: function splitcomplement() {
      return this._applyCombination(_splitcomplement, arguments);
    },
    // Disabled until https://github.com/bgrins/TinyColor/issues/254
    // polyad: function (number) {
    //   return this._applyCombination(polyad, [number]);
    // },
    triad: function triad() {
      return this._applyCombination(polyad, [3]);
    },
    tetrad: function tetrad() {
      return this._applyCombination(polyad, [4]);
    }
  };
  tinycolor.fromRatio = function(color, opts) {
    if (_typeof(color) == "object") {
      var newColor = {};
      for (var i in color) {
        if (color.hasOwnProperty(i)) {
          if (i === "a") {
            newColor[i] = color[i];
          } else {
            newColor[i] = convertToPercentage(color[i]);
          }
        }
      }
      color = newColor;
    }
    return tinycolor(color, opts);
  };
  function inputToRGB(color) {
    var rgb = {
      r: 0,
      g: 0,
      b: 0
    };
    var a = 1;
    var s = null;
    var v = null;
    var l = null;
    var ok = false;
    var format = false;
    if (typeof color == "string") {
      color = stringInputToObject(color);
    }
    if (_typeof(color) == "object") {
      if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
        rgb = rgbToRgb(color.r, color.g, color.b);
        ok = true;
        format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
        s = convertToPercentage(color.s);
        v = convertToPercentage(color.v);
        rgb = hsvToRgb(color.h, s, v);
        ok = true;
        format = "hsv";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
        s = convertToPercentage(color.s);
        l = convertToPercentage(color.l);
        rgb = hslToRgb(color.h, s, l);
        ok = true;
        format = "hsl";
      }
      if (color.hasOwnProperty("a")) {
        a = color.a;
      }
    }
    a = boundAlpha(a);
    return {
      ok,
      format: color.format || format,
      r: Math.min(255, Math.max(rgb.r, 0)),
      g: Math.min(255, Math.max(rgb.g, 0)),
      b: Math.min(255, Math.max(rgb.b, 0)),
      a
    };
  }
  function rgbToRgb(r, g, b) {
    return {
      r: bound01(r, 255) * 255,
      g: bound01(g, 255) * 255,
      b: bound01(b, 255) * 255
    };
  }
  function rgbToHsl(r, g, b) {
    r = bound01(r, 255);
    g = bound01(g, 255);
    b = bound01(b, 255);
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h, s, l = (max + min) / 2;
    if (max == min) {
      h = s = 0;
    } else {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h,
      s,
      l
    };
  }
  function hslToRgb(h, s, l) {
    var r, g, b;
    h = bound01(h, 360);
    s = bound01(s, 100);
    l = bound01(l, 100);
    function hue2rgb(p2, q2, t) {
      if (t < 0)
        t += 1;
      if (t > 1)
        t -= 1;
      if (t < 1 / 6)
        return p2 + (q2 - p2) * 6 * t;
      if (t < 1 / 2)
        return q2;
      if (t < 2 / 3)
        return p2 + (q2 - p2) * (2 / 3 - t) * 6;
      return p2;
    }
    if (s === 0) {
      r = g = b = l;
    } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return {
      r: r * 255,
      g: g * 255,
      b: b * 255
    };
  }
  function rgbToHsv(r, g, b) {
    r = bound01(r, 255);
    g = bound01(g, 255);
    b = bound01(b, 255);
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h, s, v = max;
    var d = max - min;
    s = max === 0 ? 0 : d / max;
    if (max == min) {
      h = 0;
    } else {
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h,
      s,
      v
    };
  }
  function hsvToRgb(h, s, v) {
    h = bound01(h, 360) * 6;
    s = bound01(s, 100);
    v = bound01(v, 100);
    var i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s), mod = i % 6, r = [v, q, p, p, t, v][mod], g = [t, v, v, q, p, p][mod], b = [p, p, t, v, v, q][mod];
    return {
      r: r * 255,
      g: g * 255,
      b: b * 255
    };
  }
  function rgbToHex(r, g, b, allow3Char) {
    var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];
    if (allow3Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1)) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
    }
    return hex.join("");
  }
  function rgbaToHex(r, g, b, a, allow4Char) {
    var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16)), pad2(convertDecimalToHex(a))];
    if (allow4Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1) && hex[3].charAt(0) == hex[3].charAt(1)) {
      return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
    }
    return hex.join("");
  }
  function rgbaToArgbHex(r, g, b, a) {
    var hex = [pad2(convertDecimalToHex(a)), pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];
    return hex.join("");
  }
  tinycolor.equals = function(color1, color2) {
    if (!color1 || !color2)
      return false;
    return tinycolor(color1).toRgbString() == tinycolor(color2).toRgbString();
  };
  tinycolor.random = function() {
    return tinycolor.fromRatio({
      r: Math.random(),
      g: Math.random(),
      b: Math.random()
    });
  };
  function _desaturate(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.s -= amount / 100;
    hsl.s = clamp01(hsl.s);
    return tinycolor(hsl);
  }
  function _saturate(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.s += amount / 100;
    hsl.s = clamp01(hsl.s);
    return tinycolor(hsl);
  }
  function _greyscale(color) {
    return tinycolor(color).desaturate(100);
  }
  function _lighten(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.l += amount / 100;
    hsl.l = clamp01(hsl.l);
    return tinycolor(hsl);
  }
  function _brighten(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var rgb = tinycolor(color).toRgb();
    rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
    rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
    rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
    return tinycolor(rgb);
  }
  function _darken(color, amount) {
    amount = amount === 0 ? 0 : amount || 10;
    var hsl = tinycolor(color).toHsl();
    hsl.l -= amount / 100;
    hsl.l = clamp01(hsl.l);
    return tinycolor(hsl);
  }
  function _spin(color, amount) {
    var hsl = tinycolor(color).toHsl();
    var hue = (hsl.h + amount) % 360;
    hsl.h = hue < 0 ? 360 + hue : hue;
    return tinycolor(hsl);
  }
  function _complement(color) {
    var hsl = tinycolor(color).toHsl();
    hsl.h = (hsl.h + 180) % 360;
    return tinycolor(hsl);
  }
  function polyad(color, number) {
    if (isNaN(number) || number <= 0) {
      throw new Error("Argument to polyad must be a positive number");
    }
    var hsl = tinycolor(color).toHsl();
    var result = [tinycolor(color)];
    var step = 360 / number;
    for (var i = 1; i < number; i++) {
      result.push(tinycolor({
        h: (hsl.h + i * step) % 360,
        s: hsl.s,
        l: hsl.l
      }));
    }
    return result;
  }
  function _splitcomplement(color) {
    var hsl = tinycolor(color).toHsl();
    var h = hsl.h;
    return [tinycolor(color), tinycolor({
      h: (h + 72) % 360,
      s: hsl.s,
      l: hsl.l
    }), tinycolor({
      h: (h + 216) % 360,
      s: hsl.s,
      l: hsl.l
    })];
  }
  function _analogous(color, results, slices) {
    results = results || 6;
    slices = slices || 30;
    var hsl = tinycolor(color).toHsl();
    var part = 360 / slices;
    var ret = [tinycolor(color)];
    for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results; ) {
      hsl.h = (hsl.h + part) % 360;
      ret.push(tinycolor(hsl));
    }
    return ret;
  }
  function _monochromatic(color, results) {
    results = results || 6;
    var hsv = tinycolor(color).toHsv();
    var h = hsv.h, s = hsv.s, v = hsv.v;
    var ret = [];
    var modification = 1 / results;
    while (results--) {
      ret.push(tinycolor({
        h,
        s,
        v
      }));
      v = (v + modification) % 1;
    }
    return ret;
  }
  tinycolor.mix = function(color1, color2, amount) {
    amount = amount === 0 ? 0 : amount || 50;
    var rgb1 = tinycolor(color1).toRgb();
    var rgb2 = tinycolor(color2).toRgb();
    var p = amount / 100;
    var rgba = {
      r: (rgb2.r - rgb1.r) * p + rgb1.r,
      g: (rgb2.g - rgb1.g) * p + rgb1.g,
      b: (rgb2.b - rgb1.b) * p + rgb1.b,
      a: (rgb2.a - rgb1.a) * p + rgb1.a
    };
    return tinycolor(rgba);
  };
  tinycolor.readability = function(color1, color2) {
    var c1 = tinycolor(color1);
    var c2 = tinycolor(color2);
    return (Math.max(c1.getLuminance(), c2.getLuminance()) + 0.05) / (Math.min(c1.getLuminance(), c2.getLuminance()) + 0.05);
  };
  tinycolor.isReadable = function(color1, color2, wcag2) {
    var readability = tinycolor.readability(color1, color2);
    var wcag2Parms, out;
    out = false;
    wcag2Parms = validateWCAG2Parms(wcag2);
    switch (wcag2Parms.level + wcag2Parms.size) {
      case "AAsmall":
      case "AAAlarge":
        out = readability >= 4.5;
        break;
      case "AAlarge":
        out = readability >= 3;
        break;
      case "AAAsmall":
        out = readability >= 7;
        break;
    }
    return out;
  };
  tinycolor.mostReadable = function(baseColor, colorList, args) {
    var bestColor = null;
    var bestScore = 0;
    var readability;
    var includeFallbackColors, level, size;
    args = args || {};
    includeFallbackColors = args.includeFallbackColors;
    level = args.level;
    size = args.size;
    for (var i = 0; i < colorList.length; i++) {
      readability = tinycolor.readability(baseColor, colorList[i]);
      if (readability > bestScore) {
        bestScore = readability;
        bestColor = tinycolor(colorList[i]);
      }
    }
    if (tinycolor.isReadable(baseColor, bestColor, {
      level,
      size
    }) || !includeFallbackColors) {
      return bestColor;
    } else {
      args.includeFallbackColors = false;
      return tinycolor.mostReadable(baseColor, ["#fff", "#000"], args);
    }
  };
  var names = tinycolor.names = {
    aliceblue: "f0f8ff",
    antiquewhite: "faebd7",
    aqua: "0ff",
    aquamarine: "7fffd4",
    azure: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "000",
    blanchedalmond: "ffebcd",
    blue: "00f",
    blueviolet: "8a2be2",
    brown: "a52a2a",
    burlywood: "deb887",
    burntsienna: "ea7e5d",
    cadetblue: "5f9ea0",
    chartreuse: "7fff00",
    chocolate: "d2691e",
    coral: "ff7f50",
    cornflowerblue: "6495ed",
    cornsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "0ff",
    darkblue: "00008b",
    darkcyan: "008b8b",
    darkgoldenrod: "b8860b",
    darkgray: "a9a9a9",
    darkgreen: "006400",
    darkgrey: "a9a9a9",
    darkkhaki: "bdb76b",
    darkmagenta: "8b008b",
    darkolivegreen: "556b2f",
    darkorange: "ff8c00",
    darkorchid: "9932cc",
    darkred: "8b0000",
    darksalmon: "e9967a",
    darkseagreen: "8fbc8f",
    darkslateblue: "483d8b",
    darkslategray: "2f4f4f",
    darkslategrey: "2f4f4f",
    darkturquoise: "00ced1",
    darkviolet: "9400d3",
    deeppink: "ff1493",
    deepskyblue: "00bfff",
    dimgray: "696969",
    dimgrey: "696969",
    dodgerblue: "1e90ff",
    firebrick: "b22222",
    floralwhite: "fffaf0",
    forestgreen: "228b22",
    fuchsia: "f0f",
    gainsboro: "dcdcdc",
    ghostwhite: "f8f8ff",
    gold: "ffd700",
    goldenrod: "daa520",
    gray: "808080",
    green: "008000",
    greenyellow: "adff2f",
    grey: "808080",
    honeydew: "f0fff0",
    hotpink: "ff69b4",
    indianred: "cd5c5c",
    indigo: "4b0082",
    ivory: "fffff0",
    khaki: "f0e68c",
    lavender: "e6e6fa",
    lavenderblush: "fff0f5",
    lawngreen: "7cfc00",
    lemonchiffon: "fffacd",
    lightblue: "add8e6",
    lightcoral: "f08080",
    lightcyan: "e0ffff",
    lightgoldenrodyellow: "fafad2",
    lightgray: "d3d3d3",
    lightgreen: "90ee90",
    lightgrey: "d3d3d3",
    lightpink: "ffb6c1",
    lightsalmon: "ffa07a",
    lightseagreen: "20b2aa",
    lightskyblue: "87cefa",
    lightslategray: "789",
    lightslategrey: "789",
    lightsteelblue: "b0c4de",
    lightyellow: "ffffe0",
    lime: "0f0",
    limegreen: "32cd32",
    linen: "faf0e6",
    magenta: "f0f",
    maroon: "800000",
    mediumaquamarine: "66cdaa",
    mediumblue: "0000cd",
    mediumorchid: "ba55d3",
    mediumpurple: "9370db",
    mediumseagreen: "3cb371",
    mediumslateblue: "7b68ee",
    mediumspringgreen: "00fa9a",
    mediumturquoise: "48d1cc",
    mediumvioletred: "c71585",
    midnightblue: "191970",
    mintcream: "f5fffa",
    mistyrose: "ffe4e1",
    moccasin: "ffe4b5",
    navajowhite: "ffdead",
    navy: "000080",
    oldlace: "fdf5e6",
    olive: "808000",
    olivedrab: "6b8e23",
    orange: "ffa500",
    orangered: "ff4500",
    orchid: "da70d6",
    palegoldenrod: "eee8aa",
    palegreen: "98fb98",
    paleturquoise: "afeeee",
    palevioletred: "db7093",
    papayawhip: "ffefd5",
    peachpuff: "ffdab9",
    peru: "cd853f",
    pink: "ffc0cb",
    plum: "dda0dd",
    powderblue: "b0e0e6",
    purple: "800080",
    rebeccapurple: "663399",
    red: "f00",
    rosybrown: "bc8f8f",
    royalblue: "4169e1",
    saddlebrown: "8b4513",
    salmon: "fa8072",
    sandybrown: "f4a460",
    seagreen: "2e8b57",
    seashell: "fff5ee",
    sienna: "a0522d",
    silver: "c0c0c0",
    skyblue: "87ceeb",
    slateblue: "6a5acd",
    slategray: "708090",
    slategrey: "708090",
    snow: "fffafa",
    springgreen: "00ff7f",
    steelblue: "4682b4",
    tan: "d2b48c",
    teal: "008080",
    thistle: "d8bfd8",
    tomato: "ff6347",
    turquoise: "40e0d0",
    violet: "ee82ee",
    wheat: "f5deb3",
    white: "fff",
    whitesmoke: "f5f5f5",
    yellow: "ff0",
    yellowgreen: "9acd32"
  };
  var hexNames = tinycolor.hexNames = flip(names);
  function flip(o) {
    var flipped = {};
    for (var i in o) {
      if (o.hasOwnProperty(i)) {
        flipped[o[i]] = i;
      }
    }
    return flipped;
  }
  function boundAlpha(a) {
    a = parseFloat(a);
    if (isNaN(a) || a < 0 || a > 1) {
      a = 1;
    }
    return a;
  }
  function bound01(n, max) {
    if (isOnePointZero(n))
      n = "100%";
    var processPercent = isPercentage(n);
    n = Math.min(max, Math.max(0, parseFloat(n)));
    if (processPercent) {
      n = parseInt(n * max, 10) / 100;
    }
    if (Math.abs(n - max) < 1e-6) {
      return 1;
    }
    return n % max / parseFloat(max);
  }
  function clamp01(val) {
    return Math.min(1, Math.max(0, val));
  }
  function parseIntFromHex(val) {
    return parseInt(val, 16);
  }
  function isOnePointZero(n) {
    return typeof n == "string" && n.indexOf(".") != -1 && parseFloat(n) === 1;
  }
  function isPercentage(n) {
    return typeof n === "string" && n.indexOf("%") != -1;
  }
  function pad2(c) {
    return c.length == 1 ? "0" + c : "" + c;
  }
  function convertToPercentage(n) {
    if (n <= 1) {
      n = n * 100 + "%";
    }
    return n;
  }
  function convertDecimalToHex(d) {
    return Math.round(parseFloat(d) * 255).toString(16);
  }
  function convertHexToDecimal(h) {
    return parseIntFromHex(h) / 255;
  }
  var matchers = function() {
    var CSS_INTEGER = "[-\\+]?\\d+%?";
    var CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
    var CSS_UNIT = "(?:" + CSS_NUMBER + ")|(?:" + CSS_INTEGER + ")";
    var PERMISSIVE_MATCH3 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
    var PERMISSIVE_MATCH4 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
    return {
      CSS_UNIT: new RegExp(CSS_UNIT),
      rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
      rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
      hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
      hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
      hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
      hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
      hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
      hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
    };
  }();
  function isValidCSSUnit(color) {
    return !!matchers.CSS_UNIT.exec(color);
  }
  function stringInputToObject(color) {
    color = color.replace(trimLeft, "").replace(trimRight, "").toLowerCase();
    var named = false;
    if (names[color]) {
      color = names[color];
      named = true;
    } else if (color == "transparent") {
      return {
        r: 0,
        g: 0,
        b: 0,
        a: 0,
        format: "name"
      };
    }
    var match;
    if (match = matchers.rgb.exec(color)) {
      return {
        r: match[1],
        g: match[2],
        b: match[3]
      };
    }
    if (match = matchers.rgba.exec(color)) {
      return {
        r: match[1],
        g: match[2],
        b: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hsl.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        l: match[3]
      };
    }
    if (match = matchers.hsla.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        l: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hsv.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        v: match[3]
      };
    }
    if (match = matchers.hsva.exec(color)) {
      return {
        h: match[1],
        s: match[2],
        v: match[3],
        a: match[4]
      };
    }
    if (match = matchers.hex8.exec(color)) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        a: convertHexToDecimal(match[4]),
        format: named ? "name" : "hex8"
      };
    }
    if (match = matchers.hex6.exec(color)) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        format: named ? "name" : "hex"
      };
    }
    if (match = matchers.hex4.exec(color)) {
      return {
        r: parseIntFromHex(match[1] + "" + match[1]),
        g: parseIntFromHex(match[2] + "" + match[2]),
        b: parseIntFromHex(match[3] + "" + match[3]),
        a: convertHexToDecimal(match[4] + "" + match[4]),
        format: named ? "name" : "hex8"
      };
    }
    if (match = matchers.hex3.exec(color)) {
      return {
        r: parseIntFromHex(match[1] + "" + match[1]),
        g: parseIntFromHex(match[2] + "" + match[2]),
        b: parseIntFromHex(match[3] + "" + match[3]),
        format: named ? "name" : "hex"
      };
    }
    return false;
  }
  function validateWCAG2Parms(parms) {
    var level, size;
    parms = parms || {
      level: "AA",
      size: "small"
    };
    level = (parms.level || "AA").toUpperCase();
    size = (parms.size || "small").toLowerCase();
    if (level !== "AA" && level !== "AAA") {
      level = "AA";
    }
    if (size !== "small" && size !== "large") {
      size = "small";
    }
    return {
      level,
      size
    };
  }

  // packages/common/out/index.js
  var import_lodash_es5 = __toESM(require_lodash(), 1);
  var import_lodash_es6 = __toESM(require_lodash(), 1);
  var import_lodash_es7 = __toESM(require_lodash(), 1);
  var CURSORLESS_ORG_URL = "https://www.cursorless.org";
  var DOCS_URL = `${CURSORLESS_ORG_URL}/docs`;
  var Command = class {
    constructor(baseTitle) {
      this.baseTitle = baseTitle;
    }
    get title() {
      return `Cursorless: ${this.baseTitle}`;
    }
  };
  var HiddenCommand = class extends Command {
    constructor() {
      super(...arguments);
      __publicField(this, "isVisible", false);
    }
  };
  var VisibleCommand = class extends Command {
    constructor() {
      super(...arguments);
      __publicField(this, "isVisible", true);
    }
  };
  var cursorlessCommandDescriptions = {
    ["cursorless.toggleDecorations"]: new VisibleCommand("Toggle decorations"),
    ["cursorless.recomputeDecorationStyles"]: new VisibleCommand(
      "Recompute decoration styles"
    ),
    ["cursorless.recordTestCase"]: new VisibleCommand("Record test case"),
    ["cursorless.recordOneTestCaseThenPause"]: new VisibleCommand(
      "Record one test case, then pause"
    ),
    ["cursorless.pauseRecording"]: new VisibleCommand(
      "Pause test case recording"
    ),
    ["cursorless.resumeRecording"]: new VisibleCommand(
      "Resume test case recording"
    ),
    ["cursorless.recordScopeTests.showUnimplementedFacets"]: new VisibleCommand(
      "Bulk record unimplemented scope facets"
    ),
    ["cursorless.recordScopeTests.saveActiveDocument"]: new VisibleCommand(
      "Bulk save scope tests for the active document"
    ),
    ["cursorless.showDocumentation"]: new VisibleCommand("Show documentation"),
    ["cursorless.showInstallationDependencies"]: new VisibleCommand(
      "Show installation dependencies"
    ),
    // showScopeVisualizer can't be called from the command palatte because it
    // requires an argument, but it still needs to be visible or the scope buttons
    // will be disabled in the sidebar
    ["cursorless.showScopeVisualizer"]: new VisibleCommand(
      "Show the scope visualizer"
    ),
    ["cursorless.hideScopeVisualizer"]: new VisibleCommand(
      "Hide the scope visualizer"
    ),
    ["cursorless.scopeVisualizer.openUrl"]: new VisibleCommand("Open in browser"),
    ["cursorless.analyzeCommandHistory"]: new VisibleCommand(
      "Analyze collected command history"
    ),
    ["cursorless.tutorial.start"]: new HiddenCommand("Start a tutorial"),
    ["cursorless.tutorial.next"]: new VisibleCommand("Tutorial next"),
    ["cursorless.tutorial.previous"]: new VisibleCommand("Tutorial previous"),
    ["cursorless.tutorial.restart"]: new VisibleCommand("Tutorial restart"),
    ["cursorless.tutorial.resume"]: new VisibleCommand("Tutorial resume"),
    ["cursorless.tutorial.list"]: new VisibleCommand("Tutorial list"),
    ["cursorless.documentationOpened"]: new HiddenCommand(
      "Used by talon to notify us that the docs have been opened; for use with tutorial"
    ),
    ["cursorless.command"]: new HiddenCommand("The core cursorless command"),
    ["cursorless.repeatPreviousCommand"]: new VisibleCommand(
      "Repeat the previous Cursorless command"
    ),
    ["cursorless.showQuickPick"]: new HiddenCommand(
      "Pop up a quick pick of all cursorless commands"
    ),
    ["cursorless.showCheatsheet"]: new HiddenCommand(
      "Display the cursorless cheatsheet"
    ),
    ["cursorless.internal.updateCheatsheetDefaults"]: new HiddenCommand(
      "Update the default values of the cheatsheet payload used on the website and for local development. Be sure to run this on stock community and cursorless."
    ),
    ["cursorless.private.logQuickActions"]: new HiddenCommand(
      "Log the quick actions available at the current cursor position"
    ),
    ["cursorless.takeSnapshot"]: new HiddenCommand(
      "Take a snapshot of the current editor state"
    ),
    ["cursorless.keyboard.escape"]: new HiddenCommand(
      "Should be mapped to the escape key when using cursorless keyboard. By default, exits modal keyboard mode, but changes behaviour when Cursorless is expecting a continuation keystroke.  For example, when you type a color and Cursorless is waiting for a character, it cancels the color and switches back to modal mode."
    ),
    ["cursorless.keyboard.targeted.targetHat"]: new HiddenCommand(
      "Sets the keyboard target to the given hat"
    ),
    ["cursorless.keyboard.targeted.targetScope"]: new HiddenCommand(
      "Sets the keyboard target to the scope containing the current target"
    ),
    ["cursorless.keyboard.targeted.targetSelection"]: new HiddenCommand(
      "Sets the keyboard target to the current selection"
    ),
    ["cursorless.keyboard.targeted.clearTarget"]: new HiddenCommand(
      "Clears the current keyboard target"
    ),
    ["cursorless.keyboard.targeted.runActionOnTarget"]: new HiddenCommand(
      "Run the given action on the current keyboard target"
    ),
    ["cursorless.keyboard.modal.modeOn"]: new HiddenCommand(
      "Turn on the cursorless modal mode"
    ),
    ["cursorless.keyboard.modal.modeOff"]: new HiddenCommand(
      "Turn off the cursorless modal mode"
    ),
    ["cursorless.keyboard.modal.modeToggle"]: new HiddenCommand(
      "Toggle the cursorless modal mode"
    ),
    ["cursorless.keyboard.undoTarget"]: new HiddenCommand(
      "Undo keyboard targeting changes"
    ),
    ["cursorless.keyboard.redoTarget"]: new HiddenCommand(
      "Redo keyboard targeting changes"
    ),
    ["cursorless.migrateSnippets"]: new HiddenCommand(
      "Migrate snippets from the old Cursorless format to the new community format"
    )
  };
  var UnsupportedLanguageError = class extends Error {
    constructor(languageId) {
      super(
        `Language '${languageId}' is not implemented yet; See ${DOCS_URL}/contributing/adding-a-new-language`
      );
      this.name = "UnsupportedLanguageError";
    }
  };
  var NoContainingScopeError = class extends Error {
    /**
     *
     * @param scopeType The scopeType for the failed match to show to the user
     */
    constructor(scopeType) {
      super(`Couldn't find containing ${scopeType}.`);
      this.name = "NoContainingScopeError";
    }
  };
  var Notifier = class {
    constructor() {
      __publicField(this, "listeners", []);
      /**
       * Notify all listeners that something has changed
       */
      __publicField(this, "notifyListeners", (...args) => {
        this.listeners.forEach((listener) => listener(...args));
      });
      this.registerListener = this.registerListener.bind(this);
    }
    /**
     * Register to be notified when {@link notifyListeners} is called
     * @param listener A function to be called when {@link notifyListeners} is called
     * @returns A function that can be called to unsubscribe from notifications
     */
    registerListener(listener) {
      this.listeners.push(listener);
      return {
        dispose: () => {
          (0, import_lodash_es3.pull)(this.listeners, listener);
        }
      };
    }
  };
  var Position = class _Position {
    /**
     * @param line A zero-based line value.
     * @param character A zero-based character value.
     */
    constructor(line, character) {
      /**
       * The zero-based line value.
       */
      __publicField(this, "line");
      /**
       * The zero-based character value.
       */
      __publicField(this, "character");
      this.line = line;
      this.character = character;
    }
    /**
     * Create a position from a concise string representation.
     * The string should be in the format `line:character`, where both line and character
     * are zero-based.
     *
     * @param concise A concise string representation of a position.
     * @return A position with the given line and character values.
     */
    static fromConcise(concise) {
      const parts = concise.split(":");
      if (parts.length !== 2) {
        throw new Error(
          `Invalid concise position format: "${concise}". Expected "line:character" format.`
        );
      }
      const [line, character] = parts.map((s) => parseInt(s, 10));
      return new _Position(line, character);
    }
    /**
     * Check if this position is equal to `other`.
     *
     * @param other A position.
     * @return `true` if the line and character of the given position are equal to
     * the line and character of this position.
     */
    isEqual(other) {
      return this.line === other.line && this.character === other.character;
    }
    /**
     * Check if this position is before `other`.
     *
     * @param other A position.
     * @return `true` if position is on a smaller line
     * or on the same line on a smaller character.
     */
    isBefore(other) {
      if (this.line < other.line) {
        return true;
      }
      if (this.line > other.line) {
        return false;
      }
      return this.character < other.character;
    }
    /**
     * Check if this position is after `other`.
     *
     * @param other A position.
     * @return `true` if position is on a greater line
     * or on the same line on a greater character.
     */
    isAfter(other) {
      if (this.line > other.line) {
        return true;
      }
      if (this.line < other.line) {
        return false;
      }
      return this.character > other.character;
    }
    /**
     * Check if this position is before or equal to `other`.
     *
     * @param other A position.
     * @return `true` if position is on a smaller line
     * or on the same line on a smaller or equal character.
     */
    isBeforeOrEqual(other) {
      return this.isEqual(other) || this.isBefore(other);
    }
    /**
     * Check if this position is after or equal to `other`.
     *
     * @param other A position.
     * @return `true` if position is on a greater line
     * or on the same line on a greater or equal character.
     */
    isAfterOrEqual(other) {
      return this.isEqual(other) || this.isAfter(other);
    }
    /**
     * Compare this to `other`.
     *
     * @param other A position.
     * @return A number smaller than zero if this position is before the given position,
     * a number greater than zero if this position is after the given position, or zero when
     * this and the given position are equal.
     */
    compareTo(other) {
      if (this.isBefore(other)) {
        return -1;
      }
      if (this.isAfter(other)) {
        return 1;
      }
      return 0;
    }
    /**
     * Create a new position derived from this position.
     *
     * @param line Value that should be used as line value, default is the {@link Position.line existing value}
     * @param character Value that should be used as character value, default is the {@link Position.character existing value}
     * @return A position where line and character are replaced by the given values.
     */
    with(line, character) {
      return new _Position(line ?? this.line, character ?? this.character);
    }
    /**
     * Create a new position relative to this position.
     *
     * @param lineDelta Delta value for the line value, default is `0`.
     * @param characterDelta Delta value for the character value, default is `0`.
     * @return A position which line and character is the sum of the current line and
     * character and the corresponding deltas.
     */
    translate(lineDelta, characterDelta) {
      return new _Position(
        this.line + (lineDelta ?? 0),
        this.character + (characterDelta ?? 0)
      );
    }
    /**
     * Create a new empty range from this position.
     * @returns A {@link Range}
     */
    toEmptyRange() {
      return new Range(this, this);
    }
    /**
     * Return a concise string representation of the position. 0-based.
     * @returns concise representation
     **/
    concise() {
      return `${this.line}:${this.character}`;
    }
    /**
     * Return a concise string representation of the position. 1-based.
     * @returns concise representation
     **/
    conciseOneBased() {
      return `${this.line + 1}:${this.character + 1}`;
    }
    toString() {
      return this.concise();
    }
  };
  var Range = class _Range {
    constructor(...args) {
      /**
       * The start position. It is before or equal to {@link Range.end end}.
       */
      __publicField(this, "start");
      /**
       * The end position. It is after or equal to {@link Range.start start}.
       */
      __publicField(this, "end");
      const [p1, p2] = (() => {
        if (args.length === 2) {
          return args;
        }
        return [new Position(args[0], args[1]), new Position(args[2], args[3])];
      })();
      if (p1.isBefore(p2)) {
        this.start = p1;
        this.end = p2;
      } else {
        this.start = p2;
        this.end = p1;
      }
    }
    /**
     * Create a new range from a concise string representation.
     * The string should be in the format `start-end`, where both start and end
     * are in the format `line:character`, where both line and character are zero-based.
     *
     * @param concise A concise string representation of a range.
     * @return A range with the given start and end positions.
     */
    static fromConcise(concise) {
      const parts = concise.split("-");
      if (parts.length !== 2) {
        throw new Error(
          `Invalid concise range format: "${concise}". Expected "start-end" format.`
        );
      }
      const [start, end] = parts.map((s) => Position.fromConcise(s));
      return new _Range(start, end);
    }
    /**
     * `true` if `start` and `end` are equal.
     */
    get isEmpty() {
      return this.start.isEqual(this.end);
    }
    /**
     * `true` if `start.line` and `end.line` are equal.
     */
    get isSingleLine() {
      return this.start.line === this.end.line;
    }
    /**
     * Check if `other` equals this range.
     *
     * @param other A range.
     * @return `true` when start and end are {@link Position.isEqual equal} to
     * start and end of this range.
     */
    isRangeEqual(other) {
      return this.start.isEqual(other.start) && this.end.isEqual(other.end);
    }
    /**
     * Check if a position or a range is contained in this range.
     *
     * @param positionOrRange A position or a range.
     * @return `true` if the position or range is inside or equal
     * to this range.
     */
    contains(positionOrRange) {
      const [start, end] = positionOrRange instanceof Position ? [positionOrRange, positionOrRange] : [positionOrRange.start, positionOrRange.end];
      return start.isAfterOrEqual(this.start) && end.isBeforeOrEqual(this.end);
    }
    /**
     * Intersect `range` with this range and returns a new range.
     * If the ranges are adjacent but non-overlapping, the resulting range is empty.
     * If the ranges have no overlap and are not adjacent, it returns `undefined`.
     *
     * @param other A range.
     * @return A range of the greater start and smaller end positions. Will
     * return undefined when there is no overlap.
     */
    intersection(other) {
      const start = this.start.isAfter(other.start) ? this.start : other.start;
      const end = this.end.isBefore(other.end) ? this.end : other.end;
      return start.isBeforeOrEqual(end) ? new _Range(start, end) : void 0;
    }
    /**
     * Compute the union of `other` with this range.
     *
     * @param other A range.
     * @return A range of smaller start position and the greater end position.
     */
    union(other) {
      return new _Range(
        this.start.isBefore(other.start) ? this.start : other.start,
        this.end.isAfter(other.end) ? this.end : other.end
      );
    }
    /**
     * Derive a new range from this range.
     * If the resulting range has end before start, they are swapped.
     *
     * @param start A position that should be used as start. The default value is the {@link Range.start current start}.
     * @param end A position that should be used as end. The default value is the {@link Range.end current end}.
     * @return A range derived from this range with the given start and end position.
     */
    with(start, end) {
      return new _Range(start ?? this.start, end ?? this.end);
    }
    /**
     * Construct a new selection from this range
     * @param isReversed If true active is before anchor
     * @returns A new selection
     */
    toSelection(isReversed) {
      return isReversed ? new Selection(this.end, this.start) : new Selection(this.start, this.end);
    }
    /**
     * Return a concise string representation of the range. 0-based.
     * @returns concise representation
     **/
    concise() {
      return `${this.start.concise()}-${this.end.concise()}`;
    }
    /**
     * Return a concise string representation of the range. 1-based.
     * @returns concise representation
     **/
    conciseOneBased() {
      return `${this.start.conciseOneBased()}-${this.end.conciseOneBased()}`;
    }
    toString() {
      return `${this.start.concise()}-${this.end.concise()}`;
    }
  };
  function _rightAnchored(regex) {
    const { source, flags } = regex;
    return new RegExp(`(${source})$`, flags.replace("m", ""));
  }
  function _leftAnchored(regex) {
    const { source, flags } = regex;
    return new RegExp(`^(${source})`, flags.replace("m", ""));
  }
  function makeCache(func) {
    const cache = /* @__PURE__ */ new Map();
    function wrapper(arg) {
      let cachedValue = cache.get(arg);
      if (cachedValue == null) {
        cachedValue = func(arg);
        cache.set(arg, cachedValue);
      }
      return cachedValue;
    }
    return wrapper;
  }
  var rightAnchored = makeCache(_rightAnchored);
  var leftAnchored = makeCache(_leftAnchored);
  var ScopeSupportFacetLevel = /* @__PURE__ */ ((ScopeSupportFacetLevel2) => {
    ScopeSupportFacetLevel2[ScopeSupportFacetLevel2["supported"] = 0] = "supported";
    ScopeSupportFacetLevel2[ScopeSupportFacetLevel2["unsupported"] = 1] = "unsupported";
    ScopeSupportFacetLevel2[ScopeSupportFacetLevel2["notApplicable"] = 2] = "notApplicable";
    return ScopeSupportFacetLevel2;
  })(ScopeSupportFacetLevel || {});
  var { supported, unsupported, notApplicable } = ScopeSupportFacetLevel;
  var cCoreScopeSupport = {
    list: supported,
    disqualifyDelimiter: supported,
    ifStatement: supported,
    "statement.class": supported,
    "statement.enum": supported,
    "statement.field.class": supported,
    "statement.function": supported,
    "statement.if": supported,
    "statement.switch": supported,
    "statement.for": supported,
    "statement.while": supported,
    "statement.doWhile": supported,
    "statement.variable": supported,
    "statement.assignment": supported,
    "statement.return": supported,
    "statement.break": supported,
    "statement.continue": supported,
    "statement.namespace": supported,
    "statement.iteration.document": supported,
    "statement.iteration.class": supported,
    "statement.iteration.block": supported,
    class: supported,
    "class.iteration.document": supported,
    "collectionItem.unenclosed.singleLine": supported,
    "collectionItem.unenclosed.multiLine": supported,
    "collectionItem.unenclosed.iteration": supported,
    namedFunction: supported,
    "namedFunction.iteration.document": supported,
    functionCall: supported,
    "functionCall.method": supported,
    "functionCall.chain": supported,
    functionCallee: supported,
    "functionCallee.method": supported,
    "functionCallee.chain": supported,
    "argument.actual.singleLine": supported,
    "argument.actual.multiLine": supported,
    "argument.actual.iteration": supported,
    "argument.actual.method.singleLine": supported,
    "argument.actual.method.multiLine": supported,
    "argument.actual.method.iteration": supported,
    "argument.formal.singleLine": supported,
    "argument.formal.multiLine": supported,
    "argument.formal.iteration": supported,
    "argumentList.actual.empty": supported,
    "argumentList.actual.singleLine": supported,
    "argumentList.actual.multiLine": supported,
    "argumentList.actual.method.empty": supported,
    "argumentList.actual.method.singleLine": supported,
    "argumentList.actual.method.multiLine": supported,
    "argumentList.formal.empty": supported,
    "argumentList.formal.singleLine": supported,
    "argumentList.formal.multiLine": supported,
    "branch.if": supported,
    "branch.if.elif.else": supported,
    "branch.if.else": supported,
    "branch.if.iteration": supported,
    "branch.switchCase": supported,
    "branch.switchCase.iteration": supported,
    "branch.ternary": supported,
    "branch.ternary.iteration": supported,
    "comment.line": supported,
    "comment.block": supported,
    "string.singleLine": supported,
    "textFragment.comment.line": supported,
    "textFragment.comment.block": supported,
    "textFragment.string.singleLine": supported,
    "condition.if": supported,
    "condition.while": supported,
    "condition.doWhile": supported,
    "condition.for": supported,
    "condition.ternary": supported,
    "condition.switchCase": supported,
    "condition.switchCase.iteration": supported,
    "name.assignment": supported,
    "name.variable": supported,
    "name.function": supported,
    "name.class": supported,
    "name.enum": supported,
    "name.field.class": supported,
    "name.field.enum": supported,
    "name.argument.formal": supported,
    "name.argument.formal.iteration": supported,
    "name.iteration.block": supported,
    "name.iteration.document": supported,
    "name.iteration.class": supported,
    "name.iteration.enum": supported,
    "value.assignment": supported,
    "value.variable": supported,
    "value.return": supported,
    "value.switch": supported,
    "value.field.enum": supported,
    "value.iteration.block": supported,
    "value.iteration.class": supported,
    "value.iteration.enum": supported,
    "value.iteration.document": supported,
    "type.variable": supported,
    "type.argument.formal": supported,
    "type.argument.formal.iteration": supported,
    "type.field.class": supported,
    "type.enum": supported,
    "type.cast": supported,
    "type.class": supported,
    "type.return": supported,
    "type.iteration.block": supported,
    "type.iteration.class": supported,
    "type.iteration.document": supported,
    "interior.class": supported,
    "interior.enum": supported,
    "interior.function": supported,
    "interior.if": supported,
    "interior.switch": supported,
    "interior.switchCase": supported,
    "interior.for": supported,
    "interior.while": supported,
    "interior.doWhile": supported,
    /* UNSUPPORTED  */
    fieldAccess: unsupported,
    /* NOT APPLICABLE (C and C++) */
    // Element and tags
    element: notApplicable,
    tags: notApplicable,
    startTag: notApplicable,
    endTag: notApplicable,
    "interior.element": notApplicable,
    "textFragment.element": notApplicable,
    // Resource syntax
    "statement.resource": notApplicable,
    "interior.resource": notApplicable,
    "type.resource": notApplicable,
    "type.resource.iteration": notApplicable,
    "name.resource": notApplicable,
    "name.resource.iteration": notApplicable,
    "value.resource": notApplicable,
    "value.resource.iteration": notApplicable,
    // Map literal
    map: notApplicable,
    "key.mapPair": notApplicable,
    "key.mapPair.iteration": notApplicable,
    "value.mapPair": notApplicable,
    "value.mapPair.iteration": notApplicable,
    // Keyword argument
    "name.argument.actual": notApplicable,
    "name.argument.actual.iteration": notApplicable,
    "value.argument.actual": notApplicable,
    "value.argument.actual.iteration": notApplicable,
    // Multiline string
    "string.multiLine": notApplicable,
    "textFragment.string.multiLine": notApplicable,
    // Section
    section: notApplicable,
    "section.iteration.document": notApplicable,
    "section.iteration.parent": notApplicable,
    // Pattern destructing
    "name.assignment.pattern": notApplicable,
    "name.variable.pattern": notApplicable,
    "value.variable.pattern": notApplicable,
    // Command
    command: notApplicable,
    "statement.command": notApplicable,
    "name.command": notApplicable,
    "value.command": notApplicable,
    "interior.command": notApplicable,
    // Type alias
    "type.alias": notApplicable,
    "value.typeAlias": notApplicable,
    // Notebook cell
    notebookCell: notApplicable,
    "interior.cell": notApplicable,
    // Nested class
    "class.iteration.block": notApplicable,
    // Interface
    "statement.interface": notApplicable,
    "statement.field.interface": notApplicable,
    "statement.iteration.interface": notApplicable,
    "name.interface": notApplicable,
    "name.field.interface": notApplicable,
    "name.iteration.interface": notApplicable,
    "type.interface": notApplicable,
    "type.field.interface": notApplicable,
    "type.iteration.interface": notApplicable,
    "interior.interface": notApplicable,
    // Static
    "statement.static": notApplicable,
    "interior.static": notApplicable,
    // Yield
    "statement.yield": notApplicable,
    "value.yield": notApplicable,
    // Miscellaneous
    "key.attribute": notApplicable,
    "value.attribute": notApplicable,
    "value.field.class": notApplicable,
    "branch.loop": notApplicable,
    "branch.loop.iteration": notApplicable,
    "statement.misc": notApplicable,
    environment: notApplicable,
    pairDelimiter: notApplicable,
    regularExpression: notApplicable,
    selector: notApplicable,
    unit: notApplicable
  };
  var cScopeSupport = {
    ...cCoreScopeSupport,
    // Not applicable for C, but supported for C++
    // These are defined here because we don't want C++ to import them and
    // accidentally forget to add support for them.
    attribute: notApplicable,
    // Lambda
    "argument.formal.lambda.iteration": notApplicable,
    "argument.formal.lambda.singleLine": notApplicable,
    "argument.formal.lambda.multiLine": notApplicable,
    "argumentList.formal.lambda.empty": notApplicable,
    "argumentList.formal.lambda.multiLine": notApplicable,
    "argumentList.formal.lambda.singleLine": notApplicable,
    "interior.lambda": notApplicable,
    "value.return.lambda": notApplicable,
    anonymousFunction: notApplicable,
    // Constructor
    "argument.actual.constructor.iteration": notApplicable,
    "argument.actual.constructor.singleLine": notApplicable,
    "argument.actual.constructor.multiLine": notApplicable,
    "argument.formal.constructor.iteration": notApplicable,
    "argument.formal.constructor.singleLine": notApplicable,
    "argument.formal.constructor.multiLine": notApplicable,
    "argumentList.actual.constructor.empty": notApplicable,
    "argumentList.actual.constructor.multiLine": notApplicable,
    "argumentList.actual.constructor.singleLine": notApplicable,
    "argumentList.formal.constructor.empty": notApplicable,
    "argumentList.formal.constructor.multiLine": notApplicable,
    "argumentList.formal.constructor.singleLine": notApplicable,
    "functionCall.constructor": notApplicable,
    "functionCallee.constructor": notApplicable,
    "name.argument.formal.constructor.iteration": notApplicable,
    "name.argument.formal.constructor": notApplicable,
    "name.constructor": notApplicable,
    "namedFunction.constructor": notApplicable,
    "statement.constructor": notApplicable,
    "type.argument.formal.constructor.iteration": notApplicable,
    "type.argument.formal.constructor": notApplicable,
    "value.argument.formal.constructor.iteration": notApplicable,
    "value.argument.formal.constructor": notApplicable,
    "interior.constructor": notApplicable,
    // Method
    "namedFunction.method": notApplicable,
    "namedFunction.iteration.class": notApplicable,
    "statement.method": notApplicable,
    "argument.formal.method.iteration": notApplicable,
    "argument.formal.method.singleLine": notApplicable,
    "argument.formal.method.multiLine": notApplicable,
    "argumentList.formal.method.empty": notApplicable,
    "argumentList.formal.method.multiLine": notApplicable,
    "argumentList.formal.method.singleLine": notApplicable,
    "name.argument.formal.method.iteration": notApplicable,
    "name.argument.formal.method": notApplicable,
    "name.method": notApplicable,
    "type.argument.formal.method.iteration": notApplicable,
    "type.argument.formal.method": notApplicable,
    "value.argument.formal.method.iteration": notApplicable,
    "value.argument.formal.method": notApplicable,
    "interior.method": notApplicable,
    // Try catch
    "statement.try": notApplicable,
    "branch.try": notApplicable,
    "branch.try.iteration": notApplicable,
    "interior.try": notApplicable,
    "argument.catch": notApplicable,
    "name.argument.catch": notApplicable,
    "type.argument.catch": notApplicable,
    // Foreach
    "statement.foreach": notApplicable,
    "name.foreach": notApplicable,
    "type.foreach": notApplicable,
    "value.foreach": notApplicable,
    "interior.foreach": notApplicable,
    // Default argument value
    "value.argument.formal": notApplicable,
    "value.argument.formal.iteration": notApplicable,
    // Generic type
    "type.typeArgument": notApplicable,
    "type.typeArgument.iteration": notApplicable,
    // Namespace
    "statement.namespace": notApplicable,
    "name.namespace": notApplicable,
    "interior.namespace": notApplicable
  };
  var { supported: supported2, unsupported: unsupported2, notApplicable: notApplicable2 } = ScopeSupportFacetLevel;
  var { supported: supported3, notApplicable: notApplicable3 } = ScopeSupportFacetLevel;
  var cppScopeSupport = {
    ...cCoreScopeSupport,
    attribute: supported3,
    anonymousFunction: supported3,
    "statement.try": supported3,
    "statement.foreach": supported3,
    "statement.constructor": supported3,
    "statement.method": supported3,
    "branch.try": supported3,
    "branch.try.iteration": supported3,
    "argument.actual.constructor.singleLine": supported3,
    "argument.actual.constructor.multiLine": supported3,
    "argument.actual.constructor.iteration": supported3,
    "argument.formal.method.singleLine": supported3,
    "argument.formal.method.multiLine": supported3,
    "argument.formal.method.iteration": supported3,
    "argument.formal.constructor.singleLine": supported3,
    "argument.formal.constructor.multiLine": supported3,
    "argument.formal.constructor.iteration": supported3,
    "argument.formal.lambda.singleLine": supported3,
    "argument.formal.lambda.multiLine": supported3,
    "argument.formal.lambda.iteration": supported3,
    "argument.catch": supported3,
    "argumentList.actual.constructor.empty": supported3,
    "argumentList.actual.constructor.singleLine": supported3,
    "argumentList.actual.constructor.multiLine": supported3,
    "argumentList.formal.constructor.empty": supported3,
    "argumentList.formal.constructor.singleLine": supported3,
    "argumentList.formal.constructor.multiLine": supported3,
    "argumentList.formal.lambda.empty": supported3,
    "argumentList.formal.lambda.singleLine": supported3,
    "argumentList.formal.lambda.multiLine": supported3,
    "argumentList.formal.method.empty": supported3,
    "argumentList.formal.method.singleLine": supported3,
    "argumentList.formal.method.multiLine": supported3,
    "functionCall.constructor": supported3,
    "functionCallee.constructor": supported3,
    "namedFunction.method": supported3,
    "namedFunction.iteration.class": supported3,
    "namedFunction.constructor": supported3,
    "name.argument.formal.method": supported3,
    "name.argument.formal.method.iteration": supported3,
    "name.argument.formal.constructor": supported3,
    "name.argument.formal.constructor.iteration": supported3,
    "name.argument.catch": supported3,
    "name.constructor": supported3,
    "name.foreach": supported3,
    "name.method": supported3,
    "name.namespace": supported3,
    "name.iteration.class": supported3,
    "value.argument.formal": supported3,
    "value.argument.formal.iteration": supported3,
    "value.argument.formal.method": supported3,
    "value.argument.formal.method.iteration": supported3,
    "value.argument.formal.constructor": supported3,
    "value.argument.formal.constructor.iteration": supported3,
    "value.foreach": supported3,
    "value.field.class": supported3,
    "type.argument.formal.method": supported3,
    "type.argument.formal.method.iteration": supported3,
    "type.argument.formal.constructor": supported3,
    "type.argument.formal.constructor.iteration": supported3,
    "type.argument.catch": supported3,
    "type.foreach": supported3,
    "type.typeArgument": supported3,
    "type.typeArgument.iteration": supported3,
    "interior.lambda": supported3,
    "interior.try": supported3,
    "interior.foreach": supported3,
    "interior.constructor": supported3,
    "interior.method": supported3,
    "interior.namespace": supported3,
    /* NOT APPLICABLE */
    "value.return.lambda": notApplicable3
  };
  var { supported: supported4, unsupported: unsupported3, notApplicable: notApplicable4 } = ScopeSupportFacetLevel;
  var { supported: supported5, notApplicable: notApplicable5 } = ScopeSupportFacetLevel;
  var cssScopeSupport = {
    "comment.block": supported5,
    "string.singleLine": supported5,
    disqualifyDelimiter: supported5,
    map: supported5,
    functionCall: supported5,
    functionCallee: supported5,
    "argument.actual.singleLine": supported5,
    "argument.actual.multiLine": supported5,
    "argument.actual.iteration": supported5,
    "argumentList.actual.empty": supported5,
    "argumentList.actual.singleLine": supported5,
    "argumentList.actual.multiLine": supported5,
    "name.iteration.document": supported5,
    "name.iteration.block": supported5,
    "textFragment.comment.block": supported5,
    "textFragment.string.singleLine": supported5,
    "key.mapPair": supported5,
    "key.mapPair.iteration": supported5,
    "value.mapPair": supported5,
    "value.mapPair.iteration": supported5,
    "collectionItem.unenclosed.multiLine": supported5,
    "collectionItem.unenclosed.iteration": supported5,
    "statement.misc": supported5,
    "statement.iteration.document": supported5,
    selector: supported5,
    unit: supported5,
    /* NOT APPLICABLE */
    // Multiline unenclosed item
    "collectionItem.unenclosed.singleLine": notApplicable5,
    // Variable
    "statement.variable": notApplicable5,
    "statement.assignment": notApplicable5,
    "name.assignment": notApplicable5,
    "name.assignment.pattern": notApplicable5,
    "name.variable": notApplicable5,
    "name.variable.pattern": notApplicable5,
    "type.variable": notApplicable5,
    "value.assignment": notApplicable5,
    "value.variable": notApplicable5,
    "value.variable.pattern": notApplicable5,
    // Class
    class: notApplicable5,
    "class.iteration.block": notApplicable5,
    "class.iteration.document": notApplicable5,
    "name.class": notApplicable5,
    "name.field.class": notApplicable5,
    "name.iteration.class": notApplicable5,
    "statement.class": notApplicable5,
    "statement.field.class": notApplicable5,
    "statement.iteration.class": notApplicable5,
    "type.class": notApplicable5,
    "type.field.class": notApplicable5,
    "type.iteration.class": notApplicable5,
    "value.field.class": notApplicable5,
    "value.iteration.class": notApplicable5,
    "interior.class": notApplicable5,
    // Constructor
    "statement.constructor": notApplicable5,
    "namedFunction.constructor": notApplicable5,
    "argument.actual.constructor.singleLine": notApplicable5,
    "argument.actual.constructor.multiLine": notApplicable5,
    "argument.actual.constructor.iteration": notApplicable5,
    "argument.formal.constructor.singleLine": notApplicable5,
    "argument.formal.constructor.multiLine": notApplicable5,
    "argument.formal.constructor.iteration": notApplicable5,
    "argumentList.actual.constructor.empty": notApplicable5,
    "argumentList.actual.constructor.singleLine": notApplicable5,
    "argumentList.actual.constructor.multiLine": notApplicable5,
    "argumentList.formal.constructor.empty": notApplicable5,
    "argumentList.formal.constructor.singleLine": notApplicable5,
    "argumentList.formal.constructor.multiLine": notApplicable5,
    "interior.constructor": notApplicable5,
    "name.argument.formal.constructor": notApplicable5,
    "name.argument.formal.constructor.iteration": notApplicable5,
    "name.constructor": notApplicable5,
    "type.argument.formal.constructor": notApplicable5,
    "type.argument.formal.constructor.iteration": notApplicable5,
    "value.argument.formal.constructor": notApplicable5,
    "value.argument.formal.constructor.iteration": notApplicable5,
    "functionCall.constructor": notApplicable5,
    "functionCallee.constructor": notApplicable5,
    // Method
    "statement.method": notApplicable5,
    "namedFunction.method": notApplicable5,
    "argument.actual.method.singleLine": notApplicable5,
    "argument.actual.method.multiLine": notApplicable5,
    "argument.actual.method.iteration": notApplicable5,
    "argument.formal.method.singleLine": notApplicable5,
    "argument.formal.method.multiLine": notApplicable5,
    "argument.formal.method.iteration": notApplicable5,
    "argumentList.actual.method.empty": notApplicable5,
    "argumentList.actual.method.singleLine": notApplicable5,
    "argumentList.actual.method.multiLine": notApplicable5,
    "argumentList.formal.method.empty": notApplicable5,
    "argumentList.formal.method.singleLine": notApplicable5,
    "argumentList.formal.method.multiLine": notApplicable5,
    "interior.method": notApplicable5,
    "name.argument.formal.method": notApplicable5,
    "name.argument.formal.method.iteration": notApplicable5,
    "name.method": notApplicable5,
    "type.argument.formal.method": notApplicable5,
    "type.argument.formal.method.iteration": notApplicable5,
    "value.argument.formal.method": notApplicable5,
    "value.argument.formal.method.iteration": notApplicable5,
    "functionCall.method": notApplicable5,
    "functionCallee.method": notApplicable5,
    // Function
    namedFunction: notApplicable5,
    "namedFunction.iteration.document": notApplicable5,
    "namedFunction.iteration.class": notApplicable5,
    "statement.function": notApplicable5,
    "name.function": notApplicable5,
    "interior.function": notApplicable5,
    "argumentList.formal.empty": notApplicable5,
    "argumentList.formal.singleLine": notApplicable5,
    "argumentList.formal.multiLine": notApplicable5,
    "argument.formal.singleLine": notApplicable5,
    "argument.formal.multiLine": notApplicable5,
    "argument.formal.iteration": notApplicable5,
    "name.argument.formal": notApplicable5,
    "name.argument.formal.iteration": notApplicable5,
    "type.argument.formal": notApplicable5,
    "type.argument.formal.iteration": notApplicable5,
    "value.argument.formal": notApplicable5,
    "value.argument.formal.iteration": notApplicable5,
    // Anonymous function / lambda
    anonymousFunction: notApplicable5,
    "argumentList.formal.lambda.empty": notApplicable5,
    "argumentList.formal.lambda.singleLine": notApplicable5,
    "argumentList.formal.lambda.multiLine": notApplicable5,
    "argument.formal.lambda.singleLine": notApplicable5,
    "argument.formal.lambda.multiLine": notApplicable5,
    "argument.formal.lambda.iteration": notApplicable5,
    "value.return.lambda": notApplicable5,
    "interior.lambda": notApplicable5,
    // Function call chain
    "functionCall.chain": notApplicable5,
    "functionCallee.chain": notApplicable5,
    // Keyword argument
    "name.argument.actual": notApplicable5,
    "name.argument.actual.iteration": notApplicable5,
    "value.argument.actual": notApplicable5,
    "value.argument.actual.iteration": notApplicable5,
    // Return statement
    "statement.return": notApplicable5,
    "type.return": notApplicable5,
    "value.return": notApplicable5,
    // Yield statement
    "statement.yield": notApplicable5,
    "value.yield": notApplicable5,
    // Interface
    "statement.interface": notApplicable5,
    "statement.field.interface": notApplicable5,
    "statement.iteration.interface": notApplicable5,
    "interior.interface": notApplicable5,
    "name.interface": notApplicable5,
    "name.field.interface": notApplicable5,
    "name.iteration.interface": notApplicable5,
    "type.interface": notApplicable5,
    "type.field.interface": notApplicable5,
    "type.iteration.interface": notApplicable5,
    // Enum
    "statement.enum": notApplicable5,
    "name.enum": notApplicable5,
    "name.field.enum": notApplicable5,
    "name.iteration.enum": notApplicable5,
    "value.field.enum": notApplicable5,
    "value.iteration.enum": notApplicable5,
    "type.enum": notApplicable5,
    "interior.enum": notApplicable5,
    // Command
    command: notApplicable5,
    "statement.command": notApplicable5,
    "name.command": notApplicable5,
    "value.command": notApplicable5,
    "interior.command": notApplicable5,
    // Try catch
    "statement.try": notApplicable5,
    "branch.try": notApplicable5,
    "branch.try.iteration": notApplicable5,
    "interior.try": notApplicable5,
    "argument.catch": notApplicable5,
    "name.argument.catch": notApplicable5,
    "type.argument.catch": notApplicable5,
    // If statement
    ifStatement: notApplicable5,
    "statement.if": notApplicable5,
    "branch.if": notApplicable5,
    "branch.if.elif.else": notApplicable5,
    "branch.if.else": notApplicable5,
    "branch.if.iteration": notApplicable5,
    "condition.if": notApplicable5,
    "interior.if": notApplicable5,
    // Switch statement
    "statement.switch": notApplicable5,
    "branch.switchCase": notApplicable5,
    "branch.switchCase.iteration": notApplicable5,
    "condition.switchCase": notApplicable5,
    "condition.switchCase.iteration": notApplicable5,
    "interior.switch": notApplicable5,
    "interior.switchCase": notApplicable5,
    "value.switch": notApplicable5,
    // Loop
    "branch.loop": notApplicable5,
    "branch.loop.iteration": notApplicable5,
    // For loop
    "statement.for": notApplicable5,
    "condition.for": notApplicable5,
    "interior.for": notApplicable5,
    // For-each loop
    "statement.foreach": notApplicable5,
    "interior.foreach": notApplicable5,
    "name.foreach": notApplicable5,
    "type.foreach": notApplicable5,
    "value.foreach": notApplicable5,
    // While loop
    "statement.while": notApplicable5,
    "condition.while": notApplicable5,
    "interior.while": notApplicable5,
    // Do-while loop
    "statement.doWhile": notApplicable5,
    "condition.doWhile": notApplicable5,
    "interior.doWhile": notApplicable5,
    // Resource statement
    "statement.resource": notApplicable5,
    "interior.resource": notApplicable5,
    "name.resource": notApplicable5,
    "name.resource.iteration": notApplicable5,
    "type.resource": notApplicable5,
    "type.resource.iteration": notApplicable5,
    "value.resource": notApplicable5,
    "value.resource.iteration": notApplicable5,
    // Multi-line string
    "string.multiLine": notApplicable5,
    "textFragment.string.multiLine": notApplicable5,
    // Line comment
    "comment.line": notApplicable5,
    "textFragment.comment.line": notApplicable5,
    // Static
    "statement.static": notApplicable5,
    "interior.static": notApplicable5,
    // Namespace
    "statement.namespace": notApplicable5,
    "interior.namespace": notApplicable5,
    "name.namespace": notApplicable5,
    // Ternary
    "branch.ternary": notApplicable5,
    "branch.ternary.iteration": notApplicable5,
    "condition.ternary": notApplicable5,
    // Section
    section: notApplicable5,
    "section.iteration.document": notApplicable5,
    "section.iteration.parent": notApplicable5,
    // Element
    element: notApplicable5,
    "interior.element": notApplicable5,
    "textFragment.element": notApplicable5,
    tags: notApplicable5,
    startTag: notApplicable5,
    endTag: notApplicable5,
    // Attribute
    attribute: notApplicable5,
    "key.attribute": notApplicable5,
    "value.attribute": notApplicable5,
    // Notebook cell
    notebookCell: notApplicable5,
    "interior.cell": notApplicable5,
    // Type alias
    "type.alias": notApplicable5,
    "value.typeAlias": notApplicable5,
    // Miscellaneous statements
    "statement.break": notApplicable5,
    "statement.continue": notApplicable5,
    "statement.iteration.block": notApplicable5,
    // Miscellaneous
    environment: notApplicable5,
    fieldAccess: notApplicable5,
    pairDelimiter: notApplicable5,
    regularExpression: notApplicable5,
    "type.cast": notApplicable5,
    "type.typeArgument": notApplicable5,
    "type.typeArgument.iteration": notApplicable5,
    "type.iteration.block": notApplicable5,
    "type.iteration.document": notApplicable5,
    "value.iteration.block": notApplicable5,
    "value.iteration.document": notApplicable5,
    list: notApplicable5
  };
  var { supported: supported6, unsupported: unsupported4, notApplicable: notApplicable6 } = ScopeSupportFacetLevel;
  var { supported: supported7, unsupported: unsupported5, notApplicable: notApplicable7 } = ScopeSupportFacetLevel;
  var { supported: supported8, notApplicable: notApplicable8 } = ScopeSupportFacetLevel;
  var { supported: supported9, unsupported: unsupported6, notApplicable: notApplicable9 } = ScopeSupportFacetLevel;
  var { supported: supported10, notApplicable: notApplicable10 } = ScopeSupportFacetLevel;
  var javascriptCoreScopeSupport = {
    list: supported10,
    map: supported10,
    regularExpression: supported10,
    fieldAccess: supported10,
    disqualifyDelimiter: supported10,
    pairDelimiter: supported10,
    "collectionItem.unenclosed.singleLine": supported10,
    "collectionItem.unenclosed.multiLine": supported10,
    "collectionItem.unenclosed.iteration": supported10,
    "textFragment.string.singleLine": supported10,
    "textFragment.string.multiLine": supported10,
    "textFragment.comment.line": supported10,
    "textFragment.comment.block": supported10,
    ifStatement: supported10,
    "statement.class": supported10,
    "statement.field.class": supported10,
    "statement.function": supported10,
    "statement.constructor": supported10,
    "statement.method": supported10,
    "statement.if": supported10,
    "statement.try": supported10,
    "statement.switch": supported10,
    "statement.for": supported10,
    "statement.foreach": supported10,
    "statement.while": supported10,
    "statement.doWhile": supported10,
    "statement.variable": supported10,
    "statement.assignment": supported10,
    "statement.return": supported10,
    "statement.yield": supported10,
    "statement.break": supported10,
    "statement.continue": supported10,
    "statement.static": supported10,
    "statement.iteration.document": supported10,
    "statement.iteration.class": supported10,
    "statement.iteration.block": supported10,
    class: supported10,
    "class.iteration.document": supported10,
    anonymousFunction: supported10,
    namedFunction: supported10,
    "namedFunction.iteration.document": supported10,
    "namedFunction.method": supported10,
    "namedFunction.iteration.class": supported10,
    "namedFunction.constructor": supported10,
    functionCall: supported10,
    "functionCall.constructor": supported10,
    "functionCall.method": supported10,
    "functionCall.chain": supported10,
    functionCallee: supported10,
    "functionCallee.constructor": supported10,
    "functionCallee.method": supported10,
    "functionCallee.chain": supported10,
    "argument.actual.singleLine": supported10,
    "argument.actual.multiLine": supported10,
    "argument.actual.iteration": supported10,
    "argument.actual.method.singleLine": supported10,
    "argument.actual.method.multiLine": supported10,
    "argument.actual.method.iteration": supported10,
    "argument.actual.constructor.singleLine": supported10,
    "argument.actual.constructor.multiLine": supported10,
    "argument.actual.constructor.iteration": supported10,
    "argument.formal.singleLine": supported10,
    "argument.formal.multiLine": supported10,
    "argument.formal.iteration": supported10,
    "argument.formal.method.singleLine": supported10,
    "argument.formal.method.multiLine": supported10,
    "argument.formal.method.iteration": supported10,
    "argument.formal.constructor.singleLine": supported10,
    "argument.formal.constructor.multiLine": supported10,
    "argument.formal.constructor.iteration": supported10,
    "argument.formal.lambda.singleLine": supported10,
    "argument.formal.lambda.multiLine": supported10,
    "argument.formal.lambda.iteration": supported10,
    "argument.catch": supported10,
    "argumentList.actual.empty": supported10,
    "argumentList.actual.singleLine": supported10,
    "argumentList.actual.multiLine": supported10,
    "argumentList.actual.method.empty": supported10,
    "argumentList.actual.method.singleLine": supported10,
    "argumentList.actual.method.multiLine": supported10,
    "argumentList.actual.constructor.empty": supported10,
    "argumentList.actual.constructor.singleLine": supported10,
    "argumentList.actual.constructor.multiLine": supported10,
    "argumentList.formal.empty": supported10,
    "argumentList.formal.singleLine": supported10,
    "argumentList.formal.multiLine": supported10,
    "argumentList.formal.lambda.empty": supported10,
    "argumentList.formal.lambda.singleLine": supported10,
    "argumentList.formal.lambda.multiLine": supported10,
    "argumentList.formal.method.empty": supported10,
    "argumentList.formal.method.singleLine": supported10,
    "argumentList.formal.method.multiLine": supported10,
    "argumentList.formal.constructor.empty": supported10,
    "argumentList.formal.constructor.singleLine": supported10,
    "argumentList.formal.constructor.multiLine": supported10,
    "comment.line": supported10,
    "comment.block": supported10,
    "string.singleLine": supported10,
    "string.multiLine": supported10,
    "branch.if": supported10,
    "branch.if.elif.else": supported10,
    "branch.if.else": supported10,
    "branch.if.iteration": supported10,
    "branch.try": supported10,
    "branch.try.iteration": supported10,
    "branch.switchCase": supported10,
    "branch.switchCase.iteration": supported10,
    "branch.ternary": supported10,
    "branch.ternary.iteration": supported10,
    "condition.if": supported10,
    "condition.while": supported10,
    "condition.doWhile": supported10,
    "condition.for": supported10,
    "condition.ternary": supported10,
    "condition.switchCase": supported10,
    "condition.switchCase.iteration": supported10,
    "name.argument.formal": supported10,
    "name.argument.formal.iteration": supported10,
    "name.argument.formal.method": supported10,
    "name.argument.formal.method.iteration": supported10,
    "name.argument.formal.constructor": supported10,
    "name.argument.formal.constructor.iteration": supported10,
    "name.argument.catch": supported10,
    "name.foreach": supported10,
    "name.assignment": supported10,
    "name.assignment.pattern": supported10,
    "name.variable": supported10,
    "name.variable.pattern": supported10,
    "name.function": supported10,
    "name.method": supported10,
    "name.constructor": supported10,
    "name.class": supported10,
    "name.field.class": supported10,
    "name.iteration.document": supported10,
    "name.iteration.class": supported10,
    "name.iteration.block": supported10,
    "key.mapPair": supported10,
    "key.mapPair.iteration": supported10,
    "value.argument.formal": supported10,
    "value.argument.formal.iteration": supported10,
    "value.argument.formal.method": supported10,
    "value.argument.formal.method.iteration": supported10,
    "value.argument.formal.constructor": supported10,
    "value.argument.formal.constructor.iteration": supported10,
    "value.mapPair": supported10,
    "value.mapPair.iteration": supported10,
    "value.assignment": supported10,
    "value.variable": supported10,
    "value.variable.pattern": supported10,
    "value.foreach": supported10,
    "value.return": supported10,
    "value.return.lambda": supported10,
    "value.field.class": supported10,
    "value.yield": supported10,
    "value.switch": supported10,
    "value.iteration.block": supported10,
    "value.iteration.class": supported10,
    "value.iteration.document": supported10,
    "interior.class": supported10,
    "interior.function": supported10,
    "interior.constructor": supported10,
    "interior.method": supported10,
    "interior.if": supported10,
    "interior.lambda": supported10,
    "interior.for": supported10,
    "interior.foreach": supported10,
    "interior.while": supported10,
    "interior.doWhile": supported10,
    "interior.switch": supported10,
    "interior.switchCase": supported10,
    "interior.try": supported10,
    "interior.static": supported10,
    /* NOT APPLICABLE (JS & TS) */
    // Nested classes
    "class.iteration.block": notApplicable10,
    // Section
    section: notApplicable10,
    "section.iteration.document": notApplicable10,
    "section.iteration.parent": notApplicable10,
    // Command
    command: notApplicable10,
    "statement.command": notApplicable10,
    "name.command": notApplicable10,
    "value.command": notApplicable10,
    "interior.command": notApplicable10,
    // Notebook cell
    notebookCell: notApplicable10,
    "interior.cell": notApplicable10,
    // Resource
    "statement.resource": notApplicable10,
    "interior.resource": notApplicable10,
    "name.resource.iteration": notApplicable10,
    "name.resource": notApplicable10,
    "type.resource.iteration": notApplicable10,
    "type.resource": notApplicable10,
    "value.resource.iteration": notApplicable10,
    "value.resource": notApplicable10,
    // Keyword argument
    "name.argument.actual.iteration": notApplicable10,
    "name.argument.actual": notApplicable10,
    "value.argument.actual.iteration": notApplicable10,
    "value.argument.actual": notApplicable10,
    // Namespace
    "statement.namespace": notApplicable10,
    "name.namespace": notApplicable10,
    "interior.namespace": notApplicable10,
    // Branch loop
    "branch.loop": notApplicable10,
    "branch.loop.iteration": notApplicable10,
    // Miscellaneous
    "statement.misc": notApplicable10,
    environment: notApplicable10,
    selector: notApplicable10,
    unit: notApplicable10
  };
  var javascriptJsxScopeSupport = {
    element: supported10,
    tags: supported10,
    startTag: supported10,
    endTag: supported10,
    attribute: supported10,
    "key.attribute": supported10,
    "value.attribute": supported10,
    "interior.element": supported10,
    "textFragment.element": supported10
  };
  var javascriptScopeSupport = {
    ...javascriptCoreScopeSupport,
    ...javascriptJsxScopeSupport,
    // These are defined here because we don't want typescript to import them and
    // accidentally forget to add support for them.
    // Type
    "type.argument.formal": notApplicable10,
    "type.argument.formal.iteration": notApplicable10,
    "type.argument.formal.method": notApplicable10,
    "type.argument.formal.method.iteration": notApplicable10,
    "type.argument.formal.constructor": notApplicable10,
    "type.argument.formal.constructor.iteration": notApplicable10,
    "type.argument.catch": notApplicable10,
    "type.alias": notApplicable10,
    "type.cast": notApplicable10,
    "type.class": notApplicable10,
    "type.field.class": notApplicable10,
    "type.foreach": notApplicable10,
    "type.return": notApplicable10,
    "type.variable": notApplicable10,
    "type.typeArgument": notApplicable10,
    "type.typeArgument.iteration": notApplicable10,
    "type.iteration.block": notApplicable10,
    "type.iteration.class": notApplicable10,
    "type.iteration.document": notApplicable10,
    "value.typeAlias": notApplicable10,
    // Interface
    "statement.interface": notApplicable10,
    "statement.field.interface": notApplicable10,
    "statement.iteration.interface": notApplicable10,
    "name.interface": notApplicable10,
    "name.field.interface": notApplicable10,
    "name.iteration.interface": notApplicable10,
    "type.interface": notApplicable10,
    "type.field.interface": notApplicable10,
    "type.iteration.interface": notApplicable10,
    "interior.interface": notApplicable10,
    // Enum
    "statement.enum": notApplicable10,
    "name.enum": notApplicable10,
    "name.field.enum": notApplicable10,
    "name.iteration.enum": notApplicable10,
    "value.field.enum": notApplicable10,
    "value.iteration.enum": notApplicable10,
    "type.enum": notApplicable10,
    "interior.enum": notApplicable10
  };
  var javascriptreactScopeSupport = {
    ...javascriptScopeSupport
  };
  var { supported: supported11, notApplicable: notApplicable11 } = ScopeSupportFacetLevel;
  var jsonScopeSupport = {
    list: supported11,
    map: supported11,
    "string.singleLine": supported11,
    "key.mapPair.iteration": supported11,
    "key.mapPair": supported11,
    "value.mapPair.iteration": supported11,
    "value.mapPair": supported11,
    "comment.block": supported11,
    "comment.line": supported11,
    "textFragment.comment.block": supported11,
    "textFragment.comment.line": supported11,
    "textFragment.string.singleLine": supported11,
    /* NOT APPLICABLE */
    // Variable
    "statement.variable": notApplicable11,
    "statement.assignment": notApplicable11,
    "name.assignment": notApplicable11,
    "name.assignment.pattern": notApplicable11,
    "name.variable": notApplicable11,
    "name.variable.pattern": notApplicable11,
    "type.variable": notApplicable11,
    "value.assignment": notApplicable11,
    "value.variable": notApplicable11,
    "value.variable.pattern": notApplicable11,
    // Class
    class: notApplicable11,
    "class.iteration.block": notApplicable11,
    "class.iteration.document": notApplicable11,
    "name.class": notApplicable11,
    "name.field.class": notApplicable11,
    "name.iteration.class": notApplicable11,
    "statement.class": notApplicable11,
    "statement.field.class": notApplicable11,
    "statement.iteration.class": notApplicable11,
    "type.class": notApplicable11,
    "type.field.class": notApplicable11,
    "type.iteration.class": notApplicable11,
    "value.field.class": notApplicable11,
    "value.iteration.class": notApplicable11,
    "interior.class": notApplicable11,
    // Constructor
    "statement.constructor": notApplicable11,
    "namedFunction.constructor": notApplicable11,
    "argument.actual.constructor.singleLine": notApplicable11,
    "argument.actual.constructor.multiLine": notApplicable11,
    "argument.actual.constructor.iteration": notApplicable11,
    "argument.formal.constructor.singleLine": notApplicable11,
    "argument.formal.constructor.multiLine": notApplicable11,
    "argument.formal.constructor.iteration": notApplicable11,
    "argumentList.actual.constructor.empty": notApplicable11,
    "argumentList.actual.constructor.singleLine": notApplicable11,
    "argumentList.actual.constructor.multiLine": notApplicable11,
    "argumentList.formal.constructor.empty": notApplicable11,
    "argumentList.formal.constructor.singleLine": notApplicable11,
    "argumentList.formal.constructor.multiLine": notApplicable11,
    "interior.constructor": notApplicable11,
    "name.argument.formal.constructor": notApplicable11,
    "name.argument.formal.constructor.iteration": notApplicable11,
    "name.constructor": notApplicable11,
    "type.argument.formal.constructor": notApplicable11,
    "type.argument.formal.constructor.iteration": notApplicable11,
    "value.argument.formal.constructor": notApplicable11,
    "value.argument.formal.constructor.iteration": notApplicable11,
    "functionCall.constructor": notApplicable11,
    "functionCallee.constructor": notApplicable11,
    // Method
    "statement.method": notApplicable11,
    "namedFunction.method": notApplicable11,
    "argument.actual.method.singleLine": notApplicable11,
    "argument.actual.method.multiLine": notApplicable11,
    "argument.actual.method.iteration": notApplicable11,
    "argument.formal.method.singleLine": notApplicable11,
    "argument.formal.method.multiLine": notApplicable11,
    "argument.formal.method.iteration": notApplicable11,
    "argumentList.actual.method.empty": notApplicable11,
    "argumentList.actual.method.singleLine": notApplicable11,
    "argumentList.actual.method.multiLine": notApplicable11,
    "argumentList.formal.method.empty": notApplicable11,
    "argumentList.formal.method.singleLine": notApplicable11,
    "argumentList.formal.method.multiLine": notApplicable11,
    "interior.method": notApplicable11,
    "name.argument.formal.method": notApplicable11,
    "name.argument.formal.method.iteration": notApplicable11,
    "name.method": notApplicable11,
    "type.argument.formal.method": notApplicable11,
    "type.argument.formal.method.iteration": notApplicable11,
    "value.argument.formal.method": notApplicable11,
    "value.argument.formal.method.iteration": notApplicable11,
    "functionCall.method": notApplicable11,
    "functionCallee.method": notApplicable11,
    // Function
    namedFunction: notApplicable11,
    "namedFunction.iteration.document": notApplicable11,
    "namedFunction.iteration.class": notApplicable11,
    "statement.function": notApplicable11,
    "name.function": notApplicable11,
    "interior.function": notApplicable11,
    "argumentList.formal.empty": notApplicable11,
    "argumentList.formal.singleLine": notApplicable11,
    "argumentList.formal.multiLine": notApplicable11,
    "argument.formal.singleLine": notApplicable11,
    "argument.formal.multiLine": notApplicable11,
    "argument.formal.iteration": notApplicable11,
    "name.argument.formal": notApplicable11,
    "name.argument.formal.iteration": notApplicable11,
    "type.argument.formal": notApplicable11,
    "type.argument.formal.iteration": notApplicable11,
    "value.argument.formal": notApplicable11,
    "value.argument.formal.iteration": notApplicable11,
    // Anonymous function / lambda
    anonymousFunction: notApplicable11,
    "argumentList.formal.lambda.empty": notApplicable11,
    "argumentList.formal.lambda.singleLine": notApplicable11,
    "argumentList.formal.lambda.multiLine": notApplicable11,
    "argument.formal.lambda.singleLine": notApplicable11,
    "argument.formal.lambda.multiLine": notApplicable11,
    "argument.formal.lambda.iteration": notApplicable11,
    "value.return.lambda": notApplicable11,
    "interior.lambda": notApplicable11,
    // Function call
    functionCall: notApplicable11,
    functionCallee: notApplicable11,
    "functionCall.chain": notApplicable11,
    "functionCallee.chain": notApplicable11,
    "argumentList.actual.empty": notApplicable11,
    "argumentList.actual.singleLine": notApplicable11,
    "argumentList.actual.multiLine": notApplicable11,
    "argument.actual.singleLine": notApplicable11,
    "argument.actual.multiLine": notApplicable11,
    "argument.actual.iteration": notApplicable11,
    "name.argument.actual": notApplicable11,
    "name.argument.actual.iteration": notApplicable11,
    "value.argument.actual": notApplicable11,
    "value.argument.actual.iteration": notApplicable11,
    // Return statement
    "statement.return": notApplicable11,
    "type.return": notApplicable11,
    "value.return": notApplicable11,
    // Yield statement
    "statement.yield": notApplicable11,
    "value.yield": notApplicable11,
    // Interface
    "statement.interface": notApplicable11,
    "statement.field.interface": notApplicable11,
    "statement.iteration.interface": notApplicable11,
    "interior.interface": notApplicable11,
    "name.interface": notApplicable11,
    "name.field.interface": notApplicable11,
    "name.iteration.interface": notApplicable11,
    "type.interface": notApplicable11,
    "type.field.interface": notApplicable11,
    "type.iteration.interface": notApplicable11,
    // Enum
    "statement.enum": notApplicable11,
    "name.enum": notApplicable11,
    "name.field.enum": notApplicable11,
    "name.iteration.enum": notApplicable11,
    "value.field.enum": notApplicable11,
    "value.iteration.enum": notApplicable11,
    "type.enum": notApplicable11,
    "interior.enum": notApplicable11,
    // Command
    command: notApplicable11,
    "statement.command": notApplicable11,
    "name.command": notApplicable11,
    "value.command": notApplicable11,
    "interior.command": notApplicable11,
    // Try catch
    "statement.try": notApplicable11,
    "branch.try": notApplicable11,
    "branch.try.iteration": notApplicable11,
    "interior.try": notApplicable11,
    "argument.catch": notApplicable11,
    "name.argument.catch": notApplicable11,
    "type.argument.catch": notApplicable11,
    // If statement
    ifStatement: notApplicable11,
    "statement.if": notApplicable11,
    "branch.if": notApplicable11,
    "branch.if.elif.else": notApplicable11,
    "branch.if.else": notApplicable11,
    "branch.if.iteration": notApplicable11,
    "condition.if": notApplicable11,
    "interior.if": notApplicable11,
    // Switch statement
    "statement.switch": notApplicable11,
    "branch.switchCase": notApplicable11,
    "branch.switchCase.iteration": notApplicable11,
    "condition.switchCase": notApplicable11,
    "condition.switchCase.iteration": notApplicable11,
    "interior.switch": notApplicable11,
    "interior.switchCase": notApplicable11,
    "value.switch": notApplicable11,
    // Loop
    "branch.loop": notApplicable11,
    "branch.loop.iteration": notApplicable11,
    // For loop
    "statement.for": notApplicable11,
    "condition.for": notApplicable11,
    "interior.for": notApplicable11,
    // For-each loop
    "statement.foreach": notApplicable11,
    "interior.foreach": notApplicable11,
    "name.foreach": notApplicable11,
    "type.foreach": notApplicable11,
    "value.foreach": notApplicable11,
    // While loop
    "statement.while": notApplicable11,
    "condition.while": notApplicable11,
    "interior.while": notApplicable11,
    // Do-while loop
    "statement.doWhile": notApplicable11,
    "condition.doWhile": notApplicable11,
    "interior.doWhile": notApplicable11,
    // Resource statement
    "statement.resource": notApplicable11,
    "interior.resource": notApplicable11,
    "name.resource": notApplicable11,
    "name.resource.iteration": notApplicable11,
    "type.resource": notApplicable11,
    "type.resource.iteration": notApplicable11,
    "value.resource": notApplicable11,
    "value.resource.iteration": notApplicable11,
    // Multiline string
    "string.multiLine": notApplicable11,
    "textFragment.string.multiLine": notApplicable11,
    // Static
    "statement.static": notApplicable11,
    "interior.static": notApplicable11,
    // Namespace
    "statement.namespace": notApplicable11,
    "interior.namespace": notApplicable11,
    "name.namespace": notApplicable11,
    // Ternary
    "branch.ternary": notApplicable11,
    "branch.ternary.iteration": notApplicable11,
    "condition.ternary": notApplicable11,
    // Section
    section: notApplicable11,
    "section.iteration.document": notApplicable11,
    "section.iteration.parent": notApplicable11,
    // Element
    element: notApplicable11,
    "interior.element": notApplicable11,
    "textFragment.element": notApplicable11,
    tags: notApplicable11,
    startTag: notApplicable11,
    endTag: notApplicable11,
    // Attribute
    attribute: notApplicable11,
    "key.attribute": notApplicable11,
    "value.attribute": notApplicable11,
    // Notebook cell
    notebookCell: notApplicable11,
    "interior.cell": notApplicable11,
    // Type alias
    "type.alias": notApplicable11,
    "value.typeAlias": notApplicable11,
    // Collection item
    "collectionItem.unenclosed.singleLine": notApplicable11,
    "collectionItem.unenclosed.multiLine": notApplicable11,
    "collectionItem.unenclosed.iteration": notApplicable11,
    // Miscellaneous statements
    "statement.break": notApplicable11,
    "statement.continue": notApplicable11,
    "statement.misc": notApplicable11,
    "statement.iteration.document": notApplicable11,
    "statement.iteration.block": notApplicable11,
    // Miscellaneous
    environment: notApplicable11,
    fieldAccess: notApplicable11,
    "name.iteration.block": notApplicable11,
    "name.iteration.document": notApplicable11,
    pairDelimiter: notApplicable11,
    regularExpression: notApplicable11,
    "type.cast": notApplicable11,
    "type.typeArgument": notApplicable11,
    "type.typeArgument.iteration": notApplicable11,
    "type.iteration.block": notApplicable11,
    "type.iteration.document": notApplicable11,
    "value.iteration.block": notApplicable11,
    "value.iteration.document": notApplicable11,
    selector: notApplicable11,
    unit: notApplicable11,
    disqualifyDelimiter: notApplicable11
  };
  var { supported: supported12, unsupported: unsupported7, notApplicable: notApplicable12 } = ScopeSupportFacetLevel;
  var jsoncScopeSupport = {
    ...jsonScopeSupport
  };
  var { supported: supported13, unsupported: unsupported8, notApplicable: notApplicable13 } = ScopeSupportFacetLevel;
  var jsonlScopeSupport = {
    ...jsonScopeSupport
  };
  var { supported: supported14, notApplicable: notApplicable14 } = ScopeSupportFacetLevel;
  var { supported: supported15, unsupported: unsupported9, notApplicable: notApplicable15 } = ScopeSupportFacetLevel;
  var { supported: supported16, notApplicable: notApplicable16 } = ScopeSupportFacetLevel;
  var { supported: supported17, unsupported: unsupported10, notApplicable: notApplicable17 } = ScopeSupportFacetLevel;
  var { supported: supported18, notApplicable: notApplicable18 } = ScopeSupportFacetLevel;
  var { supported: supported19, notApplicable: notApplicable19 } = ScopeSupportFacetLevel;
  var { supported: supported20, unsupported: unsupported11, notApplicable: notApplicable20 } = ScopeSupportFacetLevel;
  var { supported: supported21, unsupported: unsupported12, notApplicable: notApplicable21 } = ScopeSupportFacetLevel;
  var { supported: supported22, unsupported: unsupported13, notApplicable: notApplicable22 } = ScopeSupportFacetLevel;
  var { supported: supported23, unsupported: unsupported14, notApplicable: notApplicable23 } = ScopeSupportFacetLevel;
  var { supported: supported24, notApplicable: notApplicable24 } = ScopeSupportFacetLevel;
  var { supported: supported25 } = ScopeSupportFacetLevel;
  var scssScopeSupport = {
    ...cssScopeSupport,
    "comment.line": supported25,
    namedFunction: supported25,
    "namedFunction.iteration.class": supported25,
    "namedFunction.iteration.document": supported25,
    "name.argument.formal": supported25,
    "name.argument.formal.iteration": supported25,
    "name.function": supported25,
    "name.iteration.document": supported25,
    "name.iteration.block": supported25,
    "value.argument.formal": supported25,
    "value.argument.formal.iteration": supported25,
    "value.return": supported25,
    "textFragment.comment.line": supported25,
    ifStatement: supported25,
    "branch.if": supported25,
    "branch.if.elif.else": supported25,
    "branch.if.else": supported25,
    "branch.if.iteration": supported25,
    "condition.if": supported25,
    "interior.if": supported25,
    "interior.function": supported25,
    "argument.actual.singleLine": supported25,
    "argument.actual.multiLine": supported25
  };
  var { supported: supported26, unsupported: unsupported15, notApplicable: notApplicable25 } = ScopeSupportFacetLevel;
  var { supported: supported27, notApplicable: notApplicable26 } = ScopeSupportFacetLevel;
  var { supported: supported28, notApplicable: notApplicable27 } = ScopeSupportFacetLevel;
  var typescriptScopeSupport = {
    ...javascriptCoreScopeSupport,
    "type.argument.formal": supported28,
    "type.argument.formal.iteration": supported28,
    "type.argument.formal.method": supported28,
    "type.argument.formal.method.iteration": supported28,
    "type.argument.formal.constructor": supported28,
    "type.argument.formal.constructor.iteration": supported28,
    "type.argument.catch": supported28,
    "type.alias": supported28,
    "type.cast": supported28,
    "type.class": supported28,
    "type.field.class": supported28,
    "type.field.interface": supported28,
    "type.interface": supported28,
    "type.enum": supported28,
    "type.return": supported28,
    "type.variable": supported28,
    "type.typeArgument": supported28,
    "type.typeArgument.iteration": supported28,
    "type.iteration.block": supported28,
    "type.iteration.class": supported28,
    "type.iteration.interface": supported28,
    "type.iteration.document": supported28,
    "name.interface": supported28,
    "name.enum": supported28,
    "name.field.interface": supported28,
    "name.field.enum": supported28,
    "name.iteration.interface": supported28,
    "name.iteration.enum": supported28,
    "statement.interface": supported28,
    "statement.enum": supported28,
    "statement.field.interface": supported28,
    "statement.iteration.interface": supported28,
    "value.typeAlias": supported28,
    "value.field.enum": supported28,
    "value.iteration.enum": supported28,
    "interior.interface": supported28,
    "interior.enum": supported28,
    /* NOT APPLICABLE */
    // Element and tags
    element: notApplicable27,
    tags: notApplicable27,
    startTag: notApplicable27,
    endTag: notApplicable27,
    attribute: notApplicable27,
    "key.attribute": notApplicable27,
    "value.attribute": notApplicable27,
    "interior.element": notApplicable27,
    "textFragment.element": notApplicable27,
    // Miscellaneous
    "type.foreach": notApplicable27
  };
  var typescriptreactScopeSupport = {
    ...typescriptScopeSupport,
    ...javascriptJsxScopeSupport
  };
  var { supported: supported29, notApplicable: notApplicable28 } = ScopeSupportFacetLevel;
  var { supported: supported30, unsupported: unsupported16, notApplicable: notApplicable29 } = ScopeSupportFacetLevel;
  var scopeSupportFacetInfos = {
    command: {
      description: "A command, for example Talon spoken command or bash",
      scopeType: "command"
    },
    element: {
      description: "A xml/html element. Also used for LaTeX environments",
      scopeType: "xmlElement"
    },
    startTag: {
      description: "The start tag of a xml element",
      scopeType: "xmlStartTag"
    },
    endTag: {
      description: "The end tag of a xml element",
      scopeType: "xmlEndTag"
    },
    tags: {
      description: "Both tags in a xml element",
      scopeType: "xmlBothTags"
    },
    attribute: {
      description: "A attribute, eg of a html element or a C++ attribute",
      scopeType: "attribute"
    },
    environment: {
      description: "An environment, eg in LaTeX",
      scopeType: "environment"
    },
    section: {
      description: "A document section",
      scopeType: "section"
    },
    "section.iteration.document": documentIter("section", "sections"),
    "section.iteration.parent": iteration(
      "section",
      "sections",
      "the parent section"
    ),
    list: {
      description: "A list/array",
      scopeType: "list"
    },
    map: {
      description: "A map/dictionary",
      scopeType: "map"
    },
    regularExpression: {
      description: "A regular expression",
      scopeType: "regularExpression"
    },
    fieldAccess: {
      description: "A field access",
      scopeType: "private.fieldAccess"
    },
    ifStatement: {
      description: "An if statement",
      scopeType: "ifStatement"
    },
    "statement.class": {
      description: "A class/struct declaration",
      scopeType: "statement"
    },
    "statement.interface": {
      description: "An interface declaration",
      scopeType: "statement"
    },
    "statement.enum": {
      description: "An enum declaration",
      scopeType: "statement"
    },
    "statement.field.class": {
      description: "A field declaration in a class/struct",
      scopeType: "statement"
    },
    "statement.field.interface": {
      description: "A field declaration in a interface",
      scopeType: "statement"
    },
    "statement.function": {
      description: "A named function declaration",
      scopeType: "statement"
    },
    "statement.constructor": {
      description: "A constructor declaration",
      scopeType: "statement"
    },
    "statement.method": {
      description: "A method declaration",
      scopeType: "statement"
    },
    "statement.if": {
      description: "A if/elif/else statement",
      scopeType: "statement"
    },
    "statement.try": {
      description: "A try/catch/finally statement",
      scopeType: "statement"
    },
    "statement.switch": {
      description: "A switch statement",
      scopeType: "statement"
    },
    "statement.for": {
      description: "A for loop statement",
      scopeType: "statement"
    },
    "statement.foreach": {
      description: "A for-each loop statement",
      scopeType: "statement"
    },
    "statement.while": {
      description: "A while loop statement",
      scopeType: "statement"
    },
    "statement.doWhile": {
      description: "A do-while loop statement",
      scopeType: "statement"
    },
    "statement.variable": {
      description: "A variable declaration",
      scopeType: "statement"
    },
    "statement.assignment": {
      description: "An assignment statement",
      scopeType: "statement"
    },
    "statement.return": {
      description: "A return statement",
      scopeType: "statement"
    },
    "statement.yield": {
      description: "A yield statement",
      scopeType: "statement"
    },
    "statement.break": {
      description: "A break statement",
      scopeType: "statement"
    },
    "statement.continue": {
      description: "A continue statement",
      scopeType: "statement"
    },
    "statement.resource": {
      description: "A 'with' / 'use' / 'using' statement",
      scopeType: "statement"
    },
    "statement.command": {
      description: "A command statement, eg Talon spoken command or bash",
      scopeType: "statement"
    },
    "statement.namespace": {
      description: "A namespace declaration",
      scopeType: "statement"
    },
    "statement.static": {
      description: "A static statement",
      scopeType: "statement"
    },
    "statement.misc": {
      description: "A miscellaneous statement",
      scopeType: "statement"
    },
    "statement.iteration.document": documentIter("statement", "statements"),
    "statement.iteration.class": classIter("statement", "statements"),
    "statement.iteration.interface": interfaceIter("statement", "statements"),
    "statement.iteration.block": blockIter("statement", "statements"),
    class: {
      description: "A class/struct in an object-oriented language",
      scopeType: "class"
    },
    "class.iteration.document": documentIter("class", "classes"),
    "class.iteration.block": blockIter("class", "classes"),
    namedFunction: {
      description: "A named function declaration",
      scopeType: "namedFunction"
    },
    "namedFunction.method": {
      description: "A named method declaration in a class",
      scopeType: "namedFunction"
    },
    "namedFunction.constructor": {
      description: "A constructor declaration in a class",
      scopeType: "namedFunction"
    },
    "namedFunction.iteration.document": documentIter(
      "namedFunction",
      "named functions"
    ),
    "namedFunction.iteration.class": classIter(
      "namedFunction",
      "named functions"
    ),
    anonymousFunction: {
      description: "An anonymous function, eg a lambda function, an arrow function, etc.",
      scopeType: "anonymousFunction"
    },
    functionCall: {
      description: "A function call",
      scopeType: "functionCall"
    },
    "functionCall.constructor": {
      description: "A constructor call",
      scopeType: "functionCall"
    },
    "functionCall.method": {
      description: "A method call",
      scopeType: "functionCall"
    },
    "functionCall.chain": {
      description: "A chain of function calls, eg `foo().bar()`",
      scopeType: "functionCall"
    },
    functionCallee: {
      description: "The function being called in a function call",
      scopeType: "functionCallee"
    },
    "functionCallee.constructor": {
      description: "The class being constructed in a class instantiation, including the `new` keyword.",
      scopeType: "functionCallee"
    },
    "functionCallee.method": {
      description: "The function being called in a method call, including parent objects.",
      scopeType: "functionCallee"
    },
    "functionCallee.chain": {
      description: "The function being called in a chain of function calls, including parent objects.",
      scopeType: "functionCallee"
    },
    "argument.actual.singleLine": {
      description: "A single line argument in a function call",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.multiLine": {
      description: "A multiline argument in a function call. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.iteration": iteration(
      "argumentOrParameter",
      "arguments in a function call",
      "the argument list. The domain should be the entire function call"
    ),
    "argument.actual.method.singleLine": {
      description: "A single line argument in a method call",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.method.multiLine": {
      description: "A multi line argument in a method call. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.method.iteration": iteration(
      "argumentOrParameter",
      "arguments in a method call",
      "the argument list. The domain should be the entire method call."
    ),
    "argument.actual.constructor.singleLine": {
      description: "A single line argument in a constructor call",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.constructor.multiLine": {
      description: "A multi line argument in a constructor call. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.actual.constructor.iteration": iteration(
      "argumentOrParameter",
      "arguments in a constructor call",
      "the argument list. The domain should be the entire constructor call."
    ),
    "argument.formal.singleLine": {
      description: "A single line parameter in a function declaration",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.multiLine": {
      description: "A multi line parameter in a function declaration. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.iteration": iteration(
      "argumentOrParameter",
      "formal parameters in a function declaration",
      "the parameters list. The domain should be the entire function"
    ),
    "argument.formal.method.singleLine": {
      description: "A single line parameter in a class method declaration",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.method.multiLine": {
      description: "A multi line parameter in a class method declaration. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.method.iteration": iteration(
      "argumentOrParameter",
      "formal parameters in a method declaration",
      "the parameter list. The domain should be the entire method"
    ),
    "argument.formal.constructor.singleLine": {
      description: "A single line parameter in a constructor declaration",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.constructor.multiLine": {
      description: "A multi line parameter in a constructor declaration. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.constructor.iteration": iteration(
      "argumentOrParameter",
      "formal parameters in a constructor declaration",
      "the parameter list. The domain should be the entire constructor"
    ),
    "argument.formal.lambda.singleLine": {
      description: "A single line parameter in a lambda declaration",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.lambda.multiLine": {
      description: "A multi line parameter in a lambda declaration. Insertion delimiter should include new line.",
      scopeType: "argumentOrParameter"
    },
    "argument.formal.lambda.iteration": iteration(
      "argumentOrParameter",
      "formal parameters in a lambda declaration",
      "the parameter list. The domain should be the entire lambda"
    ),
    "argument.catch": {
      description: "A parameter in a catch clause",
      scopeType: "argumentOrParameter"
    },
    "argumentList.actual.empty": {
      description: "An empty list of arguments in a function call. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.actual.singleLine": {
      description: "A single line list of arguments in a function call",
      scopeType: "argumentList"
    },
    "argumentList.actual.multiLine": {
      description: "A multi line list of arguments in a function call. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.actual.method.empty": {
      description: "An empty list of arguments in a method call. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.actual.method.singleLine": {
      description: "A single line list of arguments in a method call",
      scopeType: "argumentList"
    },
    "argumentList.actual.method.multiLine": {
      description: "A multi line list of arguments in a method call. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.actual.constructor.empty": {
      description: "An empty list of arguments in a constructor call. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.actual.constructor.singleLine": {
      description: "A single line list of arguments in a constructor call",
      scopeType: "argumentList"
    },
    "argumentList.actual.constructor.multiLine": {
      description: "A multi line list of arguments in a constructor call. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.formal.empty": {
      description: "An empty list of parameters in a function declaration. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.formal.singleLine": {
      description: "A single line list of parameters in a function declaration",
      scopeType: "argumentList"
    },
    "argumentList.formal.multiLine": {
      description: "A multi line list of parameters in a function declaration. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.formal.lambda.empty": {
      description: "An empty list of parameters in a lambda declaration. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.formal.lambda.singleLine": {
      description: "A single line list of parameters in a lambda declaration",
      scopeType: "argumentList"
    },
    "argumentList.formal.lambda.multiLine": {
      description: "A multi line list of parameters in a lambda declaration. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.formal.method.empty": {
      description: "An empty list of parameters in a class method declaration. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.formal.method.singleLine": {
      description: "A single line list of parameters in a class method declaration",
      scopeType: "argumentList"
    },
    "argumentList.formal.method.multiLine": {
      description: "A multi line list of parameters in a class method declaration. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "argumentList.formal.constructor.empty": {
      description: "An empty list of parameters in a constructor declaration. Insertion delimiter should be empty.",
      scopeType: "argumentList"
    },
    "argumentList.formal.constructor.singleLine": {
      description: "A single line list of parameters in a constructor declaration",
      scopeType: "argumentList"
    },
    "argumentList.formal.constructor.multiLine": {
      description: "A multi line list of parameters in a constructor declaration. Insertion delimiter should include new line.",
      scopeType: "argumentList"
    },
    "comment.line": {
      description: "A line comment",
      scopeType: "comment"
    },
    "comment.block": {
      description: "A block comment",
      scopeType: "comment"
    },
    "string.singleLine": {
      description: "A single-line string",
      scopeType: "string"
    },
    "string.multiLine": {
      description: "A multi-line string",
      scopeType: "string"
    },
    "branch.if": {
      description: "An if branch",
      scopeType: "branch"
    },
    "branch.if.elif.else": {
      description: "An if-elif-else branch. The removal range for the if branch should include the trailing `else` keyword.",
      scopeType: "branch"
    },
    "branch.if.else": {
      description: "An if-else branch",
      scopeType: "branch"
    },
    "branch.if.iteration": iteration(
      "branch",
      "if/elif/else branches",
      "the if-else statement"
    ),
    "branch.loop": {
      description: "A for / while loop branch. For most languages this is not supported, but eg in Python you can have an else branch for a loop.",
      scopeType: "branch"
    },
    "branch.loop.iteration": iteration(
      "branch",
      "loop branches",
      "the loop statement"
    ),
    "branch.try": {
      description: "A try/catch/finally branch",
      scopeType: "branch"
    },
    "branch.try.iteration": iteration(
      "branch",
      "try/catch/finally branches",
      "the try-catch statement"
    ),
    "branch.switchCase": {
      description: "A case/default branch in a switch statement",
      scopeType: "branch"
    },
    "branch.switchCase.iteration": iteration(
      "branch",
      "switch branches",
      "the switch statement body"
    ),
    "branch.ternary": {
      description: "A branch in a ternary expression",
      scopeType: "branch"
    },
    "branch.ternary.iteration": iteration(
      "branch",
      "ternary expression branches",
      "the ternary expression"
    ),
    "collectionItem.unenclosed.singleLine": {
      description: "An item in a comma-separated single line list without enclosing delimiters. This could be multi-variable declarations, import statements, etc.",
      scopeType: "collectionItem"
    },
    "collectionItem.unenclosed.multiLine": {
      description: "An item in a comma-separated multi line list without enclosing delimiters. This could be multi-variable declarations, import statements, etc. Insertion delimiter should include new line.",
      scopeType: "collectionItem"
    },
    "collectionItem.unenclosed.iteration": iteration(
      "collectionItem",
      "items in a comma-separated list without enclosing delimiters"
    ),
    "condition.if": {
      description: "A condition in an if statement",
      scopeType: "condition"
    },
    "condition.while": {
      description: "A condition in a while loop",
      scopeType: "condition"
    },
    "condition.doWhile": {
      description: "A condition in a do while loop",
      scopeType: "condition"
    },
    "condition.for": {
      description: "A condition in a for loop",
      scopeType: "condition"
    },
    "condition.ternary": {
      description: "A condition in a ternary expression",
      scopeType: "condition"
    },
    "condition.switchCase": {
      description: "A condition in a switch statement",
      scopeType: "condition"
    },
    "condition.switchCase.iteration": iteration(
      "condition",
      "conditions in a switch statement",
      "the switch statement body"
    ),
    "name.assignment": {
      description: "Name (LHS) of an assignment",
      scopeType: "name"
    },
    "name.assignment.pattern": {
      description: "LHS of an assignment with pattern destructuring",
      scopeType: "name"
    },
    "name.command": {
      description: "LHS of a command, eg Talon spoken command or bash",
      scopeType: "name"
    },
    "name.variable": {
      description: "Name (LHS) of a variable declaration",
      scopeType: "name"
    },
    "name.variable.pattern": {
      description: "Name (LHS) of a variable declaration with pattern destructuring",
      scopeType: "name"
    },
    "name.foreach": {
      description: "Iteration variable name in a for each loop",
      scopeType: "name"
    },
    "name.function": {
      description: "Name of a function",
      scopeType: "name"
    },
    "name.method": {
      description: "Name of a class method",
      scopeType: "name"
    },
    "name.constructor": {
      description: "Name of a constructor",
      scopeType: "name"
    },
    "name.class": {
      description: "Name of a class",
      scopeType: "name"
    },
    "name.interface": {
      description: "Name of a interface",
      scopeType: "name"
    },
    "name.enum": {
      description: "Name of an enum",
      scopeType: "name"
    },
    "name.namespace": {
      description: "Name of a namespace",
      scopeType: "name"
    },
    "name.field.class": {
      description: "Name (LHS) of a field in a class",
      scopeType: "name"
    },
    "name.field.interface": {
      description: "Name (LHS) of a field in an interface",
      scopeType: "name"
    },
    "name.field.enum": {
      description: "Name (LHS) of a field in an enum",
      scopeType: "name"
    },
    "name.iteration.block": blockIter("name", "names"),
    "name.iteration.class": classIter("name", "names"),
    "name.iteration.interface": interfaceIter("name", "names"),
    "name.iteration.enum": enumIter("name", "names"),
    "name.iteration.document": documentIter("name", "names"),
    "name.resource": {
      description: "Name in a 'with' / 'use' / 'using' statement",
      scopeType: "name"
    },
    "name.resource.iteration": iteration(
      "name",
      "names in a 'with' / 'use' / 'using' statement",
      "the resource list. The domain should be the entire statement"
    ),
    "name.argument.actual": {
      description: "Name of a (keyword) argument in a function call",
      scopeType: "name"
    },
    "name.argument.actual.iteration": iteration(
      "name",
      "names of (keyword) arguments in a function call",
      "the argument list."
    ),
    "name.argument.formal": {
      description: "Name of a parameter in a function declaration",
      scopeType: "name"
    },
    "name.argument.formal.iteration": iteration(
      "name",
      "names of formal parameters in a function declaration",
      "the parameters list. The domain should be the entire function"
    ),
    "name.argument.formal.method": {
      description: "Name of a parameter in a class method declaration",
      scopeType: "name"
    },
    "name.argument.formal.method.iteration": iteration(
      "name",
      "names of formal parameters in a method declaration",
      "the parameters list. The domain should be the entire method"
    ),
    "name.argument.formal.constructor": {
      description: "The name of a parameter in a constructor declaration",
      scopeType: "name"
    },
    "name.argument.formal.constructor.iteration": iteration(
      "name",
      "names of formal parameters in a constructor declaration",
      "the parameters list. The domain should be the entire constructor"
    ),
    "name.argument.catch": {
      description: "Name of a parameter in a catch clause",
      scopeType: "name"
    },
    "key.attribute": {
      description: "Key (LHS) of an attribute eg in a xml element",
      scopeType: "collectionKey"
    },
    "key.mapPair": {
      description: "Key (LHS) of a key-value pair of a map",
      scopeType: "collectionKey"
    },
    "key.mapPair.iteration": iteration(
      "collectionKey",
      "keys of key-value pairs in a map",
      "should be between the braces"
    ),
    "value.assignment": {
      description: "Value (RHS) of an assignment",
      scopeType: "value"
    },
    "value.command": {
      description: "Value (RHS) of an command, eg Talon spoken command",
      scopeType: "value"
    },
    "value.variable": {
      description: "Value (RHS) of a variable declaration",
      scopeType: "value"
    },
    "value.variable.pattern": {
      description: "Value (RHS) of a variable declaration with pattern destructuring",
      scopeType: "value"
    },
    "value.mapPair": {
      description: "Value (RHS) of a key-value pair in a map",
      scopeType: "value"
    },
    "value.mapPair.iteration": iteration(
      "value",
      "values of key-value pairs in a map",
      "should be between the braces"
    ),
    "value.foreach": {
      description: "Iterable in a for each loop",
      scopeType: "value"
    },
    "value.attribute": {
      description: "Value (RHS) of an attribute eg in a xml element",
      scopeType: "value"
    },
    "value.return": {
      description: "Return value of a function",
      scopeType: "value"
    },
    "value.return.lambda": {
      description: "Implicit return value from a lambda",
      scopeType: "value"
    },
    "value.field.class": {
      description: "Value (RHS) of a field in a class",
      scopeType: "value"
    },
    "value.field.enum": {
      description: "Value (RHS) of a field in an enum",
      scopeType: "value"
    },
    "value.yield": {
      description: "Value of a yield statement",
      scopeType: "value"
    },
    "value.switch": {
      description: "The value / subject of a switch statement",
      scopeType: "value"
    },
    "value.iteration.block": blockIter("value", "values"),
    "value.iteration.class": classIter("value", "values"),
    "value.iteration.enum": enumIter("value", "values"),
    "value.iteration.document": documentIter("value", "values"),
    "value.resource": {
      description: "Value of a 'with' / 'use' / 'using' statement",
      scopeType: "value"
    },
    "value.resource.iteration": iteration(
      "value",
      "values in a 'with' / 'use' / 'using' statement",
      "the resource list. The domain should be the entire statement"
    ),
    "value.argument.actual": {
      description: "The value of a (keyword) argument in a function call",
      scopeType: "value"
    },
    "value.argument.actual.iteration": iteration(
      "value",
      "values of (keyword) arguments in a function call",
      "the arguments list."
    ),
    "value.argument.formal": {
      description: "The value of a (keyword) argument in a function declaration",
      scopeType: "value"
    },
    "value.argument.formal.iteration": iteration(
      "value",
      "values of formal parameters in a function declaration",
      "the parameters list. The domain should be the entire function"
    ),
    "value.argument.formal.method": {
      description: "The value of a parameter in a class method declaration",
      scopeType: "value"
    },
    "value.argument.formal.method.iteration": iteration(
      "value",
      "values of formal parameters in a method declaration",
      "the parameters list. The domain should be the entire method"
    ),
    "value.argument.formal.constructor": {
      description: "The value of a parameter in a constructor declaration",
      scopeType: "value"
    },
    "value.argument.formal.constructor.iteration": iteration(
      "value",
      "values of formal parameters in a constructor declaration",
      "the parameters list. The domain should be the entire constructor"
    ),
    "value.typeAlias": {
      description: "Value of a type alias declaration",
      scopeType: "value"
    },
    "type.variable": {
      description: "Type of variable in a variable declaration",
      scopeType: "type"
    },
    "type.argument.formal": {
      description: "Type of formal parameter in a function declaration",
      scopeType: "type"
    },
    "type.argument.formal.iteration": iteration(
      "type",
      "types of formal parameters in a function declaration",
      "the parameters list. The domain should be the entire function"
    ),
    "type.argument.formal.method": {
      description: "Type of formal parameter in a class method declaration",
      scopeType: "type"
    },
    "type.argument.formal.method.iteration": iteration(
      "type",
      "types of formal parameters in a method declaration",
      "the parameters list. The domain should be the entire method"
    ),
    "type.argument.formal.constructor": {
      description: "Type of formal parameter in a constructor declaration",
      scopeType: "type"
    },
    "type.argument.formal.constructor.iteration": iteration(
      "type",
      "types of formal parameters in a constructor declaration",
      "the parameters list. The domain should be the entire constructor"
    ),
    "type.argument.catch": {
      description: "Type of parameter in a catch clause",
      scopeType: "type"
    },
    "type.return": {
      description: "Type of return value in a function declaration",
      scopeType: "type"
    },
    "type.field.class": {
      description: "Type of field in a class",
      scopeType: "type"
    },
    "type.field.interface": {
      description: "Type of field in a interface",
      scopeType: "type"
    },
    "type.foreach": {
      description: "Type of variable in a for each loop",
      scopeType: "type"
    },
    "type.enum": {
      description: "An enum declaration",
      scopeType: "type"
    },
    "type.class": {
      description: "A class declaration",
      scopeType: "type"
    },
    "type.interface": {
      description: "An interface declaration",
      scopeType: "type"
    },
    "type.alias": {
      description: "A type alias declaration",
      scopeType: "type"
    },
    "type.cast": {
      description: "A type cast",
      scopeType: "type"
    },
    "type.typeArgument": {
      description: "Type argument to a generic / parametrized type",
      scopeType: "type"
    },
    "type.typeArgument.iteration": iteration(
      "type",
      "type arguments to a generic / parametrized type",
      "the type argument list"
    ),
    "type.resource": {
      description: "Type in a 'with' / 'use' / 'using' statement",
      scopeType: "type"
    },
    "type.resource.iteration": iteration(
      "type",
      "types in a 'with' / 'use' / 'using' statement",
      "the resource list. The domain should be the entire statement"
    ),
    "type.iteration.block": blockIter("type", "types"),
    "type.iteration.class": classIter("type", "types"),
    "type.iteration.interface": interfaceIter("type", "types"),
    "type.iteration.document": documentIter("type", "types"),
    "interior.element": {
      description: "The interior/children of a XML element",
      scopeType: { type: "interior" }
    },
    "interior.command": {
      description: "The body of a command, eg Talon spoken command",
      scopeType: { type: "interior" }
    },
    "interior.cell": {
      description: "The body of a code cell in markdown",
      scopeType: { type: "interior" }
    },
    "interior.class": {
      description: "The body of a class",
      scopeType: { type: "interior" }
    },
    "interior.interface": {
      description: "The body of a interface",
      scopeType: { type: "interior" }
    },
    "interior.enum": {
      description: "The body of an enum",
      scopeType: { type: "interior" }
    },
    "interior.function": {
      description: "The body of a function declaration",
      scopeType: { type: "interior" }
    },
    "interior.constructor": {
      description: "The body of a constructor declaration",
      scopeType: { type: "interior" }
    },
    "interior.method": {
      description: "The body of a method declaration",
      scopeType: { type: "interior" }
    },
    "interior.lambda": {
      description: "The block body of a lambda/anonymous function",
      scopeType: { type: "interior" }
    },
    "interior.if": {
      description: "The body of an if/elif/else branch",
      scopeType: { type: "interior" }
    },
    "interior.try": {
      description: "The body of a try/catch/finally branch",
      scopeType: { type: "interior" }
    },
    "interior.switch": {
      description: "The body of a switch statement",
      scopeType: { type: "interior" }
    },
    "interior.switchCase": {
      description: "The body of a switch case branch",
      scopeType: { type: "interior" }
    },
    "interior.for": {
      description: "The body of a for loop",
      scopeType: { type: "interior" }
    },
    "interior.foreach": {
      description: "The body of a for-each loop",
      scopeType: { type: "interior" }
    },
    "interior.while": {
      description: "The body of a while loop",
      scopeType: { type: "interior" }
    },
    "interior.doWhile": {
      description: "The body of a do-while loop",
      scopeType: { type: "interior" }
    },
    "interior.resource": {
      description: "the body of a 'with' / 'use' / 'using' statement",
      scopeType: { type: "interior" }
    },
    "interior.namespace": {
      description: "the body of a namespace statement",
      scopeType: { type: "interior" }
    },
    "interior.static": {
      description: "the body of a static statement",
      scopeType: { type: "interior" }
    },
    notebookCell: {
      description: "A cell in a notebook or a markdown code block",
      scopeType: "notebookCell"
    },
    selector: {
      description: "A selector in a css rule set",
      scopeType: "selector"
    },
    unit: {
      description: "A unit in a css rule set",
      scopeType: "unit"
    },
    // Internal scope facets
    "textFragment.comment.line": {
      description: "Internally used text fragment consisting of a line comment",
      scopeType: "textFragment"
    },
    "textFragment.comment.block": {
      description: "Internally used text fragment consisting of a block comment",
      scopeType: "textFragment"
    },
    "textFragment.string.singleLine": {
      description: "Internally used text fragment consisting of a single-line string",
      scopeType: "textFragment"
    },
    "textFragment.string.multiLine": {
      description: "Internally used text fragment consisting of a multi-line string",
      scopeType: "textFragment"
    },
    "textFragment.element": {
      description: "Internally used text fragment consisting of a xml element interior",
      scopeType: "textFragment"
    },
    disqualifyDelimiter: {
      description: "Internally used to disqualify a token from being treated as a surrounding pair delimiter. This will usually be operators containing `>` or `<`, eg `<`, `<=`, `->`, etc.",
      scopeType: "disqualifyDelimiter"
    },
    pairDelimiter: {
      description: 'Internally used to add additional language specific surrounding pair delimiters in addition to the text based definitions. eg `r"`.',
      scopeType: "pairDelimiter"
    }
  };
  function documentIter(scopeType, label) {
    return iteration(
      scopeType,
      label,
      "the entire document including leading and trailing empty lines"
    );
  }
  function classIter(scopeType, label) {
    return iteration(scopeType, label, "class bodies");
  }
  function interfaceIter(scopeType, label) {
    return iteration(scopeType, label, "interface bodies");
  }
  function enumIter(scopeType, label) {
    return iteration(scopeType, label, "enum bodies");
  }
  function blockIter(scopeType, label) {
    return iteration(
      scopeType,
      label,
      "statement blocks (body of functions/if-statements/for-loops/etc)"
    );
  }
  function iteration(scopeType, label, desc) {
    const description = desc != null ? `Iteration scope for ${label}: ${desc}.` : `Iteration scope for ${label}`;
    return {
      description,
      scopeType,
      isIteration: true
    };
  }
  var storedTargetKeys = [
    "that",
    "source",
    "instanceReference",
    "keyboard"
  ];
  var Selection = class extends Range {
    constructor(...args) {
      const [anchor, active] = (() => {
        if (args.length === 2) {
          return args;
        }
        return [new Position(args[0], args[1]), new Position(args[2], args[3])];
      })();
      super(anchor, active);
      /**
       * The position at which the selection starts.
       * This position might be before or after {@link Selection.active active}.
       */
      __publicField(this, "anchor");
      /**
       * The position of the cursor.
       * This position might be before or after {@link Selection.anchor anchor}.
       */
      __publicField(this, "active");
      this.anchor = anchor;
      this.active = active;
    }
    /**
     * Is true if active position is before anchor position.
     */
    get isReversed() {
      return this.active.isBefore(this.anchor);
    }
    /**
     * Check if `other` equals this range.
     *
     * @param other A selection.
     * @return `true` when anchor and active are {@link Position.isEqual equal} to
     * anchor and active of this range.
     */
    isEqual(other) {
      return this.anchor.isEqual(other.anchor) && this.active.isEqual(other.active);
    }
    /**
     * Return a concise string representation of the selection. 0-based.
     * @returns concise representation
     **/
    concise() {
      return `${this.anchor.concise()}->${this.active.concise()}`;
    }
    /**
     * Return a concise string representation of the selection. 1-based.
     * @returns concise representation
     **/
    conciseOneBased() {
      return `${this.start.conciseOneBased()}->${this.end.conciseOneBased()}`;
    }
    toString() {
      return this.concise();
    }
  };
  function rangeToPlainObject(range2) {
    return {
      start: positionToPlainObject(range2.start),
      end: positionToPlainObject(range2.end)
    };
  }
  function positionToPlainObject({
    line,
    character
  }) {
    return { line, character };
  }
  var CustomDump = class {
    constructor(data, opts) {
      this.data = data;
      this.opts = opts;
    }
    represent() {
      let result = dump(
        this.data,
        Object.assign({ replacer, schema: schema2 }, this.opts)
      );
      result = result.trim();
      if (result.includes("\n")) {
        result = "\n" + result;
      }
      return result;
    }
  };
  var customDumpType = new Type("!format", {
    kind: "scalar",
    resolve: () => false,
    instanceOf: CustomDump,
    represent: (d) => d.represent()
  });
  var schema2 = DEFAULT_SCHEMA.extend({ implicit: [customDumpType] });
  var isObject2 = (value) => typeof value === "object" && value != null;
  function hasSimpleChildren(value) {
    if (isObject2(value)) {
      return Object.values(value).every(
        (value2) => !isObject2(value2) && !Array.isArray(value2)
      );
    }
    if (Array.isArray(value)) {
      return value.every((value2) => !isObject2(value2) && !Array.isArray(value2));
    }
  }
  function replacer(key, value) {
    if (key === "") {
      return value;
    }
    if (hasSimpleChildren(value)) {
      return new CustomDump(value, { flowLevel: 0 });
    }
    return value;
  }
  var simpleActionNames = [
    "addSelection",
    "addSelectionAfter",
    "addSelectionBefore",
    "breakLine",
    "clearAndSetSelection",
    "copyToClipboard",
    "cutToClipboard",
    "decrement",
    "deselect",
    "editNewLineAfter",
    "editNewLineBefore",
    "experimental.setInstanceReference",
    "extractVariable",
    "findInDocument",
    "findInWorkspace",
    "flashTargets",
    "foldRegion",
    "followLink",
    "followLinkAside",
    "gitAccept",
    "gitRevert",
    "gitStage",
    "gitUnstage",
    "increment",
    "indentLine",
    "insertCopyAfter",
    "insertCopyBefore",
    "insertEmptyLineAfter",
    "insertEmptyLineBefore",
    "insertEmptyLinesAround",
    "joinLines",
    "outdentLine",
    "randomizeTargets",
    "remove",
    "rename",
    "revealDefinition",
    "revealTypeDefinition",
    "reverseTargets",
    "scrollToBottom",
    "scrollToCenter",
    "scrollToTop",
    "setSelection",
    "setSelectionAfter",
    "setSelectionBefore",
    "showDebugHover",
    "showHover",
    "showQuickFix",
    "showReferences",
    "sortTargets",
    "toggleLineBreakpoint",
    "toggleLineComment",
    "unfoldRegion",
    "private.getTargets",
    "private.setKeyboardTarget",
    "private.showParseTree"
  ];
  var complexActionNames = [
    "callAsFunction",
    "editNew",
    "executeCommand",
    "generateSnippet",
    "getText",
    "highlight",
    "insertSnippet",
    "moveToTarget",
    "pasteFromClipboard",
    "replace",
    "replaceWithTarget",
    "rewrapWithPairedDelimiter",
    "swapTargets",
    "wrapWithPairedDelimiter",
    "wrapWithSnippet",
    "parsed"
  ];
  var actionNames = [
    ...simpleActionNames,
    ...complexActionNames
  ];
  var simpleSurroundingPairNames = [
    "angleBrackets",
    "backtickQuotes",
    "curlyBrackets",
    "doubleQuotes",
    "escapedDoubleQuotes",
    "escapedParentheses",
    "escapedSingleQuotes",
    "escapedSquareBrackets",
    "parentheses",
    "singleQuotes",
    "squareBrackets",
    "tripleBacktickQuotes",
    "tripleDoubleQuotes",
    "tripleSingleQuotes"
  ];
  var complexSurroundingPairNames = [
    "string",
    "any",
    "collectionBoundary"
  ];
  var surroundingPairNames = [
    ...simpleSurroundingPairNames,
    ...complexSurroundingPairNames
  ];
  function isString(arg) {
    return typeof arg === "string" || arg instanceof String;
  }
  function uniqWithHash(array, isEqual2, hash) {
    if (array.length < 2) {
      return [...array];
    }
    if (array.length === 2) {
      if (isEqual2(array[0], array[1])) {
        return [array[0]];
      }
      return [...array];
    }
    const needsUniq = [];
    const hashToItems = array.reduce((acc, item) => {
      const key = hash(item);
      const items = acc.get(key);
      if (items == null) {
        acc.set(key, [item]);
        return acc;
      }
      acc.get(key).push(item);
      if (items.length === 2) {
        needsUniq.push(key);
      }
      return acc;
    }, /* @__PURE__ */ new Map());
    if (needsUniq.length === 0) {
      return [...array];
    }
    needsUniq.forEach((key) => {
      hashToItems.set(key, (0, import_lodash_es7.uniqWith)(hashToItems.get(key), isEqual2));
    });
    return array.flatMap((item) => {
      const key = hash(item);
      const items = hashToItems.get(key);
      if (items == null || items.length === 0) {
        return [];
      }
      const first = items[0];
      if (!isEqual2(first, item)) {
        return [];
      }
      items.shift();
      return first;
    });
  }

  // packages/cursorless-engine/src/core/StoredTargets.ts
  var StoredTargetMap = class {
    constructor() {
      this.targetMap = /* @__PURE__ */ new Map();
      this.notifier = new Notifier();
    }
    set(key, targets) {
      this.targetMap.set(key, targets);
      this.notifier.notifyListeners(key, targets);
    }
    get(key) {
      return this.targetMap.get(key);
    }
    onStoredTargets(callback) {
      for (const key of storedTargetKeys) {
        callback(key, this.get(key));
      }
      return this.notifier.registerListener(callback);
    }
  };

  // packages/cursorless-engine/src/singletons/ide.singleton.ts
  var ide_;
  function injectIde(ide2) {
    ide_ = ide2;
  }
  function ide() {
    if (ide_ == null) {
      throw Error("Tried to access ide before it was injected");
    }
    return ide_;
  }

  // packages/cursorless-engine/src/processTargets/targets/BaseTarget.ts
  var import_lodash = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/util/rangeUtils.ts
  function expandToFullLine(editor, range2) {
    return new Range(
      new Position(range2.start.line, 0),
      editor.document.lineAt(range2.end).range.end
    );
  }
  function getRangeLength(editor, range2) {
    return range2.isEmpty ? 0 : editor.document.offsetAt(range2.end) - editor.document.offsetAt(range2.start);
  }
  function strictlyContains(range1, rangeOrPosition) {
    const [start, end] = rangeOrPosition instanceof Position ? [rangeOrPosition, rangeOrPosition] : [rangeOrPosition.start, rangeOrPosition.end];
    return range1.start.isBefore(start) && range1.end.isAfter(end);
  }
  function union(range2, ...unionWith) {
    for (const r of unionWith) {
      if (r != null) {
        range2 = range2.union(r);
      }
    }
    return range2;
  }

  // packages/cursorless-engine/src/processTargets/targets/DestinationImpl.ts
  var DestinationImpl = class _DestinationImpl {
    constructor(target, insertionMode, indentationString) {
      this.target = target;
      this.insertionMode = insertionMode;
      this.contentRange = getContentRange(target.contentRange, insertionMode);
      this.isBefore = insertionMode === "before";
      this.isLineDelimiter = target.insertionDelimiter.includes("\n");
      this.indentationString = indentationString ?? this.isLineDelimiter ? getIndentationString(target.editor, target.contentRange) : "";
      this.insertionPrefix = target.prefixRange != null ? target.editor.document.getText(target.prefixRange) : void 0;
    }
    get contentSelection() {
      return this.contentRange.toSelection(this.target.isReversed);
    }
    get editor() {
      return this.target.editor;
    }
    get insertionDelimiter() {
      return this.target.insertionDelimiter;
    }
    get isRaw() {
      return this.target.isRaw;
    }
    /**
     * Creates a new destination with the given target while preserving insertion
     * mode and indentation string from this destination. This is important
     * because our "edit new" code updates the content range of the target when
     * multiple edits are performed in the same document, but we want to insert
     * the original indentation.
     */
    withTarget(target) {
      return new _DestinationImpl(
        target,
        this.insertionMode,
        this.indentationString
      );
    }
    getEditNewActionType() {
      if (this.insertionMode === "after" && this.target.contentRange.isSingleLine && this.insertionDelimiter === "\n" && this.insertionPrefix == null) {
        return "insertLineAfter";
      }
      return "edit";
    }
    constructChangeEdit(text) {
      return this.insertionMode === "before" || this.insertionMode === "after" ? this.constructEditWithDelimiters(text) : this.constructEditWithoutDelimiters(text);
    }
    constructEditWithDelimiters(text) {
      const range2 = this.getEditRange();
      const editText = this.getEditText(text);
      const updateRange = (range3) => {
        return this.updateRange(range3, text);
      };
      return {
        range: range2,
        text: editText,
        isReplace: this.insertionMode === "after",
        updateRange
      };
    }
    constructEditWithoutDelimiters(text) {
      return {
        range: this.contentRange,
        text,
        updateRange: (range2) => range2
      };
    }
    getEditRange() {
      const position = (() => {
        const insertionPosition = this.isBefore ? union(this.target.contentRange, this.target.prefixRange).start : this.target.contentRange.end;
        if (this.isLineDelimiter) {
          const line = this.editor.document.lineAt(insertionPosition);
          const nonWhitespaceCharacterIndex = this.isBefore ? line.firstNonWhitespaceCharacterIndex : line.lastNonWhitespaceCharacterIndex;
          if (insertionPosition.character === nonWhitespaceCharacterIndex) {
            return this.isBefore ? line.range.start : line.range.end;
          }
        }
        return insertionPosition;
      })();
      return new Range(position, position);
    }
    getEditText(text) {
      const insertionText = this.indentationString + (this.insertionPrefix ?? "") + text;
      return this.isBefore ? insertionText + this.insertionDelimiter : this.insertionDelimiter + insertionText;
    }
    updateRange(range2, text) {
      const baseStartOffset = this.editor.document.offsetAt(range2.start) + this.indentationString.length + (this.insertionPrefix?.length ?? 0);
      const startIndex = this.isBefore ? baseStartOffset : baseStartOffset + this.getLengthOfInsertionDelimiter();
      const endIndex = startIndex + text.length;
      return new Range(
        this.editor.document.positionAt(startIndex),
        this.editor.document.positionAt(endIndex)
      );
    }
    getLengthOfInsertionDelimiter() {
      if (this.editor.document.eol === "CRLF") {
        const matches = this.insertionDelimiter.match(/\n/g);
        if (matches != null) {
          return this.insertionDelimiter.length + matches.length;
        }
      }
      return this.insertionDelimiter.length;
    }
  };
  function getIndentationString(editor, range2) {
    let length = Number.MAX_SAFE_INTEGER;
    let indentationString = "";
    for (let i = range2.start.line; i <= range2.end.line; ++i) {
      const line = editor.document.lineAt(i);
      if (!line.isEmptyOrWhitespace && line.firstNonWhitespaceCharacterIndex < length) {
        length = line.firstNonWhitespaceCharacterIndex;
        indentationString = line.text.slice(0, length);
      }
    }
    return indentationString;
  }
  function getContentRange(contentRange, insertionMode) {
    switch (insertionMode) {
      case "before":
        return contentRange.start.toEmptyRange();
      case "after":
        return contentRange.end.toEmptyRange();
      case "to":
        return contentRange;
    }
  }

  // packages/cursorless-engine/src/processTargets/targets/util/createContinuousRange.ts
  function createContinuousRange(startTarget, endTarget, includeStart, includeEnd) {
    return createContinuousRangeFromRanges(
      startTarget.contentRange,
      endTarget.contentRange,
      includeStart,
      includeEnd
    );
  }
  function createContinuousRangeFromRanges(startRange, endRange, includeStart, includeEnd) {
    return new Range(
      includeStart ? startRange.start : startRange.end,
      includeEnd ? endRange.end : endRange.start
    );
  }
  function createContinuousLineRange(startTarget, endTarget, includeStart, includeEnd) {
    const start = includeStart ? startTarget.contentRange.start : new Position(startTarget.contentRange.end.line + 1, 0);
    const end = includeEnd ? endTarget.contentRange.end : endTarget.editor.document.lineAt(endTarget.contentRange.start.line - 1).range.end;
    return new Range(start, end);
  }

  // packages/cursorless-engine/src/processTargets/targets/BaseTarget.ts
  var BaseTarget = class _BaseTarget {
    constructor(parameters) {
      this.isLine = false;
      this.isToken = true;
      this.hasExplicitScopeType = true;
      this.hasExplicitRange = true;
      this.isRaw = false;
      this.isImplicit = false;
      this.isNotebookCell = false;
      this.isWord = false;
      this.state = {
        editor: parameters.editor,
        isReversed: parameters.isReversed,
        contentRange: parameters.contentRange,
        thatTarget: parameters.thatTarget
      };
    }
    get editor() {
      return this.state.editor;
    }
    get isReversed() {
      return this.state.isReversed;
    }
    get thatTarget() {
      return this.state.thatTarget != null ? this.state.thatTarget.thatTarget : this;
    }
    get contentText() {
      return this.editor.document.getText(this.contentRange);
    }
    get contentSelection() {
      return this.contentRange.toSelection(this.isReversed);
    }
    get contentRange() {
      return this.state.contentRange;
    }
    constructRemovalEdit() {
      return {
        range: this.getRemovalRange(),
        text: "",
        updateRange: (range2) => range2
      };
    }
    getRemovalHighlightRange() {
      return this.getRemovalRange();
    }
    withThatTarget(thatTarget) {
      return this.cloneWith({ thatTarget });
    }
    withContentRange(contentRange) {
      return this.cloneWith({ contentRange });
    }
    getInteriorStrict() {
      throw new NoContainingScopeError("interior");
    }
    getBoundaryStrict() {
      throw new NoContainingScopeError("boundary");
    }
    cloneWith(parameters) {
      const constructor = Object.getPrototypeOf(this).constructor;
      return new constructor({
        ...this.getCloneParameters(),
        ...parameters
      });
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      const { constructor } = Object.getPrototypeOf(this);
      return new constructor({
        ...this.getCloneParameters(),
        isReversed,
        contentRange: createContinuousRange(this, endTarget, true, true)
      });
    }
    isEqual(otherTarget) {
      return otherTarget instanceof _BaseTarget && (0, import_lodash.isEqual)(this.getEqualityParameters(), otherTarget.getEqualityParameters());
    }
    /**
     * Constructs an object that can be used for determining equality between two
     * {@link BaseTarget} objects. We proceed by just getting the objects clone
     * parameters and removing the `thatTarget`.
     *
     * We would prefer to instead merge the `thatTarget`s into a list. See #780
     * for more details.
     *
     * @returns The object to be used for determining equality
     */
    getEqualityParameters() {
      const { thatTarget, ...otherCloneParameters } = this.getCloneParameters();
      return {
        ...otherCloneParameters
      };
    }
    toDestination(insertionMode) {
      return new DestinationImpl(this, insertionMode);
    }
    /**
     * Converts the target to a plain object representation.
     *
     * Note that this implementation is quite incomplete, but is suitable for
     * round-tripping {@link UntypedTarget} objects and capturing the fact that an
     * object is not an un typed target if it is not, via the {@link type}
     * attribute.  In the future, we should override this method in subclasses to
     * provide a more complete representation.
     * @returns A plain object representation of the target
     */
    toPlainObject() {
      return {
        type: this.type,
        contentRange: rangeToPlainObject(this.contentRange),
        isReversed: this.isReversed,
        hasExplicitRange: this.hasExplicitRange
      };
    }
  };

  // packages/cursorless-engine/src/util/selectionUtils.ts
  function selectionWithEditorFromRange(selection, range2) {
    return selectionWithEditorFromPositions(selection, range2.start, range2.end);
  }
  function selectionWithEditorFromPositions(selection, start, end) {
    return {
      editor: selection.editor,
      selection: selectionFromPositions(selection.selection, start, end)
    };
  }
  function selectionFromPositions(selection, start, end) {
    return !selection.isReversed ? new Selection(start, end) : new Selection(end, start);
  }
  function shrinkRangeToFitContent(editor, range2) {
    const { document: document2 } = editor;
    const text = document2.getText(range2);
    const startDelta = text.length - text.trimStart().length;
    const endDelta = text.length - text.trimEnd().length;
    const startOffset = document2.offsetAt(range2.start) + startDelta;
    const endOffset = document2.offsetAt(range2.end) - endDelta;
    const start = document2.positionAt(startOffset);
    const end = document2.positionAt(endOffset);
    return new Range(start, end);
  }

  // packages/cursorless-engine/src/util/tryConstructTarget.ts
  function tryConstructTarget(constructor, editor, range2, isReversed) {
    return range2 == null ? void 0 : new constructor({
      editor,
      isReversed,
      contentRange: range2
    });
  }

  // packages/cursorless-engine/src/processTargets/targets/PlainTarget.ts
  var PlainTarget = class extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "PlainTarget";
      this.getLeadingDelimiterTarget = () => void 0;
      this.getTrailingDelimiterTarget = () => void 0;
      this.getRemovalRange = () => this.contentRange;
      this.isToken = parameters.isToken ?? true;
      this.insertionDelimiter = parameters.insertionDelimiter ?? "";
    }
    getCloneParameters() {
      return {
        ...this.state,
        isToken: this.isToken,
        insertionDelimiter: this.insertionDelimiter
      };
    }
  };
  function tryConstructPlainTarget(editor, range2, isReversed) {
    return tryConstructTarget(PlainTarget, editor, range2, isReversed);
  }

  // packages/cursorless-engine/src/processTargets/targets/DocumentTarget.ts
  var DocumentTarget = class extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "DocumentTarget";
      this.insertionDelimiter = "\n";
      this.isLine = true;
    }
    getLeadingDelimiterTarget() {
      return void 0;
    }
    getTrailingDelimiterTarget() {
      return void 0;
    }
    getRemovalRange() {
      return this.contentRange;
    }
    getInteriorStrict() {
      return [
        // Use plain target instead of interior target since we want the same content and removal range for a document interior.
        new PlainTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          contentRange: shrinkRangeToFitContent(this.editor, this.contentRange)
        })
      ];
    }
    getCloneParameters() {
      return this.state;
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/LineTarget.ts
  var LineTarget = class _LineTarget extends BaseTarget {
    constructor() {
      super(...arguments);
      this.type = "LineTarget";
      this.insertionDelimiter = "\n";
      this.isLine = true;
      this.getRemovalHighlightRange = () => this.fullLineContentRange;
    }
    get fullLineContentRange() {
      return expandToFullLine(this.editor, this.contentRange);
    }
    getLeadingDelimiterTarget() {
      return tryConstructPlainTarget(
        this.editor,
        getLeadingDelimiterRange(this.editor, this.fullLineContentRange),
        this.isReversed
      );
    }
    getTrailingDelimiterTarget() {
      return tryConstructPlainTarget(
        this.editor,
        getTrailingDelimiterRange(this.editor, this.fullLineContentRange),
        this.isReversed
      );
    }
    getRemovalRange() {
      const contentRemovalRange = this.fullLineContentRange;
      const delimiterTarget = this.getTrailingDelimiterTarget() ?? this.getLeadingDelimiterTarget();
      return delimiterTarget == null ? contentRemovalRange : contentRemovalRange.union(delimiterTarget.contentRange);
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      return new _LineTarget({
        editor: this.editor,
        isReversed,
        contentRange: createContinuousLineRange(this, endTarget, true, true)
      });
    }
    getCloneParameters() {
      return this.state;
    }
  };
  function getLeadingDelimiterRange(editor, range2) {
    const { start } = range2;
    return start.line > 0 ? new Range(editor.document.lineAt(start.line - 1).range.end, range2.start) : void 0;
  }
  function getTrailingDelimiterRange(editor, range2) {
    const { end } = range2;
    return end.line + 1 < editor.document.lineCount ? new Range(range2.end, new Position(end.line + 1, 0)) : void 0;
  }
  function constructLineTarget(editor, range2, isReversed) {
    return tryConstructTarget(LineTarget, editor, range2, isReversed);
  }

  // packages/cursorless-engine/src/processTargets/targets/NotebookCellDestination.ts
  var NotebookCellDestination = class _NotebookCellDestination {
    constructor(target, insertionMode) {
      this.target = target;
      this.insertionMode = insertionMode;
    }
    get editor() {
      return this.target.editor;
    }
    get contentRange() {
      return this.target.contentRange;
    }
    get contentSelection() {
      return this.target.contentSelection;
    }
    get insertionDelimiter() {
      return this.target.insertionDelimiter;
    }
    get isRaw() {
      return this.target.isRaw;
    }
    withTarget(target) {
      return new _NotebookCellDestination(target, this.insertionMode);
    }
    getEditNewActionType() {
      throw new Error("Method not implemented.");
    }
    constructChangeEdit(_text) {
      throw new Error("Method not implemented.");
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/NotebookCellTarget.ts
  var NotebookCellTarget = class extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "NotebookCellTarget";
      this.insertionDelimiter = "\n";
      this.isNotebookCell = true;
      this.getLeadingDelimiterTarget = () => void 0;
      this.getTrailingDelimiterTarget = () => void 0;
      this.getRemovalRange = () => this.contentRange;
    }
    getCloneParameters() {
      return this.state;
    }
    toDestination(insertionMode) {
      return new NotebookCellDestination(this, insertionMode);
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/ParagraphTarget.ts
  var ParagraphTarget = class _ParagraphTarget extends BaseTarget {
    constructor() {
      super(...arguments);
      this.type = "ParagraphTarget";
      this.insertionDelimiter = "\n\n";
      this.isLine = true;
    }
    getLeadingDelimiterTarget() {
      return constructLineTarget(
        this.editor,
        getLeadingDelimiterRange2(this.editor, this.fullLineContentRange),
        this.isReversed
      );
    }
    getTrailingDelimiterTarget() {
      return constructLineTarget(
        this.editor,
        getTrailingDelimiterRange2(this.editor, this.fullLineContentRange),
        this.isReversed
      );
    }
    getRemovalRange() {
      const delimiterTarget = this.getTrailingDelimiterTarget() ?? this.getLeadingDelimiterTarget();
      const removalContentRange = delimiterTarget != null ? this.contentRange.union(delimiterTarget.contentRange) : this.contentRange;
      return new LineTarget({
        contentRange: removalContentRange,
        editor: this.editor,
        isReversed: this.isReversed
      }).getRemovalRange();
    }
    get fullLineContentRange() {
      return expandToFullLine(this.editor, this.contentRange);
    }
    getRemovalHighlightRange() {
      const delimiterTarget = this.getTrailingDelimiterTarget() ?? this.getLeadingDelimiterTarget();
      return delimiterTarget != null ? this.fullLineContentRange.union(delimiterTarget.contentRange) : this.fullLineContentRange;
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      return new _ParagraphTarget({
        ...this.getCloneParameters(),
        isReversed,
        contentRange: createContinuousLineRange(this, endTarget, true, true)
      });
    }
    getCloneParameters() {
      return this.state;
    }
  };
  function getLeadingDelimiterRange2(editor, contentRange) {
    const { document: document2 } = editor;
    const startLine = document2.lineAt(contentRange.start);
    const leadingLine = getPreviousNonEmptyLine(document2, startLine);
    if (leadingLine != null) {
      if (leadingLine.lineNumber + 1 === startLine.lineNumber) {
        return void 0;
      }
      return new Range(
        new Position(leadingLine.lineNumber + 1, 0),
        document2.lineAt(startLine.lineNumber - 1).range.end
      );
    }
    if (startLine.lineNumber > 0) {
      return new Range(
        new Position(0, 0),
        document2.lineAt(startLine.lineNumber - 1).range.end
      );
    }
    return void 0;
  }
  function getTrailingDelimiterRange2(editor, contentRange) {
    const { document: document2 } = editor;
    const endLine = document2.lineAt(contentRange.end);
    const trailingLine = getNextNonEmptyLine(document2, endLine);
    if (trailingLine != null) {
      if (trailingLine.lineNumber - 1 === endLine.lineNumber) {
        return void 0;
      }
      return new Range(
        new Position(endLine.lineNumber + 1, 0),
        document2.lineAt(trailingLine.lineNumber - 1).range.end
      );
    }
    if (endLine.lineNumber < document2.lineCount - 1) {
      return new Range(
        new Position(endLine.lineNumber + 1, 0),
        document2.lineAt(document2.lineCount - 1).range.end
      );
    }
    return void 0;
  }
  function getPreviousNonEmptyLine(document2, line) {
    while (line.lineNumber > 0) {
      const previousLine = document2.lineAt(line.lineNumber - 1);
      if (!previousLine.isEmptyOrWhitespace) {
        return previousLine;
      }
      line = previousLine;
    }
    return null;
  }
  function getNextNonEmptyLine(document2, line) {
    while (line.lineNumber + 1 < document2.lineCount) {
      const nextLine = document2.lineAt(line.lineNumber + 1);
      if (!nextLine.isEmptyOrWhitespace) {
        return nextLine;
      }
      line = nextLine;
    }
    return null;
  }

  // packages/cursorless-engine/src/processTargets/targets/RawSelectionTarget.ts
  var RawSelectionTarget = class extends BaseTarget {
    constructor() {
      super(...arguments);
      this.type = "RawSelectionTarget";
      this.insertionDelimiter = "";
      this.isRaw = true;
      this.isToken = false;
      this.getLeadingDelimiterTarget = () => void 0;
      this.getTrailingDelimiterTarget = () => void 0;
      this.getRemovalRange = () => this.contentRange;
      this.getCloneParameters = () => this.state;
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/InteriorTarget.ts
  var InteriorTarget = class _InteriorTarget extends BaseTarget {
    constructor(parameters) {
      super({
        ...parameters,
        contentRange: shrinkRangeToFitContent(
          parameters.editor,
          parameters.fullInteriorRange
        )
      });
      this.type = "InteriorTarget";
      this.insertionDelimiter = " ";
      this.getLeadingDelimiterTarget = () => void 0;
      this.getTrailingDelimiterTarget = () => void 0;
      this.getRemovalRange = () => this.fullInteriorRange;
      this.fullInteriorRange = parameters.fullInteriorRange;
    }
    getCloneParameters() {
      return {
        ...this.state,
        fullInteriorRange: this.fullInteriorRange
      };
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      return new _InteriorTarget({
        ...this.getCloneParameters(),
        isReversed,
        fullInteriorRange: createContinuousRangeFromRanges(
          this.fullInteriorRange,
          endTarget.fullInteriorRange,
          true,
          true
        )
      });
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/util/insertionRemovalBehaviors/DelimitedSequenceInsertionRemovalBehavior.ts
  function getDelimitedSequenceRemovalRange(target) {
    const contentRange = union(target.contentRange, target.prefixRange);
    const delimiterTarget = target.getTrailingDelimiterTarget() ?? target.getLeadingDelimiterTarget();
    return delimiterTarget != null ? contentRange.union(delimiterTarget.contentRange) : contentRange;
  }

  // packages/cursorless-engine/src/processTargets/targets/util/insertionRemovalBehaviors/TokenInsertionRemovalBehavior.ts
  var leadingDelimiters = ['"', "'", "(", "[", "{", "<"];
  var trailingDelimiters = ['"', "'", ")", "]", "}", ">", ",", ";", ":"];
  function getTokenLeadingDelimiterTarget(target) {
    const { editor } = target;
    const { start } = union(target.contentRange, target.prefixRange);
    const startLine = editor.document.lineAt(start);
    const leadingText = startLine.text.slice(0, start.character);
    const leadingDelimiters2 = leadingText.match(/\s+$/);
    return leadingDelimiters2 == null ? void 0 : new PlainTarget({
      contentRange: new Range(
        start.line,
        start.character - leadingDelimiters2[0].length,
        start.line,
        start.character
      ),
      editor,
      isReversed: target.isReversed
    });
  }
  function getTokenTrailingDelimiterTarget(target) {
    const { editor } = target;
    const { end } = target.contentRange;
    const endLine = editor.document.lineAt(end);
    const trailingText = endLine.text.slice(end.character);
    const trailingDelimiters2 = trailingText.match(/^\s+/);
    return trailingDelimiters2 == null ? void 0 : new PlainTarget({
      contentRange: new Range(
        end.line,
        end.character,
        end.line,
        end.character + trailingDelimiters2[0].length
      ),
      editor,
      isReversed: target.isReversed
    });
  }
  function getTokenRemovalRange(target) {
    const { editor } = target;
    const contentRange = union(target.contentRange, target.prefixRange);
    const { start, end } = contentRange;
    const leadingWhitespaceRange = target.getLeadingDelimiterTarget()?.contentRange ?? start.toEmptyRange();
    const trailingWhitespaceRange = target.getTrailingDelimiterTarget()?.contentRange ?? end.toEmptyRange();
    const fullLineRange = expandToFullLine(editor, contentRange);
    if (leadingWhitespaceRange.union(trailingWhitespaceRange).isRangeEqual(fullLineRange)) {
      return fullLineRange;
    }
    if (!trailingWhitespaceRange.isEmpty) {
      if (!leadingWhitespaceRange.isEmpty || contentRange.start.isEqual(fullLineRange.start) || leadingDelimiters.includes(getLeadingCharacter(editor, contentRange))) {
        return contentRange.union(trailingWhitespaceRange);
      }
    }
    if (!leadingWhitespaceRange.isEmpty) {
      if (contentRange.end.isEqual(fullLineRange.end) || trailingDelimiters.includes(getTrailingCharacter(editor, contentRange))) {
        return contentRange.union(leadingWhitespaceRange);
      }
    }
    return contentRange;
  }
  function getLeadingCharacter(editor, contentRange) {
    const { start } = contentRange;
    const line = editor.document.lineAt(start);
    return start.isAfter(line.range.start) ? editor.document.getText(new Range(start.translate(void 0, -1), start)) : "";
  }
  function getTrailingCharacter(editor, contentRange) {
    const { end } = contentRange;
    const line = editor.document.lineAt(end);
    return end.isBefore(line.range.end) ? editor.document.getText(new Range(end.translate(void 0, 1), end)) : "";
  }

  // packages/cursorless-engine/src/processTargets/targets/ScopeTypeTarget.ts
  var ScopeTypeTarget = class _ScopeTypeTarget extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "ScopeTypeTarget";
      this.scopeTypeType_ = parameters.scopeTypeType;
      this.removalRange_ = parameters.removalRange;
      this.interiorRange_ = parameters.interiorRange;
      this.leadingDelimiterRange_ = parameters.leadingDelimiterRange;
      this.trailingDelimiterRange_ = parameters.trailingDelimiterRange;
      this.prefixRange = parameters.prefixRange;
      this.insertionDelimiter = parameters.insertionDelimiter ?? getInsertionDelimiter(parameters.scopeTypeType);
      this.hasDelimiterRange_ = !!this.leadingDelimiterRange_ || !!this.trailingDelimiterRange_;
    }
    getLeadingDelimiterTarget() {
      if (this.leadingDelimiterRange_ != null) {
        return new PlainTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          contentRange: this.leadingDelimiterRange_
        });
      }
      if (!this.hasDelimiterRange_) {
        return getTokenLeadingDelimiterTarget(this);
      }
      return void 0;
    }
    getTrailingDelimiterTarget() {
      if (this.trailingDelimiterRange_ != null) {
        return new PlainTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          contentRange: this.trailingDelimiterRange_
        });
      }
      if (!this.hasDelimiterRange_) {
        return getTokenTrailingDelimiterTarget(this);
      }
      return void 0;
    }
    getInteriorStrict() {
      if (this.interiorRange_ == null) {
        return super.getInteriorStrict();
      }
      return [
        new InteriorTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          fullInteriorRange: this.interiorRange_
        })
      ];
    }
    getRemovalRange() {
      return this.removalRange_ != null ? this.removalRange_ : this.hasDelimiterRange_ ? getDelimitedSequenceRemovalRange(this) : getTokenRemovalRange(this);
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      if (this.scopeTypeType_ !== endTarget.scopeTypeType_) {
        return null;
      }
      const contentRemovalRange = this.removalRange_ != null || endTarget.removalRange_ != null ? createContinuousRangeFromRanges(
        this.removalRange_ ?? this.contentRange,
        endTarget.removalRange_ ?? endTarget.contentRange,
        true,
        true
      ) : void 0;
      return new _ScopeTypeTarget({
        ...this.getCloneParameters(),
        isReversed,
        leadingDelimiterRange: this.leadingDelimiterRange_,
        trailingDelimiterRange: endTarget.trailingDelimiterRange_,
        removalRange: contentRemovalRange,
        contentRange: createContinuousRange(this, endTarget, true, true)
      });
    }
    getCloneParameters() {
      return {
        ...this.state,
        insertionDelimiter: this.insertionDelimiter,
        prefixRange: this.prefixRange,
        removalRange: void 0,
        interiorRange: void 0,
        scopeTypeType: this.scopeTypeType_,
        leadingDelimiterRange: this.leadingDelimiterRange_,
        trailingDelimiterRange: this.trailingDelimiterRange_
      };
    }
  };
  function getInsertionDelimiter(scopeType) {
    switch (scopeType) {
      case "class":
      case "namedFunction":
      case "section":
      case "sectionLevelOne":
      case "sectionLevelTwo":
      case "sectionLevelThree":
      case "sectionLevelFour":
      case "sectionLevelFive":
      case "sectionLevelSix":
      case "part":
      case "chapter":
      case "subSection":
      case "subSubSection":
      case "namedParagraph":
      case "subParagraph":
        return "\n\n";
      case "anonymousFunction":
      case "statement":
      case "ifStatement":
      case "comment":
      case "xmlElement":
      case "collectionItem":
      case "branch":
      case "environment":
        return "\n";
      default:
        return " ";
    }
  }

  // packages/cursorless-engine/src/processTargets/targets/SubTokenWordTarget.ts
  var SubTokenWordTarget = class _SubTokenWordTarget extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "SubTokenWordTarget";
      this.isToken = false;
      this.isWord = true;
      this.leadingDelimiterRange_ = parameters.leadingDelimiterRange;
      this.trailingDelimiterRange_ = parameters.trailingDelimiterRange;
      this.insertionDelimiter = parameters.insertionDelimiter;
    }
    getLeadingDelimiterTarget() {
      return tryConstructPlainTarget(
        this.editor,
        this.leadingDelimiterRange_,
        this.isReversed
      );
    }
    getTrailingDelimiterTarget() {
      return tryConstructPlainTarget(
        this.editor,
        this.trailingDelimiterRange_,
        this.isReversed
      );
    }
    getRemovalRange() {
      return getDelimitedSequenceRemovalRange(this);
    }
    maybeCreateRichRangeTarget(isReversed, endTarget) {
      return new _SubTokenWordTarget({
        ...this.getCloneParameters(),
        isReversed,
        contentRange: createContinuousRange(this, endTarget, true, true),
        trailingDelimiterRange: endTarget.trailingDelimiterRange_
      });
    }
    getCloneParameters() {
      return {
        ...this.state,
        leadingDelimiterRange: this.leadingDelimiterRange_,
        trailingDelimiterRange: this.trailingDelimiterRange_,
        insertionDelimiter: this.insertionDelimiter
      };
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/TokenTarget.ts
  var TokenTarget = class extends BaseTarget {
    constructor() {
      super(...arguments);
      this.type = "TokenTarget";
      this.insertionDelimiter = " ";
    }
    getLeadingDelimiterTarget() {
      return getTokenLeadingDelimiterTarget(this);
    }
    getTrailingDelimiterTarget() {
      return getTokenTrailingDelimiterTarget(this);
    }
    getRemovalRange() {
      return getTokenRemovalRange(this);
    }
    getCloneParameters() {
      return this.state;
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/SurroundingPairTarget.ts
  var SurroundingPairTarget = class extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "SurroundingPairTarget";
      this.insertionDelimiter = " ";
      this.boundary_ = parameters.boundary;
      this.interiorRange_ = parameters.interiorRange;
    }
    getLeadingDelimiterTarget() {
      return getTokenLeadingDelimiterTarget(this);
    }
    getTrailingDelimiterTarget() {
      return getTokenTrailingDelimiterTarget(this);
    }
    getRemovalRange() {
      return getTokenRemovalRange(this);
    }
    getInteriorStrict() {
      return [
        new InteriorTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          fullInteriorRange: this.interiorRange_
        })
      ];
    }
    getBoundaryStrict() {
      return this.boundary_.map(
        (contentRange) => new TokenTarget({
          editor: this.editor,
          isReversed: this.isReversed,
          contentRange
        })
      );
    }
    getCloneParameters() {
      return {
        ...this.state,
        interiorRange: this.interiorRange_,
        boundary: this.boundary_
      };
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/UntypedTarget.ts
  var UntypedTarget = class extends BaseTarget {
    constructor(parameters) {
      super(parameters);
      this.type = "UntypedTarget";
      this.insertionDelimiter = " ";
      this.hasExplicitScopeType = false;
      this.hasExplicitRange = parameters.hasExplicitRange;
      this.isToken = parameters.isToken ?? true;
    }
    getLeadingDelimiterTarget() {
      return getTokenLeadingDelimiterTarget(this);
    }
    getTrailingDelimiterTarget() {
      return getTokenTrailingDelimiterTarget(this);
    }
    getRemovalRange() {
      return this.editor.document.getText(this.contentRange).trim().length === 0 ? this.contentRange : getTokenRemovalRange(this);
    }
    maybeCreateRichRangeTarget() {
      return null;
    }
    getCloneParameters() {
      return {
        ...this.state,
        isToken: this.isToken,
        hasExplicitRange: this.hasExplicitRange
      };
    }
  };

  // packages/cursorless-engine/src/processTargets/targets/ImplicitTarget.ts
  var ImplicitTarget = class extends BaseTarget {
    constructor() {
      super(...arguments);
      this.type = "ImplicitTarget";
      this.insertionDelimiter = "";
      this.isRaw = true;
      this.hasExplicitScopeType = false;
      this.isImplicit = true;
      this.isToken = false;
      this.getLeadingDelimiterTarget = () => void 0;
      this.getTrailingDelimiterTarget = () => void 0;
      this.getRemovalRange = () => this.contentRange;
      this.getCloneParameters = () => this.state;
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/getActiveSelections.ts
  function getActiveSelections(ide2) {
    return ide2.activeTextEditor?.selections.map((selection) => ({
      selection,
      editor: ide2.activeTextEditor
    })) ?? [];
  }

  // packages/cursorless-engine/src/processTargets/marks/CursorStage.ts
  var CursorStage = class {
    constructor(mark) {
      this.mark = mark;
    }
    run() {
      return getActiveSelections(ide()).map(
        (selection) => new UntypedTarget({
          editor: selection.editor,
          isReversed: selection.selection.isReversed,
          contentRange: selection.selection,
          hasExplicitRange: !selection.selection.isEmpty,
          isToken: false
        })
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/DecoratedSymbolStage.ts
  var DecoratedSymbolStage = class {
    constructor(readableHatMap, mark) {
      this.readableHatMap = readableHatMap;
      this.mark = mark;
    }
    run() {
      const token = this.readableHatMap.getToken(
        this.mark.symbolColor,
        this.mark.character
      );
      if (token == null) {
        throw new Error(
          `Couldn't find mark ${this.mark.symbolColor} '${this.mark.character}'`
        );
      }
      return [
        new UntypedTarget({
          editor: token.editor,
          contentRange: token.range,
          isReversed: false,
          hasExplicitRange: false
        })
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/ExplicitMarkStage.ts
  var ExplicitMarkStage = class {
    constructor(mark) {
      this.mark = mark;
    }
    run() {
      const {
        editorId,
        range: { start, end }
      } = this.mark;
      const editor = ide().visibleTextEditors.find((e) => e.id === editorId);
      if (editor == null) {
        throw new Error(`Couldn't find editor '${editorId}'`);
      }
      const contentRange = new Range(
        start.line,
        start.character,
        end.line,
        end.character
      );
      return [
        new UntypedTarget({
          editor,
          contentRange,
          isReversed: false,
          hasExplicitRange: false
        })
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/compareTargetScopes.ts
  function compareTargetScopes(direction, position, { domain: a }, { domain: b }) {
    return direction === "forward" ? compareTargetScopesForward(position, a, b) : compareTargetScopesBackward(position, a, b);
  }
  function compareTargetScopesForward(position, a, b) {
    const aIsStartVisible = a.start.isAfterOrEqual(position);
    const bIsStartVisible = b.start.isAfterOrEqual(position);
    if (aIsStartVisible && bIsStartVisible) {
      const value2 = a.start.compareTo(b.start);
      return value2 === 0 ? a.end.compareTo(b.end) : value2;
    }
    if (!aIsStartVisible && !bIsStartVisible) {
      const value2 = a.end.compareTo(b.end);
      return value2 === 0 ? -a.start.compareTo(b.start) : value2;
    }
    if (!aIsStartVisible && bIsStartVisible) {
      const value2 = a.end.compareTo(b.start);
      return value2 !== 0 ? value2 : b.isEmpty ? 1 : -1;
    }
    const value = a.start.compareTo(b.end);
    return value !== 0 ? value : a.isEmpty ? -1 : 1;
  }
  function compareTargetScopesBackward(position, a, b) {
    const aIsEndVisible = a.end.isBeforeOrEqual(position);
    const bIsEndVisible = b.end.isBeforeOrEqual(position);
    if (aIsEndVisible && bIsEndVisible) {
      const value2 = -a.end.compareTo(b.end);
      return value2 === 0 ? -a.start.compareTo(b.start) : value2;
    }
    if (!aIsEndVisible && !bIsEndVisible) {
      const value2 = -a.start.compareTo(b.start);
      return value2 === 0 ? a.end.compareTo(b.end) : value2;
    }
    if (!aIsEndVisible && bIsEndVisible) {
      const value2 = -a.start.compareTo(b.end);
      return value2 !== 0 ? value2 : b.isEmpty ? 1 : -1;
    }
    const value = -a.end.compareTo(b.start);
    return value !== 0 ? value : a.isEmpty ? -1 : 1;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/shouldYieldScope.ts
  function shouldYieldScope(initialPosition, currentPosition, direction, requirements, previousScope, scope) {
    return checkRequirements(initialPosition, requirements, previousScope, scope) && // Note that we're using `currentPosition` instead of `initialPosition`
    // below, because we want to filter out scopes that are strictly contained
    // by previous scopes.  However, if we want to include descendant scopes,
    // then we do use the initial position
    (previousScope == null || compareTargetScopes(
      direction,
      requirements.includeDescendantScopes ? initialPosition : currentPosition,
      previousScope,
      scope
    ) < 0);
  }
  function checkRequirements(position, requirements, previousScope, scope) {
    const {
      containment,
      distalPosition,
      allowAdjacentScopes,
      skipAncestorScopes
    } = requirements;
    const { domain } = scope;
    switch (containment) {
      case "disallowed":
        if (domain.contains(position)) {
          return false;
        }
        break;
      case "disallowedIfStrict":
        if (strictlyContains(domain, position)) {
          return false;
        }
        break;
      case "required":
        if (!domain.contains(position)) {
          return false;
        }
        break;
    }
    if (skipAncestorScopes && previousScope != null && domain.contains(previousScope.domain)) {
      return false;
    }
    return partiallyContains(
      new Range(position, distalPosition),
      domain,
      allowAdjacentScopes
    );
  }
  function partiallyContains(range1, range2, allowAdjacent) {
    const intersection = range1.intersection(range2);
    if (intersection == null) {
      return false;
    }
    return !intersection.isEmpty || allowAdjacent || range2.isEmpty;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/BaseScopeHandler.ts
  var DEFAULT_REQUIREMENTS = {
    containment: null,
    allowAdjacentScopes: false,
    skipAncestorScopes: false,
    includeDescendantScopes: false
  };
  var BaseScopeHandler = class {
    constructor() {
      this.includeAdjacentInEvery = false;
    }
    *generateScopes(editor, position, direction, requirements = {}) {
      const hints = {
        ...DEFAULT_REQUIREMENTS,
        ...requirements,
        distalPosition: requirements.distalPosition ?? (direction === "forward" ? editor.document.range.end : editor.document.range.start)
      };
      let previousScope = void 0;
      let currentPosition = position;
      for (const scope of this.generateScopeCandidates(
        editor,
        position,
        direction,
        hints
      )) {
        if (shouldYieldScope(
          position,
          currentPosition,
          direction,
          hints,
          previousScope,
          scope
        )) {
          yield scope;
          previousScope = scope;
          currentPosition = direction === "forward" ? scope.domain.end : scope.domain.start;
        }
        if (this.canStopEarly(position, direction, hints, previousScope, scope)) {
          return;
        }
      }
    }
    canStopEarly(position, direction, requirements, previousScope, scope) {
      const { containment, distalPosition, skipAncestorScopes } = requirements;
      if (this.isHierarchical && !skipAncestorScopes) {
        return false;
      }
      const scopeToCheck = this.isHierarchical && skipAncestorScopes ? previousScope : scope;
      if (scopeToCheck == null) {
        return false;
      }
      if (containment === "required" && (direction === "forward" ? scopeToCheck.domain.end.isAfter(position) : scopeToCheck.domain.start.isBefore(position))) {
        return true;
      }
      if (direction === "forward" ? scopeToCheck.domain.end.isAfterOrEqual(distalPosition) : scopeToCheck.domain.start.isBeforeOrEqual(distalPosition)) {
        return true;
      }
      return false;
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/NestedScopeHandler.ts
  var NestedScopeHandler = class extends BaseScopeHandler {
    constructor(scopeHandlerFactory2, scopeType, languageId) {
      super();
      this.scopeHandlerFactory = scopeHandlerFactory2;
      this.scopeType = scopeType;
      this.languageId = languageId;
      this.isHierarchical = false;
    }
    /**
     * We expand to this scope type before looking for instances of the scope type
     * handled by this scope handler.  In most cases the iteration scope will
     * suffice, but in some cases you want them to diverge.  For example, you
     * might want the default iteration scope to be `"file"`, but you don't need
     * to expand to the file just to find instances of the given scope type.
     */
    get searchScopeType() {
      return this.iterationScopeType;
    }
    get searchScopeHandler() {
      if (this._searchScopeHandler == null) {
        this._searchScopeHandler = this.scopeHandlerFactory.create(
          this.searchScopeType,
          this.languageId
        );
      }
      return this._searchScopeHandler;
    }
    generateScopeCandidates(editor, position, direction, hints) {
      const { containment, ...rest } = hints;
      const generator = this.searchScopeHandler.generateScopes(
        editor,
        position,
        direction,
        // If containment is disallowed, we need to unset that for the search
        // scope, because the search scope could contain position but nested
        // scopes do not.
        {
          containment: containment === "required" ? "required" : void 0,
          ...rest
        }
      );
      return flatmap(
        generator,
        (searchScope) => this.generateScopesInSearchScope(direction, searchScope)
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/LineScopeHandler.ts
  var LineScopeHandler = class extends BaseScopeHandler {
    constructor(_scopeType, _languageId) {
      super();
      this.scopeType = { type: "line" };
      this.iterationScopeType = {
        type: "paragraph"
      };
      this.isHierarchical = false;
      this.includeAdjacentInEvery = true;
    }
    *generateScopeCandidates(editor, position, direction) {
      if (direction === "forward") {
        for (let i = position.line; i < editor.document.lineCount; i++) {
          yield lineNumberToScope(editor, i);
        }
      } else {
        for (let i = position.line; i >= 0; i--) {
          yield lineNumberToScope(editor, i);
        }
      }
    }
  };
  function lineNumberToScope(editor, lineNumber) {
    const { range: range2 } = editor.document.lineAt(lineNumber);
    return {
      editor,
      domain: range2,
      getTargets: (isReversed) => [createLineTarget(editor, isReversed, range2)]
    };
  }
  function createLineTarget(editor, isReversed, range2) {
    return new LineTarget({
      editor,
      isReversed,
      contentRange: fitRangeToLineContent(editor, range2)
    });
  }
  function fitRangeToLineContent(editor, range2) {
    const startLine = editor.document.lineAt(range2.start);
    const endLine = editor.document.lineAt(range2.end);
    return new Range(
      startLine.lineNumber,
      startLine.firstNonWhitespaceCharacterIndex,
      endLine.lineNumber,
      endLine.lastNonWhitespaceCharacterIndex
    );
  }

  // packages/cursorless-engine/src/tokenizer/tokenizer.ts
  var import_lodash2 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/util/regex.ts
  function _rightAnchored2(regex) {
    const { source, flags } = regex;
    return new RegExp(`(${source})$`, flags.replace("m", ""));
  }
  function _leftAnchored2(regex) {
    const { source, flags } = regex;
    return new RegExp(`^(${source})`, flags.replace("m", ""));
  }
  function makeCache2(func) {
    const cache = /* @__PURE__ */ new Map();
    function wrapper(arg) {
      let cachedValue = cache.get(arg);
      if (cachedValue == null) {
        cachedValue = func(arg);
        cache.set(arg, cachedValue);
      }
      return cachedValue;
    }
    return wrapper;
  }
  var rightAnchored2 = makeCache2(_rightAnchored2);
  var leftAnchored2 = makeCache2(_leftAnchored2);
  function matchAll(text, regex, mapfn) {
    regex.lastIndex = 0;
    return Array.from(text.matchAll(regex), mapfn);
  }
  function testRegex(regex, text) {
    regex.lastIndex = 0;
    return regex.test(text);
  }
  function matchRegex(regex, text) {
    regex.lastIndex = 0;
    return text.match(regex);
  }
  function matchText(text, regex) {
    return matchAll(text, regex, (match) => ({
      index: match.index,
      text: match[0]
    }));
  }

  // packages/cursorless-engine/src/tokenizer/tokenizer.ts
  var REPEATABLE_SYMBOLS = [
    "-",
    "+",
    "*",
    "/",
    "=",
    "<",
    ">",
    "_",
    "#",
    ".",
    "|",
    "&",
    ":"
  ];
  var FIXED_TOKENS = [
    "!==",
    "!=",
    "+=",
    "-=",
    "*=",
    "/=",
    "%=",
    "<=",
    ">=",
    "=>",
    "->",
    "??",
    '"""',
    "```",
    "/*",
    "*/",
    "<!--",
    "-->"
  ];
  var IDENTIFIER_WORD_REGEXES = ["\\p{L}", "\\p{M}", "\\p{N}"];
  var SINGLE_SYMBOLS_REGEX = "[^\\s\\w]";
  var NUMBERS_REGEX = "(?<![.\\d])\\d+\\.\\d+(?![.\\d])";
  function generateMatcher(languageComponents) {
    const {
      fixedTokens,
      repeatableSymbols,
      identifierWordRegexes,
      identifierWordDelimiters,
      numbersRegex,
      singleSymbolsRegex
    } = languageComponents;
    const repeatableSymbolsRegex = repeatableSymbols.map(import_lodash2.escapeRegExp).map((s) => `${s}+`).join("|");
    const fixedTokensRegex = fixedTokens.map(import_lodash2.escapeRegExp).join("|");
    const identifierComponents = identifierWordRegexes.concat(
      identifierWordDelimiters.map(import_lodash2.escapeRegExp)
    );
    const identifiersRegex = `(${identifierComponents.join("|")})+`;
    const wordRegex = `(${identifierWordRegexes.join("|")})+`;
    const regex = [
      fixedTokensRegex,
      numbersRegex,
      identifiersRegex,
      repeatableSymbolsRegex,
      singleSymbolsRegex
    ].join("|");
    return {
      identifierMatcher: new RegExp(identifiersRegex, "gu"),
      wordMatcher: new RegExp(wordRegex, "gu"),
      tokenMatcher: new RegExp(regex, "gu")
    };
  }
  var matchers2 = /* @__PURE__ */ new Map();
  function getMatcher(languageId) {
    const wordSeparators = ide().configuration.getOwnConfiguration(
      "wordSeparators",
      {
        languageId
      }
    );
    const key = wordSeparators.join("\0");
    if (!matchers2.has(key)) {
      const components = {
        fixedTokens: FIXED_TOKENS,
        repeatableSymbols: REPEATABLE_SYMBOLS,
        identifierWordRegexes: IDENTIFIER_WORD_REGEXES,
        identifierWordDelimiters: wordSeparators,
        numbersRegex: NUMBERS_REGEX,
        singleSymbolsRegex: SINGLE_SYMBOLS_REGEX
      };
      matchers2.set(key, generateMatcher(components));
    }
    return matchers2.get(key);
  }

  // packages/cursorless-engine/src/util/getMatchesInRange.ts
  function generateMatchesInRange(regex, editor, range2, direction) {
    const offset = editor.document.offsetAt(range2.start);
    const text = editor.document.getText(range2);
    const matchToRange = (match) => new Range(
      editor.document.positionAt(offset + match.index),
      editor.document.positionAt(offset + match.index + match[0].length)
    );
    regex.lastIndex = 0;
    return direction === "forward" ? imap(text.matchAll(regex), matchToRange) : Array.from(text.matchAll(regex), matchToRange).reverse();
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/IdentifierScopeHandler.ts
  var IdentifierScopeHandler = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.scopeType = { type: "identifier" };
      this.iterationScopeType = { type: "line" };
      this.regex = getMatcher(this.languageId).identifierMatcher;
    }
    generateScopesInSearchScope(direction, { editor, domain }) {
      return imap(
        generateMatchesInRange(this.regex, editor, domain, direction),
        (range2) => ({
          editor,
          domain: range2,
          getTargets: (isReversed) => [
            new TokenTarget({
              editor,
              contentRange: range2,
              isReversed
            })
          ]
        })
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/isPreferredOverHelper.ts
  function isPreferredOverHelper(scopeA, scopeB, matchers3) {
    const textA = scopeA.editor.document.getText(scopeA.domain);
    const textB = scopeB.editor.document.getText(scopeB.domain);
    for (const matcher2 of matchers3) {
      const aMatchesRegex = testRegex(matcher2, textA);
      const bMatchesRegex = testRegex(matcher2, textB);
      if (aMatchesRegex && !bMatchesRegex) {
        return true;
      }
      if (bMatchesRegex && !aMatchesRegex) {
        return false;
      }
    }
    return void 0;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/CharacterScopeHandler.ts
  var SPLIT_REGEX = /\p{L}\p{M}*|[\p{N}\p{P}\p{S}\p{Z}\p{C}]/gu;
  var PREFERRED_SYMBOLS_REGEX = /[$]/g;
  var NONWHITESPACE_REGEX = /\p{L}\p{M}*|[\p{N}\p{P}\p{S}]/gu;
  var CharacterScopeHandler = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.scopeType = { type: "character" };
      this.iterationScopeType = { type: "token" };
    }
    get searchScopeType() {
      return { type: "line" };
    }
    generateScopesInSearchScope(direction, { editor, domain }) {
      return imap(
        generateMatchesInRange(SPLIT_REGEX, editor, domain, direction),
        (range2) => ({
          editor,
          domain: range2,
          getTargets: (isReversed) => [
            new PlainTarget({
              editor,
              contentRange: range2,
              isReversed,
              isToken: false
            })
          ]
        })
      );
    }
    isPreferredOver(scopeA, scopeB) {
      const { identifierMatcher } = getMatcher(this.languageId);
      return isPreferredOverHelper(scopeA, scopeB, [
        identifierMatcher,
        PREFERRED_SYMBOLS_REGEX,
        NONWHITESPACE_REGEX
      ]);
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/WordScopeHandler/WordTokenizer.ts
  var CAMEL_REGEX = /\p{Lu}?\p{Ll}+|\p{Lu}+(?!\p{Ll})|\p{N}+/gu;
  var WordTokenizer = class {
    constructor(languageId) {
      this.wordRegex = getMatcher(languageId).wordMatcher;
    }
    splitIdentifier(text) {
      const wordMatches = matchText(text, this.wordRegex);
      return wordMatches.length > 1 ? wordMatches : (
        // Secondly try split on camel case
        matchText(text, CAMEL_REGEX)
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/WordScopeHandler/WordScopeHandler.ts
  var WordScopeHandler = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.scopeType = { type: "word" };
      this.iterationScopeType = { type: "identifier" };
      this.wordTokenizer = new WordTokenizer(this.languageId);
    }
    getScopesInSearchScope({
      editor,
      domain
    }) {
      const { document: document2 } = editor;
      const offset = document2.offsetAt(domain.start);
      const matches = this.wordTokenizer.splitIdentifier(
        document2.getText(domain)
      );
      const contentRanges = matches.map(
        (match) => new Range(
          document2.positionAt(offset + match.index),
          document2.positionAt(offset + match.index + match.text.length)
        )
      );
      return contentRanges.map((range2, i) => ({
        editor,
        domain: range2,
        getTargets: (isReversed) => {
          const previousContentRange = i > 0 ? contentRanges[i - 1] : null;
          const nextContentRange = i + 1 < contentRanges.length ? contentRanges[i + 1] : null;
          return [
            constructTarget(
              isReversed,
              editor,
              previousContentRange,
              range2,
              nextContentRange
            )
          ];
        }
      }));
    }
    generateScopesInSearchScope(direction, searchScope) {
      const scopes = this.getScopesInSearchScope(searchScope);
      if (direction === "backward") {
        scopes.reverse();
      }
      return scopes;
    }
  };
  function constructTarget(isReversed, editor, previousContentRange, contentRange, nextContentRange) {
    const leadingDelimiterRange = previousContentRange != null && contentRange.start.isAfter(previousContentRange.end) ? new Range(previousContentRange.end, contentRange.start) : void 0;
    const trailingDelimiterRange = nextContentRange != null && nextContentRange.start.isAfter(contentRange.end) ? new Range(contentRange.end, nextContentRange.start) : void 0;
    const isInDelimitedList = leadingDelimiterRange != null || trailingDelimiterRange != null;
    const insertionDelimiter = isInDelimitedList ? editor.document.getText(
      leadingDelimiterRange ?? trailingDelimiterRange
    ) : "";
    return new SubTokenWordTarget({
      editor,
      isReversed,
      contentRange,
      insertionDelimiter,
      leadingDelimiterRange,
      trailingDelimiterRange
    });
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/TokenScopeHandler.ts
  var PREFERRED_SYMBOLS_REGEX2 = /[$]/g;
  var TokenScopeHandler = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.scopeType = { type: "token" };
      this.iterationScopeType = { type: "line" };
      this.regex = getMatcher(this.languageId).tokenMatcher;
    }
    generateScopesInSearchScope(direction, { editor, domain }) {
      return imap(
        generateMatchesInRange(this.regex, editor, domain, direction),
        (range2) => ({
          editor,
          domain: range2,
          getTargets: (isReversed) => [
            new TokenTarget({
              editor,
              contentRange: range2,
              isReversed
            })
          ]
        })
      );
    }
    isPreferredOver(scopeA, scopeB) {
      const { identifierMatcher } = getMatcher(this.languageId);
      return isPreferredOverHelper(scopeA, scopeB, [
        identifierMatcher,
        PREFERRED_SYMBOLS_REGEX2
      ]);
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/DocumentScopeHandler.ts
  var DocumentScopeHandler = class extends BaseScopeHandler {
    constructor(_scopeType, _languageId) {
      super();
      this.scopeType = { type: "document" };
      this.iterationScopeType = { type: "document" };
      this.isHierarchical = false;
    }
    *generateScopeCandidates(editor, _position, _direction) {
      const contentRange = editor.document.range;
      yield {
        editor,
        domain: contentRange,
        getTargets: (isReversed) => [
          new DocumentTarget({
            editor,
            isReversed,
            contentRange
          })
        ]
      };
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/TreeSitterScopeHandler/BaseTreeSitterScopeHandler.ts
  var import_lodash3 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/IteratorInfo.ts
  function getInitialIteratorInfos(iterators) {
    return iterators.flatMap((iterator) => {
      const { value, done } = iterator.next();
      return done ? [] : [
        {
          iterator,
          value
        }
      ];
    });
  }
  function advanceIteratorsUntil(iteratorInfos, criterion) {
    return iteratorInfos.flatMap((iteratorInfo) => {
      const { iterator } = iteratorInfo;
      let { value } = iteratorInfo;
      let done = false;
      while (!criterion(value) && !done) {
        ({ value, done } = iterator.next());
      }
      if (done) {
        return [];
      }
      return [{ iterator, value }];
    });
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/OneOfScopeHandler.ts
  var OneOfScopeHandler = class _OneOfScopeHandler extends BaseScopeHandler {
    constructor(scopeType, scopeHandlers, getIterationScopeType) {
      super();
      this.scopeType = scopeType;
      this.scopeHandlers = scopeHandlers;
      this.getIterationScopeType = getIterationScopeType;
      this.isHierarchical = true;
    }
    static create(scopeHandlerFactory2, scopeType, languageId) {
      const scopeHandlers = scopeType.scopeTypes.map(
        (scopeType2) => {
          const handler = scopeHandlerFactory2.create(scopeType2, languageId);
          if (handler == null) {
            throw new Error(`No available scope handler for '${scopeType2.type}'`);
          }
          return handler;
        }
      );
      const iterationScopeType = () => ({
        type: "custom",
        scopeHandler: new _OneOfScopeHandler(
          void 0,
          scopeHandlers.map(
            (scopeHandler) => scopeHandlerFactory2.create(
              scopeHandler.iterationScopeType,
              languageId
            )
          ),
          () => {
            throw new Error("Not implemented");
          }
        )
      });
      return new _OneOfScopeHandler(scopeType, scopeHandlers, iterationScopeType);
    }
    get iterationScopeType() {
      return this.getIterationScopeType();
    }
    *generateScopeCandidates(editor, position, direction, hints) {
      const iterators = this.scopeHandlers.map(
        (scopeHandler) => scopeHandler.generateScopes(editor, position, direction, hints)[Symbol.iterator]()
      );
      let iteratorInfos = getInitialIteratorInfos(iterators);
      while (iteratorInfos.length > 0) {
        iteratorInfos.sort(
          (a, b) => compareTargetScopes(direction, position, a.value, b.value)
        );
        const currentScope = iteratorInfos[0].value;
        yield currentScope;
        iteratorInfos = advanceIteratorsUntil(
          iteratorInfos,
          (scope) => compareTargetScopes(direction, position, currentScope, scope) < 0
        );
      }
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/ParagraphScopeHandler.ts
  var ParagraphScopeHandler = class extends BaseScopeHandler {
    constructor(_scopeType, _languageId) {
      super();
      this.scopeType = { type: "paragraph" };
      this.iterationScopeType = { type: "document" };
      this.isHierarchical = false;
    }
    *generateScopeCandidates(editor, position, direction) {
      const { document: document2 } = editor;
      const offset = direction === "forward" ? 1 : -1;
      const stop = direction === "forward" ? document2.lineCount : -1;
      let startLine = getStartLine(document2, position, direction);
      let previousLine = editor.document.lineAt(position);
      for (let i = position.line + offset; i !== stop; i += offset) {
        const currentLine = editor.document.lineAt(i);
        if (currentLine.isEmptyOrWhitespace) {
          if (startLine != null) {
            yield createScope(editor, startLine.range.union(previousLine.range));
            startLine = void 0;
          }
        } else if (startLine == null) {
          startLine = currentLine;
        }
        previousLine = currentLine;
      }
      if (startLine != null) {
        yield createScope(editor, startLine.range.union(previousLine.range));
      }
    }
  };
  function getStartLine(document2, position, direction) {
    const offset = direction === "forward" ? -1 : 1;
    const stop = direction === "forward" ? -1 : document2.lineCount;
    let startLine = document2.lineAt(position);
    if (startLine.isEmptyOrWhitespace) {
      return void 0;
    }
    for (let i = position.line + offset; i !== stop; i += offset) {
      const line = document2.lineAt(i);
      if (line.isEmptyOrWhitespace) {
        break;
      }
      startLine = line;
    }
    return startLine;
  }
  function createScope(editor, domain) {
    return {
      editor,
      domain,
      getTargets: (isReversed) => [
        new ParagraphTarget({
          editor,
          isReversed,
          contentRange: fitRangeToLineContent(editor, domain)
        })
      ]
    };
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/SentenceScopeHandler/SentenceSegmenter.ts
  var sbd = __toESM(require_tokenizer(), 1);
  var leadingOffsetRegex = /\S*\p{L}/u;
  var skipPartRegex = /(\r?\n[^\p{L}]*\r?\n)|(?<=[.!?])(\s*\r?\n)/gu;
  var options = {
    ["newline_boundaries"]: false,
    ["preserve_whitespace"]: true
  };
  var SentenceSegmenter = class {
    *segment(text) {
      const sentences2 = sbd.sentences(text, options);
      let index = 0;
      for (const sentence of sentences2) {
        const parts = sentence.split(skipPartRegex).filter((p) => p != null);
        for (const part of parts) {
          if (!skipPart(part)) {
            const segment = createSegment(part, index);
            if (segment != null) {
              yield segment;
            }
          }
          index += part.length;
        }
      }
    }
  };
  function createSegment(sentence, index) {
    const leadingOffsetMatch = matchRegex(leadingOffsetRegex, sentence);
    if (leadingOffsetMatch == null) {
      return void 0;
    }
    const leadingOffset = leadingOffsetMatch.index;
    if (leadingOffset !== 0) {
      index += leadingOffset;
      sentence = sentence.slice(leadingOffset);
    }
    return {
      text: sentence.trimEnd(),
      index
    };
  }
  function skipPart(text) {
    return testRegex(skipPartRegex, text);
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/SentenceScopeHandler/SentenceScopeHandler.ts
  var SentenceScopeHandler = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.scopeType = { type: "sentence" };
      this.iterationScopeType = { type: "paragraph" };
      this.segmenter = new SentenceSegmenter();
    }
    generateScopesInSearchScope(direction, { editor, domain }) {
      const offset = editor.document.offsetAt(domain.start);
      const text = editor.document.getText(domain);
      const sentenceToScope = (sentence) => {
        const contentRange = new Range(
          editor.document.positionAt(offset + sentence.index),
          editor.document.positionAt(
            offset + sentence.index + sentence.text.length
          )
        );
        return {
          editor,
          domain: contentRange,
          getTargets: (isReversed) => [
            new TokenTarget({
              editor,
              contentRange,
              isReversed
            })
          ]
        };
      };
      const sentences2 = this.segmenter.segment(text);
      return direction === "forward" ? imap(sentences2, sentenceToScope) : Array.from(sentences2, sentenceToScope).reverse();
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/RegexScopeHandler.ts
  var import_lodash4 = __toESM(require_lodash(), 1);
  var RegexStageBase = class extends NestedScopeHandler {
    constructor() {
      super(...arguments);
      this.iterationScopeType = { type: "line" };
    }
    generateScopesInSearchScope(direction, { editor, domain }) {
      return imap(
        generateMatchesInRange(this.regex, editor, domain, direction),
        (range2) => ({
          editor,
          domain: range2,
          getTargets: (isReversed) => [
            new TokenTarget({
              editor,
              contentRange: range2,
              isReversed
            })
          ]
        })
      );
    }
  };
  var NonWhitespaceSequenceScopeHandler = class extends RegexStageBase {
    constructor() {
      super(...arguments);
      this.regex = /\S+/g;
    }
  };
  var UrlScopeHandler = class extends RegexStageBase {
    constructor(scopeHandlerFactory2, scopeType, languageId) {
      super(scopeHandlerFactory2, scopeType, languageId);
      this.scopeType = scopeType;
      // taken from https://regexr.com/3e6m0
      this.regex = /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&//=]*)/g;
    }
  };
  var CustomRegexScopeHandler = class extends RegexStageBase {
    constructor(scopeHandlerFactory2, scopeType, languageId) {
      super(scopeHandlerFactory2, scopeType, languageId);
      this.scopeType = scopeType;
    }
    get regex() {
      return new RegExp(this.scopeType.regex, "gu");
    }
  };
  var GlyphScopeHandler = class extends RegexStageBase {
    constructor(scopeHandlerFactory2, scopeType, languageId) {
      super(scopeHandlerFactory2, scopeType, languageId);
      this.scopeType = scopeType;
    }
    get regex() {
      return new RegExp((0, import_lodash4.escapeRegExp)(this.scopeType.character), "gui");
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeHandlers/ScopeHandlerFactoryImpl.ts
  var ScopeHandlerFactoryImpl = class {
    constructor(languageDefinitions2) {
      this.languageDefinitions = languageDefinitions2;
      this.create = this.create.bind(this);
    }
    create(scopeType, languageId) {
      switch (scopeType.type) {
        case "character":
          return new CharacterScopeHandler(this, scopeType, languageId);
        case "word":
          return new WordScopeHandler(this, scopeType, languageId);
        case "token":
          return new TokenScopeHandler(this, scopeType, languageId);
        case "identifier":
          return new IdentifierScopeHandler(this, scopeType, languageId);
        case "line":
          return new LineScopeHandler(scopeType, languageId);
        case "sentence":
          return new SentenceScopeHandler(this, scopeType, languageId);
        case "paragraph":
          return new ParagraphScopeHandler(scopeType, languageId);
        case "document":
          return new DocumentScopeHandler(scopeType, languageId);
        case "oneOf":
          return OneOfScopeHandler.create(this, scopeType, languageId);
        case "nonWhitespaceSequence":
          return new NonWhitespaceSequenceScopeHandler(
            this,
            scopeType,
            languageId
          );
        case "url":
          return new UrlScopeHandler(this, scopeType, languageId);
        case "customRegex":
          return new CustomRegexScopeHandler(this, scopeType, languageId);
        case "glyph":
          return new GlyphScopeHandler(this, scopeType, languageId);
        case "custom":
          return scopeType.scopeHandler;
        case "instance":
          throw Error("Unexpected scope type 'instance'");
        default:
          return this.languageDefinitions.get(languageId)?.getScopeHandler(scopeType);
      }
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/LineNumberStage.ts
  var LineNumberStage = class {
    constructor(mark) {
      this.mark = mark;
    }
    run() {
      const editor = ide().activeTextEditor;
      if (editor == null) {
        return [];
      }
      const lineNumber = getLineNumber(
        editor,
        this.mark.lineNumberType,
        this.mark.lineNumber
      );
      const contentRange = editor.document.lineAt(lineNumber).range;
      return [createLineTarget(editor, false, contentRange)];
    }
  };
  var getLineNumber = (editor, lineNumberType, lineNumber) => {
    switch (lineNumberType) {
      case "absolute":
        return lineNumber;
      case "relative":
        return editor.selections[0].active.line + lineNumber;
      case "modulo100": {
        const stepSize = 100;
        const startLine = editor.visibleRanges[0].start.line;
        const endLine = editor.visibleRanges[editor.visibleRanges.length - 1].end.line;
        const base = Math.floor(startLine / stepSize) * stepSize;
        const visibleLines = [];
        const invisibleLines = [];
        let currentLineNumber = base + lineNumber;
        while (currentLineNumber <= endLine) {
          if (currentLineNumber >= startLine) {
            const visible = editor.visibleRanges.find(
              (r) => currentLineNumber >= r.start.line && currentLineNumber <= r.end.line
            );
            if (visible) {
              visibleLines.push(currentLineNumber);
            } else {
              invisibleLines.push(currentLineNumber);
            }
          }
          currentLineNumber += stepSize;
        }
        if (visibleLines.length === 1) {
          return visibleLines[0];
        }
        if (visibleLines.length + invisibleLines.length > 1) {
          throw new Error("Multiple lines matching");
        }
        if (invisibleLines.length === 1) {
          return invisibleLines[0];
        }
        throw new Error("Line is not in viewport");
      }
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/NothingStage.ts
  var NothingStage = class {
    constructor(mark) {
      this.mark = mark;
    }
    run() {
      return [];
    }
  };

  // packages/cursorless-engine/src/processTargets/TargetPipelineRunner.ts
  var import_lodash5 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/util/typeUtils.ts
  function isSameType(a, b) {
    return Object.getPrototypeOf(a).constructor === Object.getPrototypeOf(b).constructor;
  }

  // packages/cursorless-engine/src/processTargets/createContinuousRangeTarget.ts
  function createContinuousRangeTarget(isReversed, startTarget, endTarget, includeStart, includeEnd) {
    if (includeStart && includeEnd && isSameType(startTarget, endTarget)) {
      const richTarget = startTarget.maybeCreateRichRangeTarget(
        isReversed,
        endTarget
      );
      if (richTarget != null) {
        return richTarget;
      }
    }
    if (startTarget.isLine && endTarget.isLine) {
      return new LineTarget({
        editor: startTarget.editor,
        isReversed,
        contentRange: createContinuousLineRange(
          startTarget,
          endTarget,
          includeStart,
          includeEnd
        )
      });
    }
    return new UntypedTarget({
      editor: startTarget.editor,
      isReversed,
      hasExplicitRange: true,
      contentRange: createContinuousRange(
        startTarget,
        endTarget,
        includeStart,
        includeEnd
      ),
      isToken: includeStart && includeEnd && startTarget.isToken && endTarget.isToken
    });
  }

  // packages/cursorless-engine/src/processTargets/marks/ImplicitStage.ts
  var ImplicitStage = class {
    run() {
      return getActiveSelections(ide()).map(
        (selection) => new ImplicitTarget({
          editor: selection.editor,
          isReversed: selection.selection.isReversed,
          contentRange: selection.selection
        })
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/ConditionalModifierStages.ts
  var ConditionalModifierBaseStage = class {
    constructor(modifierStageFactory2, nestedModifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.nestedModifier = nestedModifier;
      this.suppressErrors = false;
    }
    run(target) {
      if (this.shouldModify(target)) {
        try {
          return this.nestedStage.run(target).map((newTarget) => newTarget.withThatTarget(target));
        } catch (ex) {
          if (!this.suppressErrors) {
            throw ex;
          }
        }
      }
      return [target];
    }
    get nestedStage() {
      if (this.nestedStage_ == null) {
        this.nestedStage_ = this.modifierStageFactory.create(this.nestedModifier);
      }
      return this.nestedStage_;
    }
  };
  var ModifyIfUntypedStage = class extends ConditionalModifierBaseStage {
    constructor(modifierStageFactory2, modifier) {
      super(modifierStageFactory2, modifier.modifier);
    }
    shouldModify(target) {
      return !target.hasExplicitScopeType;
    }
  };
  var ContainingTokenIfUntypedEmptyStage = class extends ConditionalModifierBaseStage {
    constructor(modifierStageFactory2) {
      super(modifierStageFactory2, {
        type: "containingScope",
        scopeType: { type: "token" }
      });
      this.suppressErrors = true;
    }
    shouldModify(target) {
      return !target.hasExplicitScopeType && !target.hasExplicitRange && target.contentRange.isEmpty;
    }
  };

  // packages/cursorless-engine/src/processTargets/TargetPipelineRunner.ts
  var TargetPipelineRunner = class {
    constructor(modifierStageFactory2, markStageFactory) {
      this.modifierStageFactory = modifierStageFactory2;
      this.markStageFactory = markStageFactory;
    }
    /**
     * Converts the abstract target descriptions provided by the user to a
     * concrete representation usable by actions. Conceptually, the input will be
     * something like "the function call argument containing the cursor" and the
     * output will be something like "line 3, characters 5 through 10".
     * @param target The abstract target representations provided by the user
     * @param actionFinalStages Modifier stages contributed by the action that
     * should run at the end of the modifier pipeline
     * @returns A list of lists of typed selections, one list per input target.
     * Each typed selection includes the selection, as well the uri of the
     * document containing it, and potentially rich context information such as
     * how to remove the target
     */
    run(target, {
      actionFinalStages = [],
      noAutomaticTokenExpansion = false
    } = {}) {
      return new TargetPipeline(
        this.modifierStageFactory,
        this.markStageFactory,
        target,
        { actionFinalStages, noAutomaticTokenExpansion }
      ).run();
    }
  };
  var TargetPipeline = class {
    constructor(modifierStageFactory2, markStageFactory, target, opts) {
      this.modifierStageFactory = modifierStageFactory2;
      this.markStageFactory = markStageFactory;
      this.target = target;
      this.opts = opts;
    }
    /**
     * Converts the abstract target descriptions provided by the user to a concrete
     * representation usable by actions. Conceptually, the input will be something
     * like "the function call argument containing the cursor" and the output will be something
     * like "line 3, characters 5 through 10".
     * @param context Captures the environment needed to convert the abstract target
     *    description given by the user to a concrete representation usable by
     *    actions
     * @param targets The abstract target representations provided by the user
     * @returns A list of lists of typed selections, one list per input target. Each
     * typed selection includes the selection, as well the uri of the document
     * containing it, and potentially rich context information such as how to remove
     * the target
     */
    run() {
      return uniqTargets(this.processTarget(this.target));
    }
    processTarget(target) {
      switch (target.type) {
        case "list":
          return target.elements.flatMap(
            (element) => this.processTarget(element)
          );
        case "range":
          return this.processRangeTarget(target);
        case "primitive":
        case "implicit":
          return this.processPrimitiveTarget(target);
      }
    }
    processRangeTarget(targetDesc) {
      const anchorTargets = this.processPrimitiveTarget(targetDesc.anchor);
      const activeTargets = this.processPrimitiveTarget(targetDesc.active);
      return (0, import_lodash5.zip)(anchorTargets, activeTargets).flatMap(
        ([anchorTarget, activeTarget]) => {
          if (anchorTarget == null || activeTarget == null) {
            throw new Error(
              "AnchorTargets and activeTargets lengths don't match"
            );
          }
          switch (targetDesc.rangeType) {
            case "continuous":
              return this.processContinuousRangeTarget(
                anchorTarget,
                activeTarget,
                targetDesc
              );
            case "vertical":
              return targetsToVerticalTarget(
                anchorTarget,
                activeTarget,
                targetDesc.excludeAnchor,
                targetDesc.excludeActive
              );
          }
        }
      );
    }
    processContinuousRangeTarget(anchorTarget, activeTarget, { excludeAnchor, excludeActive, exclusionScopeType }) {
      if (exclusionScopeType == null) {
        return [
          targetsToContinuousTarget(
            anchorTarget,
            activeTarget,
            excludeAnchor,
            excludeActive
          )
        ];
      }
      const isReversed = calcIsReversed(anchorTarget, activeTarget);
      return [
        targetsToContinuousTarget(
          excludeAnchor ? getExcludedScope(
            this.modifierStageFactory,
            anchorTarget,
            exclusionScopeType,
            isReversed ? "backward" : "forward"
          ) : anchorTarget,
          excludeActive ? getExcludedScope(
            this.modifierStageFactory,
            activeTarget,
            exclusionScopeType,
            isReversed ? "forward" : "backward"
          ) : activeTarget,
          false,
          false
        )
      ];
    }
    /**
     * This function implements the modifier pipeline that is at the core of Cursorless target processing.
     * It proceeds as follows:
     *
     * 1. It begins by getting the output from the {@link markStage} (eg "air", "this", etc).
     * This output is a list of zero or more targets.
     * 2. It then constructs a pipeline from the modifiers on the {@link targetDescriptor}
     * 3. It then runs each pipeline stage in turn, feeding the first stage with
     * the list of targets output from the {@link markStage}.  For each pipeline
     * stage, it passes the targets from the previous stage to the pipeline stage
     * one by one.  For each target, the stage will output a list of zero or more output
     * targets.  It then concatenates all of these lists into the list of targets
     * that will be passed to the next pipeline stage.  This process is similar to
     * the way that [jq](https://stedolan.github.io/jq/) processes its inputs.
     *
     * @param targetDescriptor The description of the target, consisting of a mark
     * and zero or more modifiers
     * @returns The output of running the modifier pipeline on the output from the mark
     */
    processPrimitiveTarget(targetDescriptor) {
      let markStage;
      let targetModifierStages;
      if (targetDescriptor.type === "implicit") {
        markStage = new ImplicitStage();
        targetModifierStages = [];
      } else {
        markStage = this.markStageFactory.create(targetDescriptor.mark);
        targetModifierStages = getModifierStagesFromTargetModifiers(
          this.modifierStageFactory,
          targetDescriptor.modifiers
        );
      }
      const markOutputTargets = markStage.run();
      const modifierStages = [
        ...targetModifierStages,
        ...this.opts.actionFinalStages,
        // This performs auto-expansion to token when you say eg "take this" with an
        // empty selection
        ...this.opts.noAutomaticTokenExpansion ? [] : [new ContainingTokenIfUntypedEmptyStage(this.modifierStageFactory)]
      ];
      return processModifierStages(modifierStages, markOutputTargets);
    }
  };
  function getModifierStagesFromTargetModifiers(modifierStageFactory2, targetModifiers) {
    return targetModifiers.map(modifierStageFactory2.create).reverse();
  }
  function processModifierStages(modifierStages, targets) {
    modifierStages.forEach((stage) => {
      targets = targets.flatMap((target) => stage.run(target));
    });
    return targets;
  }
  function getExcludedScope(modifierStageFactory2, target, scopeType, direction) {
    return modifierStageFactory2.create({
      type: "relativeScope",
      scopeType,
      direction,
      length: 1,
      offset: 1
    }).run(target)[0];
  }
  function calcIsReversed(anchor, active) {
    if (anchor.contentRange.start.isAfter(active.contentRange.start)) {
      return true;
    }
    if (anchor.contentRange.start.isBefore(active.contentRange.start)) {
      return false;
    }
    return anchor.contentRange.end.isAfter(active.contentRange.end);
  }
  function uniqTargets(array) {
    return uniqWithHash(
      array,
      (a, b) => a.isEqual(b),
      (a) => a.contentRange.concise()
    );
  }
  function ensureSingleEditor(anchorTarget, activeTarget) {
    if (anchorTarget.editor !== activeTarget.editor) {
      throw new Error("Cannot form range between targets in different editors");
    }
  }
  function targetsToContinuousTarget(anchorTarget, activeTarget, excludeAnchor = false, excludeActive = false) {
    ensureSingleEditor(anchorTarget, activeTarget);
    const isReversed = calcIsReversed(anchorTarget, activeTarget);
    const startTarget = isReversed ? activeTarget : anchorTarget;
    const endTarget = isReversed ? anchorTarget : activeTarget;
    const excludeStart = isReversed ? excludeActive : excludeAnchor;
    const excludeEnd = isReversed ? excludeAnchor : excludeActive;
    return createContinuousRangeTarget(
      isReversed,
      startTarget,
      endTarget,
      !excludeStart,
      !excludeEnd
    );
  }
  function targetsToVerticalTarget(anchorTarget, activeTarget, excludeAnchor, excludeActive) {
    ensureSingleEditor(anchorTarget, activeTarget);
    const isReversed = calcIsReversed(anchorTarget, activeTarget);
    const delta = isReversed ? -1 : 1;
    const anchorPosition = isReversed ? anchorTarget.contentRange.start : anchorTarget.contentRange.end;
    const anchorLine = anchorPosition.line + (excludeAnchor ? delta : 0);
    const activePosition = isReversed ? activeTarget.contentRange.start : activeTarget.contentRange.end;
    const activeLine = activePosition.line - (excludeActive ? delta : 0);
    const results = [];
    for (let i = anchorLine; true; i += delta) {
      const contentRange = new Range(
        i,
        anchorTarget.contentRange.start.character,
        i,
        anchorTarget.contentRange.end.character
      );
      results.push(
        new PlainTarget({
          editor: anchorTarget.editor,
          isReversed: anchorTarget.isReversed,
          contentRange,
          insertionDelimiter: anchorTarget.insertionDelimiter
        })
      );
      if (i === activeLine) {
        return results;
      }
    }
  }

  // packages/cursorless-engine/src/processTargets/marks/RangeMarkStage.ts
  var RangeMarkStage = class {
    constructor(markStageFactory, mark) {
      this.markStageFactory = markStageFactory;
      this.mark = mark;
    }
    run() {
      const anchorStage = this.markStageFactory.create(this.mark.anchor);
      const activeStage = this.markStageFactory.create(this.mark.active);
      const anchorTargets = anchorStage.run();
      const activeTargets = activeStage.run();
      if (anchorTargets.length !== 1 || activeTargets.length !== 1) {
        throw new Error("Expected single anchor and active target");
      }
      return [
        targetsToContinuousTarget(
          anchorTargets[0],
          activeTargets[0],
          this.mark.excludeAnchor,
          this.mark.excludeActive
        )
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/StoredTargetStage.ts
  var StoredTargetStage = class {
    constructor(storedTargets2, key) {
      this.storedTargets = storedTargets2;
      this.key = key;
    }
    run() {
      const targets = this.storedTargets.get(this.key);
      if (targets == null || targets.length === 0) {
        throw Error(`No available ${this.key} marks`);
      }
      return targets;
    }
  };

  // packages/cursorless-engine/src/processTargets/marks/TargetMarkStage.ts
  var TargetMarkStage = class {
    constructor(targetPipelineRunner, mark) {
      this.targetPipelineRunner = targetPipelineRunner;
      this.mark = mark;
    }
    run() {
      return this.targetPipelineRunner.run(this.mark.target);
    }
  };

  // packages/cursorless-engine/src/processTargets/MarkStageFactoryImpl.ts
  var MarkStageFactoryImpl = class {
    constructor(readableHatMap, storedTargets2) {
      this.readableHatMap = readableHatMap;
      this.storedTargets = storedTargets2;
      this.create = this.create.bind(this);
    }
    setPipelineRunner(targetPipelineRunner) {
      this.targetPipelineRunner = targetPipelineRunner;
    }
    create(mark) {
      switch (mark.type) {
        case "cursor":
          return new CursorStage(mark);
        case "that":
        case "source":
        case "keyboard":
          return new StoredTargetStage(this.storedTargets, mark.type);
        case "decoratedSymbol":
          return new DecoratedSymbolStage(this.readableHatMap, mark);
        case "lineNumber":
          return new LineNumberStage(mark);
        case "range":
          return new RangeMarkStage(this, mark);
        case "nothing":
          return new NothingStage(mark);
        case "target":
          return new TargetMarkStage(this.targetPipelineRunner, mark);
        case "explicit":
          return new ExplicitMarkStage(mark);
      }
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/CascadingStage.ts
  var CascadingStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    get nestedStages() {
      if (this.nestedStages_ == null) {
        this.nestedStages_ = this.modifier.modifiers.map(
          this.modifierStageFactory.create
        );
      }
      return this.nestedStages_;
    }
    run(target) {
      for (const nestedStage of this.nestedStages) {
        try {
          return nestedStage.run(target);
        } catch (error) {
          continue;
        }
      }
      throw new Error("No modifier could be applied");
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/constructScopeRangeTarget.ts
  function constructScopeRangeTarget(isReversed, scope1, scope2) {
    if (scope1 === scope2) {
      return scope1.getTargets(isReversed);
    }
    const targets1 = scope1.getTargets(isReversed);
    const targets2 = scope2.getTargets(isReversed);
    if (targets1.length !== 1 || targets2.length !== 1) {
      throw Error("Scope range targets must be single-target");
    }
    const [target1] = targets1;
    const [target2] = targets2;
    const isScope2After = target2.contentRange.start.isAfterOrEqual(
      target1.contentRange.start
    );
    const [startTarget, endTarget] = isScope2After ? [target1, target2] : [target2, target1];
    return [
      createContinuousRangeTarget(isReversed, startTarget, endTarget, true, true)
    ];
  }

  // packages/cursorless-engine/src/processTargets/modifiers/getPreferredScopeTouchingPosition.ts
  function getPreferredScopeTouchingPosition(scopeHandler, editor, position, forceDirection) {
    const candidates = Array.from(
      scopeHandler.generateScopes(editor, position, "forward", {
        containment: "required",
        allowAdjacentScopes: true,
        skipAncestorScopes: true
      })
    );
    switch (candidates.length) {
      case 0:
        return void 0;
      case 1:
        return candidates[0];
      case 2: {
        const [backwardScope, forwardScope] = candidates;
        if (forceDirection === "forward") {
          return forwardScope;
        }
        if (forceDirection === "backward") {
          return backwardScope;
        }
        if (scopeHandler.isPreferredOver?.(backwardScope, forwardScope) ?? false) {
          return backwardScope;
        }
        return forwardScope;
      }
      default:
        throw new Error("Expected no more than 2 scope candidates");
    }
  }

  // packages/cursorless-engine/src/processTargets/modifiers/getContainingScopeTarget.ts
  function getContainingScopeTarget(target, scopeHandler, ancestorIndex = 0) {
    const {
      isReversed,
      editor,
      contentRange: { start, end }
    } = target;
    if (end.isEqual(start)) {
      let scope = getPreferredScopeTouchingPosition(scopeHandler, editor, start);
      if (scope == null) {
        return void 0;
      }
      if (ancestorIndex > 0) {
        scope = expandFromPosition(
          scopeHandler,
          editor,
          scope.domain.end,
          "forward",
          ancestorIndex,
          true
        );
      }
      if (scope == null) {
        return void 0;
      }
      return scope.getTargets(isReversed);
    }
    const startScope = expandFromPosition(
      scopeHandler,
      editor,
      start,
      "forward",
      ancestorIndex
    );
    if (startScope == null) {
      return void 0;
    }
    if (startScope.domain.contains(end)) {
      return startScope.getTargets(isReversed);
    }
    const endScope = expandFromPosition(
      scopeHandler,
      editor,
      end,
      "backward",
      ancestorIndex
    );
    if (endScope == null) {
      return void 0;
    }
    return constructScopeRangeTarget(isReversed, startScope, endScope);
  }
  function expandFromPosition(scopeHandler, editor, position, direction, ancestorIndex, allowAdjacentScopes = false) {
    let nextAncestorIndex = 0;
    for (const scope of scopeHandler.generateScopes(editor, position, direction, {
      containment: "required",
      allowAdjacentScopes
    })) {
      if (nextAncestorIndex === ancestorIndex) {
        return scope;
      }
      nextAncestorIndex += 1;
    }
    return void 0;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/ContainingScopeStage.ts
  var ContainingScopeStage = class {
    constructor(modifierStageFactory2, scopeHandlerFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.scopeHandlerFactory = scopeHandlerFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const { scopeType, ancestorIndex = 0 } = this.modifier;
      const scopeHandler = this.scopeHandlerFactory.create(
        scopeType,
        target.editor.document.languageId
      );
      if (scopeHandler == null) {
        return this.modifierStageFactory.getLegacyScopeStage(this.modifier).run(target);
      }
      const containingScope = getContainingScopeTarget(
        target,
        scopeHandler,
        ancestorIndex
      );
      if (containingScope == null) {
        if (scopeType.type === "collectionItem") {
          return this.modifierStageFactory.getLegacyScopeStage(this.modifier).run(target);
        }
        throw new NoContainingScopeError(this.modifier.scopeType.type);
      }
      return containingScope;
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/EveryScopeStage.ts
  var EveryScopeStage = class {
    constructor(modifierStageFactory2, scopeHandlerFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.scopeHandlerFactory = scopeHandlerFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const { scopeType } = this.modifier;
      const { editor, isReversed } = target;
      const scopeHandler = this.scopeHandlerFactory.create(
        scopeType,
        editor.document.languageId
      );
      if (scopeHandler == null) {
        return this.modifierStageFactory.getLegacyScopeStage(this.modifier).run(target);
      }
      let scopes;
      if (target.hasExplicitRange) {
        scopes = getScopesOverlappingRange(
          scopeHandler,
          editor,
          target.contentRange
        );
        if (scopes.length === 1 && scopes[0].domain.contains(target.contentRange)) {
          scopes = void 0;
        }
      }
      if (scopes == null) {
        try {
          scopes = this.getDefaultIterationRange(
            scopeHandler,
            this.scopeHandlerFactory,
            target
          ).flatMap(
            (iterationRange) => getScopesOverlappingRange(scopeHandler, editor, iterationRange)
          );
        } catch (error) {
          if (!(error instanceof NoContainingScopeError)) {
            throw error;
          }
          scopes = [];
        }
      }
      if (scopes.length === 0) {
        if (scopeType.type === "collectionItem") {
          return this.modifierStageFactory.getLegacyScopeStage(this.modifier).run(target);
        }
        throw new NoContainingScopeError(scopeType.type);
      }
      return scopes.flatMap((scope) => scope.getTargets(isReversed));
    }
    getDefaultIterationRange(scopeHandler, scopeHandlerFactory2, target) {
      const iterationScopeHandler = scopeHandlerFactory2.create(
        scopeHandler.iterationScopeType,
        target.editor.document.languageId
      );
      if (iterationScopeHandler == null) {
        throw Error("Could not find iteration scope handler");
      }
      const iterationScopeTarget = getContainingScopeTarget(
        target,
        iterationScopeHandler
      );
      if (iterationScopeTarget == null) {
        throw new NoContainingScopeError(
          `iteration scope for ${scopeHandler.scopeType.type}`
        );
      }
      return iterationScopeTarget.map((target2) => target2.contentRange);
    }
  };
  function getScopesOverlappingRange(scopeHandler, editor, { start, end }) {
    return Array.from(
      scopeHandler.generateScopes(editor, start, "forward", {
        distalPosition: end,
        skipAncestorScopes: true,
        allowAdjacentScopes: scopeHandler.includeAdjacentInEvery
      })
    );
  }

  // packages/cursorless-engine/src/processTargets/modifiers/FilterStages.ts
  var KeepContentFilterStage = class {
    constructor(modifier) {
      this.modifier = modifier;
    }
    run(target) {
      return target.contentText.trim() !== "" ? [target] : [];
    }
  };
  var KeepEmptyFilterStage = class {
    constructor(modifier) {
      this.modifier = modifier;
    }
    run(target) {
      return target.contentText.trim() === "" ? [target] : [];
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/HeadTailStage.ts
  var HeadTailStage = class {
    constructor(modifierStageFactory2, isReversed, modifiers) {
      this.modifierStageFactory = modifierStageFactory2;
      this.isReversed = isReversed;
      this.modifiers = modifiers;
    }
    run(target) {
      const modifiers = this.modifiers ?? [
        {
          type: "containingScope",
          scopeType: { type: "line" }
        }
      ];
      const modifierStages = getModifierStagesFromTargetModifiers(
        this.modifierStageFactory,
        modifiers
      );
      const modifiedTargets = processModifierStages(modifierStages, [target]);
      return modifiedTargets.map((modifiedTarget) => {
        const contentRange = this.constructContentRange(
          target.contentRange,
          modifiedTarget.contentRange
        );
        return new TokenTarget({
          editor: target.editor,
          isReversed: this.isReversed,
          contentRange
        });
      });
    }
  };
  var HeadStage = class extends HeadTailStage {
    constructor(modifierStageFactory2, modifier) {
      super(modifierStageFactory2, true, modifier.modifiers);
    }
    constructContentRange(originalRange, modifiedRange) {
      return new Range(modifiedRange.start, originalRange.end);
    }
  };
  var TailStage = class extends HeadTailStage {
    constructor(modifierStageFactory2, modifier) {
      super(modifierStageFactory2, false, modifier.modifiers);
    }
    constructContentRange(originalRange, modifiedRange) {
      return new Range(originalRange.start, modifiedRange.end);
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/InstanceStage.ts
  var import_lodash6 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/processTargets/modifiers/listUtils.ts
  var OutOfRangeError = class extends Error {
    constructor() {
      super("Scope index out of range");
      this.name = "OutOfRangeError";
    }
  };
  function sliceStrict(targets, startIndex, endIndex) {
    assertIndices(targets, startIndex, endIndex);
    return targets.slice(startIndex, endIndex + 1);
  }
  function assertIndices(targets, startIndex, endIndex) {
    if (startIndex < 0 || endIndex >= targets.length) {
      throw new OutOfRangeError();
    }
  }

  // packages/cursorless-engine/src/processTargets/modifiers/InstanceStage.ts
  var InstanceStage = class {
    constructor(modifierStageFactory2, storedTargets2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.storedTargets = storedTargets2;
      this.modifier = modifier;
    }
    run(inputTarget) {
      const target = new ContainingTokenIfUntypedEmptyStage(
        this.modifierStageFactory
      ).run(inputTarget)[0];
      switch (this.modifier.type) {
        case "everyScope":
          return this.handleEveryScope(target);
        case "ordinalScope":
          return this.handleOrdinalScope(target, this.modifier);
        case "relativeScope":
          return this.handleRelativeScope(target, this.modifier);
        default:
          throw Error(`${this.modifier.type} instance scope not supported`);
      }
    }
    handleEveryScope(target) {
      return Array.from(
        flatmap(
          this.getEveryRanges(target),
          ([editor, searchRange]) => this.getTargetIterable(target, editor, searchRange, "forward")
        )
      );
    }
    handleOrdinalScope(target, { start, length }) {
      return this.getEveryRanges(target).flatMap(
        ([editor, searchRange]) => takeFromOffset(
          this.getTargetIterable(
            target,
            editor,
            searchRange,
            start >= 0 ? "forward" : "backward"
          ),
          start >= 0 ? start : -(length + start),
          length
        )
      );
    }
    handleRelativeScope(target, { direction, offset, length }) {
      const referenceTargets = this.storedTargets.get("instanceReference") ?? [
        target
      ];
      return referenceTargets.flatMap((referenceTarget) => {
        const { editor } = referenceTarget;
        const iterationRange = direction === "forward" ? new Range(
          offset === 0 ? referenceTarget.contentRange.start : referenceTarget.contentRange.end,
          editor.document.range.end
        ) : new Range(
          editor.document.range.start,
          offset === 0 ? referenceTarget.contentRange.end : referenceTarget.contentRange.start
        );
        return takeFromOffset(
          this.getTargetIterable(target, editor, iterationRange, direction),
          offset === 0 ? 0 : offset - 1,
          length
        );
      });
    }
    getEveryRanges({
      editor: targetEditor
    }) {
      return this.storedTargets.get("instanceReference")?.map(({ editor, contentRange }) => [editor, contentRange]) ?? [[targetEditor, targetEditor.document.range]];
    }
    getTargetIterable(target, editor, searchRange, direction) {
      const iterable = imap(
        generateMatchesInRange(
          new RegExp((0, import_lodash6.escapeRegExp)(target.contentText), "g"),
          editor,
          searchRange,
          direction
        ),
        (range2) => new PlainTarget({
          contentRange: range2,
          editor,
          isReversed: false,
          isToken: false
        })
      );
      const filterScopeType = getFilterScopeType(target);
      if (filterScopeType != null) {
        const containingScopeModifier = this.modifierStageFactory.create({
          type: "containingScope",
          scopeType: filterScopeType
        });
        return ifilter(
          imap(iterable, (target2) => {
            try {
              const containingScope = containingScopeModifier.run(target2);
              if (containingScope.length === 1 && containingScope[0].contentRange.isRangeEqual(target2.contentRange)) {
                return containingScope[0];
              }
              return null;
            } catch (err) {
              return null;
            }
          }),
          (target2) => target2 != null
        );
      }
      return iterable;
    }
  };
  function getFilterScopeType(target) {
    if (target.isLine) {
      return { type: "line" };
    }
    if (target.isToken) {
      return { type: "token" };
    }
    if (target.isWord) {
      return { type: "word" };
    }
    return null;
  }
  function takeFromOffset(iterable, offset, count) {
    Array.from(itake(offset, iterable));
    const items = Array.from(itake(count, iterable));
    if (items.length < count) {
      throw new OutOfRangeError();
    }
    return items;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/commonContainingScopeIfUntypedModifiers.ts
  var containingSurroundingPairIfUntypedModifier = {
    type: "modifyIfUntyped",
    modifier: {
      type: "containingScope",
      scopeType: { type: "surroundingPair", delimiter: "any" }
    }
  };
  var containingTokenIfUntypedModifier = {
    type: "modifyIfUntyped",
    modifier: {
      type: "containingScope",
      scopeType: { type: "token" }
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/InteriorStage.ts
  var InteriorOnlyStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      return this.modifierStageFactory.create(containingSurroundingPairIfUntypedModifier).run(target).flatMap((target2) => target2.getInteriorStrict());
    }
  };
  var ExcludeInteriorStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      return this.modifierStageFactory.create(containingSurroundingPairIfUntypedModifier).run(target).flatMap((target2) => target2.getBoundaryStrict());
    }
  };

  // packages/cursorless-engine/src/util/nodeFinders.ts
  var nodeFinder = (isTargetNode) => {
    return (node) => {
      return isTargetNode(node) ? node : null;
    };
  };
  function leadingSiblingNodeFinder(nodeFinder2) {
    return (node) => {
      let currentNode = node;
      while (currentNode != null) {
        const returnNode = nodeFinder2(currentNode);
        if (returnNode != null) {
          return returnNode;
        }
        currentNode = currentNode.previousSibling;
      }
      return null;
    };
  }
  function chainedNodeFinder(...nodeFinders) {
    return (node) => {
      let currentNode = node;
      for (const nodeFinder2 of nodeFinders) {
        currentNode = nodeFinder2(currentNode);
        if (currentNode == null) {
          return null;
        }
      }
      return currentNode;
    };
  }
  function ancestorChainNodeFinder(nodeToReturn, ...nodeFinders) {
    return (node) => {
      let currentNode = node;
      const nodeList = [];
      const nodeFindersReversed = [...nodeFinders].reverse();
      for (const nodeFinder2 of nodeFindersReversed) {
        if (currentNode == null) {
          return null;
        }
        currentNode = nodeFinder2(currentNode);
        if (currentNode == null) {
          return null;
        }
        nodeList.push(currentNode);
        currentNode = currentNode.parent ?? null;
      }
      return nodeList.reverse()[nodeToReturn];
    };
  }
  var typedNodeFinder = (...typeNames) => {
    return nodeFinder((node) => typeNames.includes(node.type));
  };
  var toPosition = (point) => new Position(point.row, point.column);
  var argumentNodeFinder = (...parentTypes) => {
    const left = ["(", "{", "[", "<"];
    const right = [")", "}", "]", ">"];
    const delimiters = left.concat(right);
    const isType = (node, typeNames) => node != null && typeNames.includes(node.type);
    const isOk = (node) => node != null && !isType(node, delimiters);
    return (node, selection) => {
      let resultNode;
      const { start, end } = selection;
      if (isType(node.parent, parentTypes)) {
        if (isType(node, left)) {
          resultNode = node.nextNamedSibling;
        } else if (isType(node, right)) {
          resultNode = node.previousNamedSibling;
        } else if (node.type === ",") {
          resultNode = end.isBeforeOrEqual(toPosition(node.startPosition)) ? node.previousNamedSibling : node.nextNamedSibling;
        } else {
          resultNode = node;
        }
        return isOk(resultNode) ? resultNode : null;
      } else if (isType(node, parentTypes)) {
        const children = [...node.children];
        const childRight = children.find(
          ({ startPosition }) => toPosition(startPosition).isAfterOrEqual(end)
        ) ?? null;
        if (isOk(childRight)) {
          return childRight;
        }
        children.reverse();
        const childLeft = children.find(
          ({ endPosition }) => toPosition(endPosition).isBeforeOrEqual(start)
        ) ?? null;
        if (isOk(childLeft)) {
          return childLeft;
        }
      }
      return null;
    };
  };
  function patternFinder(...patterns) {
    const parsedPatterns = parsePatternStrings(patterns);
    return (node) => {
      for (const pattern of parsedPatterns) {
        const match = tryPatternMatch(node, pattern);
        if (match != null) {
          return match;
        }
      }
      return null;
    };
  }
  function parsePatternStrings(patternStrings) {
    return patternStrings.map(
      (patternString) => patternString.split(".").map((pattern) => new Pattern(pattern))
    );
  }
  function tryPatternMatch(node, patterns) {
    let result = searchNodeAscending(node, patterns);
    if (!result && patterns.length > 1) {
      result = searchNodeDescending(node, patterns);
    }
    let resultNode = null;
    let resultPattern;
    if (result != null) {
      [resultNode, resultPattern] = result;
    }
    if (resultNode != null && resultPattern != null && resultPattern.fields != null) {
      resultPattern.fields.forEach((field) => {
        resultNode = (field.isIndex ? resultNode?.namedChild(field.value) : resultNode?.childForFieldName(field.value)) ?? null;
      });
    }
    return resultNode;
  }
  function searchNodeAscending(node, patterns) {
    let result = null;
    let currentNode = node;
    for (let i = patterns.length - 1; i > -1; --i) {
      const pattern = patterns[i];
      if (currentNode == null || !pattern.typeEquals(currentNode)) {
        if (pattern.isOptional) {
          continue;
        }
        return null;
      }
      if (!result || !result[1].isImportant) {
        result = [currentNode, pattern];
      }
      currentNode = currentNode.parent;
    }
    return result;
  }
  function searchNodeDescending(node, patterns) {
    let result = null;
    let currentNode = node;
    for (let i = 0; i < patterns.length; ++i) {
      const pattern = patterns[i];
      if (currentNode == null || !pattern.typeEquals(currentNode)) {
        if (pattern.isOptional) {
          continue;
        }
        return null;
      }
      if (!result || pattern.isImportant) {
        result = [currentNode, pattern];
      }
      if (i + 1 < patterns.length) {
        const children = currentNode.namedChildren.filter(
          (node2) => patterns[i + 1].typeEquals(node2)
        );
        currentNode = children.length === 1 ? children[0] : null;
      }
    }
    return result;
  }
  var Pattern = class {
    constructor(pattern) {
      this.anyType = false;
      this.notType = false;
      this.type = pattern.match(/^[\w*~]+/)[0];
      if (this.type === "*") {
        this.anyType = true;
      } else if (this.type.startsWith("~")) {
        this.type = this.type.slice(1);
        this.notType = true;
      }
      this.isImportant = pattern.indexOf("!") > -1;
      this.isOptional = pattern.indexOf("?") > -1;
      this.fields = [...pattern.matchAll(/(?<=\[).+?(?=\])/g)].map((m) => m[0]).map((field) => {
        if (/\d+/.test(field)) {
          return {
            isIndex: true,
            value: Number(field)
          };
        }
        return {
          isIndex: false,
          value: field
        };
      });
    }
    typeEquals(node) {
      if (this.anyType) {
        return true;
      }
      if (this.notType) {
        return this.type !== node.type;
      }
      return this.type === node.type;
    }
  };

  // packages/cursorless-engine/src/util/nodeSelectors.ts
  var import_lodash7 = __toESM(require_lodash(), 1);
  function makeRangeFromPositions(startPosition, endPosition) {
    return new Range(
      startPosition.row,
      startPosition.column,
      endPosition.row,
      endPosition.column
    );
  }
  function positionFromPoint(point) {
    return new Position(point.row, point.column);
  }
  function getNodeRange(node) {
    return new Range(
      node.startPosition.row,
      node.startPosition.column,
      node.endPosition.row,
      node.endPosition.column
    );
  }
  function makeNodePairSelection(anchor, active) {
    return new Selection(
      anchor.startPosition.row,
      anchor.startPosition.column,
      active.endPosition.row,
      active.endPosition.column
    );
  }
  function getNodeInternalRange(node) {
    const children = node.children;
    return makeRangeFromPositions(
      children[0].endPosition,
      children[children.length - 1].startPosition
    );
  }
  function simpleSelectionExtractor(editor, node) {
    return {
      selection: new Selection(
        new Position(node.startPosition.row, node.startPosition.column),
        new Position(node.endPosition.row, node.endPosition.column)
      ),
      context: {}
    };
  }
  function extendUntilNextMatchingSiblingOrLast(editor, node, nodeFinder2) {
    const endNode = getNextMatchingSiblingNodeOrLast(node, nodeFinder2);
    return pairSelectionExtractor(editor, node, endNode);
  }
  function getNextMatchingSiblingNodeOrLast(node, nodeFinder2) {
    let currentNode = node;
    let nextNode = node.nextSibling;
    while (nextNode != null && nodeFinder2(nextNode) == null) {
      currentNode = nextNode;
      nextNode = nextNode.nextSibling;
    }
    return currentNode;
  }
  function pairSelectionExtractor(editor, node1, node2) {
    const isForward = node1.startIndex < node2.startIndex;
    const start = isForward ? node1 : node2;
    const end = isForward ? node2 : node1;
    return {
      selection: new Selection(
        new Position(start.startPosition.row, start.startPosition.column),
        new Position(end.endPosition.row, end.endPosition.column)
      ),
      context: {}
    };
  }
  function argumentSelectionExtractor() {
    return delimitedSelector(
      (node) => node.type === "," || node.type === "(" || node.type === ")" || node.type === "[" || node.type === "]" || node.type === ">" || node.type === "<" || node.type === "}" || node.type === "{",
      ", "
    );
  }
  function unwrapSelectionExtractor(editor, node) {
    let startIndex = node.startIndex;
    let endIndex = node.endIndex;
    if (node.text.startsWith("(") && node.text.endsWith(")")) {
      startIndex += 1;
      endIndex -= 1;
    } else if (node.text.endsWith(";")) {
      endIndex -= 1;
    }
    return {
      selection: new Selection(
        editor.document.positionAt(startIndex),
        editor.document.positionAt(endIndex)
      ),
      context: {}
    };
  }
  function selectWithLeadingDelimiter(...delimiters) {
    return function(editor, node) {
      const firstSibling = node.previousSibling;
      const secondSibling = firstSibling?.previousSibling;
      let leadingDelimiterRange;
      if (firstSibling) {
        if (delimiters.includes(firstSibling.type)) {
          if (secondSibling) {
            leadingDelimiterRange = makeRangeFromPositions(
              secondSibling.endPosition,
              node.startPosition
            );
          } else {
            leadingDelimiterRange = makeRangeFromPositions(
              firstSibling.startPosition,
              node.startPosition
            );
          }
        } else {
          leadingDelimiterRange = makeRangeFromPositions(
            firstSibling.endPosition,
            node.startPosition
          );
        }
      }
      return {
        ...simpleSelectionExtractor(editor, node),
        context: {
          leadingDelimiterRange
        }
      };
    };
  }
  function childRangeSelector(typesToExclude = [], typesToInclude = [], { includeUnnamedChildren = false } = {}) {
    return function(editor, node) {
      if (typesToExclude.length > 0 && typesToInclude.length > 0) {
        throw new Error("Cannot have both exclusions and inclusions.");
      }
      let nodes = includeUnnamedChildren ? node.children : node.namedChildren;
      const exclusionSet = new Set(typesToExclude);
      const inclusionSet = new Set(typesToInclude);
      nodes = nodes.filter((child) => {
        if (exclusionSet.size > 0) {
          return !exclusionSet.has(child.type);
        }
        if (inclusionSet.size > 0) {
          return inclusionSet.has(child.type);
        }
        return true;
      });
      return pairSelectionExtractor(editor, nodes[0], nodes[nodes.length - 1]);
    };
  }
  function selectWithTrailingDelimiter(...delimiters) {
    return function(editor, node) {
      const firstSibling = node.nextSibling;
      const secondSibling = firstSibling?.nextSibling;
      let trailingDelimiterRange;
      if (firstSibling) {
        if (delimiters.includes(firstSibling.type)) {
          if (secondSibling) {
            trailingDelimiterRange = makeRangeFromPositions(
              node.endPosition,
              secondSibling.startPosition
            );
          } else {
            trailingDelimiterRange = makeRangeFromPositions(
              node.endPosition,
              firstSibling.endPosition
            );
          }
        } else {
          trailingDelimiterRange = makeRangeFromPositions(
            node.endPosition,
            firstSibling.startPosition
          );
        }
      }
      return {
        ...simpleSelectionExtractor(editor, node),
        context: {
          trailingDelimiterRange
        }
      };
    };
  }
  function getNextNonDelimiterNode(startNode, isDelimiterNode) {
    let node = startNode.nextSibling;
    while (node != null) {
      if (!isDelimiterNode(node)) {
        return node;
      }
      node = node.nextSibling;
    }
    return node;
  }
  function getPreviousNonDelimiterNode(startNode, isDelimiterNode) {
    let node = startNode.previousSibling;
    while (node != null) {
      if (!isDelimiterNode(node)) {
        return node;
      }
      node = node.previousSibling;
    }
    return node;
  }
  function delimitedSelector(isDelimiterNode, defaultDelimiter, getStartNode = import_lodash7.identity, getEndNode = import_lodash7.identity) {
    return (editor, node) => {
      let leadingDelimiterRange;
      let trailingDelimiterRange;
      const startNode = getStartNode(node);
      const endNode = getEndNode(node);
      const previousNonDelimiterNode = getPreviousNonDelimiterNode(
        startNode,
        isDelimiterNode
      );
      const nextNonDelimiterNode = getNextNonDelimiterNode(
        endNode,
        isDelimiterNode
      );
      if (previousNonDelimiterNode != null) {
        leadingDelimiterRange = makeRangeFromPositions(
          previousNonDelimiterNode.endPosition,
          startNode.startPosition
        );
      }
      if (nextNonDelimiterNode != null) {
        trailingDelimiterRange = makeRangeFromPositions(
          endNode.endPosition,
          nextNonDelimiterNode.startPosition
        );
      }
      const containingListDelimiter = getInsertionDelimiter2(
        editor,
        leadingDelimiterRange,
        trailingDelimiterRange,
        defaultDelimiter
      );
      return {
        selection: new Selection(
          new Position(
            startNode.startPosition.row,
            startNode.startPosition.column
          ),
          new Position(endNode.endPosition.row, endNode.endPosition.column)
        ),
        context: {
          containingListDelimiter,
          leadingDelimiterRange,
          trailingDelimiterRange
        }
      };
    };
  }
  function getInsertionDelimiter2(editor, leadingDelimiterRange, trailingDelimiterRange, defaultDelimiterInsertion) {
    const { document: document2 } = editor;
    const delimiters = [
      trailingDelimiterRange != null ? document2.getText(trailingDelimiterRange) : defaultDelimiterInsertion,
      leadingDelimiterRange != null ? document2.getText(leadingDelimiterRange) : defaultDelimiterInsertion
    ];
    return (0, import_lodash7.maxBy)(delimiters, "length");
  }

  // packages/cursorless-engine/src/util/object.ts
  function unsafeKeys(o) {
    return Object.keys(o);
  }

  // packages/cursorless-engine/src/util/nodeMatchers.ts
  function matcher(finder, selector = simpleSelectionExtractor) {
    return function(selection, node) {
      const targetNode = finder(node, selection.selection);
      return targetNode != null ? [
        {
          node: targetNode,
          selection: selector(selection.editor, targetNode)
        }
      ] : null;
    };
  }
  function chainedMatcher(finders, selector = simpleSelectionExtractor) {
    const nodeFinder2 = chainedNodeFinder(...finders);
    return function(selection, initialNode) {
      const returnNode = nodeFinder2(initialNode);
      if (returnNode == null) {
        return null;
      }
      return [
        {
          node: returnNode,
          selection: selector(selection.editor, returnNode)
        }
      ];
    };
  }
  function ancestorChainNodeMatcher(nodeFinders, nodeToReturn = 0, selector = simpleSelectionExtractor) {
    return matcher(
      ancestorChainNodeFinder(nodeToReturn, ...nodeFinders),
      selector
    );
  }
  function typeMatcher(...typeNames) {
    return matcher(typedNodeFinder(...typeNames));
  }
  function patternMatcher(...patterns) {
    return matcher(patternFinder(...patterns));
  }
  function argumentMatcher(...parentTypes) {
    return matcher(
      argumentNodeFinder(...parentTypes),
      argumentSelectionExtractor()
    );
  }
  function conditionMatcher(...patterns) {
    return matcher(patternFinder(...patterns), unwrapSelectionExtractor);
  }
  function leadingMatcher(patterns, delimiters = []) {
    return matcher(
      patternFinder(...patterns),
      selectWithLeadingDelimiter(...delimiters)
    );
  }
  function trailingMatcher(patterns, delimiters = []) {
    return matcher(
      patternFinder(...patterns),
      selectWithTrailingDelimiter(...delimiters)
    );
  }
  function cascadingMatcher(...matchers3) {
    return (selection, node) => {
      for (const matcher2 of matchers3) {
        const match = matcher2(selection, node);
        if (match != null) {
          return match;
        }
      }
      return null;
    };
  }
  var notSupported = (_selection, _node) => {
    throw new Error("Node type not supported");
  };
  function createPatternMatchers(nodeMatchers14) {
    return Object.freeze(
      Object.fromEntries(
        unsafeKeys(nodeMatchers14).map((scopeType) => {
          const matcher2 = nodeMatchers14[scopeType];
          if (Array.isArray(matcher2)) {
            return [scopeType, patternMatcher(...matcher2)];
          } else if (typeof matcher2 === "string") {
            return [scopeType, patternMatcher(matcher2)];
          } else {
            return [scopeType, matcher2];
          }
        })
      )
    );
  }

  // packages/cursorless-engine/src/languages/clojure.ts
  var import_lodash8 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/util/treeSitterUtils.ts
  function getChildNodesForFieldName(node, fieldName) {
    const treeCursor = node.walk();
    treeCursor.gotoFirstChild();
    const ret = [];
    let hasNext = true;
    while (hasNext) {
      if (treeCursor.currentFieldName() === fieldName) {
        ret.push(treeCursor.currentNode());
      }
      hasNext = treeCursor.gotoNextSibling();
    }
    return ret;
  }
  function getAncestors(node, includeNode = true) {
    const ancestors = includeNode ? [node] : [];
    for (let currentNode = node.parent; currentNode != null; currentNode = currentNode.parent) {
      ancestors.push(currentNode);
    }
    return ancestors;
  }
  function isContainedInErrorNode(node) {
    return getAncestors(node).some((ancestor) => ancestor.type === "ERROR");
  }

  // packages/cursorless-engine/src/languages/clojure.ts
  function parityNodeFinder(parentFinder, parity) {
    return indexNodeFinder(
      parentFinder,
      (nodeIndex) => Math.floor(nodeIndex / 2) * 2 + parity
    );
  }
  function mapParityNodeFinder(parity) {
    return parityNodeFinder(patternFinder("map_lit"), parity);
  }
  function indexNodeFinder(parentFinder, indexTransform) {
    return (node) => {
      const parent = node.parent;
      if (parent == null || parentFinder(parent) == null) {
        return null;
      }
      const valueNodes = getValueNodes(parent);
      const nodeIndex = valueNodes.findIndex(({ id }) => id === node.id);
      if (nodeIndex === -1) {
        return null;
      }
      const desiredIndex = indexTransform(nodeIndex);
      if (desiredIndex === -1) {
        return null;
      }
      return valueNodes[desiredIndex];
    };
  }
  function itemFinder() {
    return indexNodeFinder(
      (node) => node,
      (nodeIndex) => nodeIndex
    );
  }
  var getValueNodes = (node) => getChildNodesForFieldName(node, "value");
  var functionCallPattern = "~quoting_lit.list_lit!";
  var functionCallFinder = patternFinder(functionCallPattern);
  function functionNameBasedFinder(...names2) {
    return (node) => {
      const functionCallNode = functionCallFinder(node);
      if (functionCallNode == null) {
        return null;
      }
      const functionNode = getValueNodes(functionCallNode)[0];
      return names2.includes(functionNode?.text) ? functionCallNode : null;
    };
  }
  function functionNameBasedMatcher(...names2) {
    return matcher(functionNameBasedFinder(...names2));
  }
  var functionFinder = functionNameBasedFinder("defn", "defmacro");
  var functionNameMatcher = chainedMatcher([
    functionFinder,
    (functionNode) => getValueNodes(functionNode)[1]
  ]);
  var ifStatementFinder = functionNameBasedFinder(
    "if",
    "if-let",
    "when",
    "when-let"
  );
  var ifStatementMatcher = matcher(ifStatementFinder);
  var nodeMatchers = {
    comment: "comment",
    map: "map_lit",
    collectionKey: matcher(mapParityNodeFinder(0)),
    collectionItem: cascadingMatcher(
      // Treat each key value pair as a single item if we're in a map
      matcher(
        mapParityNodeFinder(0),
        delimitedSelector(
          (node) => node.type === "{" || node.type === "}",
          ", ",
          import_lodash8.identity,
          mapParityNodeFinder(1)
        )
      ),
      // Otherwise just treat every item within a list as an item
      matcher(itemFinder())
    ),
    value: matcher(mapParityNodeFinder(1)),
    // FIXME: Handle formal parameters
    argumentOrParameter: matcher(
      indexNodeFinder(
        patternFinder(functionCallPattern),
        (nodeIndex) => nodeIndex !== 0 ? nodeIndex : -1
      )
    ),
    // A list is either a vector literal or a quoted list literal
    list: ["vec_lit", "quoting_lit.list_lit"],
    string: "str_lit",
    functionCall: functionCallPattern,
    functionCallee: chainedMatcher([
      functionCallFinder,
      (functionNode) => getValueNodes(functionNode)[0]
    ]),
    namedFunction: matcher(functionFinder),
    functionName: functionNameMatcher,
    // FIXME: Handle `let` declarations, defs, etc
    name: functionNameMatcher,
    anonymousFunction: cascadingMatcher(
      functionNameBasedMatcher("fn"),
      patternMatcher("anon_fn_lit")
    ),
    ifStatement: ifStatementMatcher,
    condition: chainedMatcher([
      ifStatementFinder,
      (node) => getValueNodes(node)[1]
    ])
  };
  var clojure_default = createPatternMatchers(nodeMatchers);

  // packages/cursorless-engine/src/languages/cpp.ts
  var STATEMENT_TYPES = [
    "_statement",
    "_type_specifier",
    "alias_declaration",
    "declaration",
    "function_definition",
    "linkage_specification",
    "namespace_definition",
    "preproc_call",
    "preproc_def",
    "preproc_function_def",
    "preproc_if",
    "preproc_ifdef",
    "preproc_include",
    "static_assert_declaration",
    "template_declaration",
    "template_instantiation",
    "type_definition",
    "using_declaration",
    "break_statement",
    "case_statement",
    "compound_statement",
    "continue_statement",
    "do_statement",
    "expression_statement",
    "for_range_loop",
    "for_statement",
    "goto_statement",
    "if_statement",
    "labeled_statement",
    "return_statement",
    "switch_statement",
    "throw_statement",
    "try_statement",
    "while_statement"
  ];
  var TYPE_TYPES = [
    "auto",
    "class_specifier",
    "decltype",
    "dependent_type",
    "enum_specifier",
    "primitive_type",
    "scoped_type_identifier",
    "sized_type_specifier",
    "struct_specifier",
    "template_type",
    "type_identifier",
    "union_specifier"
  ];
  var nodeMatchers2 = {
    statement: STATEMENT_TYPES,
    class: [
      "class_specifier",
      "struct_specifier",
      "enum_specifier",
      "union_specifier"
    ],
    className: [
      "class_specifier[name]",
      "struct_specifier[name]",
      "enum_specifier[name]",
      "union_specifier[name]",
      "function_definition[declarator][declarator][namespace]"
      // void ClassName::method() {}
    ],
    ifStatement: "if_statement",
    ["private.switchStatementSubject"]: "switch_statement[condition][value]",
    string: "string_literal",
    comment: "comment",
    anonymousFunction: "lambda_expression",
    list: "initializer_list",
    functionCall: ["call_expression", "declaration.init_declarator!"],
    functionCallee: [
      "call_expression[function]",
      "declaration.init_declarator[declarator]!"
    ],
    name: [
      "*[declarator][declarator][name]",
      "*[declarator][name]",
      "*[declarator][declarator]",
      "*[declarator]",
      "assignment_expression[left]",
      "*[name]"
    ],
    namedFunction: ["function_definition", "declaration.function_declarator"],
    type: trailingMatcher(TYPE_TYPES.concat(["*[type]"])),
    functionName: [
      "function_definition[declarator][declarator][name]",
      // void C::funcName() {}
      "function_definition[declarator][declarator]",
      // void funcName() {}
      "declaration.function_declarator![declarator]"
      // void funcName();
    ],
    value: leadingMatcher(
      [
        "*[declarator][value]",
        "*[value]",
        "assignment_expression[right]",
        "optional_parameter_declaration[default_value]"
      ],
      [":", "=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<=", ">>="]
    ),
    argumentOrParameter: argumentMatcher("parameter_list", "argument_list"),
    attribute: "attribute"
  };
  var cpp_default = createPatternMatchers(nodeMatchers2);

  // packages/cursorless-engine/src/languages/csharp.ts
  var STATEMENT_TYPES2 = [
    "class_declaration",
    "constructor_declaration",
    "conversion_operator_declaration",
    "delegate_declaration",
    "destructor_declaration",
    "enum_declaration",
    "event_declaration",
    "event_field_declaration",
    "field_declaration",
    "indexer_declaration",
    "interface_declaration",
    "method_declaration",
    "namespace_declaration",
    "operator_declaration",
    "property_declaration",
    "record_declaration",
    "struct_declaration",
    "using_directive",
    "block",
    "break_statement",
    "checked_statement",
    "continue_statement",
    "do_statement",
    "empty_statement",
    "expression_statement",
    "fixed_statement",
    "for_each_statement",
    "for_statement",
    "goto_statement",
    "if_statement",
    "labeled_statement",
    "local_declaration_statement",
    "local_function_statement",
    "lock_statement",
    "return_statement",
    "switch_statement",
    "throw_statement",
    "try_statement",
    "unsafe_statement",
    "using_statement",
    "while_statement",
    "yield_statement"
  ];
  var NAMED_FUNCTION_TYPES = [
    "delegate_declaration",
    "local_function_statement",
    "method_declaration"
  ];
  var LIST_TYPES_WITH_INITIALIZERS_AS_CHILDREN = [
    "array_creation_expression",
    "implicit_array_creation_expression",
    "implicit_stack_alloc_array_creation_expression",
    "stack_alloc_array_creation_expression"
  ];
  var OBJECT_TYPES_WITH_INITIALIZERS_AS_CHILDREN = [
    "implicit_object_creation_expression"
  ];
  var getChildInitializerNode = (node) => node.children.find((child) => child.type === "initializer_expression") ?? null;
  var getInitializerNode = (node) => node.childForFieldName("initializer");
  var makeDelimitedSelector = (leftType, rightType) => delimitedSelector(
    (node) => node.type === "," || node.type === leftType || node.type === rightType,
    ", "
  );
  var getMapMatchers = {
    map: cascadingMatcher(
      chainedMatcher([
        typedNodeFinder(...OBJECT_TYPES_WITH_INITIALIZERS_AS_CHILDREN),
        getChildInitializerNode
      ]),
      chainedMatcher([
        typedNodeFinder("object_creation_expression"),
        getInitializerNode
      ])
    ),
    collectionKey: chainedMatcher([
      typedNodeFinder("assignment_expression"),
      (node) => node.childForFieldName("left")
    ]),
    value: leadingMatcher(
      [
        "variable_declaration?.variable_declarator[1][0]!",
        "assignment_expression[right]"
      ],
      ["assignment_operator"]
    ),
    list: cascadingMatcher(
      chainedMatcher([
        typedNodeFinder(...LIST_TYPES_WITH_INITIALIZERS_AS_CHILDREN),
        getChildInitializerNode
      ]),
      chainedMatcher([
        typedNodeFinder("object_creation_expression"),
        (node) => node.childForFieldName("initializer")
      ])
    ),
    string: typeMatcher("string_literal")
  };
  var nodeMatchers3 = {
    ...getMapMatchers,
    class: "class_declaration",
    className: "class_declaration[name]",
    condition: cascadingMatcher(
      conditionMatcher("*[condition]"),
      patternMatcher("while_statement[0]")
    ),
    ["private.switchStatementSubject"]: [
      "switch_statement.tuple_expression!",
      "switch_statement[value]"
    ],
    statement: STATEMENT_TYPES2,
    anonymousFunction: "lambda_expression",
    functionCall: ["invocation_expression", "object_creation_expression"],
    functionCallee: cascadingMatcher(
      patternMatcher("invocation_expression[function]"),
      matcher(
        patternFinder("object_creation_expression"),
        childRangeSelector(["argument_list"], [])
      )
    ),
    argumentOrParameter: matcher(
      nodeFinder(
        (node) => node.parent?.type === "argument_list" || node.type === "parameter"
      ),
      makeDelimitedSelector("(", ")")
    ),
    namedFunction: NAMED_FUNCTION_TYPES,
    functionName: NAMED_FUNCTION_TYPES.map((t) => t + "[name]"),
    comment: "comment",
    regularExpression: "regex",
    type: trailingMatcher(["*[type]"]),
    name: [
      "variable_declaration?.variable_declarator.identifier!",
      "assignment_expression[left]",
      "*[name]"
    ]
  };
  var csharp_default = createPatternMatchers(nodeMatchers3);

  // packages/cursorless-engine/src/languages/go.ts
  var nodeMatchers4 = {
    ifStatement: "if_statement",
    functionCall: ["call_expression", "composite_literal"],
    functionCallee: ["call_expression[function]", "composite_literal[type]"],
    type: [
      "pointer_type",
      "qualified_type",
      "type_identifier",
      "function_declaration[result]",
      "method_declaration[result]"
    ],
    condition: conditionMatcher("*[condition]"),
    argumentOrParameter: cascadingMatcher(
      argumentMatcher("argument_list", "parameter_list"),
      patternMatcher("parameter_declaration"),
      patternMatcher("argument_declaration")
    ),
    collectionKey: "keyed_element[0]",
    value: cascadingMatcher(
      patternMatcher("keyed_element[1]"),
      patternMatcher("return_statement.expression_list!")
    )
  };
  var go_default = createPatternMatchers(nodeMatchers4);

  // packages/cursorless-engine/src/languages/java.ts
  var nodeMatchers5 = {
    argumentOrParameter: argumentMatcher("formal_parameters", "argument_list")
  };
  var java_default = createPatternMatchers(nodeMatchers5);

  // packages/cursorless-engine/src/languages/latex.ts
  var COMMANDS = [
    "command",
    "displayed_equation",
    "inline_formula",
    "math_set",
    "block_comment",
    "package_include",
    "class_include",
    "latex_include",
    "biblatex_include",
    "bibtex_include",
    "graphics_include",
    "svg_include",
    "inkscape_include",
    "verbatim_include",
    "import_include",
    "caption",
    "citation",
    "label_definition",
    "label_reference",
    "label_reference_range",
    "label_number",
    "new_command_definition",
    "old_command_definition",
    "let_command_definition",
    "environment_definition",
    "glossary_entry_definition",
    "glossary_entry_reference",
    "acronym_definition",
    "acronym_reference",
    "theorem_definition",
    "color_definition",
    "color_set_definition",
    "color_reference",
    "tikz_library_import"
  ];
  var GROUPS = [
    "curly_group",
    "curly_group_text",
    "curly_group_text_list",
    "curly_group_path",
    "curly_group_path_list",
    "curly_group_command_name",
    "curly_group_key_value",
    "curly_group_glob_pattern",
    "curly_group_impl",
    "brack_group",
    "brack_group_text",
    "brack_group_argc",
    "brack_group_key_value",
    "mixed_group"
  ];
  var SECTIONING = [
    "subparagraph",
    "paragraph",
    "subsubsection",
    "subsection",
    "section",
    "chapter",
    "part"
  ];
  var ENVIRONMENTS = [
    "generic_environment",
    "comment_environment",
    "verbatim_environment",
    "listing_environment",
    "minted_environment",
    "pycode_environment"
  ];
  var sectioningText = SECTIONING.map((s) => `${s}[text]`);
  var sectioningCommand = SECTIONING.map((s) => `${s}[command]`);
  function unwrapGroupParens(editor, node) {
    return {
      selection: new Selection(
        editor.document.positionAt(node.startIndex + 1),
        editor.document.positionAt(node.endIndex - 1)
      ),
      context: {
        removalRange: new Selection(
          editor.document.positionAt(node.startIndex),
          editor.document.positionAt(node.endIndex)
        )
      }
    };
  }
  function extendToNamedSiblingIfExists(editor, node) {
    const startIndex = node.startIndex;
    let endIndex = node.endIndex;
    const sibling = node.nextNamedSibling;
    if (sibling != null && sibling.isNamed()) {
      endIndex = sibling.endIndex;
    }
    return {
      selection: new Selection(
        editor.document.positionAt(startIndex),
        editor.document.positionAt(endIndex)
      ),
      context: {}
    };
  }
  function extractItemContent(editor, node) {
    let contentStartIndex = node.startIndex;
    const label = node.childForFieldName("label");
    if (label == null) {
      const command = node.childForFieldName("command");
      if (command != null) {
        contentStartIndex = command.endIndex + 1;
      }
    } else {
      contentStartIndex = label.endIndex + 1;
    }
    return {
      selection: new Selection(
        editor.document.positionAt(contentStartIndex),
        editor.document.positionAt(node.endIndex)
      ),
      context: {
        leadingDelimiterRange: new Range(
          editor.document.positionAt(node.startIndex),
          editor.document.positionAt(contentStartIndex - 1)
        )
      }
    };
  }
  var getStartTag = patternMatcher(`*.begin!`);
  var getEndTag = patternMatcher(`*.end!`);
  var getTags = (selection, node) => {
    const startTag = getStartTag(selection, node);
    const endTag = getEndTag(selection, node);
    return startTag != null && endTag != null ? startTag.concat(endTag) : null;
  };
  var nodeMatchers6 = {
    argumentOrParameter: cascadingMatcher(
      ancestorChainNodeMatcher(
        [patternFinder(...COMMANDS), patternFinder(...GROUPS)],
        1,
        unwrapGroupParens
      ),
      matcher(
        patternFinder("begin[name]", "end[name]", ...sectioningText),
        unwrapGroupParens
      )
    ),
    functionCall: cascadingMatcher(
      matcher(patternFinder(...COMMANDS, "begin", "end")),
      matcher(patternFinder(...sectioningCommand), extendToNamedSiblingIfExists)
    ),
    name: cascadingMatcher(
      matcher(patternFinder(...sectioningText), unwrapGroupParens),
      patternMatcher("begin[name][text]", "end[name][text]")
    ),
    functionCallee: "command_name",
    collectionItem: matcher(patternFinder("enum_item"), extractItemContent),
    comment: ["block_comment", "line_comment"],
    part: "part",
    chapter: "chapter",
    section: "section",
    subSection: "subsection",
    subSubSection: "subsubsection",
    namedParagraph: "paragraph",
    subParagraph: "subparagraph",
    environment: ENVIRONMENTS,
    xmlElement: ENVIRONMENTS,
    xmlBothTags: getTags,
    xmlStartTag: getStartTag,
    xmlEndTag: getEndTag
  };
  var latex_default = createPatternMatchers(nodeMatchers6);

  // packages/cursorless-engine/src/languages/markdown.ts
  var HEADING_MARKER_TYPES = [
    "atx_h1_marker",
    "atx_h2_marker",
    "atx_h3_marker",
    "atx_h4_marker",
    "atx_h5_marker",
    "atx_h6_marker"
  ];
  function makeMinimumHeadingLevelFinder(headingType) {
    const markerIndex = HEADING_MARKER_TYPES.indexOf(headingType);
    return (node) => {
      return node.type === "atx_heading" && HEADING_MARKER_TYPES.indexOf(
        node.firstNamedChild?.type
      ) <= markerIndex ? node : null;
    };
  }
  function sectionExtractor(editor, node) {
    const finder = makeMinimumHeadingLevelFinder(
      node.firstNamedChild?.type
    );
    const { context, selection } = extendUntilNextMatchingSiblingOrLast(
      editor,
      node,
      finder
    );
    return {
      context,
      selection: shrinkRangeToFitContent(editor, selection).toSelection(
        selection.isReversed
      )
    };
  }
  function sectionMatcher(...patterns) {
    const finder = patternFinder(...patterns);
    return matcher(leadingSiblingNodeFinder(finder), sectionExtractor);
  }
  var nodeMatchers7 = {
    section: sectionMatcher("atx_heading"),
    sectionLevelOne: sectionMatcher("atx_heading.atx_h1_marker"),
    sectionLevelTwo: sectionMatcher("atx_heading.atx_h2_marker"),
    sectionLevelThree: sectionMatcher("atx_heading.atx_h3_marker"),
    sectionLevelFour: sectionMatcher("atx_heading.atx_h4_marker"),
    sectionLevelFive: sectionMatcher("atx_heading.atx_h5_marker"),
    sectionLevelSix: sectionMatcher("atx_heading.atx_h6_marker")
  };
  var markdown_default = createPatternMatchers(nodeMatchers7);

  // packages/cursorless-engine/src/languages/php.ts
  var assignmentOperators = [
    "=",
    // Arithmetic
    "+=",
    "-=",
    "*=",
    "/=",
    "%=",
    "**=",
    // Bitwise
    "&=",
    "|=",
    "^=",
    "<<=",
    ">>=",
    // Other
    ".=",
    "??="
  ];
  function castTypeExtractor(editor, node) {
    const range2 = getNodeRange(node);
    const contentRange = range2;
    const leftParenRange = getNodeRange(node.previousSibling);
    const rightParenRange = getNodeRange(node.nextSibling.nextSibling);
    const removalRange = range2.with(leftParenRange.start, rightParenRange.start);
    return {
      selection: new Selection(contentRange.start, contentRange.end),
      context: {
        removalRange
      }
    };
  }
  var nodeMatchers8 = {
    name: [
      "assignment_expression[left]",
      "class_declaration[name]",
      "function_definition[name]",
      "method_declaration[name]"
    ],
    type: cascadingMatcher(
      trailingMatcher(["~cast_expression[type]"]),
      matcher(patternFinder("cast_expression[type]"), castTypeExtractor)
    ),
    value: leadingMatcher(
      [
        "array_element_initializer[1]",
        "assignment_expression[right]",
        "augmented_assignment_expression[right]",
        "return_statement[0]",
        "yield_expression[0]"
      ],
      assignmentOperators.concat(["=>"])
    ),
    collectionKey: trailingMatcher(["array_element_initializer[0]"], ["=>"]),
    argumentOrParameter: argumentMatcher("arguments", "formal_parameters")
  };
  var php_default = createPatternMatchers(nodeMatchers8);

  // packages/cursorless-engine/src/languages/python.ts
  function itemNodeFinder(parentType, childType, excludeFirstChild = false) {
    const finder = argumentNodeFinder(parentType);
    return (node, selection) => {
      const childNode = finder(node, selection);
      if (childNode?.type === childType && (!excludeFirstChild || childNode.id !== childNode.parent?.firstNamedChild?.id)) {
        return childNode;
      }
      return null;
    };
  }
  var nodeMatchers9 = {
    collectionItem: cascadingMatcher(
      matcher(
        itemNodeFinder("import_from_statement", "dotted_name", true),
        argumentSelectionExtractor()
      ),
      matcher(
        itemNodeFinder("import_statement", "dotted_name", false),
        argumentSelectionExtractor()
      ),
      matcher(
        itemNodeFinder("global_statement", "identifier"),
        argumentSelectionExtractor()
      )
    ),
    argumentOrParameter: cascadingMatcher(
      argumentMatcher("parameters", "argument_list"),
      matcher(patternFinder("call.generator_expression!"), childRangeSelector())
    )
  };
  var python_default = createPatternMatchers(nodeMatchers9);

  // packages/cursorless-engine/src/languages/ruby.ts
  var STATEMENT_TYPES3 = [
    "alias",
    "begin_block",
    "end_block",
    "if_modifier",
    "rescue_modifier",
    "undef",
    "unless_modifier",
    "until_modifier",
    "while_modifier"
  ];
  var EXPRESSION_TYPES = [
    "array",
    "assignment",
    "begin",
    "binary",
    "break",
    "call",
    "case",
    "case_match",
    "chained_string",
    "character",
    "class",
    "class_variable",
    "complex",
    "conditional",
    "constant",
    "delimited_symbol",
    "element_reference",
    "false",
    "float",
    "for",
    "global_variable",
    "hash",
    "heredoc_beginning",
    "identifier",
    "if",
    "instance_variable",
    "integer",
    "lambda",
    "method",
    "module",
    "next",
    "nil",
    "operator_assignment",
    "parenthesized_statements",
    "range",
    "rational",
    "redo",
    "regex",
    "retry",
    "return",
    "scope_resolution",
    "self",
    "simple_symbol",
    "singleton_class",
    "singleton_method",
    "string",
    "string_array",
    "subshell",
    "super",
    "symbol_array",
    "true",
    "unary",
    "unless",
    "until",
    "while",
    "yield"
  ];
  var EXPRESSION_STATEMENT_PARENT_TYPES = [
    "begin",
    "block",
    "do",
    "do_block",
    "else",
    "ensure",
    "heredoc_beginning",
    "lambda",
    "method",
    "program",
    "singleton_class",
    "singleton_method",
    "then"
  ];
  var mapTypes = ["hash"];
  var listTypes = ["array", "string_array", "symbol_array"];
  var assignmentOperators2 = [
    "=",
    "+=",
    "-=",
    "*=",
    "**=",
    "/=",
    "||=",
    "|=",
    "&&=",
    "&=",
    "%=",
    ">>=",
    "<<=",
    "^="
  ];
  var mapKeyValueSeparators = [":", "=>"];
  function blockFinder(node) {
    if (node.type !== "call") {
      return null;
    }
    const receiver = node.childForFieldName("receiver");
    const method = node.childForFieldName("method");
    const block = node.childForFieldName("block");
    if (receiver?.text === "Proc" && method?.text === "new" || receiver == null && method?.text === "lambda") {
      return node;
    }
    return block;
  }
  var nodeMatchers10 = {
    statement: cascadingMatcher(
      patternMatcher(...STATEMENT_TYPES3),
      ancestorChainNodeMatcher(
        [
          patternFinder(...EXPRESSION_STATEMENT_PARENT_TYPES),
          patternFinder(...EXPRESSION_TYPES)
        ],
        1
      )
    ),
    string: "string",
    functionName: ["method[name]", "singleton_method[name]"],
    anonymousFunction: cascadingMatcher(
      patternMatcher("lambda", "do_block"),
      matcher(blockFinder)
    ),
    condition: conditionMatcher("*[condition]"),
    argumentOrParameter: argumentMatcher(
      "lambda_parameters",
      "method_parameters",
      "block_parameters",
      "argument_list"
    ),
    collectionKey: trailingMatcher(["pair[key]"], [":"]),
    name: [
      "assignment[left]",
      "operator_assignment[left]",
      "class[name]",
      "method[name]",
      "singleton_method[name]"
    ],
    value: leadingMatcher(
      [
        "pair[value]",
        "assignment[right]",
        "operator_assignment[right]",
        "return.argument_list!"
      ],
      assignmentOperators2.concat(mapKeyValueSeparators)
    ),
    collectionItem: argumentMatcher(...mapTypes, ...listTypes)
  };
  var patternMatchers = createPatternMatchers(nodeMatchers10);
  function stringTextFragmentExtractor(node, _selection) {
    if (node.type === "string_content" || node.type === "heredoc_content") {
      return getNodeRange(node);
    }
    return null;
  }

  // packages/cursorless-engine/src/languages/elseIfExtractor.ts
  function elseIfExtractor() {
    const contentRangeExtractor = childRangeSelector(["else_clause"], [], {
      includeUnnamedChildren: true
    });
    return function(editor, node) {
      const contentRange = contentRangeExtractor(editor, node);
      const parent = node.parent;
      if (parent?.type !== "else_clause") {
        const alternative = node.childForFieldName("alternative");
        if (alternative == null) {
          return contentRange;
        }
        const { selection: selection2 } = contentRange;
        return {
          selection: selection2,
          context: {
            removalRange: new Selection(
              selection2.start,
              positionFromPoint(alternative.namedChild(0).startPosition)
            )
          }
        };
      }
      const { selection } = contentRange;
      return {
        selection: new Selection(
          positionFromPoint(parent.child(0).startPosition),
          selection.end
        ),
        context: {}
      };
    };
  }
  function elseExtractor(ifNodeType) {
    const nestedElseIfExtractor = elseIfExtractor();
    return function(editor, node) {
      return node.namedChild(0).type === ifNodeType ? nestedElseIfExtractor(editor, node.namedChild(0)) : simpleSelectionExtractor(editor, node);
    };
  }

  // packages/cursorless-engine/src/languages/rust.ts
  var STATEMENT_TYPES4 = [
    "associated_type",
    "attribute_item",
    "const_item",
    "empty_statement",
    "enum_item",
    "extern_crate_declaration",
    "foreign_mod_item",
    "impl_item",
    "inner_attribute_item",
    "let_declaration",
    "macro_definition",
    "macro_invocation",
    "function_item",
    "function_signature_item",
    "mod_item",
    "static_item",
    "struct_item",
    "trait_item",
    "type_item",
    "union_item",
    "use_declaration",
    "expression_statement"
  ];
  var STATEMENT_PARENT_TYPES = ["source_file", "block", "declaration_list"];
  function implItemTypeFinder(node) {
    if (node.parent?.type === "impl_item" && node.parent?.childForFieldName("type")?.equals(node)) {
      return node;
    }
    return null;
  }
  function traitBoundExtractor(editor, node) {
    return {
      selection: makeNodePairSelection(node.children[1], node.lastNamedChild),
      context: {
        leadingDelimiterRange: makeRangeFromPositions(
          node.children[0].startPosition,
          node.children[1].startPosition
        )
      }
    };
  }
  function returnValueFinder(node) {
    if (node.type !== "block") {
      return null;
    }
    const { lastNamedChild } = node;
    if (lastNamedChild == null) {
      return null;
    }
    if (lastNamedChild.type === "expression_statement") {
      const expression = lastNamedChild.child(0);
      if (expression.type === "return_expression") {
        return expression.child(1);
      }
      return null;
    }
    if (STATEMENT_TYPES4.includes(lastNamedChild.type)) {
      return null;
    }
    if (lastNamedChild.type === "return_expression") {
      return lastNamedChild.child(1);
    }
    return lastNamedChild;
  }
  var nodeMatchers11 = {
    statement: ancestorChainNodeMatcher(
      [
        patternFinder(...STATEMENT_PARENT_TYPES),
        patternFinder(...STATEMENT_TYPES4)
      ],
      1
    ),
    string: ["raw_string_literal", "string_literal"],
    ifStatement: ["if_expression", "if_let_expression"],
    condition: cascadingMatcher(
      patternMatcher("while_expression[condition]", "if_expression[condition]"),
      matcher(
        patternFinder("while_let_expression", "if_let_expression"),
        childRangeSelector(["while", "if", "block"], [], {
          includeUnnamedChildren: true
        })
      ),
      leadingMatcher(["*.match_pattern![condition]"], ["if"])
    ),
    functionCall: ["call_expression", "macro_invocation", "struct_expression"],
    functionCallee: "call_expression[function]",
    comment: ["line_comment", "block_comment"],
    list: ["array_expression", "tuple_expression"],
    collectionItem: argumentMatcher(
      "array_expression",
      "tuple_expression",
      "tuple_type"
    ),
    namedFunction: "function_item",
    type: cascadingMatcher(
      leadingMatcher(
        [
          "let_declaration[type]",
          "parameter[type]",
          "field_declaration[type]",
          "const_item[type]"
        ],
        [":"]
      ),
      matcher(
        patternFinder(
          "constrained_type_parameter[bounds]",
          "where_predicate[bounds]"
        ),
        traitBoundExtractor
      ),
      leadingMatcher(["function_item[return_type]"], ["->"]),
      matcher(implItemTypeFinder),
      patternMatcher(
        "struct_item",
        "trait_item",
        "impl_item",
        "array_type[element]"
      )
    ),
    functionName: ["function_item[name]"],
    anonymousFunction: "closure_expression",
    argumentOrParameter: argumentMatcher(
      "arguments",
      "parameters",
      "meta_arguments",
      "type_parameters",
      "ordered_field_declaration_list"
    ),
    collectionKey: cascadingMatcher(
      trailingMatcher(["field_initializer[name]", "field_pattern[name]"], [":"])
    ),
    name: cascadingMatcher(
      patternMatcher(
        "let_declaration.identifier!",
        "parameter.identifier!",
        "function_item[name]",
        "struct_item[name]",
        "enum_item[name]",
        "enum_variant[name]",
        "trait_item[name]",
        "const_item[name]",
        "meta_item.identifier!",
        "let_declaration[pattern]",
        "constrained_type_parameter[left]",
        "where_predicate[left]",
        "field_declaration[name]"
      ),
      trailingMatcher(["field_initializer[name]", "field_pattern[name]"], [":"])
    ),
    class: ["struct_item", "struct_expression", "enum_item"],
    className: ["struct_item[name]", "enum_item[name]", "trait_item[name]"],
    value: cascadingMatcher(
      leadingMatcher(["let_declaration[value]"], ["="]),
      leadingMatcher(
        ["field_initializer[value]", "field_pattern[pattern]"],
        [":"]
      ),
      patternMatcher("meta_item[value]", "const_item[value]"),
      matcher(returnValueFinder)
    ),
    attribute: trailingMatcher(["mutable_specifier", "attribute_item"]),
    branch: cascadingMatcher(
      patternMatcher("match_arm"),
      matcher(patternFinder("else_clause"), elseExtractor("if_expression")),
      matcher(patternFinder("if_expression"), elseIfExtractor())
    ),
    ["private.switchStatementSubject"]: "match_expression[value]"
  };
  var rust_default = createPatternMatchers(nodeMatchers11);

  // packages/cursorless-engine/src/languages/scala.ts
  var nodeMatchers12 = {
    // treating classes = classlike
    class: ["class_definition", "object_definition", "trait_definition"],
    className: [
      "class_definition[name]",
      "object_definition[name]",
      "trait_definition[name]"
    ],
    ifStatement: "if_expression",
    string: ["interpolated_string_expression", "string"],
    comment: "comment",
    // list.size(), does not count foo.size (field_expression), or foo size (postfix_expression)
    functionCall: "call_expression",
    namedFunction: "function_definition",
    anonymousFunction: "lambda_expression",
    argumentOrParameter: argumentMatcher(
      "arguments",
      "parameters",
      "class_parameters",
      "bindings"
    ),
    branch: matcher(
      patternFinder("case_clause"),
      childRangeSelector([], [], {
        includeUnnamedChildren: true
      })
    ),
    ["private.switchStatementSubject"]: "match_expression[value]",
    name: ["*[name]", "*[pattern]"],
    functionName: "function_definition[name]",
    // *[type] does not work here because while we want most of these we don't want "compound" types,
    // eg `generic_type[type]`, because that will grab just the inner generic (the String of List[String])
    // and as a rule we want to grab entire type definitions.
    type: leadingMatcher(
      [
        "upper_bound[type]",
        "lower_bound[type]",
        "view_bound[type]",
        "context_bound[type]",
        "val_definition[type]",
        "val_declaration[type]",
        "var_definition[type]",
        "var_declaration[type]",
        "type_definition",
        "extends_clause[type]",
        "class_parameter[type]",
        "parameter[type]",
        "function_definition[return_type]",
        "typed_pattern[type]",
        "binding[type]"
      ],
      [":"]
    ),
    value: leadingMatcher(
      ["*[value]", "*[default_value]", "type_definition[type]"],
      ["="]
    ),
    condition: conditionMatcher("*[condition]")
    // Scala features unsupported in Cursorless terminology
    //  - Pattern matching
    // Cursorless terminology not yet supported in this Scala implementation
    /*
      lists and maps basic definition are just function calls to constructors, eg List(1,2,3,4)
      These types are also basically arbitrary, so we can't really hard-code them
      There is also fancy list style: val foo = 1 :: (2 :: (3 :: Nil)) // List(1,2,3)
    */
    // list: 'call_expression',
    // map: 'call_expression',
    /* infix_expression, key on left, item on right, operator = "->"
      // collectionItem: "???"
      // collectionKey: "???",
    
      /* "foo".r <-, value of type field_expression, value of type string, field of type identifier = "r",
      // regularExpression: "???",
    
      /*
        none of this stuff is defined well in the tree sitter (it's all just infix expressions etc),
        and native XML/HTML is deprecated in Scala 3
      */
    // attribute: "???",
    // xmlElement: "???",
    // xmlStartTag: "???",
    // xmlEndTag: "???",
    // xmlBothTags: "???",
  };
  var scala_default = createPatternMatchers(nodeMatchers12);

  // packages/cursorless-engine/src/languages/scss.ts
  var STATEMENT_TYPES5 = [
    "apply_statement",
    "at_rule",
    "charset_statement",
    "debug_statement",
    "each_statement",
    "error_statement",
    "for_statement",
    "forward_statement",
    "function_statement",
    "if_statement",
    "import_statement",
    "include_statement",
    "keyframes_statement",
    "media_statement",
    "mixin_statement",
    "namespace_statement",
    "placeholder",
    "rule_set",
    "supports_statement",
    "use_statement",
    "warn_statement",
    "while_statement"
  ];
  function isArgumentListDelimiter(node) {
    return [",", "(", ")"].includes(node.type) || isAtDelimiter(node);
  }
  function isAtDelimiter(node) {
    return node.type === "plain_value" && node.text === "at";
  }
  function findAdjacentArgValues(siblingFunc) {
    return (node) => {
      if (isAtDelimiter(node) || node.type === ",") {
        node = node.previousSibling;
      }
      let nextPossibleRange = siblingFunc(node);
      while (nextPossibleRange && !isArgumentListDelimiter(nextPossibleRange)) {
        node = nextPossibleRange;
        nextPossibleRange = siblingFunc(nextPossibleRange);
      }
      return node;
    };
  }
  function unitMatcher(selection, node) {
    if (node.type !== "declaration") {
      return null;
    }
    return node.descendantsOfType("unit").map((n) => ({
      node: n,
      selection: simpleSelectionExtractor(selection.editor, n)
    }));
  }
  var nodeMatchers13 = {
    ifStatement: "if_statement",
    condition: conditionMatcher("condition"),
    statement: cascadingMatcher(
      patternMatcher(...STATEMENT_TYPES5),
      matcher(
        patternFinder("attribute_selector"),
        childRangeSelector([], ["attribute_name", "string_value"])
      )
    ),
    string: "string_value",
    functionCall: "call_expression",
    functionCallee: "call_expression.function_name!",
    namedFunction: ["mixin_statement", "function_statement"],
    functionName: ["mixin_statement.name!", "function_statement.name!"],
    comment: ["comment", "single_line_comment"],
    argumentOrParameter: cascadingMatcher(
      matcher(
        patternFinder("arguments.*!", "parameters.*!"),
        delimitedSelector(
          (node) => isArgumentListDelimiter(node),
          ", ",
          findAdjacentArgValues((node) => node.previousSibling),
          findAdjacentArgValues((node) => node.nextSibling)
        )
      )
    ),
    name: [
      "function_statement.name!",
      "declaration.property_name!",
      "declaration.variable_name!",
      "mixin_statement.name!",
      "attribute_selector.attribute_name!",
      "parameter.variable_name!"
    ],
    selector: ["rule_set.selectors!"],
    collectionKey: trailingMatcher(["declaration.property_name!"], [":"]),
    value: cascadingMatcher(
      matcher(
        patternFinder("declaration"),
        childRangeSelector(["property_name", "variable_name"])
      ),
      matcher(
        patternFinder("include_statement", "namespace_statement"),
        childRangeSelector()
      ),
      patternMatcher(
        "return_statement.*!",
        "import_statement.*!",
        "attribute_selector.plain_value!",
        "attribute_selector.string_value!",
        "parameter.default_value!"
      )
    ),
    unit: cascadingMatcher(patternMatcher("integer_value.unit!"), unitMatcher),
    collectionItem: "declaration"
  };
  var patternMatchers2 = createPatternMatchers(nodeMatchers13);
  function stringTextFragmentExtractor2(node, _selection) {
    if (node.type === "string_value") {
      return getNodeRange(node);
    }
    return null;
  }

  // packages/cursorless-engine/src/languages/getNodeMatcher.ts
  function getNodeMatcher(languageId, scopeTypeType, includeSiblings) {
    const matchers3 = languageMatchers[languageId];
    if (matchers3 == null) {
      throw new UnsupportedLanguageError(languageId);
    }
    const matcher2 = matchers3[scopeTypeType];
    if (matcher2 == null) {
      return notSupported;
    }
    if (includeSiblings) {
      return matcherIncludeSiblings(matcher2);
    }
    return matcher2;
  }
  var languageMatchers = {
    c: cpp_default,
    cpp: cpp_default,
    css: patternMatchers2,
    csharp: csharp_default,
    clojure: clojure_default,
    go: go_default,
    java: java_default,
    latex: latex_default,
    markdown: markdown_default,
    php: php_default,
    python: python_default,
    ruby: patternMatchers,
    scala: scala_default,
    scss: patternMatchers2,
    rust: rust_default
  };
  function matcherIncludeSiblings(matcher2) {
    return (selection, node) => {
      let matches = matcher2(selection, node);
      if (matches == null) {
        return null;
      }
      matches = matches.flatMap(
        (match) => iterateNearestIterableAncestor(
          match.node,
          selectionWithEditorFromRange(selection, match.selection.selection),
          matcher2
        )
      );
      if (matches.length > 0) {
        return matches;
      }
      return null;
    };
  }
  function iterateNearestIterableAncestor(node, selection, nodeMatcher) {
    let parent = node.parent;
    while (parent != null) {
      const matches = parent.namedChildren.flatMap((sibling) => nodeMatcher(selection, sibling)).filter((match) => match != null);
      if (matches.length > 0) {
        return matches;
      }
      parent = parent.parent;
    }
    return [];
  }

  // packages/cursorless-engine/src/processTargets/modifiers/scopeTypeStages/LegacyContainingSyntaxScopeStage.ts
  var LegacyContainingSyntaxScopeStage = class {
    constructor(languageDefinitions2, modifier) {
      this.languageDefinitions = languageDefinitions2;
      this.modifier = modifier;
    }
    run(target) {
      const nodeMatcher = getNodeMatcher(
        target.editor.document.languageId,
        this.modifier.scopeType.type,
        this.modifier.type === "everyScope"
      );
      const node = this.languageDefinitions.getNodeAtLocation(
        target.editor.document,
        target.contentRange
      );
      const scopeNodes = findNearestContainingAncestorNode(node, nodeMatcher, {
        editor: target.editor,
        selection: new Selection(
          target.contentRange.start,
          target.contentRange.end
        )
      });
      if (scopeNodes == null) {
        throw new NoContainingScopeError(this.modifier.scopeType.type);
      }
      return scopeNodes.map((scope) => {
        const {
          containingListDelimiter,
          leadingDelimiterRange,
          trailingDelimiterRange,
          removalRange,
          interiorRange
        } = scope.context;
        if (removalRange != null && (leadingDelimiterRange != null || trailingDelimiterRange != null)) {
          throw Error(
            "Removal range is mutually exclusive with leading or trailing delimiter range"
          );
        }
        const { editor, selection: contentSelection } = scope.selection;
        return new ScopeTypeTarget({
          scopeTypeType: this.modifier.scopeType.type,
          editor,
          isReversed: target.isReversed,
          contentRange: contentSelection,
          removalRange,
          interiorRange,
          insertionDelimiter: containingListDelimiter,
          leadingDelimiterRange,
          trailingDelimiterRange
        });
      });
    }
  };
  function findNearestContainingAncestorNode(startNode, nodeMatcher, selection) {
    let node = startNode;
    while (node != null) {
      const matches = nodeMatcher(selection, node);
      if (matches != null) {
        return matches.map((match) => match.selection).map((matchedSelection) => ({
          selection: selectionWithEditorFromRange(
            selection,
            matchedSelection.selection
          ),
          context: matchedSelection.context
        }));
      }
      node = node.parent;
    }
    return null;
  }

  // packages/cursorless-engine/src/languages/getTextFragmentExtractor.ts
  function constructDefaultTextFragmentExtractor(languageId, stringTextFragmentExtractor3) {
    const commentNodeMatcher = getNodeMatcher(languageId, "comment", false);
    stringTextFragmentExtractor3 = stringTextFragmentExtractor3 ?? constructDefaultStringTextFragmentExtractor(languageId);
    return (node, selection) => {
      const stringTextFragment = stringTextFragmentExtractor3(node, selection);
      if (stringTextFragment != null) {
        return stringTextFragment;
      }
      if (commentNodeMatcher !== notSupported && commentNodeMatcher(selection, node) != null) {
        return getNodeRange(node);
      }
      if (node.type === "ERROR") {
        return getNodeRange(node);
      }
      return null;
    };
  }
  function constructDefaultStringTextFragmentExtractor(languageId) {
    const stringNodeMatcher = getNodeMatcher(languageId, "string", false);
    return (node, selection) => {
      if (stringNodeMatcher(selection, node) != null) {
        return getNodeInternalRange(node);
      }
      return null;
    };
  }
  function constructHackedStringTextFragmentExtractor(languageId) {
    const stringNodeMatcher = getNodeMatcher(languageId, "string", false);
    return (node, selection) => {
      if (stringNodeMatcher(selection, node) != null) {
        return getNodeRange(node);
      }
      return null;
    };
  }
  function getTextFragmentExtractor(languageId) {
    return textFragmentExtractors[languageId];
  }
  var fullDocumentTextFragmentExtractor = null;
  var textFragmentExtractors = {
    c: constructDefaultTextFragmentExtractor("c"),
    clojure: constructDefaultTextFragmentExtractor(
      "clojure",
      constructHackedStringTextFragmentExtractor("clojure")
    ),
    cpp: constructDefaultTextFragmentExtractor("cpp"),
    csharp: constructDefaultTextFragmentExtractor("csharp"),
    css: constructDefaultTextFragmentExtractor(
      "css",
      stringTextFragmentExtractor2
    ),
    latex: fullDocumentTextFragmentExtractor,
    ruby: constructDefaultTextFragmentExtractor(
      "ruby",
      stringTextFragmentExtractor
    ),
    scala: constructDefaultTextFragmentExtractor(
      "scala",
      constructHackedStringTextFragmentExtractor("scala")
    ),
    scss: constructDefaultTextFragmentExtractor(
      "scss",
      stringTextFragmentExtractor2
    ),
    rust: constructDefaultTextFragmentExtractor("rust")
  };

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/delimiterMaps.ts
  var delimiterToText = Object.freeze({
    angleBrackets: [
      ["</", "<"],
      [">", "/>"]
    ],
    backtickQuotes: ["`", "`"],
    curlyBrackets: [["{", "${"], "}"],
    doubleQuotes: ['"', '"'],
    escapedDoubleQuotes: ['\\"', '\\"'],
    escapedParentheses: ["\\(", "\\)"],
    escapedSquareBrackets: ["\\[", "\\]"],
    escapedSingleQuotes: ["\\'", "\\'"],
    parentheses: [["(", "$("], ")"],
    singleQuotes: ["'", "'"],
    squareBrackets: ["[", "]"]
  });
  var leftToRightMap = Object.fromEntries(
    Object.values(delimiterToText)
  );
  var complexDelimiterMap = {
    any: unsafeKeys(delimiterToText),
    string: ["singleQuotes", "doubleQuotes", "backtickQuotes"],
    collectionBoundary: [
      "parentheses",
      "squareBrackets",
      "curlyBrackets",
      "angleBrackets"
    ]
  };

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/extractSelectionFromSurroundingPairOffsets.ts
  function extractSelectionFromSurroundingPairOffsets(document2, baseOffset, surroundingPairOffsets) {
    const interior = new Range(
      document2.positionAt(baseOffset + surroundingPairOffsets.leftDelimiter.end),
      document2.positionAt(
        baseOffset + surroundingPairOffsets.rightDelimiter.start
      )
    );
    const boundary = [
      new Range(
        document2.positionAt(
          baseOffset + surroundingPairOffsets.leftDelimiter.start
        ),
        document2.positionAt(
          baseOffset + surroundingPairOffsets.leftDelimiter.end
        )
      ),
      new Range(
        document2.positionAt(
          baseOffset + surroundingPairOffsets.rightDelimiter.start
        ),
        document2.positionAt(
          baseOffset + surroundingPairOffsets.rightDelimiter.end
        )
      )
    ];
    return {
      contentRange: new Selection(
        document2.positionAt(
          baseOffset + surroundingPairOffsets.leftDelimiter.start
        ),
        document2.positionAt(
          baseOffset + surroundingPairOffsets.rightDelimiter.end
        )
      ),
      boundary,
      interiorRange: interior
    };
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findSurroundingPairCore.ts
  var import_lodash10 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/generateUnmatchedDelimiters.ts
  var import_lodash9 = __toESM(require_lodash(), 1);
  function findUnmatchedDelimiter(delimiterOccurrences, initialIndex, acceptableDelimiters, lookForward) {
    const generatorResult = generateUnmatchedDelimiters(
      delimiterOccurrences,
      initialIndex,
      () => acceptableDelimiters,
      lookForward
    ).next();
    return generatorResult.done ? null : generatorResult.value;
  }
  function* generateUnmatchedDelimiters(delimiterOccurrences, initialIndex, getCurrentAcceptableDelimiters, lookForward) {
    const delimiterIncrements = lookForward ? {
      left: 1,
      right: -1,
      unknown: -1
    } : {
      left: -1,
      right: 1,
      unknown: -1
    };
    const delimiterBalances = {};
    let currentAcceptableDelimiters = getCurrentAcceptableDelimiters();
    const indices = lookForward ? (0, import_lodash9.range)(initialIndex, delimiterOccurrences.length, 1) : (0, import_lodash9.range)(initialIndex, -1, -1);
    for (const index of indices) {
      const delimiterOccurrence = delimiterOccurrences[index];
      const { delimiterInfo } = delimiterOccurrence;
      const delimiterName = delimiterInfo?.delimiter;
      if (delimiterName == null || !currentAcceptableDelimiters.includes(delimiterName)) {
        continue;
      }
      const increment = delimiterIncrements[delimiterInfo.side];
      const newDelimiterBalance = (delimiterBalances[delimiterName] ?? 0) + increment;
      if (newDelimiterBalance === -1) {
        yield delimiterOccurrence;
        currentAcceptableDelimiters = getCurrentAcceptableDelimiters();
        delimiterBalances[delimiterName] = 0;
      } else {
        delimiterBalances[delimiterName] = newDelimiterBalance;
      }
    }
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findOppositeDelimiter.ts
  function findOppositeDelimiter(delimiterOccurrences, index, delimiterInfo, forceDirection) {
    const { side, delimiter } = delimiterInfo;
    for (const direction of getDirections(side, forceDirection)) {
      const unmatchedDelimiter = findUnmatchedDelimiter(
        delimiterOccurrences,
        direction === "right" ? index + 1 : index - 1,
        [delimiter],
        direction === "right"
      );
      if (unmatchedDelimiter != null) {
        return unmatchedDelimiter;
      }
    }
    return null;
  }
  function getDirections(side, forceDirection) {
    if (forceDirection != null) {
      return [forceDirection];
    }
    switch (side) {
      case "left":
        return ["right"];
      case "right":
        return ["left"];
      case "unknown":
        return ["right", "left"];
    }
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/getSurroundingPairOffsets.ts
  function getSurroundingPairOffsets(delimiter1, delimiter2) {
    const isDelimiter1First = delimiter1.offsets.start < delimiter2.offsets.start;
    const leftDelimiter = isDelimiter1First ? delimiter1 : delimiter2;
    const rightDelimiter = isDelimiter1First ? delimiter2 : delimiter1;
    return {
      leftDelimiter: leftDelimiter.offsets,
      rightDelimiter: rightDelimiter.offsets
    };
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/weaklyContains.ts
  function weaklyContains(offsets1, offsets2) {
    return offsets1.start <= offsets2.start && offsets1.end >= offsets2.end;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findDelimiterPairAdjacentToSelection.ts
  function findDelimiterPairAdjacentToSelection(initialIndex, delimiterOccurrences, selectionOffsets, scopeType, bailOnUnmatchedAdjacent = false) {
    const indicesToTry = [initialIndex + 1, initialIndex];
    for (const index of indicesToTry) {
      const delimiterOccurrence = delimiterOccurrences[index];
      if (delimiterOccurrence != null && weaklyContains(delimiterOccurrence.offsets, selectionOffsets)) {
        const { delimiterInfo } = delimiterOccurrence;
        if (delimiterInfo != null) {
          const possibleMatch = findOppositeDelimiter(
            delimiterOccurrences,
            index,
            delimiterInfo,
            scopeType.forceDirection
          );
          if (possibleMatch != null) {
            const surroundingPairOffsets = getSurroundingPairOffsets(
              delimiterOccurrence,
              possibleMatch
            );
            if (!scopeType.requireStrongContainment || surroundingPairOffsets.leftDelimiter.start < selectionOffsets.start && surroundingPairOffsets.rightDelimiter.end > selectionOffsets.end) {
              return surroundingPairOffsets;
            }
          } else if (bailOnUnmatchedAdjacent) {
            return null;
          }
        }
      }
    }
    return null;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findDelimiterPairContainingSelection.ts
  function findDelimiterPairContainingSelection(initialIndex, delimiterOccurrences, acceptableDelimiters, selectionOffsets, scopeType) {
    const acceptableRightDelimiters = acceptableDelimiters;
    let acceptableLeftDelimiters = [];
    const rightDelimiterGenerator = generateUnmatchedDelimiters(
      delimiterOccurrences,
      initialIndex,
      () => acceptableRightDelimiters,
      true
    );
    const leftDelimiterGenerator = generateUnmatchedDelimiters(
      delimiterOccurrences,
      initialIndex - 1,
      () => acceptableLeftDelimiters,
      false
    );
    while (true) {
      const rightNext = rightDelimiterGenerator.next();
      if (rightNext.done) {
        return null;
      }
      const rightDelimiterOccurrence = rightNext.value;
      acceptableLeftDelimiters = [
        rightDelimiterOccurrence.delimiterInfo.delimiter
      ];
      const leftNext = leftDelimiterGenerator.next();
      if (leftNext.done) {
        return null;
      }
      const leftDelimiterOccurrence = leftNext.value;
      if (leftDelimiterOccurrence.offsets.start <= selectionOffsets.start) {
        if (scopeType.requireStrongContainment && !(leftDelimiterOccurrence.offsets.end <= selectionOffsets.start && rightDelimiterOccurrence.offsets.start >= selectionOffsets.end)) {
          continue;
        }
        return getSurroundingPairOffsets(
          leftDelimiterOccurrence,
          rightDelimiterOccurrence
        );
      }
    }
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findSurroundingPairCore.ts
  function findSurroundingPairCore(scopeType, delimiterOccurrences, acceptableDelimiters, selectionOffsets, bailOnUnmatchedAdjacent = false) {
    const initialIndex = (0, import_lodash10.sortedIndexBy)(
      delimiterOccurrences,
      {
        offsets: selectionOffsets
      },
      "offsets.end"
    );
    const delimiterPairAdjacentToSelection = findDelimiterPairAdjacentToSelection(
      initialIndex,
      delimiterOccurrences,
      selectionOffsets,
      scopeType,
      bailOnUnmatchedAdjacent
    );
    if (delimiterPairAdjacentToSelection != null) {
      return delimiterPairAdjacentToSelection;
    }
    return findDelimiterPairContainingSelection(
      initialIndex,
      delimiterOccurrences,
      acceptableDelimiters,
      selectionOffsets,
      scopeType
    );
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/getIndividualDelimiters.ts
  var import_lodash11 = __toESM(require_lodash(), 1);
  function getIndividualDelimiters(delimiters) {
    return delimiters.flatMap((delimiter) => {
      const [leftDelimiter, rightDelimiter] = delimiterToText[delimiter];
      const leftDelimiters = isString(leftDelimiter) ? [leftDelimiter] : leftDelimiter;
      const rightDelimiters = isString(rightDelimiter) ? [rightDelimiter] : rightDelimiter;
      const allDelimiterTexts = (0, import_lodash11.uniq)((0, import_lodash11.concat)(leftDelimiters, rightDelimiters));
      return allDelimiterTexts.map((text) => {
        const isLeft = leftDelimiters.includes(text);
        const isRight = rightDelimiters.includes(text);
        return {
          text,
          // If delimiter text is the same for left and right, we say it's side
          // is "unknown", so must be determined from context.
          side: isLeft && !isRight ? "left" : isRight && !isLeft ? "right" : "unknown",
          delimiter
        };
      });
    });
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findSurroundingPairParseTreeBased.ts
  function findSurroundingPairParseTreeBased(editor, selection, node, delimiters, scopeType) {
    const document2 = editor.document;
    const individualDelimiters = getIndividualDelimiters(delimiters);
    const delimiterTextToDelimiterInfoMap = Object.fromEntries(
      individualDelimiters.map((individualDelimiter) => [
        individualDelimiter.text,
        individualDelimiter
      ])
    );
    const selectionOffsets = {
      start: document2.offsetAt(selection.start),
      end: document2.offsetAt(selection.end)
    };
    const context = {
      delimiterTextToDelimiterInfoMap,
      individualDelimiters,
      delimiters,
      selectionOffsets,
      scopeType
    };
    for (let currentNode = node; currentNode != null; currentNode = currentNode.parent) {
      if (!getNodeRange(currentNode).contains(selection)) {
        continue;
      }
      const pairOffsets = findSurroundingPairContainedInNode(
        context,
        currentNode
      );
      if (pairOffsets != null) {
        return extractSelectionFromSurroundingPairOffsets(
          document2,
          0,
          pairOffsets
        );
      }
    }
    return null;
  }
  function findSurroundingPairContainedInNode(context, node) {
    const {
      delimiterTextToDelimiterInfoMap,
      individualDelimiters,
      delimiters,
      selectionOffsets,
      scopeType
    } = context;
    const possibleDelimiterNodes = node.descendantsOfType(individualDelimiters.map(({ text }) => text)).filter((node2) => !(node2.text === "" && node2.hasError()));
    const delimiterOccurrences = possibleDelimiterNodes.map((delimiterNode) => {
      return {
        offsets: {
          start: delimiterNode.startIndex,
          end: delimiterNode.endIndex
        },
        get delimiterInfo() {
          const delimiterInfo = delimiterTextToDelimiterInfoMap[delimiterNode.type];
          if (delimiterInfo.delimiter === "angleBrackets" && inferDelimiterSide(delimiterNode) !== delimiterInfo.side && !isContainedInErrorNode(delimiterNode)) {
            return void 0;
          }
          const side = delimiterInfo.side === "unknown" && scopeType.forceDirection == null ? inferDelimiterSide(delimiterNode) : delimiterInfo.side;
          return {
            ...delimiterInfo,
            side
          };
        }
      };
    });
    return findSurroundingPairCore(
      scopeType,
      delimiterOccurrences,
      delimiters,
      selectionOffsets,
      // If we're not the root node of the parse tree (ie `node.parent !=
      // null`), we tell `findSurroundingPairCore` to bail if it finds a
      // delimiter adjacent to our selection, but doesn't find its opposite
      // delimiter within our list. We do so because it's possible that the
      // adjacent delimiter's opposite might be found when we run again on a
      // parent node later.
      node.parent != null
    );
  }
  function inferDelimiterSide(delimiterNode) {
    return delimiterNode.parent?.firstChild?.equals(delimiterNode) ? "left" : delimiterNode.parent?.lastChild?.equals(delimiterNode) ? "right" : "unknown";
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/findSurroundingPairTextBased.ts
  var import_lodash12 = __toESM(require_lodash(), 1);
  var INITIAL_SCAN_LENGTH = 200;
  var MAX_SCAN_LENGTH = 5e4;
  var SCAN_EXPANSION_FACTOR = 3;
  function findSurroundingPairTextBased(editor, range2, allowableRange, delimiters, scopeType) {
    const document2 = editor.document;
    const fullRange = allowableRange ?? document2.range;
    const individualDelimiters = getIndividualDelimiters(delimiters);
    const delimiterTextToDelimiterInfoMap = Object.fromEntries(
      individualDelimiters.map((individualDelimiter) => [
        individualDelimiter.text,
        individualDelimiter
      ])
    );
    const delimiterRegex = getDelimiterRegex(individualDelimiters);
    const fullRangeOffsets = {
      start: document2.offsetAt(fullRange.start),
      end: document2.offsetAt(fullRange.end)
    };
    const selectionOffsets = {
      start: document2.offsetAt(range2.start),
      end: document2.offsetAt(range2.end)
    };
    const context = {
      scopeType,
      delimiterRegex,
      delimiters,
      delimiterTextToDelimiterInfoMap
    };
    for (let scanLength = INITIAL_SCAN_LENGTH; scanLength < MAX_SCAN_LENGTH; scanLength *= SCAN_EXPANSION_FACTOR) {
      const currentRangeOffsets = {
        start: Math.max(
          fullRangeOffsets.start,
          selectionOffsets.end - scanLength / 2
        ),
        end: Math.min(
          fullRangeOffsets.end,
          selectionOffsets.end + scanLength / 2
        )
      };
      const currentRange = new Range(
        document2.positionAt(currentRangeOffsets.start),
        document2.positionAt(currentRangeOffsets.end)
      );
      if (!currentRange.contains(range2)) {
        continue;
      }
      const adjustedSelectionOffsets = {
        start: selectionOffsets.start - currentRangeOffsets.start,
        end: selectionOffsets.end - currentRangeOffsets.start
      };
      const pairOffsets = getDelimiterPairOffsets(
        context,
        document2.getText(currentRange),
        adjustedSelectionOffsets,
        currentRangeOffsets.start === fullRangeOffsets.start,
        currentRangeOffsets.end === fullRangeOffsets.end
      );
      if (pairOffsets != null) {
        return extractSelectionFromSurroundingPairOffsets(
          document2,
          currentRangeOffsets.start,
          pairOffsets
        );
      }
      if (currentRange.contains(fullRange)) {
        break;
      }
    }
    return null;
  }
  function getDelimiterRegex(individualDelimiters) {
    const individualDelimiterDisjunct = (0, import_lodash12.uniq)(
      individualDelimiters.map(({ text }) => text)
    ).map(import_lodash12.escapeRegExp).join("|");
    return new RegExp(`(?<!\\\\)(${individualDelimiterDisjunct})`, "gu");
  }
  function getDelimiterPairOffsets(context, text, selectionOffsets, isAtStartOfFullRange, isAtEndOfFullRange) {
    const {
      scopeType,
      delimiterTextToDelimiterInfoMap,
      delimiterRegex,
      delimiters
    } = context;
    const { forceDirection } = scopeType;
    const delimiterOccurrences = matchAll(
      text,
      delimiterRegex,
      (match, index) => {
        const startOffset = match.index;
        const matchText2 = match[0];
        let hasCachedDelimiterInfo = false;
        let cachedDelimiterInfo = void 0;
        return {
          offsets: {
            start: startOffset,
            end: startOffset + matchText2.length
          },
          get delimiterInfo() {
            if (hasCachedDelimiterInfo) {
              return cachedDelimiterInfo;
            }
            const rawDelimiterInfo = delimiterTextToDelimiterInfoMap[matchText2];
            const side = rawDelimiterInfo.side === "unknown" && forceDirection == null ? inferDelimiterSide2(
              text,
              delimiterOccurrences,
              index,
              rawDelimiterInfo?.delimiter,
              startOffset
            ) : rawDelimiterInfo.side;
            const delimiterInfo = { ...rawDelimiterInfo, side };
            hasCachedDelimiterInfo = true;
            cachedDelimiterInfo = delimiterInfo;
            return delimiterInfo;
          }
        };
      }
    );
    const surroundingPair = findSurroundingPairCore(
      scopeType,
      delimiterOccurrences,
      delimiters,
      selectionOffsets,
      !isAtStartOfFullRange || !isAtEndOfFullRange
    );
    if (surroundingPair == null || !isAtStartOfFullRange && surroundingPair.leftDelimiter.start === 0 || !isAtEndOfFullRange && surroundingPair.rightDelimiter.end === text.length - 1) {
      return null;
    }
    return surroundingPair;
  }
  function inferDelimiterSide2(fullText, delimiterOccurrences, index, delimiter, occurrenceStartOffset) {
    const previousOccurrence = index === 0 ? null : (0, import_lodash12.findLast)(
      delimiterOccurrences,
      (delimiterOccurrence) => delimiterOccurrence.delimiterInfo?.delimiter === delimiter,
      index - 1
    );
    if (previousOccurrence == null || fullText.substring(previousOccurrence.offsets.end, occurrenceStartOffset).includes("\n")) {
      return "left";
    }
    return previousOccurrence.delimiterInfo.side === "left" ? "right" : "left";
  }

  // packages/cursorless-engine/src/processTargets/modifiers/surroundingPair/index.ts
  function processSurroundingPair(languageDefinitions2, target, scopeType) {
    const pairInfo = processSurroundingPairCore(
      languageDefinitions2,
      target,
      scopeType
    );
    if (pairInfo == null) {
      return null;
    }
    return new SurroundingPairTarget({
      ...pairInfo,
      editor: target.editor,
      isReversed: target.isReversed
    });
  }
  function processSurroundingPairCore(languageDefinitions2, target, scopeType) {
    const { editor, contentRange: range2 } = target;
    const languageDefinition = languageDefinitions2.get(
      target.editor.document.languageId
    );
    const document2 = editor.document;
    const delimiters = complexDelimiterMap[scopeType.delimiter] ?? [scopeType.delimiter];
    let node;
    try {
      node = languageDefinitions2.getNodeAtLocation(document2, range2);
      if (nodeHasError(node)) {
        return findSurroundingPairTextBased(
          editor,
          range2,
          null,
          delimiters,
          scopeType
        );
      }
    } catch (err) {
      if (err.name === "UnsupportedLanguageError") {
        return findSurroundingPairTextBased(
          editor,
          range2,
          null,
          delimiters,
          scopeType
        );
      } else {
        throw err;
      }
    }
    const textFragmentRange = (() => {
      const textFragmentScopeHandler = languageDefinition?.getTextFragmentScopeHandler();
      if (textFragmentScopeHandler != null) {
        const containingScope = getContainingScopeTarget(
          target,
          textFragmentScopeHandler,
          0
        );
        return containingScope?.[0].contentRange;
      }
      const textFragmentExtractor = getTextFragmentExtractor(document2.languageId);
      if (textFragmentExtractor == null) {
        return document2.range;
      }
      const selectionWithEditor = {
        editor,
        selection: new Selection(range2.start, range2.end)
      };
      return textFragmentExtractor(node, selectionWithEditor);
    })();
    if (textFragmentRange != null) {
      const surroundingRange = findSurroundingPairTextBased(
        editor,
        range2,
        textFragmentRange,
        delimiters,
        scopeType
      );
      if (surroundingRange != null) {
        return surroundingRange;
      }
    }
    return findSurroundingPairParseTreeBased(
      editor,
      range2,
      node,
      delimiters,
      scopeType
    );
  }
  function nodeHasError(node, includeChildren = false) {
    if (nodeIsError(node)) {
      return true;
    }
    if (includeChildren) {
      if (node.children.some(nodeIsError)) {
        return true;
      }
    }
    if (node.parent != null) {
      return nodeHasError(node.parent, true);
    }
    return false;
  }
  function nodeIsError(node) {
    return node.type === "ERROR";
  }

  // packages/cursorless-engine/src/processTargets/modifiers/ItemStage/getIterationScope.ts
  function getIterationScope(languageDefinitions2, target) {
    let surroundingTarget = getSurroundingPair(languageDefinitions2, target);
    while (surroundingTarget != null) {
      if (useInteriorOfSurroundingTarget(
        languageDefinitions2,
        target,
        surroundingTarget
      )) {
        return {
          range: surroundingTarget.getInteriorStrict()[0].contentRange,
          boundary: getBoundary(surroundingTarget)
        };
      }
      surroundingTarget = getParentSurroundingPair(
        languageDefinitions2,
        target.editor,
        surroundingTarget
      );
    }
    return {
      range: fitRangeToLineContent(target.editor, target.contentRange)
    };
  }
  function useInteriorOfSurroundingTarget(languageDefinitions2, target, surroundingTarget) {
    const { contentRange } = target;
    if (contentRange.isEmpty) {
      const [left, right] = getBoundary(surroundingTarget);
      const pos = contentRange.start;
      if (pos.isEqual(left.start) || pos.isEqual(right.end)) {
        return false;
      }
      const line = target.editor.document.lineAt(pos);
      if (pos.isEqual(left.end) && characterIsWhitespaceOrMissing(line, pos.character)) {
        return false;
      }
      if (pos.isEqual(right.start) && characterIsWhitespaceOrMissing(line, pos.character - 1)) {
        return false;
      }
    } else {
      if (contentRange.isRangeEqual(surroundingTarget.contentRange)) {
        return false;
      }
      const [left, right] = getBoundary(surroundingTarget);
      if (contentRange.isRangeEqual(left) || contentRange.isRangeEqual(right)) {
        return false;
      }
    }
    const surroundingStringTarget = getStringSurroundingPair(
      languageDefinitions2,
      surroundingTarget
    );
    if (surroundingStringTarget != null && surroundingTarget.contentRange.start.isBeforeOrEqual(
      surroundingStringTarget.contentRange.start
    )) {
      return false;
    }
    return true;
  }
  function getBoundary(surroundingTarget) {
    return surroundingTarget.getBoundaryStrict().map((t) => t.contentRange);
  }
  function characterIsWhitespaceOrMissing(line, index) {
    return index < line.range.start.character || index >= line.range.end.character || line.text[index].trim() === "";
  }
  function getParentSurroundingPair(languageDefinitions2, editor, target) {
    const startOffset = editor.document.offsetAt(target.contentRange.start);
    if (startOffset === 0) {
      return null;
    }
    const position = editor.document.positionAt(startOffset - 1);
    return getSurroundingPair(
      languageDefinitions2,
      new PlainTarget({
        editor,
        contentRange: new Range(position, position),
        isReversed: false
      })
    );
  }
  function getSurroundingPair(languageDefinitions2, target) {
    return processSurroundingPair(languageDefinitions2, target, {
      type: "surroundingPair",
      delimiter: "collectionBoundary",
      requireStrongContainment: true
    });
  }
  function getStringSurroundingPair(languageDefinitions2, target) {
    return processSurroundingPair(languageDefinitions2, target, {
      type: "surroundingPair",
      delimiter: "string",
      requireStrongContainment: true
    });
  }

  // packages/cursorless-engine/src/processTargets/modifiers/ItemStage/tokenizeRange.ts
  function tokenizeRange(editor, interior, boundary) {
    const { document: document2 } = editor;
    const text = document2.getText(interior);
    const lexemes = text.split(/([,(){}<>[\]"'`])|(?<!\\)(\\"|\\'|\\`)/g).filter((lexeme) => lexeme != null && lexeme.length > 0);
    const joinedLexemes = joinLexemesBySkippingMatchingPairs(lexemes);
    const tokens = [];
    let offset = document2.offsetAt(interior.start);
    joinedLexemes.forEach((lexeme) => {
      if (lexeme.trim().length === 0) {
        offset += lexeme.length;
        return;
      }
      if (lexeme === separator) {
        tokens.push({
          type: "separator",
          range: new Range(
            document2.positionAt(offset),
            document2.positionAt(offset + lexeme.length)
          )
        });
      } else {
        const offsetStart = offset + (lexeme.length - lexeme.trimStart().length);
        tokens.push({
          type: "item",
          range: new Range(
            document2.positionAt(offsetStart),
            document2.positionAt(offsetStart + lexeme.trim().length)
          )
        });
      }
      offset += lexeme.length;
    });
    if (boundary != null) {
      return [
        { type: "boundary", range: boundary[0] },
        ...tokens,
        { type: "boundary", range: boundary[1] }
      ];
    }
    return tokens;
  }
  function joinLexemesBySkippingMatchingPairs(lexemes) {
    const result = [];
    let delimiterBalance = 0;
    let openingDelimiter = null;
    let closingDelimiter = null;
    let startIndex = -1;
    lexemes.forEach((lexeme, index) => {
      if (delimiterBalance > 0) {
        if (lexeme === closingDelimiter) {
          --delimiterBalance;
        } else if (lexeme === openingDelimiter) {
          ++delimiterBalance;
        }
      } else if (leftToRightMap2[lexeme] != null && lexemes.indexOf(leftToRightMap2[lexeme], index + 1) > -1) {
        openingDelimiter = lexeme;
        closingDelimiter = leftToRightMap2[lexeme];
        delimiterBalance = 1;
        if (startIndex < 0) {
          startIndex = index;
        }
      } else if (startIndex < 0) {
        startIndex = index;
      }
      const isSeparator = lexeme === separator && delimiterBalance === 0;
      if (isSeparator || index === lexemes.length - 1) {
        const endIndex = isSeparator ? index : index + 1;
        result.push(lexemes.slice(startIndex, endIndex).join(""));
        startIndex = -1;
        if (isSeparator) {
          result.push(lexeme);
        }
      }
    });
    return result;
  }
  var separator = ",";
  var leftToRightMap2 = {
    "(": ")",
    "{": "}",
    "<": ">",
    "[": "]",
    '"': '"',
    "'": "'",
    "`": "`"
  };

  // packages/cursorless-engine/src/processTargets/modifiers/ItemStage/ItemStage.ts
  var ItemStage = class {
    constructor(languageDefinitions2, modifier) {
      this.languageDefinitions = languageDefinitions2;
      this.modifier = modifier;
    }
    run(target) {
      try {
        return new LegacyContainingSyntaxScopeStage(
          this.languageDefinitions,
          this.modifier
        ).run(target);
      } catch (_error) {
      }
      if (this.modifier.type === "everyScope") {
        return this.getEveryTarget(this.languageDefinitions, target);
      }
      return [this.getSingleTarget(this.languageDefinitions, target)];
    }
    getEveryTarget(languageDefinitions2, target) {
      const itemInfos = getItemInfosForIterationScope(
        languageDefinitions2,
        target
      );
      const filteredItemInfos = target.hasExplicitRange ? filterItemInfos(target, itemInfos) : itemInfos;
      if (filteredItemInfos.length === 0) {
        throw new NoContainingScopeError(this.modifier.scopeType.type);
      }
      return filteredItemInfos.map(
        (itemInfo) => this.itemInfoToTarget(target, itemInfo)
      );
    }
    getSingleTarget(languageDefinitions2, target) {
      const itemInfos = getItemInfosForIterationScope(
        languageDefinitions2,
        target
      );
      const filteredItemInfos = filterItemInfos(target, itemInfos);
      if (filteredItemInfos.length === 0) {
        throw new NoContainingScopeError(this.modifier.scopeType.type);
      }
      const first = filteredItemInfos[0];
      const last = filteredItemInfos[filteredItemInfos.length - 1];
      const itemInfo = {
        contentRange: first.contentRange.union(last.contentRange),
        domain: first.domain.union(last.domain),
        leadingDelimiterRange: first.leadingDelimiterRange,
        trailingDelimiterRange: last.trailingDelimiterRange
      };
      const removalRange = itemInfo.leadingDelimiterRange != null && itemInfo.trailingDelimiterRange != null && getRangeLength(target.editor, itemInfo.leadingDelimiterRange) > getRangeLength(target.editor, itemInfo.trailingDelimiterRange) ? itemInfo.contentRange.union(itemInfo.leadingDelimiterRange) : void 0;
      return this.itemInfoToTarget(target, itemInfo, removalRange);
    }
    itemInfoToTarget(target, itemInfo, removalRange) {
      const insertionDelimiter = getInsertionDelimiter3(
        itemInfo.leadingDelimiterRange,
        itemInfo.trailingDelimiterRange
      );
      return new ScopeTypeTarget({
        scopeTypeType: this.modifier.scopeType.type,
        editor: target.editor,
        isReversed: target.isReversed,
        contentRange: itemInfo.contentRange,
        insertionDelimiter,
        leadingDelimiterRange: itemInfo.leadingDelimiterRange,
        trailingDelimiterRange: itemInfo.trailingDelimiterRange,
        removalRange
      });
    }
  };
  function getInsertionDelimiter3(leadingDelimiterRange, trailingDelimiterRange) {
    return leadingDelimiterRange != null && !leadingDelimiterRange.isSingleLine || trailingDelimiterRange != null && !trailingDelimiterRange.isSingleLine ? ",\n" : ", ";
  }
  function filterItemInfos(target, itemInfos) {
    return itemInfos.filter(
      (itemInfo) => itemInfo.domain.intersection(target.contentRange) != null
    );
  }
  function getItemInfosForIterationScope(languageDefinitions2, target) {
    const { range: range2, boundary } = getIterationScope(languageDefinitions2, target);
    return getItemsInRange(target.editor, range2, boundary);
  }
  function getItemsInRange(editor, interior, boundary) {
    const tokens = tokenizeRange(editor, interior, boundary);
    const itemInfos = [];
    tokens.forEach((token, i) => {
      if (token.type === "separator" || token.type === "boundary") {
        return;
      }
      const leadingDelimiterRange = (() => {
        if (tokens[i - 2]?.type === "item") {
          return new Range(tokens[i - 2].range.end, token.range.start);
        }
        if (tokens[i - 1]?.type === "separator") {
          return new Range(tokens[i - 1].range.start, token.range.start);
        }
        return void 0;
      })();
      const trailingDelimiterRange = (() => {
        if (tokens[i + 2]?.type === "item") {
          return new Range(token.range.end, tokens[i + 2].range.start);
        }
        if (tokens[i + 1]?.type === "separator") {
          return new Range(token.range.end, tokens[i + 1].range.end);
        }
        return void 0;
      })();
      const domainStart = tokens[i - 1]?.type === "boundary" || tokens[i - 1]?.type === "separator" ? tokens[i - 1].range.end : token.range.start;
      const domainEnd = tokens[i + 1]?.type === "boundary" || tokens[i + 1]?.type === "separator" ? tokens[i + 1].range.start : token.range.end;
      itemInfos.push({
        contentRange: token.range,
        leadingDelimiterRange,
        trailingDelimiterRange,
        domain: new Range(domainStart, domainEnd)
      });
    });
    return itemInfos;
  }

  // packages/cursorless-engine/src/processTargets/modifiers/LeadingTrailingStages.ts
  var NoDelimiterError = class extends Error {
    constructor(type2) {
      super(`Target has no ${type2} delimiter.`);
      this.name = "NoDelimiterError";
    }
  };
  var LeadingStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      return this.modifierStageFactory.create(containingTokenIfUntypedModifier).run(target).map((target2) => {
        const leading = target2.getLeadingDelimiterTarget();
        if (leading == null) {
          throw new NoDelimiterError("leading");
        }
        return leading;
      });
    }
  };
  var TrailingStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      return this.modifierStageFactory.create(containingTokenIfUntypedModifier).run(target).map((target2) => {
        const trailing = target2.getTrailingDelimiterTarget();
        if (trailing == null) {
          throw new NoDelimiterError("trailing");
        }
        return trailing;
      });
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/targetSequenceUtils.ts
  function createRangeTargetFromIndices(isReversed, targets, startIndex, endIndex) {
    assertIndices(targets, startIndex, endIndex);
    if (startIndex === endIndex) {
      return targets[startIndex];
    }
    return createContinuousRangeTarget(
      isReversed,
      targets[startIndex],
      targets[endIndex],
      true,
      true
    );
  }
  function getEveryScopeTargets(modifierStageFactory2, target, scopeType) {
    const containingStage = modifierStageFactory2.create({
      type: "everyScope",
      scopeType
    });
    return containingStage.run(target);
  }

  // packages/cursorless-engine/src/processTargets/modifiers/OrdinalScopeStage.ts
  var OrdinalScopeStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const targets = getEveryScopeTargets(
        this.modifierStageFactory,
        target,
        this.modifier.scopeType
      );
      const startIndex = this.modifier.start + (this.modifier.start < 0 ? targets.length : 0);
      const endIndex = startIndex + this.modifier.length - 1;
      if (this.modifier.isEvery) {
        return sliceStrict(targets, startIndex, endIndex);
      }
      return [
        createRangeTargetFromIndices(
          target.isReversed,
          targets,
          startIndex,
          endIndex
        )
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/PositionStage.ts
  var PositionStage = class {
    run(target) {
      const parameters = {
        editor: target.editor,
        isReversed: target.isReversed,
        contentRange: this.getContentRange(target.contentRange)
      };
      return [
        target.isRaw ? new RawSelectionTarget(parameters) : new PlainTarget({ ...parameters, isToken: false })
      ];
    }
  };
  var StartOfStage = class extends PositionStage {
    getContentRange(contentRange) {
      return contentRange.start.toEmptyRange();
    }
  };
  var EndOfStage = class extends PositionStage {
    getContentRange(contentRange) {
      return contentRange.end.toEmptyRange();
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/RangeModifierStage.ts
  var RangeModifierStage = class {
    constructor(modifierStageFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const anchorStage = this.modifierStageFactory.create(this.modifier.anchor);
      const activeStage = this.modifierStageFactory.create(this.modifier.active);
      const anchorTargets = anchorStage.run(target);
      const activeTargets = activeStage.run(target);
      if (anchorTargets.length !== 1 || activeTargets.length !== 1) {
        throw new Error("Expected single anchor and active target");
      }
      return [
        targetsToContinuousTarget(
          anchorTargets[0],
          activeTargets[0],
          this.modifier.excludeAnchor,
          this.modifier.excludeActive
        )
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/RawSelectionStage.ts
  var RawSelectionStage = class {
    constructor(modifier) {
      this.modifier = modifier;
    }
    run(target) {
      return [
        new RawSelectionTarget({
          editor: target.editor,
          contentRange: target.contentRange,
          isReversed: target.isReversed
        })
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/relativeScopeLegacy.ts
  var import_lodash13 = __toESM(require_lodash(), 1);

  // packages/cursorless-engine/src/processTargets/modifiers/TooFewScopesError.ts
  var TooFewScopesError = class extends Error {
    constructor(requestedLength, currentLength, scopeType) {
      super(
        `Requested ${requestedLength} ${scopeType}s, but ${currentLength} are already selected.`
      );
      this.name = "TooFewScopesError";
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/relativeScopeLegacy.ts
  function runLegacy(modifierStageFactory2, modifier, target) {
    const targets = getEveryScopeTargets(
      modifierStageFactory2,
      createTargetWithoutExplicitRange(target),
      modifier.scopeType
    );
    const containingIndices = getContainingIndices(target.contentRange, targets);
    return calculateIndicesAndCreateTarget(
      modifier,
      target,
      targets,
      containingIndices
    );
  }
  function calculateIndicesAndCreateTarget(modifier, target, targets, containingIndices) {
    const isForward = modifier.direction === "forward";
    const proximalIndex = computeProximalIndex(
      modifier,
      target.contentRange,
      targets,
      isForward,
      containingIndices
    );
    const distalIndex = isForward ? proximalIndex + modifier.length - 1 : proximalIndex - modifier.length + 1;
    const startIndex = Math.min(proximalIndex, distalIndex);
    const endIndex = Math.max(proximalIndex, distalIndex);
    return [
      createRangeTargetFromIndices(
        target.isReversed,
        targets,
        startIndex,
        endIndex
      )
    ];
  }
  function computeProximalIndex(modifier, inputTargetRange, targets, isForward, containingIndices) {
    const includeIntersectingScopes = modifier.offset === 0;
    if (containingIndices == null) {
      const adjacentTargetIndex = isForward ? targets.findIndex(
        (t) => t.contentRange.start.isAfter(inputTargetRange.start)
      ) : (0, import_lodash13.findLastIndex)(
        targets,
        (t) => t.contentRange.start.isBefore(inputTargetRange.start)
      );
      if (adjacentTargetIndex === -1) {
        throw new OutOfRangeError();
      }
      if (includeIntersectingScopes) {
        return adjacentTargetIndex;
      }
      return isForward ? adjacentTargetIndex + modifier.offset - 1 : adjacentTargetIndex - modifier.offset + 1;
    }
    const intersectingStartIndex = containingIndices.start;
    const intersectingEndIndex = containingIndices.end;
    if (includeIntersectingScopes) {
      const intersectingLength = intersectingEndIndex - intersectingStartIndex + 1;
      if (intersectingLength > modifier.length) {
        throw new TooFewScopesError(
          modifier.length,
          intersectingLength,
          modifier.scopeType.type
        );
      }
      return isForward ? intersectingStartIndex : intersectingEndIndex;
    }
    return isForward ? intersectingEndIndex + modifier.offset : intersectingStartIndex - modifier.offset;
  }
  function getContainingIndices(inputTargetRange, targets) {
    const targetsWithIntersection = targets.map((t, i) => ({
      index: i,
      intersection: t.contentRange.intersection(inputTargetRange)
    })).filter((t) => t.intersection != null);
    if (inputTargetRange.isEmpty) {
      if (targetsWithIntersection.length === 0) {
        return void 0;
      }
      const index = targetsWithIntersection.at(-1).index;
      return { start: index, end: index };
    }
    const targetsWithNonEmptyIntersection = targetsWithIntersection.filter((t) => !t.intersection.isEmpty).map((t) => t.index);
    if (targetsWithNonEmptyIntersection.length === 0) {
      return void 0;
    }
    return {
      start: targetsWithNonEmptyIntersection[0],
      end: targetsWithNonEmptyIntersection.at(-1)
    };
  }
  function createTargetWithoutExplicitRange(target) {
    return new UntypedTarget({
      editor: target.editor,
      isReversed: target.isReversed,
      contentRange: target.contentRange,
      hasExplicitRange: false
    });
  }

  // packages/cursorless-engine/src/processTargets/modifiers/RelativeScopeStage.ts
  var RelativeScopeStage = class {
    constructor(modifierStageFactory2, scopeHandlerFactory2, modifier) {
      this.modifierStageFactory = modifierStageFactory2;
      this.scopeHandlerFactory = scopeHandlerFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const scopeHandler = this.scopeHandlerFactory.create(
        this.modifier.scopeType,
        target.editor.document.languageId
      );
      if (scopeHandler == null) {
        return runLegacy(this.modifierStageFactory, this.modifier, target);
      }
      const scopes = Array.from(
        this.modifier.offset === 0 ? generateScopesInclusive(scopeHandler, target, this.modifier) : generateScopesExclusive(scopeHandler, target, this.modifier)
      );
      if (scopes.length < this.modifier.length) {
        throw new OutOfRangeError();
      }
      const { isReversed } = target;
      if (this.modifier.isEvery) {
        return scopes.flatMap((scope) => scope.getTargets(isReversed));
      }
      return constructScopeRangeTarget(
        isReversed,
        scopes[0],
        scopes[scopes.length - 1]
      );
    }
  };
  function generateScopesInclusive(scopeHandler, target, modifier) {
    const { editor, contentRange } = target;
    const { length: desiredScopeCount, direction } = modifier;
    const initialRange = getPreferredScopeTouchingPosition(
      scopeHandler,
      editor,
      direction === "forward" ? contentRange.start : contentRange.end,
      direction
    )?.domain;
    if (initialRange == null) {
      throw new NoContainingScopeError(modifier.scopeType.type);
    }
    return itake(
      desiredScopeCount,
      scopeHandler.generateScopes(
        editor,
        direction === "forward" ? initialRange.start : initialRange.end,
        direction,
        {
          skipAncestorScopes: true
        }
      )
    );
  }
  function generateScopesExclusive(scopeHandler, target, modifier) {
    const { editor, contentRange: inputRange } = target;
    const { length: desiredScopeCount, direction, offset } = modifier;
    const initialPosition = direction === "forward" ? inputRange.end : inputRange.start;
    const containment = inputRange.isEmpty ? "disallowed" : "disallowedIfStrict";
    return islice(
      scopeHandler.generateScopes(editor, initialPosition, direction, {
        containment,
        skipAncestorScopes: true
      }),
      offset - 1,
      offset + desiredScopeCount - 1
    );
  }

  // packages/cursorless-engine/src/processTargets/modifiers/SurroundingPairStage.ts
  var SurroundingPairStage = class {
    constructor(languageDefinitions2, modifier) {
      this.languageDefinitions = languageDefinitions2;
      this.modifier = modifier;
    }
    run(target) {
      if (this.modifier.type === "everyScope") {
        throw Error(`Unsupported every scope ${this.modifier.scopeType.type}`);
      }
      return processedSurroundingPairTarget(
        this.languageDefinitions,
        this.modifier,
        target
      );
    }
  };
  function processedSurroundingPairTarget(languageDefinitions2, modifier, target) {
    const outputTarget = processSurroundingPair(
      languageDefinitions2,
      target,
      modifier.scopeType
    );
    if (outputTarget == null) {
      throw new Error("Couldn't find containing pair");
    }
    return [outputTarget];
  }

  // packages/cursorless-engine/src/processTargets/modifiers/VisibleStage.ts
  var VisibleStage = class {
    constructor(modifier) {
      this.modifier = modifier;
    }
    run(target) {
      return target.editor.visibleRanges.map(
        (range2) => new PlainTarget({
          editor: target.editor,
          isReversed: target.isReversed,
          contentRange: range2
        })
      );
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeTypeStages/BoundedNonWhitespaceStage.ts
  var BoundedNonWhitespaceSequenceStage = class {
    constructor(languageDefinitions2, modifierStageFactory2, modifier) {
      this.languageDefinitions = languageDefinitions2;
      this.modifierStageFactory = modifierStageFactory2;
      this.modifier = modifier;
    }
    run(target) {
      const paintStage = this.modifierStageFactory.create({
        type: this.modifier.type,
        scopeType: { type: "nonWhitespaceSequence" }
      });
      const paintTargets = paintStage.run(target);
      const pairInfo = processSurroundingPair(this.languageDefinitions, target, {
        type: "surroundingPair",
        delimiter: "any",
        requireStrongContainment: true
      });
      if (pairInfo == null) {
        return paintTargets;
      }
      const targets = paintTargets.flatMap((paintTarget) => {
        const contentRange = paintTarget.contentRange.intersection(
          pairInfo.getInteriorStrict()[0].contentRange
        );
        if (contentRange == null || contentRange.isEmpty) {
          return [];
        }
        return [
          new TokenTarget({
            editor: target.editor,
            isReversed: target.isReversed,
            contentRange
          })
        ];
      });
      if (targets.length === 0) {
        throw new NoContainingScopeError(this.modifier.scopeType.type);
      }
      return targets;
    }
  };

  // packages/cursorless-engine/src/processTargets/modifiers/scopeTypeStages/NotebookCellStage.ts
  var NotebookCellStage = class {
    constructor(modifier) {
      this.modifier = modifier;
    }
    run(target) {
      if (this.modifier.type === "everyScope") {
        throw new Error(`Every ${this.modifier.type} not yet implemented`);
      }
      return [
        new NotebookCellTarget({
          editor: target.editor,
          isReversed: target.isReversed,
          contentRange: target.contentRange
        })
      ];
    }
  };

  // packages/cursorless-engine/src/processTargets/ModifierStageFactoryImpl.ts
  var ModifierStageFactoryImpl = class {
    constructor(languageDefinitions2, storedTargets2, scopeHandlerFactory2) {
      this.languageDefinitions = languageDefinitions2;
      this.storedTargets = storedTargets2;
      this.scopeHandlerFactory = scopeHandlerFactory2;
      this.create = this.create.bind(this);
    }
    create(modifier) {
      switch (modifier.type) {
        case "startOf":
          return new StartOfStage();
        case "endOf":
          return new EndOfStage();
        case "extendThroughStartOf":
          return new HeadStage(this, modifier);
        case "extendThroughEndOf":
          return new TailStage(this, modifier);
        case "toRawSelection":
          return new RawSelectionStage(modifier);
        case "interiorOnly":
          return new InteriorOnlyStage(this, modifier);
        case "excludeInterior":
          return new ExcludeInteriorStage(this, modifier);
        case "leading":
          return new LeadingStage(this, modifier);
        case "trailing":
          return new TrailingStage(this, modifier);
        case "visible":
          return new VisibleStage(modifier);
        case "containingScope":
          return new ContainingScopeStage(
            this,
            this.scopeHandlerFactory,
            modifier
          );
        case "everyScope":
          if (modifier.scopeType.type === "instance") {
            return new InstanceStage(this, this.storedTargets, modifier);
          }
          return new EveryScopeStage(this, this.scopeHandlerFactory, modifier);
        case "ordinalScope":
          if (modifier.scopeType.type === "instance") {
            return new InstanceStage(this, this.storedTargets, modifier);
          }
          return new OrdinalScopeStage(this, modifier);
        case "relativeScope":
          if (modifier.scopeType.type === "instance") {
            return new InstanceStage(this, this.storedTargets, modifier);
          }
          return new RelativeScopeStage(this, this.scopeHandlerFactory, modifier);
        case "keepContentFilter":
          return new KeepContentFilterStage(modifier);
        case "keepEmptyFilter":
          return new KeepEmptyFilterStage(modifier);
        case "cascading":
          return new CascadingStage(this, modifier);
        case "modifyIfUntyped":
          return new ModifyIfUntypedStage(this, modifier);
        case "range":
          return new RangeModifierStage(this, modifier);
        case "inferPreviousMark":
          throw Error(
            `Unexpected modifier '${modifier.type}'; it should have been removed during inference`
          );
      }
    }
    /**
     * Any scope type that has not been fully migrated to the new
     * {@link ScopeHandler} setup should have a branch in this `switch` statement.
     * Once the scope type is fully migrated, remove the branch and the legacy
     * modifier stage.
     *
     * Note that it is possible for a scope type to be partially migrated.  For
     * example, we could support modern scope handlers for a certain scope type in
     * Ruby, but not yet in Python.
     *
     * @param modifier The modifier for which to get the modifier stage
     * @returns A scope stage implementing the modifier for the given scope type
     */
    getLegacyScopeStage(modifier) {
      switch (modifier.scopeType.type) {
        case "notebookCell":
          return new NotebookCellStage(modifier);
        case "boundedNonWhitespaceSequence":
          return new BoundedNonWhitespaceSequenceStage(
            this.languageDefinitions,
            this,
            modifier
          );
        case "collectionItem":
          return new ItemStage(this.languageDefinitions, modifier);
        case "surroundingPair":
          return new SurroundingPairStage(
            this.languageDefinitions,
            modifier
          );
        default:
          return new LegacyContainingSyntaxScopeStage(
            this.languageDefinitions,
            modifier
          );
      }
    }
  };

  // packages/cursorless-engine/src/actions/proseTargetsStandalone.ts
  var FAKE_IDE = {
    configuration: {
      getOwnConfiguration: (key) => key === "wordSeparators" ? ["_"] : void 0,
      onDidChangeConfiguration: () => ({ dispose: () => {
      } })
    },
    capabilities: { commands: {} },
    clipboard: void 0,
    messages: { showMessage: () => Promise.resolve(void 0) },
    activeTextEditor: void 0
  };
  injectIde(FAKE_IDE);
  var UnsupportedLanguageError2 = class extends Error {
    constructor() {
      super("Prose overlay has no parse tree");
      this.name = "UnsupportedLanguageError";
    }
  };
  var languageDefinitions = {
    get: () => void 0,
    getNodeAtLocation: () => {
      throw new UnsupportedLanguageError2();
    }
  };
  var storedTargets = new StoredTargetMap();
  var scopeHandlerFactory = new ScopeHandlerFactoryImpl(languageDefinitions);
  var modifierStageFactory = new ModifierStageFactoryImpl(
    languageDefinitions,
    storedTargets,
    scopeHandlerFactory
  );
  var ProseTargetsDocument = class {
    constructor(text) {
      this.text = text;
      this.uri = {
        toString: () => "prose://overlay",
        scheme: "prose",
        path: "/overlay",
        authority: "",
        query: "",
        fragment: "",
        fsPath: "/overlay",
        with: () => this.uri,
        toJSON: () => ({ scheme: "prose", path: "/overlay" })
      };
      this.languageId = "plaintext";
      this.version = 1;
      this.lineCount = 1;
      this.eol = 1;
      this.range = new Range(0, 0, 0, text.length);
    }
    offsetAt(pos) {
      return Math.min(Math.max(0, pos.character), this.text.length);
    }
    positionAt(offset) {
      return new Position(0, Math.min(Math.max(0, offset), this.text.length));
    }
    getText(range2) {
      if (range2 == null)
        return this.text;
      return this.text.slice(this.offsetAt(range2.start), this.offsetAt(range2.end));
    }
    lineAt(_lineOrPos) {
      return {
        text: this.text,
        lineNumber: 0,
        range: new Range(0, 0, 0, this.text.length),
        rangeIncludingLineBreak: new Range(0, 0, 0, this.text.length),
        firstNonWhitespaceCharacterIndex: 0,
        lastNonWhitespaceCharacterIndex: this.text.length,
        isEmptyOrWhitespace: this.text.trim().length === 0
      };
    }
  };
  var ProseTargetsEditor = class {
    constructor(text, initialSelection) {
      this.id = "prose-overlay-editor-0";
      this.isActive = true;
      this.options = {};
      this.document = new ProseTargetsDocument(text);
      this.selections = [initialSelection];
      this.visibleRanges = [new Range(0, 0, 0, text.length)];
    }
    isEqual(other) {
      return other.id === this.id;
    }
  };
  var ProseHatMap = class {
    constructor(json2, editor) {
      this.tokens = /* @__PURE__ */ new Map();
      for (const entry of json2.entries) {
        const range2 = new Range(0, entry.startCol, 0, entry.endCol);
        const token = {
          editor,
          range: range2,
          text: entry.text,
          offsets: { start: entry.startCol, end: entry.endCol }
        };
        this.tokens.set(`${entry.color}:${entry.grapheme}`, token);
      }
    }
    getToken(hatStyle, character) {
      const key = `${hatStyle}:${character}`;
      const tok = this.tokens.get(key);
      if (!tok) {
        throw new Error(`No token for hat '${hatStyle}' '${character}'`);
      }
      return tok;
    }
    getEntries() {
      return Array.from(this.tokens.entries());
    }
  };
  function proseResolveTarget(targetJson, documentJson, hatMapJson, _cursorJson) {
    try {
      const target = JSON.parse(targetJson);
      const doc = JSON.parse(documentJson);
      const hatMap = JSON.parse(hatMapJson);
      const anchor = new Position(0, doc.cursorAnchorChar);
      const active = new Position(0, doc.cursorActiveChar);
      const sel = new Selection(anchor, active);
      const editor = new ProseTargetsEditor(doc.text, sel);
      const hats = new ProseHatMap(hatMap, editor);
      FAKE_IDE.activeTextEditor = editor;
      const markStageFactory = new MarkStageFactoryImpl(hats, storedTargets);
      const runner = new TargetPipelineRunner(
        modifierStageFactory,
        markStageFactory
      );
      markStageFactory.setPipelineRunner(runner);
      const targets = runner.run(target);
      if (targets.length === 0) {
        return JSON.stringify({ error: "no targets produced" });
      }
      const contentRanges = targets.map((t) => ({
        start: { line: t.contentRange.start.line, character: t.contentRange.start.character },
        end: { line: t.contentRange.end.line, character: t.contentRange.end.character },
        isReversed: t.isReversed
      }));
      return JSON.stringify({ contentRanges });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return JSON.stringify({ error: msg });
    } finally {
      FAKE_IDE.activeTextEditor = void 0;
    }
  }
  globalThis.proseResolveTarget = proseResolveTarget;
})();
/*! Bundled license information:

lodash/lodash.js:
  (**
   * @license
   * Lodash <https://lodash.com/>
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   *)

itertools/dist/index.js:
  (* istanbul ignore else -- @preserve *)
  (* istanbul ignore if -- @preserve *)

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.0 https://github.com/nodeca/js-yaml @license MIT *)
*/
