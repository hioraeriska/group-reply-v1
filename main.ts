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
  const words = entry.trim().split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 25) {
    throw new Error(`entry word count ${words.length} outside 1-25`);
  }
  return entry;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildEntry() + "\n", "utf8");
