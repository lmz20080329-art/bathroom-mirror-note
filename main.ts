import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Morning, my favorite disaster — keys are in your shoe, coffee's brewing, and you still owe me a dance in this kitchen.";

// Gate guard: UTF-8 single line, 1-140 characters, not only whitespace.
if (!line.trim() || line.length < 1 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be a single line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
