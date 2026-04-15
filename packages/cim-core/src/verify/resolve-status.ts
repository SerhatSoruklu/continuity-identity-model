import type { BreakDetectionResult } from "../types/diagnostics.js";
import type {
  VerifyChainInput,
  VerificationResult
} from "../types/verification-result.js";
import { CIM_STATUS } from "../constants/cim-status.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
import { buildDiagnosticReason } from "../diagnostics/build-diagnostic-reason.js";

export interface ResolveStatusInput extends VerifyChainInput {
  readonly break_detection: BreakDetectionResult;
}

export function resolveStatus(input: ResolveStatusInput): VerificationResult {
  const firstStep = input.evidence_set[0];
  const headStep = input.evidence_set[input.evidence_set.length - 1];
  const evaluatedRootId = firstStep?.root_id ?? null;
  const evaluatedHeadStepIndex = headStep?.step_index ?? null;

  if (input.break_detection.is_broken) {
    return {
      status: CIM_STATUS.BROKEN,
      reason_code: input.break_detection.reason_code ?? DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      reason_detail: input.break_detection.reason_detail ?? "A break condition was detected.",
      break_index: input.break_detection.break_index,
      evaluated_root_id: evaluatedRootId,
      evaluated_head_step_index: evaluatedHeadStepIndex
    };
  }

  if (input.evidence_set.length === 0) {
    const diagnostic = buildDiagnosticReason(
      DIAGNOSTIC_REASON_CODES.NO_CIM_DATA,
      "No CIM data supplied."
    );

    return {
      status: CIM_STATUS.UNKNOWN,
      reason_code: diagnostic.reason_code,
      reason_detail: diagnostic.reason_detail,
      break_index: null,
      evaluated_root_id: null,
      evaluated_head_step_index: null
    };
  }

  if (firstStep !== undefined && firstStep.step_index === 0 && input.root_trust_anchor !== undefined) {
    const diagnostic = buildDiagnosticReason(
      DIAGNOSTIC_REASON_CODES.ROOTED_CONTINUITY_VERIFIED,
      "Full rooted continuity is established and the root trust anchor matches."
    );

    return {
      status: CIM_STATUS.VERIFIED,
      reason_code: diagnostic.reason_code,
      reason_detail: diagnostic.reason_detail,
      break_index: null,
      evaluated_root_id: evaluatedRootId,
      evaluated_head_step_index: evaluatedHeadStepIndex
    };
  }

  if (firstStep !== undefined && firstStep.step_index > 0) {
    const diagnostic = buildDiagnosticReason(
      DIAGNOSTIC_REASON_CODES.CHAIN_SEGMENT_ONLY,
      "CIM data is internally valid, but the evidence set is only a chain segment."
    );

    return {
      status: CIM_STATUS.DEGRADED,
      reason_code: diagnostic.reason_code,
      reason_detail: diagnostic.reason_detail,
      break_index: null,
      evaluated_root_id: evaluatedRootId,
      evaluated_head_step_index: evaluatedHeadStepIndex
    };
  }

  const diagnostic = buildDiagnosticReason(
    DIAGNOSTIC_REASON_CODES.ROOT_TRUST_ANCHOR_MISSING,
    "CIM data is internally valid, but the root trust anchor is missing."
  );

  return {
    status: CIM_STATUS.DEGRADED,
    reason_code: diagnostic.reason_code,
    reason_detail: diagnostic.reason_detail,
    break_index: null,
    evaluated_root_id: evaluatedRootId,
    evaluated_head_step_index: evaluatedHeadStepIndex
  };
}
