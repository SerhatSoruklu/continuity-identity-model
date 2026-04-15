import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
import { validateTraceStepShape } from "./validate-trace-step-shape.js";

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

export function validateEvidenceSetShape(
  evidenceSet: readonly TraceStep[] | unknown
): BreakDetectionResult {
  if (!Array.isArray(evidenceSet)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Evidence set must be an array.",
      null
    );
  }

  for (let entryIndex = 0; entryIndex < evidenceSet.length; entryIndex += 1) {
    const result = validateTraceStepShape(evidenceSet[entryIndex]);

    if (result.is_broken) {
      return {
        ...result,
        reason_detail: `Malformed evidence entry at array index ${entryIndex}: ${result.reason_detail}`
      };
    }
  }

  return buildValid();
}
