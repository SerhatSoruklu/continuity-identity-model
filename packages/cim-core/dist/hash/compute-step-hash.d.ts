import type { TraceStep } from "../types/trace-step.js";
export declare function computeStepHash(step: Omit<TraceStep, "step_hash">): string;
