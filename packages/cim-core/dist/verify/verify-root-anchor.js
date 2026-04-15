import { DIAGNOSTIC_REASON_CODES } from "../types/diagnostics.js";
function buildBroken(reasonCode, reasonDetail, breakIndex) {
    return {
        is_broken: true,
        reason_code: reasonCode,
        reason_detail: reasonDetail,
        break_index: breakIndex
    };
}
function buildValid() {
    return {
        is_broken: false,
        reason_code: null,
        reason_detail: null,
        break_index: null
    };
}
function isRootTrustAnchorLike(value) {
    return (typeof value === "object" &&
        value !== null &&
        "root_id" in value &&
        "root_step_hash" in value &&
        typeof value.root_id === "string" &&
        typeof value.root_step_hash === "string");
}
export function verifyRootAnchor(input) {
    if (input.root_step === null || input.root_trust_anchor === undefined) {
        return buildValid();
    }
    if (!isRootTrustAnchorLike(input.root_trust_anchor)) {
        return buildBroken(DIAGNOSTIC_REASON_CODES.ROOT_TRUST_ANCHOR_MISMATCH, "Root trust anchor does not match the supplied root step.", input.root_step.step_index);
    }
    if (input.root_trust_anchor.root_id !== input.root_step.root_id ||
        input.root_trust_anchor.root_step_hash !== input.root_step.step_hash) {
        return buildBroken(DIAGNOSTIC_REASON_CODES.ROOT_TRUST_ANCHOR_MISMATCH, "Root trust anchor does not match the supplied root step.", input.root_step.step_index);
    }
    return buildValid();
}
