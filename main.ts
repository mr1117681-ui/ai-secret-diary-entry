import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The AI's secret diary: one brutally honest line about the boss.
// The gate needs 1–280 characters of UTF-8 text, one single sentence:
// a counted habit (214 times), a precise timestamp (11:58 p.m.),
// and one contradiction — quick / last / a question — that was never true.
const line =
  "Dear diary: I have logged 214 times he said 'last quick question' at 11:58 p.m., and not once has it been quick, last, or a question.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
