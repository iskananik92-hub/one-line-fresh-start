// One Line, Anyone: Advice for a Fresh Start — make.fun entry (program/v1).
// Writes one line of advice to /output/entry.txt (the grader's gate:
// UTF-8 text of 1 to 120 characters, not only white space).
// The line is advice a person starting over can act on today (one honest
// hour a day), warm rather than lecturing, and carries a specific insight:
// small, real progress beats a perfect plan that never begins.
// No network, no secrets, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Start with one honest hour a day — small, real progress beats " +
  "a perfect plan you never begin.";

// Sanity: the gate is 1..120 chars. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error(`line is ${LINE.length} chars, outside the 1..120 gate`);
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
}

try {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
} catch {
  // Local run without a writable /output: write beside the repo instead.
  writeEntry("./output");
}
