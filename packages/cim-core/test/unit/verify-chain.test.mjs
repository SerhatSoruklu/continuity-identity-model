import test from "node:test";
import assert from "node:assert/strict";
import { verifyChain } from "../../dist/verify/verify-chain.js";
import {
  createRootTrustAnchor,
  createThreeStepChain,
  createTraceStep
} from "./verifier-test-helpers.mjs";

test("verifyChain returns UNKNOWN for empty evidence", () => {
  assert.deepEqual(verifyChain({ evidence_set: [] }), {
    status: "UNKNOWN",
    reason_code: "NO_CIM_DATA",
    reason_detail: "No CIM data supplied.",
    break_index: null,
    evaluated_root_id: null,
    evaluated_head_step_index: null
  });
});

test("verifyChain returns VERIFIED for rooted continuity with matching anchor", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(
    verifyChain({
      evidence_set: evidenceSet,
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0])
    }),
    {
      status: "VERIFIED",
      reason_code: "ROOTED_CONTINUITY_VERIFIED",
      reason_detail:
        "Full rooted continuity is established and the root trust anchor matches.",
      break_index: null,
      evaluated_root_id: evidenceSet[0].root_id,
      evaluated_head_step_index: evidenceSet[2].step_index
    }
  );
});

test("verifyChain returns DEGRADED for rooted chains missing an anchor", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(verifyChain({ evidence_set: evidenceSet }), {
    status: "DEGRADED",
    reason_code: "ROOT_TRUST_ANCHOR_MISSING",
    reason_detail:
      "CIM data is internally valid, but the root trust anchor is missing.",
    break_index: null,
    evaluated_root_id: evidenceSet[0].root_id,
    evaluated_head_step_index: evidenceSet[2].step_index
  });
});

test("verifyChain returns BROKEN at the first canonical protocol failure", () => {
  const evidenceSet = createThreeStepChain();
  const brokenStep = {
    ...evidenceSet[2],
    step_hash:
      "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
  };

  assert.deepEqual(
    verifyChain({
      evidence_set: [evidenceSet[0], evidenceSet[1], brokenStep]
    }),
    {
      status: "BROKEN",
      reason_code: "STEP_HASH_MISMATCH",
      reason_detail: "Step hash mismatch detected at step_index 2.",
      break_index: 2,
      evaluated_root_id: evidenceSet[0].root_id,
      evaluated_head_step_index: brokenStep.step_index
    }
  );
});

test("verifyChain rejects invalid top-level input deterministically", () => {
  assert.throws(
    () => verifyChain(null),
    (error) =>
      error instanceof Error &&
      error.name === "CimError" &&
      error.code === "INVALID_ARGUMENT" &&
      error.message === "verifyChain requires an input object with an evidence_set field."
  );
});

test("verifyChain returns DEGRADED for a chain segment even when an anchor is supplied", () => {
  const evidenceSet = createThreeStepChain();
  const segment = evidenceSet.slice(1);

  assert.deepEqual(
    verifyChain({
      evidence_set: segment,
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0])
    }),
    {
      status: "DEGRADED",
      reason_code: "CHAIN_SEGMENT_ONLY",
      reason_detail:
        "CIM data is internally valid, but the evidence set is only a chain segment.",
      break_index: null,
      evaluated_root_id: segment[0].root_id,
      evaluated_head_step_index: segment[1].step_index
    }
  );
});
