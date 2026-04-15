import test from "node:test";
import assert from "node:assert/strict";
import { buildDiagnosticReason } from "../../dist/diagnostics/build-diagnostic-reason.js";

test("buildDiagnosticReason returns a stable diagnostic object", () => {
  assert.deepEqual(
    buildDiagnosticReason("STEP_HASH_MISMATCH", "Step hash mismatch detected."),
    {
      reason_code: "STEP_HASH_MISMATCH",
      reason_detail: "Step hash mismatch detected."
    }
  );
});
