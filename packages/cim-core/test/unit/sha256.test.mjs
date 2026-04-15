import test from "node:test";
import assert from "node:assert/strict";
import { sha256 } from "../../dist/hash/sha256.js";

test("sha256 returns stable lowercase hex output", () => {
  const value = sha256("abc");

  assert.equal(
    value,
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  );
  assert.match(value, /^[0-9a-f]{64}$/);
});

test("sha256 returns identical output for repeated identical input", () => {
  const left = sha256("continuity");
  const right = sha256("continuity");

  assert.equal(left, right);
});
