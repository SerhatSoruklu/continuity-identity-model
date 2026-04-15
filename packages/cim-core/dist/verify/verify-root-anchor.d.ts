import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { RootTrustAnchor } from "../types/root-trust-anchor.js";
import type { TraceStep } from "../types/trace-step.js";
export declare function verifyRootAnchor(input: {
    readonly root_step: TraceStep | null;
    readonly root_trust_anchor?: RootTrustAnchor;
}): BreakDetectionResult;
