import test from "node:test";
import assert from "node:assert/strict";
import { validateHex } from "../../dist/validate/validate-hex.js";

test("validateHex accepts lowercase 64-character hex strings", () => {
  assert.equal(
    validateHex(
      "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
      64
    ),
    true
  );
});

test("validateHex rejects uppercase hex strings", () => {
  assert.equal(
    validateHex(
      "ABCDEF0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
      64
    ),
    false
  );
});

test("validateHex rejects wrong length and non-hex characters", () => {
  assert.equal(validateHex("abc", 64), false);
  assert.equal(
    validateHex(
      "ghcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
      64
    ),
    false
  );
});
