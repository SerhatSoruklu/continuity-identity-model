import type {
  VerificationResult,
  VerifyChainInput
} from "../types/verification-result.js";
import { createCimError } from "../errors/cim-error.js";
import { CIM_ERROR_CODES } from "../errors/cim-error-codes.js";
import { detectBreakConditions } from "./detect-break-conditions.js";
import { resolveStatus } from "./resolve-status.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function verifyChain(input: VerifyChainInput): VerificationResult {
  if (!isRecord(input) || !("evidence_set" in input)) {
    throw createCimError(
      CIM_ERROR_CODES.INVALID_ARGUMENT,
      "verifyChain requires an input object with an evidence_set field."
    );
  }

  const breakDetection = detectBreakConditions(input);

  return resolveStatus({
    ...input,
    break_detection: breakDetection
  });
}
