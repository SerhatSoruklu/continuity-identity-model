import { createHash } from "node:crypto";
import { TEXT_ENCODING_UTF8 } from "../constants/protocol.js";

export function sha256(input: string | Uint8Array): string {
  const hash = createHash("sha256");

  if (typeof input === "string") {
    hash.update(input, TEXT_ENCODING_UTF8);
  } else {
    hash.update(input);
  }

  return hash.digest("hex");
}
