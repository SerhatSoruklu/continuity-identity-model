import test from "node:test";
import assert from "node:assert/strict";
import { verifyEvidenceOrder } from "../../dist/verify/verify-evidence-order.js";
import { createTraceStep } from "./verifier-test-helpers.mjs";

test("verifyEvidenceOrder accepts strictly increasing step_index order", () => {
  const evidence = [
    createTraceStep({ step_index: 0 }),
    createTraceStep({ step_index: 1 }),
    createTraceStep({ step_index: 2 })
  ];

  assert.deepEqual(verifyEvidenceOrder(evidence), {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  });
});

test("verifyEvidenceOrder rejects duplicate step_index values", () => {
  const evidence = [
    createTraceStep({ step_index: 0 }),
    createTraceStep({ step_index: 1 }),
    createTraceStep({ step_index: 1 })
  ];

  assert.deepEqual(verifyEvidenceOrder(evidence), {
    is_broken: true,
    reason_code: "DUPLICATE_STEP_INDEX",
    reason_detail: "Duplicate step_index detected at step_index 1.",
    break_index: 1
  });
});

test("verifyEvidenceOrder rejects descending evidence order", () => {
  const evidence = [
    createTraceStep({ step_index: 0 }),
    createTraceStep({ step_index: 2 }),
    createTraceStep({ step_index: 1 })
  ];

  assert.deepEqual(verifyEvidenceOrder(evidence), {
    is_broken: true,
    reason_code: "EVIDENCE_NOT_STRICTLY_ORDERED",
    reason_detail: "Evidence set is not supplied in strictly increasing step_index order.",
    break_index: 1
  });
});
