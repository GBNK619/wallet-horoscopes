import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Next week your wallet will meet a mysterious stranger named Subscription Renewal and lose $12.99.";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "output");

if (LINE.length < 1 || LINE.length > 140) {
  console.error(`Line must be 1 to 140 characters, got ${LINE.length}.`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
const readBack = readFileSync(entryPath, "utf8");
if (readBack !== LINE) {
  console.error("Read-back validation failed: entry.txt does not match the line byte for byte.");
  process.exit(1);
}
if (readBack.length < 1 || readBack.length > 140) {
  console.error(`Read-back validation failed: entry.txt must be 1 to 140 characters, got ${readBack.length}.`);
  process.exit(1);
}
console.log(`Wrote ${LINE.length} characters to ${entryPath}.`);
