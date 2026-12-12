// The session-expired notice, written the way it actually feels.
//
// This bounty wants one line, at most 199 characters, that captures
// the sting of "your session has expired, please log in again". The
// program below stores that line, checks it against the gate rules,
// and writes it verbatim to /output/entry.txt.
//
// Design notes:
//   * Only Node's standard library is used; no install step, no deps.
//   * The file gets no trailing newline, keeping its size identical
//     to the line's character count.
//   * A bad line throws before anything is written, so a broken edit
//     can never silently produce an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

/** Maximum characters the bounty gate allows. */
const MAX_CHARS = 199;

/** Output location, defined once so directory creation and the
 *  file write can never drift apart. */
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

/**
 * The entry line. The cruelty is in the souvenir: the site forgot
 * three hours of work but remembered the username, which is exactly
 * the wrong thing to remember.
 */
const ENTRY_LINE =
  "Your session has expired — please log in again. The three hours of unsaved work are gone, but the login page kept your username, as a souvenir.";

/**
 * Enforce the gate rules on a candidate line: it must say something,
 * stay on one physical line, and fit the character ceiling. Length
 * is counted in Unicode code points so the em dash counts once.
 */
function validateEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const length = [...line].length;
  if (length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, over the ${MAX_CHARS} limit`);
  }
}

/** Validate the line, then write it out exactly as authored.
 *  Also prints the character count against the cap, which makes
 *  manual runs self-checking without opening the output file. */
function main(): void {
  validateEntry(ENTRY_LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length}/${MAX_CHARS} characters to ${OUTPUT_FILE}`);
}

main();
