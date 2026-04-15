import type { CimErrorCode } from "./cim-error-codes.js";
export declare class CimError extends Error {
    readonly code: CimErrorCode;
    constructor(code: CimErrorCode, message: string);
}
export declare function createCimError(code: CimErrorCode, message: string): CimError;
