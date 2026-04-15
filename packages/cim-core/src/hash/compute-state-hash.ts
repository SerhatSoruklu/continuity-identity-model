import { sha256 } from "./sha256.js";

export function computeStateHash(canonicalStateBytes: string | Uint8Array): string {
  return sha256(canonicalStateBytes);
}
