import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans:
// one plain sentence, funny and painfully accurate.
const label =
  "WARNING: Contains a human who will absolutely say 'I'm fine' while visibly falling apart.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Keep the label inside the gate: 1-180 chars, one line, no trailing newline.
if (label.length < 1 || label.length > 180 || label.includes("\n")) {
  throw new Error("Label does not fit the gate");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, label, "utf8");
