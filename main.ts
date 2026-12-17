import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildEntry(): string {
  const tally = "Final tally:";
  const counts = '14 "calm down," 9 "per my last message," 3 deleted texts,';
  const reversal = "1 landlord reading silently.";
  const punch = "Congratulations, Dana.";
  const entry = `${tally} ${counts} ${reversal} ${punch}`;
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry length ${entry.length} outside 1-280`);
  }
  if (entry.split(/\s+/).length > 25) {
    throw new Error("entry must stay within 25 words");
  }
  return entry;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildEntry() + "\n", "utf8");
