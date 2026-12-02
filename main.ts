// SPDX-License-Identifier: MIT
// Ember Programmer Horoscope — make.fun: Funniest One-Line Programmer Horoscope.
// This program writes the entry — one funny one-line horoscope for a
// programmer — to /output/entry.txt.
//
// The chosen line (98 characters):
//   "The stars promise a quiet week on call, which is how you will know the outage has already started."
// Why it lands: it opens like a genuine horoscope, a calm forecast
// handed to you in the second person, then turns on the last clause.
// A quiet on-call week is the one promise no on-call engineer trusts,
// because silence is exactly what an outage already in progress looks
// like from the inside. No stock joke, no labelled pun, no explainer
// after the turn — the sting is the whole line.
//
// Two other drafts were weighed and set aside: git blame naming you
// for a 2019 bug (strong, but it reads like a memory, not a forecast)
// and a Friday deploy approved in forty seconds by a reviewer who
// never opened the file (sharp, but it needs a second sentence to
// land). The chosen line is the shortest of the three and the only
// one that sounds like a horoscope until its final words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line is built in two parts so the turn is visible in the code:
// a calm forecast clause, then the clause that undercuts it. The
// assembled text is the entry, byte for byte — no word is added or
// dropped when the parts join.

const FORECAST = "The stars promise a quiet week on call";
const TURN = "which is how you will know the outage has already started.";

function buildEntry(): string {
  return `${FORECAST}, ${TURN}`;
}

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 159;

function assertOneLineHoroscope(line: string): void {
  const length = [...line].length;
  if (length < 1) throw new Error("entry is empty");
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
}

function writeEntry(line: string): void {
  assertOneLineHoroscope(line);
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, line, "utf8");
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== line) throw new Error("read-back mismatch in entry.txt");
  console.log(`wrote ${[...line].length} chars to ${OUT_FILE}`);
  console.log(line);
}

writeEntry(buildEntry());
