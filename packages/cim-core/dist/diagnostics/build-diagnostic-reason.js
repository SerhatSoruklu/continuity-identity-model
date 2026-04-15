export function buildDiagnosticReason(reasonCode, reasonDetail) {
    return {
        reason_code: reasonCode,
        reason_detail: reasonDetail
    };
}
