// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World — one word.
// "squelch": the sound of a wet footstep, and a word that is easy to say
// but hard to forget once you have heard it squelch.
const WORD = "squelch";

mkdirSync("/output", { recursive: true });
if (WORD.length < 1 || WORD.length > 280 || /\s/.test(WORD) || WORD !== WORD.trim()) {
  throw new Error("entry word fails the gate: must be 1-280 chars, exactly one word, no surrounding whitespace");
}
writeFileSync("/output/entry.txt", WORD, "utf8");
