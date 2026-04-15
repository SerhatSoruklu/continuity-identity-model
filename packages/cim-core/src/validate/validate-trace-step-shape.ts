import type { BreakDetectionResult } from "../types/diagnostics.js";
import type { TraceStep } from "../types/trace-step.js";
import {
  CIM_VERSION,
  HASH_HEX_LENGTH,
  ROOT_ID_PATTERN,
  TRACE_STEP_REQUIRED_FIELDS
} from "../constants/protocol.js";
import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
import { validateHex } from "./validate-hex.js";
import { validateTimestamp } from "./validate-timestamp.js";

type UnknownRecord = Record<string, unknown>;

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

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOwn(record: UnknownRecord, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(record, key);
}

function getBreakIndex(record: UnknownRecord): number | null {
  const candidate = record.step_index;

  if (
    typeof candidate === "number" &&
    Number.isFinite(candidate) &&
    Number.isInteger(candidate) &&
    candidate >= 0
  ) {
    return candidate;
  }

  return null;
}

export function validateTraceStepShape(
  step: TraceStep | unknown
): BreakDetectionResult {
  if (!isRecord(step)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Trace step must be an object.",
      null
    );
  }

  const breakIndex = getBreakIndex(step);

  for (const field of TRACE_STEP_REQUIRED_FIELDS) {
    if (!hasOwn(step, field)) {
      return buildBroken(
        DIAGNOSTIC_REASON_CODES.MISSING_REQUIRED_FIELD,
        `Missing required field: ${field}.`,
        breakIndex
      );
    }
  }

  if (typeof step.cim_version !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: cim_version must be a string.",
      breakIndex
    );
  }

  if (typeof step.root_id !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: root_id must be a string.",
      breakIndex
    );
  }

  if (typeof step.step_index !== "number") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: step_index must be a number.",
      breakIndex
    );
  }

  if (typeof step.previous_step_hash !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: previous_step_hash must be a string.",
      breakIndex
    );
  }

  if (typeof step.state_hash !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: state_hash must be a string.",
      breakIndex
    );
  }

  if (typeof step.timestamp_utc !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: timestamp_utc must be a string.",
      breakIndex
    );
  }

  if (typeof step.step_hash !== "string") {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_TYPE,
      "Invalid field type: step_hash must be a string.",
      breakIndex
    );
  }

  if (step.cim_version !== CIM_VERSION) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.UNSUPPORTED_CIM_VERSION,
      `Unsupported cim_version: ${step.cim_version}.`,
      breakIndex
    );
  }

  if (!ROOT_ID_PATTERN.test(step.root_id)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: root_id.",
      breakIndex
    );
  }

  if (
    !Number.isFinite(step.step_index) ||
    !Number.isInteger(step.step_index) ||
    step.step_index < 0
  ) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: step_index.",
      null
    );
  }

  if (!validateHex(step.previous_step_hash, HASH_HEX_LENGTH)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: previous_step_hash.",
      breakIndex
    );
  }

  if (!validateHex(step.state_hash, HASH_HEX_LENGTH)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: state_hash.",
      breakIndex
    );
  }

  if (!validateTimestamp(step.timestamp_utc)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: timestamp_utc.",
      breakIndex
    );
  }

  if (!validateHex(step.step_hash, HASH_HEX_LENGTH)) {
    return buildBroken(
      DIAGNOSTIC_REASON_CODES.INVALID_FIELD_ENCODING,
      "Invalid field encoding: step_hash.",
      breakIndex
    );
  }

  return buildValid();
}
