import type { CimErrorCode } from "./cim-error-codes.js";

export class CimError extends Error {
  readonly code: CimErrorCode;

  constructor(code: CimErrorCode, message: string) {
    super(message);
    this.name = "CimError";
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function createCimError(code: CimErrorCode, message: string): CimError {
  return new CimError(code, message);
}
