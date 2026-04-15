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
export function verifyEvidenceOrder(evidenceSet) {
    let previousStep = null;
    for (const currentStep of evidenceSet) {
        if (previousStep === null) {
            previousStep = currentStep;
            continue;
        }
        if (currentStep.step_index === previousStep.step_index) {
            return buildBroken(DIAGNOSTIC_REASON_CODES.DUPLICATE_STEP_INDEX, `Duplicate step_index detected at step_index ${currentStep.step_index}.`, currentStep.step_index);
        }
        if (currentStep.step_index < previousStep.step_index) {
            return buildBroken(DIAGNOSTIC_REASON_CODES.EVIDENCE_NOT_STRICTLY_ORDERED, "Evidence set is not supplied in strictly increasing step_index order.", currentStep.step_index);
        }
        previousStep = currentStep;
    }
    return buildValid();
}
