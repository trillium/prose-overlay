#!/usr/bin/env bun
/**
 * build-js.ts
 *
 * Builds the prose-overlay QuickJS bundles from cursorless source.
 *
 *   bun scripts/build-js.ts targets    # prose_resolve_targets.js  (target/scope resolver)
 *   bun scripts/build-js.ts hats       # prose_allocate_hats.js    (hat allocator)
 *   bun scripts/build-js.ts actions    # prose_actions.js          (action geometries)
 *   bun scripts/build-js.ts all        # all three
 *
 * Resolves the cursorless source dir from CURSORLESS_DIR (env), defaulting to
 * ~/code/cursorless. The hats bundle is the exception: as of 2026-07-07 it
 * builds from the standalone allocate-hats package (ALLOCATE_HATS_DIR, default
 * ~/code/allocate-hats) — byte-identical output verified by that package's
 * prose-equivalence golden suite against the retired cursorless-fork bundle.
 * Writes bundles into ~/code/prose-overlay/js/, which Talon reads directly
 * because the live plugin path is a symlink to this repo.
 *
 * After each build, prints raw + gzip sizes. (The old targets ≤ 1.5× hats
 * ratio cap from migration ISA brain-z6m4 was retired with the allocate-hats
 * swap — the 14KB hats bundle makes that ratio meaningless.)
 */

import { execSync } from "child_process";
import { resolve, dirname } from "path";
import { existsSync, readFileSync } from "fs";
import { gzipSync } from "zlib";

const PROSE_OVERLAY_DIR = resolve(import.meta.dir, "..");
const JS_OUT_DIR = `${PROSE_OVERLAY_DIR}/js`;
const CURSORLESS_DIR = process.env.CURSORLESS_DIR || `${process.env.HOME}/code/cursorless`;
const ALLOCATE_HATS_DIR = process.env.ALLOCATE_HATS_DIR || `${process.env.HOME}/code/allocate-hats`;

interface BundleSpec {
  name: string;
  source: string;          // relative to srcDir
  srcDir: string;          // absolute repo the bundle builds from
  outfile: string;         // absolute
}

const BUNDLES: Record<"targets" | "hats" | "actions", BundleSpec> = {
  targets: {
    name: "prose_resolve_targets.js",
    source: "packages/cursorless-engine/src/actions/proseTargetsStandalone.ts",
    srcDir: CURSORLESS_DIR,
    outfile: `${JS_OUT_DIR}/prose_resolve_targets.js`,
  },
  hats: {
    name: "prose_allocate_hats.js",
    source: "src/bundle.ts",
    srcDir: ALLOCATE_HATS_DIR,
    outfile: `${JS_OUT_DIR}/prose_allocate_hats.js`,
  },
  actions: {
    name: "prose_actions.js",
    source: "packages/cursorless-engine/src/actions/proseActionsStandalone.ts",
    srcDir: CURSORLESS_DIR,
    outfile: `${JS_OUT_DIR}/prose_actions.js`,
  },
};

function preflight(spec: BundleSpec): void {
  const srcAbs = `${spec.srcDir}/${spec.source}`;
  if (!existsSync(spec.srcDir)) {
    throw new Error(`Bundle source dir ${spec.srcDir} does not exist`);
  }
  if (!existsSync(srcAbs)) {
    throw new Error(`Bundle source not found: ${srcAbs}`);
  }
  if (!existsSync(JS_OUT_DIR)) {
    throw new Error(`Output dir missing: ${JS_OUT_DIR}`);
  }
}

function build(spec: BundleSpec): { rawBytes: number; gzipBytes: number } {
  preflight(spec);

  const banner = `// GENERATED — do not edit. Rebuild via \`bun scripts/build-js.ts\` from ${spec.srcDir.replace(process.env.HOME || "", "~")}.`;
  const cmd = [
    "bunx esbuild",
    `"${spec.source}"`,
    "--bundle",
    "--format=iife",
    "--platform=browser",
    "--target=es2020",
    `"--alias:lodash-es=lodash"`,
    `--banner:js='${banner}'`,
    `--outfile="${spec.outfile}"`,
  ].join(" ");

  console.log(`[build] ${spec.name}`);
  console.log(`  src:  ${spec.srcDir}/${spec.source}`);
  console.log(`  out:  ${spec.outfile}`);

  const t0 = Date.now();
  execSync(cmd, { cwd: spec.srcDir, stdio: "inherit" });
  const elapsed = Date.now() - t0;

  const raw = readFileSync(spec.outfile);
  const gz = gzipSync(raw);
  console.log(`  raw:  ${raw.length.toLocaleString()} B (${(raw.length / 1024).toFixed(1)} KB)`);
  console.log(`  gzip: ${gz.length.toLocaleString()} B (${(gz.length / 1024).toFixed(1)} KB)`);
  console.log(`  time: ${elapsed} ms`);
  return { rawBytes: raw.length, gzipBytes: gz.length };
}

function main(): void {
  const arg = process.argv[2];
  if (!arg || !["targets", "hats", "actions", "all"].includes(arg)) {
    console.error("Usage: bun scripts/build-js.ts <targets|hats|actions|all>");
    process.exit(2);
  }

  if (arg === "targets") {
    build(BUNDLES.targets);
    return;
  }
  if (arg === "hats") {
    build(BUNDLES.hats);
    return;
  }
  if (arg === "actions") {
    build(BUNDLES.actions);
    return;
  }
  // all
  build(BUNDLES.targets);
  console.log();
  build(BUNDLES.hats);
  console.log();
  build(BUNDLES.actions);
}

main();
