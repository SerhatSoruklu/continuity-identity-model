import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
import { ZERO_HASH } from "../constants/protocol.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
import { computeStepHash } from "../hash/compute-step-hash.js";

function buildBroken(
  reasonCode: BreakDetectionResult["reason_code"],
  reasonDetail: string,
  breakIndex: number | null
): BreakDetectionResult {
  return {
    is_broken: true,
    reason_code: reasonCode,
    reason_detail: reasonDetail,
    break_index: breakIndex
  };
}

function buildValid(): BreakDetectionResult {
  return {
    is_broken: false,
    reason_code: null,
    reason_detail: null,
    break_index: null
  };
}

export function verifyStep(
  step: TraceStep,
  previousStep?: TraceStep
): BreakDetectionResult {
  const computedStepHash = computeStepHash({
    cim_version: step.cim_version,
    root_id: step.root_id,
    step_index: step.step_index,
    previous_step_hash: step.previous_step_hash,
    state_hash: step.state_hash,
    timestamp_utc: step.timestamp_utc
  });

  if (computedStepHash !== step.step_hash) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.STEP_HASH_MISMATCH,
      `Step hash mismatch detected at step_index ${step.step_index}.`,
      step.step_index
    );
  }

  if (step.step_index === 0 && step.previous_step_hash !== ZERO_HASH) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_ROOT_PREVIOUS_HASH,
      "Root step previous_step_hash must equal ZERO_HASH.",
      step.step_index
    );
  }

  if (step.step_index > 0 && step.previous_step_hash === ZERO_HASH) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_NON_ROOT_ZERO_HASH,
      `Non-root step has ZERO_HASH previous_step_hash at step_index ${step.step_index}.`,
      step.step_index
    );
  }

  if (previousStep !== undefined) {
    if (step.step_index !== previousStep.step_index + 1) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.NON_CONTIGUOUS_STEP_INDEX,
        `Non-contiguous step_index detected at step_index ${step.step_index}.`,
        step.step_index
      );
    }

    if (step.previous_step_hash !== previousStep.step_hash) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.PREVIOUS_HASH_LINK_MISMATCH,
        `previous_step_hash does not match the prior step_hash at step_index ${step.step_index}.`,
        step.step_index
      );
    }

    if (step.root_id !== previousStep.root_id) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.ROOT_ID_CHANGED,
        `root_id changed within the evidence set at step_index ${step.step_index}.`,
        step.step_index
      );
    }
  }

  return buildValid();
}
