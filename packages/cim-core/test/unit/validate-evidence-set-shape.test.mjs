import test from "node:test";
import assert from "node:assert/strict";
import { validateEvidenceSetShape } from "../../dist/validate/validate-evidence-set-shape.js";

function createValidStep(stepIndex = 0) {
  return {
    cim_version: "0.1",
    root_id: "serhat-s-001",
    step_index: stepIndex,
    previous_step_hash:
      "1111111111111111111111111111111111111111111111111111111111111111",
    state_hash:
      "2222222222222222222222222222222222222222222222222222222222222222",
    timestamp_utc: "2026-04-15T00:20:00Z",
    step_hash:
      "3333333333333333333333333333333333333333333333333333333333333333"
  };
}

test("validateEvidenceSetShape accepts an empty evidence set", () => {
  assert.deepEqual(validateEvidenceSetShape([]), {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  });
});

test("validateEvidenceSetShape rejects non-array evidence inputs", () => {
  assert.deepEqual(validateEvidenceSetShape("bad"), {
    is_broken: true,
    reason_code: "INVALID_FIELD_TYPE",
    reason_detail: "Evidence set must be an array.",
    break_index: null
  });
});

test("validateEvidenceSetShape rejects malformed evidence entries", () => {
  const valid = createValidStep(0);
  const invalid = {
    ...createValidStep(1),
    timestamp_utc: "2026-04-15 00:20:00Z"
  };

  assert.deepEqual(validateEvidenceSetShape([valid, invalid]), {
    is_broken: true,
    reason_code: "INVALID_FIELD_ENCODING",
    reason_detail:
      "Malformed evidence entry at array index 1: Invalid field encoding: timestamp_utc.",
    break_index: 1
  });
});

test("validateEvidenceSetShape rejects malformed non-object entries", () => {
  assert.deepEqual(validateEvidenceSetShape([createValidStep(0), null]), {
    is_broken: true,
    reason_code: "INVALID_FIELD_TYPE",
    reason_detail:
      "Malformed evidence entry at array index 1: Trace step must be an object.",
    break_index: null
  });
});
