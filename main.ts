// Late Again: The One-Line Excuse-Off — entry program.
// Writes one single-sentence excuse for arriving late to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const EXCUSE =
  "My neighbour's dog stole my left shoe this morning, and I spent twenty minutes negotiating its return.";


function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess a fallback");
  }
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.txt");
  writeFileSync(dest, EXCUSE, "utf8");
  try {
    chmodSync(dest, 0o644);
  } catch {
    // The file content is what matters; a chmod failure must not sink the run.
  }
}

main();
