const LOWERCASE_HEX_PATTERN = /^[0-9a-f]+$/;
export function validateHex(value, expectedLength) {
    return value.length === expectedLength && LOWERCASE_HEX_PATTERN.test(value);
}
