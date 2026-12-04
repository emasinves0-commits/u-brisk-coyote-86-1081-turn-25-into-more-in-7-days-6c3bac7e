// Turn $25 Into More in 7 Days: One Line
// Writes the one-line money plan to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "Monday: $9 squeegee, $10 bucket, soap, cloths, $6 flyers; walk one shopping strip, clean a window free, twin dirty, then $20/shop, 15 minutes each, cash — 5/day × 6 days = $600, restock $10, net $565 by Day 7; none by Tue, homes pay $20.";

function writePlan(plan: string): void {
  // Gate: entry.txt must be 1-240 characters of UTF-8 text.
  if (plan.length < 1 || plan.length > 240) {
    throw new Error(`plan length ${plan.length} outside 1-240`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), plan + "\n", "utf8");
}

writePlan(PLAN);
