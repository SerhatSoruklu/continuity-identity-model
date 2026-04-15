import { computeStepHash } from "../../dist/hash/compute-step-hash.js";

export function createTraceStep(overrides = {}) {
  const base = {
    cim_version: "0.1",
    root_id: "serhat-s-001",
    step_index: 0,
    previous_step_hash:
      "0000000000000000000000000000000000000000000000000000000000000000",
    state_hash:
      "2222222222222222222222222222222222222222222222222222222222222222",
    timestamp_utc: "2026-04-15T00:30:00Z"
  };

  const stepWithoutHash = {
    ...base,
    ...overrides
  };

  return {
    ...stepWithoutHash,
    step_hash: computeStepHash(stepWithoutHash)
  };
}

export function createThreeStepChain() {
  const step0 = createTraceStep({
    step_index: 0,
    previous_step_hash:
      "0000000000000000000000000000000000000000000000000000000000000000",
    state_hash:
      "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    timestamp_utc: "2026-04-15T00:30:00Z"
  });

  const step1 = createTraceStep({
    step_index: 1,
    previous_step_hash: step0.step_hash,
    state_hash:
      "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    timestamp_utc: "2026-04-15T00:31:00Z"
  });

  const step2 = createTraceStep({
    step_index: 2,
    previous_step_hash: step1.step_hash,
    state_hash:
      "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    timestamp_utc: "2026-04-15T00:32:00Z"
  });

  return [step0, step1, step2];
}

export function createRootTrustAnchor(rootStep) {
  return {
    root_id: rootStep.root_id,
    root_step_hash: rootStep.step_hash
  };
}
