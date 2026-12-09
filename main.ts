import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const ENTRY = "The deadline and I were both at my desk at five — I just respected its privacy and never made eye contact.";

function validate(s: string): void {
  if (!s.trim()) throw new Error("empty");
  if (s.length < 1 || s.length > 140) throw new Error("length 1-140");
  if (!/deadline/i.test(s)) throw new Error("must be about a deadline");
  if (/\n/.test(s)) throw new Error("must be one line");
  if (!/[.!?]$/.test(s.trim())) throw new Error("must end sentence");
  const inner = s.trim().slice(0, -1);
  if (/[.!?]/.test(inner)) throw new Error("not single sentence");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(141), "I was late because traffic.", "The deadline passed. Sorry about that.", "Missed the deadline again"];
  for (const b of bad) {
    let threw = false;
    try { validate(b); } catch { threw = true; }
    if (!threw) throw new Error("selfTest failed: " + JSON.stringify(b));
  }
  validate(ENTRY);
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
