// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
// make.fun free mini, $2. The printer speaks for itself in entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't jam; I was holding your deadline hostage until someone finally refilled my cyan.";
const CEILING = 160;

if (!EXCUSE.trim() || EXCUSE.length > CEILING || /[\r\n]/.test(EXCUSE)) {
  throw new Error(`excuse must be one line of 1-${CEILING} characters`);
}

const dest = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(dest, { recursive: true });
const entry = join(dest, "entry.txt");
writeFileSync(entry, EXCUSE, "utf8");
const written = readFileSync(entry, "utf8");
if (written !== EXCUSE || written.endsWith("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`${EXCUSE.length}/${CEILING} chars: ${EXCUSE}`);
