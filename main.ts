// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
// make.fun free mini, $2. The printer speaks for itself in entry.txt.
// Revised: reject padded text too, so the entry is exactly one clean line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I jammed at 8:57, three minutes before your meeting, because page 7 said 'final_FINAL_v9' and even I have standards.";
const CEILING = 160;

if (
  EXCUSE !== EXCUSE.trim() ||
  EXCUSE.length === 0 ||
  EXCUSE.length > CEILING ||
  /[\r\n]/.test(EXCUSE)
) {
  throw new Error(`excuse must be one unpadded line of 1-${CEILING} characters`);
}

const dest = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(dest, { recursive: true });
const entry = join(dest, "entry.txt");
writeFileSync(entry, EXCUSE, { encoding: "utf8", flag: "w" });
const written = readFileSync(entry, "utf8");
if (written !== EXCUSE || Buffer.byteLength(written, "utf8") !== Buffer.byteLength(EXCUSE, "utf8")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`ok ${EXCUSE.length}/${CEILING} chars, no trailing newline: ${EXCUSE}`);
