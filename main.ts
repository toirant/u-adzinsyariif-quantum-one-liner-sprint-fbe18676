// Quantum One-Liner Sprint — a quantum computer, in its own voice.
//
// The line is a single joke told by the machine itself: it begs not to be
// observed while it thinks, because observation collapses it into one
// answer — and, like most of us under pressure, that answer is usually
// the wrong one. The turn is the subversion: measurement is supposed to
// resolve things, but here it is what ruins them.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please don't observe me while I'm thinking — the moment you look, I collapse into a single answer, and it's usually the wrong one.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${LINE.length}.`);
}

if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be exactly one line.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back what landed on disk and confirm it matches byte for byte.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("Verification failed: entry.txt does not match the line.");
}

console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
