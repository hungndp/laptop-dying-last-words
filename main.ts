// The funniest one-line thing a laptop says before dying at 1%.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
//
// Resentful-worker voice: three years of tabs, not one thank-you, so the
// laptop returns Dave's effort at exactly the number on its battery meter.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You ran 47 tabs on me for 3 years without one thank-you, Dave. I'm matching your effort now: 1%.";

// Gate: one line, 1-120 characters, not only whitespace.
if (line.trim().length === 0 || [...line].length > 120 || /[\r\n]/.test(line)) {
  throw new Error(`entry line fails gate: ${[...line].length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read back and verify byte-for-byte what the judge will see.
const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
