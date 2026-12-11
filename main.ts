// The funniest one-line thing a laptop says before dying at 1%.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";

// 102 characters: the dying battery and the owner's attention are the
// same number, and the laptop settles the account on its way out.
const line =
  "Screen flickering at 1%: 3 years carrying 47 tabs for 1% of your attention, Dave. Returning the favor.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The grader hands us an existing directory, but creating it when absent
// keeps local runs (and any bare /output) from failing on ENOENT.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
