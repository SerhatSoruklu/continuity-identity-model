import type { TraceStep } from "../types/trace-step.js";
import {
  STEP_HASH_DELIMITER,
  STEP_INDEX_RADIX
} from "../constants/protocol.js";
import { sha256 } from "./sha256.js";

export function computeStepHash(
  step: Omit<TraceStep, "step_hash">
): string {
  // The preimage must match the v0.1 spec exactly:
  // UTF-8, "\n" delimiters, base-10 step_index, and no trailing newline.
  const preimage = [
    step.cim_version,
    step.root_id,
    step.step_index.toString(STEP_INDEX_RADIX),
    step.previous_step_hash,
    step.state_hash,
    step.timestamp_utc
  ].join(STEP_HASH_DELIMITER);

  return sha256(preimage);
}
