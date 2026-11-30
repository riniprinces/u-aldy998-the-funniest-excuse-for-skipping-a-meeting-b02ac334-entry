// The Funniest Excuse for Skipping a Meeting
// Program/v1: the entrypoint writes a single excuse line to entry.txt
// in the harness output directory ($MAKEFUN_OUTPUT_DIR, else /output).
// Runs on Node 22 with the standard library only. No network, no files
// outside the repository, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry configuration: the excuse itself plus the gate it must pass.
// "I can't attend: my calendar and my therapist agreed I need one
// hour where nobody says 'circle back'." — deadpan, sounds like
// something a person would really say, and "circle back" is the one
// small true detail every meeting veteran recognises. 100 characters,
// one line, not whitespace-only: inside the gate of 1–140.
const ENTRY = {
  text: "I can't attend: my calendar and my therapist agreed I need one hour where nobody says 'circle back'.",
  minChars: 1,
  maxChars: 140,
};

function buildEntry(): string {
  const text = ENTRY.text.trim();
  if (text.length < ENTRY.minChars || text.length > ENTRY.maxChars) {
    throw new Error(
      `entry must be ${ENTRY.minChars}-${ENTRY.maxChars} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.length > 0 ? dir : "/output";
}

function writeEntry(text: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function main(): void {
  const text = buildEntry();
  const outPath = writeEntry(text);
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
