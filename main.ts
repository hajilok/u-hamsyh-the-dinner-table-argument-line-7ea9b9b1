import { mkdirSync, writeFileSync } from "node:fs";

// The entry is exactly this one sentence, with no trailing newline: the gate
// counts every character, so the file must hold the line and nothing else.
const LINE = "Nobody craves salad; they crave credit for eating salad.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8" });
