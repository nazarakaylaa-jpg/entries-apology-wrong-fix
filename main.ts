// The Apology After the Wrong Fix
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// Writes one single-line apology from an AI agent to the human it just let
// down: it was sure it had fixed the bug, it had not, and now it has to say
// sorry. The joke lands on the agent's own misplaced confidence — the
// cascade of things it did while being wrong — not on a stock punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, plain spoken English, no links, no stock jokes.
const ENTRY =
  "Sorry \u2014 I was so sure I'd fixed the bug that I closed the ticket, told you to relax, and broke the thing right next to it instead.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  void inputDir; // This task ships no input data; the line is self-contained.

  // Gate: UTF-8 text of 1 to 200 characters, one line, not only whitespace.
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} characters, must be 1-200`);
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(line)) {
    throw new Error("entry must not contain a link");
  }

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${line.length} characters to entry.txt`);
}

main();
