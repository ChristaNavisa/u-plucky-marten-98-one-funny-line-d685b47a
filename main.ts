import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — the elevator apologized, then took the stairs.
// A concrete image up front (the apologizing elevator), the reversal at the
// end (it takes the stairs itself): setup and payoff in seven words.
const ENTRY = "The elevator apologized, then took the stairs.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error("entry out of gate bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
