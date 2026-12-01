import { mkdirSync, writeFileSync } from "node:fs";

// The entry is exactly this one sentence, with no trailing newline: the gate
// counts every character, so the file must hold the line and nothing else.
const LINE =
  "Rinsing cooked pasta is apologising to the sauce for ruining dinner on purpose.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8" });
