import test from "node:test";
import assert from "node:assert/strict";
import { TextEncoder } from "node:util";
import { computeStateHash } from "../../dist/hash/compute-state-hash.js";

test("computeStateHash hashes canonical bytes exactly", () => {
  const encoder = new TextEncoder();
  const value = encoder.encode("canonical-state");

  assert.equal(
    computeStateHash(value),
    "3ca94736b8ca435ff820c57c4c804ef69260c23bb9d2f577e4b9e1f09637a113"
  );
});

test("computeStateHash is deterministic for repeated identical input", () => {
  const left = computeStateHash("deterministic-state");
  const right = computeStateHash("deterministic-state");

  assert.equal(left, right);
});
