import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";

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

export function verifyEvidenceOrder(
  evidenceSet: readonly TraceStep[]
): BreakDetectionResult {
  let previousStep: TraceStep | null = null;

  for (const currentStep of evidenceSet) {
    if (previousStep === null) {
      previousStep = currentStep;
      continue;
    }

    if (currentStep.step_index === previousStep.step_index) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.DUPLICATE_STEP_INDEX,
        `Duplicate step_index detected at step_index ${currentStep.step_index}.`,
        currentStep.step_index
      );
    }

    if (currentStep.step_index < previousStep.step_index) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.EVIDENCE_NOT_STRICTLY_ORDERED,
        "Evidence set is not supplied in strictly increasing step_index order.",
        currentStep.step_index
      );
    }

    previousStep = currentStep;
  }

  return buildValid();
}
