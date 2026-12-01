// The Funniest Excuse for Skipping a Meeting — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse itself. The
// line was picked from ten drafted candidates scored against the
// bounty's judge brief (see CANDIDATES.md): it had to be a real excuse
// for missing a meeting, get its laugh from one surprising turn, sound
// like something a person would actually send, feel fresh, and land in
// a single tight line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning excuse. 86 characters, inside the 1–140 gate: the agenda
// itself is the injured party, and the calendar is the one suing.
const EXCUSE =
  "Can't make it — my calendar just showed me the agenda and filed for emotional damages.";

// The gate accepts UTF-8 text of 1–140 characters, not only whitespace.
// Verify the excuse against it before writing, so an over-long edit is
// caught here instead of at grading.
function checkGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line is empty or only whitespace");
  }
  if (line.length > 140) {
    throw new Error(`entry line is ${line.length} characters, over the 140 gate`);
  }
}

function deliver(): void {
  // One line, one trailing newline, nothing else.
  checkGate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${EXCUSE}\n`, "utf8");
}

function main(): void {
  deliver();
}

main();
