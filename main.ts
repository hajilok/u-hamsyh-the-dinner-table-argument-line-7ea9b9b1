// The Dinner Table Argument Line
//
// This entry is deliberately tiny: one sentence, written exactly once,
// to the single output file the competition gate reads. There is no
// configuration to load and no input to parse, because the whole point
// of the contest is the line itself rather than any machinery around it.
//
// The sentence picks a fight with salad, a food almost everyone claims
// to enjoy and almost nobody orders for pleasure alone. Its turn is
// that the appetite on display is really for the credit that comes
// with being seen to eat it, which is the sort of accusation that
// makes a whole table defend its lunch choices out loud.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The gate accepts UTF-8 text of 1 to 180 characters at this path.
const outputPath = "/output/entry.txt";
const maxEntryLength = 180;

// The entry: a single plain-text sentence, kept on one line so the
// file the judge reads is exactly the line as it would be spoken.
const entryLine =
  "Nobody craves salad; they crave credit for eating salad.";

// Check the properties the gate cares about before writing anything,
// so a careless future edit to the sentence fails loudly here instead
// of silently producing an invalid entry for the judge to discard.
function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length > maxEntryLength) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${maxEntryLength} cap`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("entry line must stay on a single line");
  }
}

// Write the validated sentence, creating the output directory first if
// the runner has not already made it. The file holds the line alone:
// no trailing newline and no decoration for the judge to trip over.
function writeEntry(line: string): void {
  validateEntry(line);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

writeEntry(entryLine);
