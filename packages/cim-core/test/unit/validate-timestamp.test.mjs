import test from "node:test";
import assert from "node:assert/strict";
import { validateTimestamp } from "../../dist/validate/validate-timestamp.js";

test("validateTimestamp accepts exact UTC second precision format", () => {
  assert.equal(validateTimestamp("2026-04-15T00:15:59Z"), true);
});

test("validateTimestamp rejects milliseconds and offsets", () => {
  assert.equal(validateTimestamp("2026-04-15T00:15:59.123Z"), false);
  assert.equal(validateTimestamp("2026-04-15T00:15:59+01:00"), false);
});

test("validateTimestamp rejects malformed date-time strings", () => {
  assert.equal(validateTimestamp("2026/04/15 00:15:59Z"), false);
  assert.equal(validateTimestamp("15-04-2026T00:15:59Z"), false);
});
