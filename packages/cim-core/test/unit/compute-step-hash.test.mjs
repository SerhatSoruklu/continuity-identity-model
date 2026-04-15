import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { computeStepHash } from "../../dist/hash/compute-step-hash.js";

const step = {
  cim_version: "0.1",
  root_id: "serhat-s-001",
  step_index: 7,
  previous_step_hash:
    "1111111111111111111111111111111111111111111111111111111111111111",
  state_hash:
    "2222222222222222222222222222222222222222222222222222222222222222",
  timestamp_utc: "2026-04-14T23:59:59Z"
};

test("computeStepHash matches the exact spec preimage", () => {
  const expectedPreimage =
    "0.1\n" +
    "serhat-s-001\n" +
    "7\n" +
    "1111111111111111111111111111111111111111111111111111111111111111\n" +
    "2222222222222222222222222222222222222222222222222222222222222222\n" +
    "2026-04-14T23:59:59Z";

  const expectedHash = createHash("sha256")
    .update(expectedPreimage, "utf8")
    .digest("hex");

  assert.equal(computeStepHash(step), expectedHash);
  assert.match(computeStepHash(step), /^[0-9a-f]{64}$/);
});

test("computeStepHash uses newline delimiters exactly", () => {
  const specHash = computeStepHash(step);

  const carriageReturnHash = createHash("sha256")
    .update(
      [
        step.cim_version,
        step.root_id,
        "7",
        step.previous_step_hash,
        step.state_hash,
        step.timestamp_utc
      ].join("\r\n"),
      "utf8"
    )
    .digest("hex");

  assert.notEqual(specHash, carriageReturnHash);
});

test("computeStepHash serializes step_index in base-10 with no padding", () => {
  const specHash = computeStepHash(step);

  const paddedHash = createHash("sha256")
    .update(
      [
        step.cim_version,
        step.root_id,
        "007",
        step.previous_step_hash,
        step.state_hash,
        step.timestamp_utc
      ].join("\n"),
      "utf8"
    )
    .digest("hex");

  assert.notEqual(specHash, paddedHash);
});

test("computeStepHash is deterministic for repeated identical input", () => {
  const left = computeStepHash(step);
  const right = computeStepHash(step);

  assert.equal(left, right);
});
