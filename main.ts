import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, spoken by the tree itself on Christmas morning: weeks of holding
// a crooked star and blinking for photos, ending in a resignation twist.
const line =
  "I've balanced your crooked star since December 1st and blinked through every photo, so if I lean into the eggnog this morning, that's not falling — that's resigning.";

const MAX_CHARS = 200;
const output = line + "\n";
// Count Unicode code points so the guard matches the character gate exactly.
const charCount = [...output].length;
if (charCount > MAX_CHARS) {
  throw new Error(
    `Entry is ${charCount} characters including newline; limit is ${MAX_CHARS}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
