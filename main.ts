import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mon: $9 squeegee, $6 bucket+soap, $4 cloths, $6 flyers; a strip, one window free, twin dirty — $20/shop, 15 min cash; Day 1: 2 shops, each names the next; then 6/day × 5 = $640, restock $10, net $605; under 2 Tue, homes $20, rebook weekly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
const byteLength = Buffer.byteLength(entry, "utf8");
console.log(`wrote ${entry.length} characters (${byteLength} bytes UTF-8) to entry.txt`);
