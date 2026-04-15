import test from "node:test";
import assert from "node:assert/strict";
import { detectBreakConditions } from "../../dist/verify/detect-break-conditions.js";
import {
  createRootTrustAnchor,
  createThreeStepChain,
  createTraceStep
} from "./verifier-test-helpers.mjs";

test("detectBreakConditions returns valid for a rooted matching chain", () => {
  const evidenceSet = createThreeStepChain();

  assert.deepEqual(
    detectBreakConditions({
      evidence_set: evidenceSet,
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0])
    }),
    {
      is_broken: false,
      reason_code: null,
      reason_detail: null,
      break_index: null
    }
  );
});

test("detectBreakConditions stops at step hash mismatch before later semantic failures", () => {
  const badRoot = {
    ...createTraceStep({
      step_index: 0,
      previous_step_hash:
        "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
    }),
    step_hash:
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  };

  assert.deepEqual(
    detectBreakConditions({
      evidence_set: [badRoot]
    }),
    {
      is_broken: true,
      reason_code: "STEP_HASH_MISMATCH",
      reason_detail: "Step hash mismatch detected at step_index 0.",
      break_index: 0
    }
  );
});

test("detectBreakConditions detects non-contiguous indices after ordering passes", () => {
  const step0 = createTraceStep({ step_index: 0 });
  const step2 = createTraceStep({
    step_index: 2,
    previous_step_hash: step0.step_hash
  });

  assert.deepEqual(
    detectBreakConditions({
      evidence_set: [step0, step2]
    }),
    {
      is_broken: true,
      reason_code: "NON_CONTIGUOUS_STEP_INDEX",
      reason_detail: "Non-contiguous step_index detected at step_index 2.",
      break_index: 2
    }
  );
});

test("detectBreakConditions treats anchor mismatch as broken and segment plus anchor as valid-to-degrade", () => {
  const evidenceSet = createThreeStepChain();
  const badAnchor = {
    root_id: evidenceSet[0].root_id,
    root_step_hash:
      "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
  };

  assert.deepEqual(
    detectBreakConditions({
      evidence_set: evidenceSet,
      root_trust_anchor: badAnchor
    }),
    {
      is_broken: true,
      reason_code: "ROOT_TRUST_ANCHOR_MISMATCH",
      reason_detail: "Root trust anchor does not match the supplied root step.",
      break_index: 0
    }
  );

  assert.deepEqual(
    detectBreakConditions({
      evidence_set: evidenceSet.slice(1),
      root_trust_anchor: createRootTrustAnchor(evidenceSet[0])
    }),
    {
      is_broken: false,
      reason_code: null,
      reason_detail: null,
      break_index: null
    }
  );
});
