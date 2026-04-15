import type {
  DiagnosticReason,
  DiagnosticReasonCode
} from "../types/diagnostics.js";

export function buildDiagnosticReason(
  reasonCode: DiagnosticReasonCode,
  reasonDetail: string
): DiagnosticReason {
  return {
    reason_code: reasonCode,
    reason_detail: reasonDetail
  };
}
