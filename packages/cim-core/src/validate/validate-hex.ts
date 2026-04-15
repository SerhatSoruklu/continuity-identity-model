const LOWERCASE_HEX_PATTERN = /^[0-9a-f]+$/;

export function validateHex(value: string, expectedLength: number): boolean {
  return value.length === expectedLength && LOWERCASE_HEX_PATTERN.test(value);
}
