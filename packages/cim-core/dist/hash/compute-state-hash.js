import { sha256 } from "./sha256.js";
export function computeStateHash(canonicalStateBytes) {
    return sha256(canonicalStateBytes);
}
