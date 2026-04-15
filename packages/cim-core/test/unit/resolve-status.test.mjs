import test from "node:test";
import assert from "node:assert/strict";
import { resolveStatus } from "../../dist/verify/resolve-status.js";
import {
  createRootTrustAnchor,
  createThreeStepChain
} from "./verifier-test-helpers.mjs";

test("resolveStatus returns UNKNOWN when no CIM data is supplied", () => {
  assert.deepEqual(
    resolveStatus({
      evidence_set: [],
      break_detection: {
        is_broken: false,
        reason_code: null,
        reason_detail: null,
        break_index: null
      }
    }),
    {
      status: "UNKNOWN",
      reason_code: "NO_CIM_DATA",
      reason_detail: "No CIM data supplied.",
      break_index: null,
      evaluated_root_id: null,
      evaluated_head_step_index: null
    }
  );
});

test("resolveStatus returns VERIFIED for a rooted chain with matching anchor", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(
    resolveStatus({
      evidence_set: evidenceSet,
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0]),
      break_detection: {
        is_broken: false,
        reason_code: null,
        reason_detail: null,
        break_index: null
      }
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

test("resolveStatus returns DEGRADED for segment-only or missing-anchor cases", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(
    resolveStatus({
      evidence_set: evidenceSet.slice(1),
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0]),
      break_detection: {
        is_broken: false,
        reason_code: null,
        reason_detail: null,
        break_index: null
      }
    }),
    {
      status: "DEGRADED",
      reason_code: "CHAIN_SEGMENT_ONLY",
      reason_detail:
        "CIM data is internally valid, but the evidence set is only a chain segment.",
      break_index: null,
      evaluated_root_id: evidenceSet[1].root_id,
      evaluated_head_step_index: evidenceSet[2].step_index
    }
  );

  assert.deepEqual(
    resolveStatus({
      evidence_set: evidenceSet,
      break_detection: {
        is_broken: false,
        reason_code: null,
        reason_detail: null,
        break_index: null
      }
    }),
    {
      status: "DEGRADED",
      reason_code: "ROOT_TRUST_ANCHOR_MISSING",
      reason_detail:
        "CIM data is internally valid, but the root trust anchor is missing.",
      break_index: null,
      evaluated_root_id: evidenceSet[0].root_id,
      evaluated_head_step_index: evidenceSet[2].step_index
    }
  );
});

test("resolveStatus passes through BROKEN diagnostics exactly", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(
    resolveStatus({
      evidence_set: evidenceSet,
      break_detection: {
        is_broken: true,
        reason_code: "STEP_HASH_MISMATCH",
        reason_detail: "Step hash mismatch detected at step_index 2.",
        break_index: 2
      }
    }),
    {
      status: "BROKEN",
      reason_code: "STEP_HASH_MISMATCH",
      reason_detail: "Step hash mismatch detected at step_index 2.",
      break_index: 2,
      evaluated_root_id: evidenceSet[0].root_id,
      evaluated_head_step_index: evidenceSet[2].step_index
    }
  );
});
