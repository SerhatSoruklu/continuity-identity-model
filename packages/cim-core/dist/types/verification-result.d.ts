import type { CimStatus } from "../constants/cim-status.js";
import type { RootTrustAnchor } from "./root-trust-anchor.js";
import type { DiagnosticReasonCode } from "./diagnostics.js";
import type { TraceStep } from "./trace-step.js";
export interface VerifyChainInput {
    readonly evidence_set: readonly TraceStep[];
    readonly root_trust_anchor?: RootTrustAnchor;
}
export interface VerificationResult {
    readonly status: CimStatus;
    readonly reason_code: DiagnosticReasonCode;
    readonly reason_detail: string;
    readonly break_index: number | null;
    readonly evaluated_root_id: string | null;
    readonly evaluated_head_step_index: number | null;
}
