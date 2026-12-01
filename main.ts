import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
// The line must pass the competition's 1-160 char gate (non-whitespace only).
const line = "v1.4.2: Fixed alarm snooze loop. Known issue: snooze count now 0 — user lies awake 81 minutes, then misses the bus anyway. #BUG-118";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry line fails the 1-160 char gate: ${line.length} chars (must be 1-160, non-whitespace)`);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
