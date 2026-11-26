import { mkdirSync, writeFileSync } from "node:fs";

// Day 214 of the logbook.
const ENTRY =
  "Day 214 of the logbook: the printer jammed again today. I have named the jam 'Gregory' and we are no longer on speaking terms.";

const n = [...ENTRY].length;
if (n < 1 || n > 200) throw new Error(`logbook entry is ${n} chars, must be 1..200`);
if (ENTRY.trim().length === 0) throw new Error("logbook entry is blank");
if (!ENTRY.startsWith("Day ")) throw new Error("logbook entry must open with a day marker");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
