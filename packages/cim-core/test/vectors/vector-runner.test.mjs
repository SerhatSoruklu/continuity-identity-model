import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifyChain } from "../../dist/verify/verify-chain.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..", "..");
const vectorsRoot = path.join(packageRoot, "vectors");
const manifestPath = path.join(vectorsRoot, "manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

function normalizeInput(input) {
  if (input.root_trust_anchor === null) {
    return {
      evidence_set: input.evidence_set
    };
  }

  return {
    evidence_set: input.evidence_set,
    root_trust_anchor: input.root_trust_anchor
  };
}

test("vector manifest is pinned to CIM v0.1", () => {
  assert.equal(manifest.version, "0.1");
  assert.ok(Array.isArray(manifest.vectors));
});

for (const relativeVectorPath of manifest.vectors) {
  test(`conformance vector: ${relativeVectorPath}`, () => {
    const absoluteVectorPath = path.join(vectorsRoot, relativeVectorPath);
    const vector = JSON.parse(readFileSync(absoluteVectorPath, "utf8"));
    const actual = verifyChain(normalizeInput(vector.input));

    for (const [key, expectedValue] of Object.entries(vector.expected)) {
      assert.deepEqual(actual[key], expectedValue, `${vector.name}: mismatched ${key}`);
    }
  });
}
