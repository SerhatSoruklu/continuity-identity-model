import test from "node:test";
import assert from "node:assert/strict";
import { verifyRootAnchor } from "../../dist/verify/verify-root-anchor.js";
import {
  createRootTrustAnchor,
  createTraceStep
} from "./verifier-test-helpers.mjs";

test("verifyRootAnchor accepts a matching root trust anchor", () => {
  const rootStep = createTraceStep({ step_index: 0 });
  const rootTrustAnchor = createRootTrustAnchor(rootStep);

  assert.deepEqual(
    verifyRootAnchor({ root_step: rootStep, root_trust_anchor: rootTrustAnchor }),
    {
      is_broken: false,
      reason_code: null,
      reason_detail: null,
      break_index: null
    }
  );
});

test("verifyRootAnchor accepts absent anchor or absent root step", () => {
  const rootStep = createTraceStep({ step_index: 0 });

  assert.deepEqual(verifyRootAnchor({ root_step: rootStep }), {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  });

  assert.deepEqual(
    verifyRootAnchor({
      root_step: null,
      root_trust_anchor: createRootTrustAnchor(rootStep)
    }),
    {
      is_broken: false,
      reason_code: null,
      reason_detail: null,
      break_index: null
    }
  );
});

test("verifyRootAnchor rejects a mismatched root trust anchor", () => {
  const rootStep = createTraceStep({ step_index: 0 });
  const rootTrustAnchor = {
    root_id: rootStep.root_id,
    root_step_hash:
      "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
  };

  assert.deepEqual(
    verifyRootAnchor({ root_step: rootStep, root_trust_anchor: rootTrustAnchor }),
    {
      is_broken: true,
      reason_code: "ROOT_TRUST_ANCHOR_MISMATCH",
      reason_detail: "Root trust anchor does not match the supplied root step.",
      break_index: 0
    }
  );
});
