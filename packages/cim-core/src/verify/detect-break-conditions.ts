import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { VerifyChainInput } from "../types/verification-result.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
import { validateEvidenceSetShape } from "../validate/validate-evidence-set-shape.js";
import { verifyEvidenceOrder } from "./verify-evidence-order.js";
import { verifyRootAnchor } from "./verify-root-anchor.js";
import { verifyStep } from "./verify-step.js";

function buildBroken(
  reasonCode: BreakDetectionResult["reason_code"],
  reasonDetail: string,
  breakIndex: number | null
): BreakDetectionResult {
  return {
    is_broken: true,
    reason_code: reasonCode,
    reason_detail: reasonDetail,
    break_index: breakIndex
  };
}

function buildValid(): BreakDetectionResult {
  return {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  };
}

export function detectBreakConditions(
  input: VerifyChainInput
): BreakDetectionResult {
  const evidenceSetShapeResult = validateEvidenceSetShape(input.evidence_set);

  if (evidenceSetShapeResult.is_broken) {
    return evidenceSetShapeResult;
  }

  if (input.evidence_set.length === 0) {
    return buildValid();
  }

  const evidenceOrderResult = verifyEvidenceOrder(input.evidence_set);

  if (evidenceOrderResult.is_broken) {
    return evidenceOrderResult;
  }

  for (let index = 0; index < input.evidence_set.length; index += 1) {
    const currentStep = input.evidence_set[index];

    if (currentStep === undefined) {
      continue;
    }

    const previousStep =
      index > 0 ? input.evidence_set[index - 1] : undefined;
    const stepResult = verifyStep(currentStep, previousStep);

    if (stepResult.is_broken) {
      return stepResult;
    }
  }

  const seenStepIndexByRoot = new Set<string>();
  const previousHashChildren = new Map<string, string>();

  for (const step of input.evidence_set) {
    const stepIdentity = `${step.root_id}:${step.step_index}`;

    if (seenStepIndexByRoot.has(stepIdentity)) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.CONFLICTING_STEP_AT_INDEX,
        `Conflicting step detected for root_id ${step.root_id} at step_index ${step.step_index}.`,
        step.step_index
      );
    }

    seenStepIndexByRoot.add(stepIdentity);

    if (step.step_index === 0) {
      continue;
    }

    const existingChildStepHash = previousHashChildren.get(step.previous_step_hash);

    if (
      existingChildStepHash !== undefined &&
      existingChildStepHash !== step.step_hash
    ) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.FORK_DETECTED_IN_EVIDENCE_SET,
        `Fork detected in the supplied evidence set at step_index ${step.step_index}.`,
        step.step_index
      );
    }

    previousHashChildren.set(step.previous_step_hash, step.step_hash);
  }

  const firstStep = input.evidence_set[0];
  const rootStep = firstStep?.step_index === 0 ? firstStep : null;
  const rootAnchorResult =
    input.root_trust_anchor === undefined
      ? verifyRootAnchor({
          root_step: rootStep
        })
      : verifyRootAnchor({
          root_step: rootStep,
          root_trust_anchor: input.root_trust_anchor
        });

  if (rootAnchorResult.is_broken) {
    return rootAnchorResult;
  }

  return buildValid();
}
