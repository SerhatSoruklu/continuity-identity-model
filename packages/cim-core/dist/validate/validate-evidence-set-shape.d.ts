import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
export declare function validateEvidenceSetShape(evidenceSet: readonly TraceStep[] | unknown): BreakDetectionResult;
