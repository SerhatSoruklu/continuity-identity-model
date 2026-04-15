import { TIMESTAMP_UTC_PATTERN } from "../constants/protocol.js";
export function validateTimestamp(timestampUtc) {
    return TIMESTAMP_UTC_PATTERN.test(timestampUtc);
}
