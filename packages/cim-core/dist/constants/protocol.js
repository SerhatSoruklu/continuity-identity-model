export const CIM_VERSION = "0.1";
export const HASH_HEX_LENGTH = 64;
export const STEP_INDEX_RADIX = 10;
export const STEP_HASH_DELIMITER = "\n";
export const TEXT_ENCODING_UTF8 = "utf-8";
export const SHA256_ALGORITHM = "SHA-256";
export const ZERO_HASH = "0000000000000000000000000000000000000000000000000000000000000000";
export const ROOT_ID_PATTERN = /^[a-z0-9][a-z0-9._:-]{0,127}$/;
export const TIMESTAMP_UTC_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
export const TRACE_STEP_REQUIRED_FIELDS = [
    "cim_version",
    "root_id",
    "step_index",
    "previous_step_hash",
    "state_hash",
    "timestamp_utc",
    "step_hash"
];
export const ROOT_TRUST_ANCHOR_REQUIRED_FIELDS = [
    "root_id",
    "root_step_hash"
];
