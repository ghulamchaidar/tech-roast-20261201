// One-Line Tech Roast — entry for
// make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
// Deterministic, standard library only, no network, no paid API.
// Writes the single entry line to output/entry.txt (and /output/entry.txt
// when that directory exists, as in the grading sandbox).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI will replace programmers the day it can say 'it works on my machine' without Googling what that means.";

// The snap is the second half: the machine that was supposed to replace us
// still has to look up the oldest programmer excuse in the book.

// Self-checks: exactly one line, 1-160 characters, no surrounding whitespace.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) throw new Error("entry must be a single line");
if (ENTRY.length === 0 || ENTRY.length > 160) throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
if (ENTRY !== ENTRY.trim()) throw new Error("entry must not have leading/trailing whitespace");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY, "utf8");
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
} catch {
  // No absolute /output here (e.g. local run); the relative copy is the entry.
}
console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
