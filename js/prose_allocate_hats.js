// GENERATED — do not edit. Rebuild via `bun scripts/build-js.ts` from ~/code/allocate-hats.
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/common/types.ts
  var Position = class {
    constructor(line, character) {
      this.line = line;
      this.character = character;
    }
  };
  var Range = class {
    constructor(start, end) {
      __publicField(this, "start");
      __publicField(this, "end");
      this.start = start;
      this.end = end;
    }
  };

  // src/common/CompositeKeyMap.ts
  var CompositeKeyMap = class {
    /**
     *
     * @param hashFunction A function that maps from a key to a list whose entries can be converted to string
     */
    constructor(hashFunction) {
      this.hashFunction = hashFunction;
      __publicField(this, "map", {});
    }
    hash(key) {
      return this.hashFunction(key).join("\0");
    }
    set(key, item) {
      this.map[this.hash(key)] = item;
      return this;
    }
    has(key) {
      return this.hash(key) in this.map;
    }
    get(key) {
      return this.map[this.hash(key)];
    }
    delete(key) {
      delete this.map[this.hash(key)];
      return this;
    }
    clear() {
      this.map = {};
      return this;
    }
  };

  // src/common/DefaultMap.ts
  var DefaultMap = class extends Map {
    /**
     * @param getDefaultValue A function that returns the default value for a given key
     */
    constructor(getDefaultValue) {
      super();
      this.getDefaultValue = getDefaultValue;
    }
    get(key) {
      const currentValue = super.get(key);
      if (currentValue != null) {
        return currentValue;
      }
      const value = this.getDefaultValue(key);
      this.set(key, value);
      return value;
    }
  };

  // src/vendor/HatMetrics.ts
  function memoize(fn) {
    const cache = /* @__PURE__ */ new Map();
    return (arg) => {
      if (!cache.has(arg)) {
        cache.set(arg, fn(arg));
      }
      return cache.get(arg);
    };
  }
  function min(arr) {
    return arr.length ? Math.min(...arr) : void 0;
  }
  var negativePenalty = ({ penalty }) => -penalty;
  function hatOldTokenRank(hatOldTokenRanks) {
    return ({ grapheme: { text: grapheme }, style }) => {
      const hatOldTokenRank2 = hatOldTokenRanks.get({
        grapheme,
        hatStyle: style
      });
      return hatOldTokenRank2 == null ? Infinity : -hatOldTokenRank2;
    };
  }
  function minimumTokenRankContainingGrapheme(tokenRank, graphemeTokenRanks) {
    const coreMetric = memoize((graphemeText) => {
      return min(graphemeTokenRanks[graphemeText].filter((r) => r > tokenRank)) ?? Infinity;
    });
    return ({ grapheme: { text } }) => coreMetric(text);
  }
  function isOldTokenHat(oldTokenHat) {
    return (hat) => hat.grapheme.text === oldTokenHat?.grapheme && hat.style === oldTokenHat?.hatStyle ? 1 : 0;
  }
  function penaltyEquivalenceClass(hatStability) {
    switch (hatStability) {
      case "greedy" /* greedy */:
        return ({ penalty }) => -penalty;
      case "balanced" /* balanced */:
        return ({ penalty }) => -(penalty < 2 ? 0 : 1);
      case "stable" /* stable */:
        return (_) => 0;
    }
  }

  // src/vendor/maxByFirstDiffering.ts
  function maxByFirstDiffering(arr, fns) {
    if (arr.length === 0) {
      return void 0;
    }
    let remainingValues = arr;
    for (const fn of fns) {
      if (remainingValues.length === 1) {
        return remainingValues[0];
      }
      remainingValues = maxByAllowingTies(remainingValues, fn);
    }
    return remainingValues[0];
  }
  function maxByAllowingTies(arr, fn) {
    let best = -Infinity;
    const keep = [];
    for (const item of arr) {
      const value = fn(item);
      if (value < best) {
        continue;
      }
      if (value > best) {
        best = value;
        keep.length = 0;
      }
      keep.push(item);
    }
    return keep;
  }

  // src/vendor/chooseTokenHat.ts
  function chooseTokenHat({ hatOldTokenRanks, graphemeTokenRanks }, hatStability, tokenRank, oldTokenHat, candidates) {
    return maxByFirstDiffering(candidates, [
      // 1. Discard any hats that are sufficiently worse than the best hat that we
      //    wouldn't use them even if they were our old hat
      penaltyEquivalenceClass(hatStability),
      // 2. Use our old hat if it's still in the running
      isOldTokenHat(oldTokenHat),
      // 3. Use a free hat if possible; if not, steal the hat of the token with
      //    lowest rank
      hatOldTokenRank(hatOldTokenRanks),
      // 4. Narrow to the hats with the lowest penalty
      negativePenalty,
      // 5. Prefer hats that sit on a grapheme that doesn't appear in any highly
      //    ranked token
      minimumTokenRankContainingGrapheme(tokenRank, graphemeTokenRanks)
    ]);
  }

  // src/vendor/getHatRankingContext.ts
  function getHatRankingContext(tokens, oldTokenHatMap, tokenGraphemeSplitter) {
    const graphemeTokenRanks = {};
    const hatOldTokenRanks = new CompositeKeyMap(({ grapheme, hatStyle }) => [grapheme, hatStyle]);
    tokens.forEach(({ token, rank }) => {
      const existingTokenHat = oldTokenHatMap.get(token);
      if (existingTokenHat != null) {
        hatOldTokenRanks.set(existingTokenHat, rank);
      }
      tokenGraphemeSplitter.getTokenGraphemes(token.text).forEach(({ text: graphemeText }) => {
        let tokenRanksForGrapheme;
        if (graphemeText in graphemeTokenRanks) {
          tokenRanksForGrapheme = graphemeTokenRanks[graphemeText];
        } else {
          tokenRanksForGrapheme = [];
          graphemeTokenRanks[graphemeText] = tokenRanksForGrapheme;
        }
        tokenRanksForGrapheme.push(rank);
      });
    });
    return {
      hatOldTokenRanks,
      graphemeTokenRanks
    };
  }

  // src/vendor/getTokenComparator.ts
  function getTokenComparator(selectionDisplayLine, selectionCharacterIndex) {
    return (token1, token2) => {
      const token1LineDiff = Math.abs(token1.displayLine - selectionDisplayLine);
      const token2LineDiff = Math.abs(token2.displayLine - selectionDisplayLine);
      if (token1LineDiff < token2LineDiff) {
        return -1;
      }
      if (token1LineDiff > token2LineDiff) {
        return 1;
      }
      const token1CharacterDiff = Math.abs(
        token1.range.start.character - selectionCharacterIndex
      );
      const token2CharacterDiff = Math.abs(
        token2.range.start.character - selectionCharacterIndex
      );
      return token1CharacterDiff - token2CharacterDiff;
    };
  }

  // src/rank.ts
  function rankTokensByProximity(tokens, referencePosition) {
    if (tokens.length === 0) {
      return [];
    }
    const lines = /* @__PURE__ */ new Set([referencePosition.line]);
    for (const token of tokens) {
      lines.add(token.range.start.line);
    }
    const sortedLines = [...lines].sort((a, b) => a - b);
    const displayLineMap = new Map(
      sortedLines.map((line, index) => [line, index])
    );
    const withDisplayLine = tokens.map((token) => ({
      ...token,
      displayLine: displayLineMap.get(token.range.start.line)
    }));
    withDisplayLine.sort(
      getTokenComparator(
        displayLineMap.get(referencePosition.line),
        referencePosition.character
      )
    );
    return withDisplayLine.map((token, index) => ({ token, rank: -index }));
  }

  // src/splitter.ts
  function deburr(str) {
    return str.normalize("NFC").replace(/[\u0300-\u036f\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]/g, "");
  }
  var KNOWN_SYMBOLS = [
    "!",
    "#",
    "$",
    "%",
    "&",
    "'",
    "(",
    ")",
    "*",
    "+",
    ",",
    "-",
    ".",
    "/",
    ":",
    ";",
    "<",
    "=",
    ">",
    "?",
    "@",
    "[",
    "\\",
    "]",
    "^",
    "_",
    "`",
    "{",
    "|",
    "}",
    "~",
    "\xA3",
    '"'
  ];
  var UNKNOWN_GRAPHEME = "[unk]";
  var KNOWN_GRAPHEME_MATCHER = new RegExp(
    `^([a-zA-Z0-9]|${KNOWN_SYMBOLS.map(
      (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    ).join("|")})$`,
    "u"
  );
  var GRAPHEME_SPLIT_SOURCE = String.raw`\p{L}\p{M}*|[\p{N}\p{P}\p{S}]`;
  var GRAPHEME_SPLIT_FLAGS = "gu";
  var StandaloneGraphemeSplitter = class {
    getTokenGraphemes(tokenText) {
      const re = new RegExp(GRAPHEME_SPLIT_SOURCE, GRAPHEME_SPLIT_FLAGS);
      const results = [];
      let match;
      while ((match = re.exec(tokenText)) != null) {
        results.push({
          text: this.normalizeGrapheme(match[0]),
          tokenStartOffset: match.index,
          tokenEndOffset: match.index + match[0].length
        });
      }
      return results;
    }
    normalizeGrapheme(raw) {
      let val = raw.normalize("NFC").toLowerCase();
      val = deburr(val);
      if (!KNOWN_GRAPHEME_MATCHER.test(val)) {
        val = UNKNOWN_GRAPHEME;
      }
      return val;
    }
  };

  // src/index.ts
  var HAT_COLORS = [
    "gray",
    "blue",
    "green",
    "red",
    "pink",
    "yellow",
    "purple",
    "black",
    "white"
  ];
  var HAT_COLOR_PENALTIES = {
    gray: 0,
    blue: 1,
    green: 1,
    red: 1,
    pink: 2,
    yellow: 2,
    purple: 2,
    black: 3,
    white: 3
  };
  var HAT_SHAPES = [
    "ex",
    "fox",
    "wing",
    "hole",
    "frame",
    "curve",
    "eye",
    "play",
    "bolt",
    "crosshairs"
  ];
  function buildColorStyles() {
    const out = {};
    for (const color of HAT_COLORS) {
      out[color] = { penalty: HAT_COLOR_PENALTIES[color] };
    }
    return out;
  }
  function buildColorShapeStyles() {
    const out = {};
    for (const color of HAT_COLORS) {
      const colorPenalty = HAT_COLOR_PENALTIES[color];
      out[color] = { penalty: colorPenalty };
      for (const shape of HAT_SHAPES) {
        out[`${color}-${shape}`] = { penalty: colorPenalty + 1 };
      }
    }
    return out;
  }
  var FAKE_EDITOR = { id: "allocate-hats" };
  function makeToken(input, index) {
    const line = input.position?.line ?? 0;
    const character = input.position?.character ?? index;
    const start = new Position(line, character);
    const end = new Position(line, character + 1);
    return {
      editor: FAKE_EDITOR,
      text: input.text,
      // offsets.start doubles as the stable token identity (= input index);
      // range carries the (possibly caller-supplied) document position used
      // for proximity ranking.
      range: new Range(start, end),
      offsets: { start: index, end: index + 1 }
    };
  }
  function getTokenRemainingHatCandidates(splitter, token, graphemeRemainingHatCandidates, enabledHatStyles) {
    const candidates = [];
    const graphemes = splitter.getTokenGraphemes(token.text);
    for (const grapheme of graphemes) {
      for (const style of graphemeRemainingHatCandidates.get(grapheme.text)) {
        candidates.push({
          grapheme,
          style,
          penalty: enabledHatStyles[style]?.penalty ?? 99
        });
      }
    }
    return candidates;
  }
  function allocateHats(options) {
    const {
      tokens,
      oldAssignments = [],
      stability = "balanced" /* balanced */,
      enabledHatStyles = buildColorStyles(),
      cursorIndex,
      cursorPosition
    } = options;
    const hatStability = stability;
    const splitter = new StandaloneGraphemeSplitter();
    const enabledHatStyleNames = Object.keys(enabledHatStyles);
    const tokenObjects = tokens.map((t, i) => makeToken(t, i));
    const allRanked = tokens.every((t) => typeof t.rank === "number");
    const referencePosition = cursorPosition ? new Position(cursorPosition.line, cursorPosition.character) : new Position(0, cursorIndex ?? tokens.length);
    const rankedTokens = allRanked ? tokens.map((t, i) => ({ token: tokenObjects[i], rank: t.rank })) : rankTokensByProximity(tokenObjects, referencePosition);
    const tokenOldHatMap = new CompositeKeyMap(
      ({ editor, offsets }) => [editor.id, offsets.start, offsets.end]
    );
    for (const { tokenIdx, grapheme, styleName } of oldAssignments) {
      if (tokenIdx >= 0 && tokenIdx < tokens.length) {
        const token = tokenObjects[tokenIdx];
        tokenOldHatMap.set(token, {
          hatStyle: styleName,
          grapheme,
          token,
          hatRange: token.range
        });
      }
    }
    const context = getHatRankingContext(rankedTokens, tokenOldHatMap, splitter);
    const graphemeRemainingHatCandidates = new DefaultMap(
      () => [...enabledHatStyleNames]
    );
    const sortedRanked = [...rankedTokens].sort((a, b) => b.rank - a.rank);
    const result = [];
    for (const { token, rank } of sortedRanked) {
      const candidates = getTokenRemainingHatCandidates(
        splitter,
        token,
        graphemeRemainingHatCandidates,
        enabledHatStyles
      );
      const chosen = chooseTokenHat(
        context,
        hatStability,
        rank,
        tokenOldHatMap.get(token),
        candidates
      );
      if (chosen == null) {
        continue;
      }
      graphemeRemainingHatCandidates.set(
        chosen.grapheme.text,
        graphemeRemainingHatCandidates.get(chosen.grapheme.text).filter((s) => s !== chosen.style)
      );
      result.push({
        tokenIdx: token.offsets.start,
        charIdx: chosen.grapheme.tokenStartOffset,
        grapheme: chosen.grapheme.text,
        styleName: String(chosen.style)
      });
    }
    result.sort((a, b) => a.tokenIdx - b.tokenIdx);
    return result;
  }

  // src/proseCompat.ts
  function resolveEnabledHatStyles(enabledStylesJson) {
    if (enabledStylesJson == null || enabledStylesJson === "" || enabledStylesJson === "null") {
      return buildColorStyles();
    }
    try {
      const parsed = JSON.parse(enabledStylesJson);
      if (parsed == null || typeof parsed !== "object") {
        return buildColorStyles();
      }
      const validated = {};
      let count = 0;
      for (const [k, v] of Object.entries(parsed)) {
        const p = v?.penalty;
        if (typeof p === "number" && Number.isFinite(p)) {
          validated[k] = { penalty: p };
          count += 1;
        }
      }
      if (count === 0) {
        return buildColorStyles();
      }
      return validated;
    } catch {
      return buildColorStyles();
    }
  }
  function proseAllocateHats(tokensJson, oldAssignmentsJson, stability, cursorGapJson = "-1", enabledStylesJson) {
    const tokens = JSON.parse(tokensJson);
    const oldAssignments = JSON.parse(oldAssignmentsJson);
    const cursorGap = JSON.parse(cursorGapJson);
    const oldCore = oldAssignments.map(
      ({ tokenIdx, charIdx, letter, color, styleName }) => ({
        tokenIdx,
        charIdx,
        grapheme: letter,
        styleName: styleName != null && styleName !== "" ? styleName : color
      })
    );
    const assignments = allocateHats({
      tokens: tokens.map((text) => ({ text })),
      oldAssignments: oldCore,
      stability,
      enabledHatStyles: resolveEnabledHatStyles(enabledStylesJson ?? null),
      cursorIndex: cursorGap >= 0 ? cursorGap : tokens.length
    });
    const result = {};
    for (const { tokenIdx, charIdx, grapheme, styleName } of assignments) {
      const dashIdx = styleName.indexOf("-");
      const color = dashIdx >= 0 ? styleName.slice(0, dashIdx) : styleName;
      result[String(tokenIdx)] = {
        charIdx,
        letter: grapheme,
        color,
        styleName
      };
    }
    return JSON.stringify(result);
  }
  function proseBuildEnabledHatStyles(includeShapes = false) {
    return JSON.stringify(
      includeShapes ? buildColorShapeStyles() : buildColorStyles()
    );
  }

  // src/bundle.ts
  globalThis.proseAllocateHats = proseAllocateHats;
  globalThis.proseBuildEnabledHatStyles = proseBuildEnabledHatStyles;
  globalThis.allocateHats = allocateHats;
  globalThis.buildColorStyles = buildColorStyles;
  globalThis.buildColorShapeStyles = buildColorShapeStyles;
})();
