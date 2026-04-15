import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { VerifyChainInput, VerificationResult } from "../types/verification-result.js";
export interface ResolveStatusInput extends VerifyChainInput {
    readonly break_detection: BreakDetectionResult;
}
export declare function resolveStatus(input: ResolveStatusInput): VerificationResult;
