// Standalone smoke test — Node only. Validates the fixture, packs it twice (must be reproducible) and checks the new §19.8 fields.
import assert from "node:assert/strict";
import { readFileSync, mkdirSync } from "node:fs";
import { validateManifest } from "../lib/manifest.mjs";
import { packDirectory } from "../lib/pack.mjs";

const base = JSON.parse(readFileSync("tests/fixtures/demo-ext/manifest.json", "utf8"));
assert.ok(validateManifest(base).ok, "fixture manifest is valid");
mkdirSync(".out", { recursive: true });
const a = packDirectory("tests/fixtures/demo-ext", ".out"), b = packDirectory("tests/fixtures/demo-ext", ".out");
assert.equal(a.sha256, b.sha256, "reproducible package");
assert.ok(validateManifest({ ...base, os: ["windows"], platforms: ["desktop"], api: { min: 1 }, docs: "README.md" }).ok);
assert.equal(validateManifest({ ...base, api: { min: 99 } }).ok, false);
assert.equal(validateManifest({ ...base, platforms: ["mobile"], os: ["windows"] }).ok, false);
console.log("✓ RavenSyntha smoke test passed");
