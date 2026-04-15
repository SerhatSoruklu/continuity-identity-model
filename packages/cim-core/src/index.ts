export {
  CIM_STATUS,
  CIM_STATUS_PRECEDENCE,
  CIM_STATUS_VALUES
} from "./constants/cim-status.js";
export type { CimStatus } from "./constants/cim-status.js";
export {
  CIM_VERSION,
  HASH_HEX_LENGTH,
  ROOT_ID_PATTERN,
  ROOT_TRUST_ANCHOR_REQUIRED_FIELDS,
  SHA256_ALGORITHM,
  STEP_HASH_DELIMITER,
  STEP_INDEX_RADIX,
  TEXT_ENCODING_UTF8,
  TIMESTAMP_UTC_PATTERN,
  TRACE_STEP_REQUIRED_FIELDS,
  ZERO_HASH
} from "./constants/protocol.js";
export type {
  CimVersion,
  RootTrustAnchorRequiredField,
  TraceStepRequiredField
} from "./constants/protocol.js";
export {
  DIAGNOSTIC_REASON_CODES,
  DIAGNOSTIC_REASON_CODE_VALUES
} from "./types/diagnostics.js";
export type {
  BreakDetectionResult,
  DiagnosticReason,
  DiagnosticReasonCode
} from "./types/diagnostics.js";
export type { RootTrustAnchor } from "./types/root-trust-anchor.js";
export type { TraceStep } from "./types/trace-step.js";
export type {
  VerificationResult,
  VerifyChainInput
} from "./types/verification-result.js";
export { verifyChain } from "./verify/verify-chain.js";
