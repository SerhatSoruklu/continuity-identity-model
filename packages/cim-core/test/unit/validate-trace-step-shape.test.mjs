import test from "node:test";
import assert from "node:assert/strict";
import { validateTraceStepShape } from "../../dist/validate/validate-trace-step-shape.js";

function createValidStep() {
  return {
    cim_version: "0.1",
    root_id: "serhat-s-001",
    step_index: 3,
    previous_step_hash:
      "1111111111111111111111111111111111111111111111111111111111111111",
    state_hash:
      "2222222222222222222222222222222222222222222222222222222222222222",
    timestamp_utc: "2026-04-15T00:20:00Z",
    step_hash:
      "3333333333333333333333333333333333333333333333333333333333333333"
  };
}

test("validateTraceStepShape accepts a well-formed trace step", () => {
  assert.deepEqual(validateTraceStepShape(createValidStep()), {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  });
});

test("validateTraceStepShape rejects missing required fields deterministically", () => {
  const step = createValidStep();
  delete step.state_hash;

  assert.deepEqual(validateTraceStepShape(step), {
    is_broken: true,
    reason_code: "MISSING_REQUIRED_FIELD",
    reason_detail: "Missing required field: state_hash.",
    break_index: 3
  });
});

test("validateTraceStepShape rejects wrong field types", () => {
  const step = {
    ...createValidStep(),
    root_id: 123
  };

  assert.deepEqual(validateTraceStepShape(step), {
    is_broken: true,
    reason_code: "INVALID_FIELD_TYPE",
    reason_detail: "Invalid field type: root_id must be a string.",
    break_index: 3
  });
});

test("validateTraceStepShape rejects invalid hex encodings", () => {
  const step = {
    ...createValidStep(),
    previous_step_hash:
      "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ"
  };

  assert.deepEqual(validateTraceStepShape(step), {
    is_broken: true,
    reason_code: "INVALID_FIELD_ENCODING",
    reason_detail: "Invalid field encoding: previous_step_hash.",
    break_index: 3
  });
});

test("validateTraceStepShape rejects invalid timestamp format", () => {
  const step = {
    ...createValidStep(),
    timestamp_utc: "2026-04-15 00:20:00Z"
  };

  assert.deepEqual(validateTraceStepShape(step), {
    is_broken: true,
    reason_code: "INVALID_FIELD_ENCODING",
    reason_detail: "Invalid field encoding: timestamp_utc.",
    break_index: 3
  });
});

test("validateTraceStepShape rejects unsupported cim_version", () => {
  const step = {
    ...createValidStep(),
    cim_version: "0.2"
  };

  assert.deepEqual(validateTraceStepShape(step), {
    is_broken: true,
    reason_code: "UNSUPPORTED_CIM_VERSION",
    reason_detail: "Unsupported cim_version: 0.2.",
    break_index: 3
  });
});

test("validateTraceStepShape rejects malformed top-level step values", () => {
  assert.deepEqual(validateTraceStepShape("not-a-step"), {
    is_broken: true,
    reason_code: "INVALID_FIELD_TYPE",
    reason_detail: "Trace step must be an object.",
    break_index: null
  });
});
