import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
export declare function verifyEvidenceOrder(evidenceSet: readonly TraceStep[]): BreakDetectionResult;
