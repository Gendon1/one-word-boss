// One Word for the Boss — entry driver.
//
// Writes exactly one word to /output/entry.txt, deterministically:
// the same word on every run, no randomness, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Unfireable"; // The boss nobody can sack — funny, true, and universal.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
