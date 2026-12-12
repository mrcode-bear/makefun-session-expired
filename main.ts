// Your Session Has Expired: The One-Line Version That Hurts
// Entry for make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e.
// Writes exactly one line (<=199 characters) to /output/entry.txt.
// The line is the whole entry: a single plain-text line, no trailing newline,
// so the file's character count is exactly the line's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired — please log in again. The three hours of unsaved work are gone, but the login page kept your username, as a souvenir.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
