export class CimError extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.name = "CimError";
        this.code = code;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
export function createCimError(code, message) {
    return new CimError(code, message);
}
