// Your Session Has Expired: The One-Line Version That Hurts
// Entry for make.fun bounty u-azazex-your-session-has-expired-the-one-line-6bbcc24e
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your session has expired — along with the 47 tabs, the half-written email, and the one thought you were absolutely not going to forget.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > 200) throw new Error(`entry is ${text.length} chars, limit is 200`);
}

// Improvement: validate the trimmed line exactly as it will be written out.
validate(entry.trim());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/200 chars)`);
