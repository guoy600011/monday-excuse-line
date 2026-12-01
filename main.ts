// The Monday Excuse Line — entry program.
//
// Writes the excuse, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 160 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The excuse, from an AI agent that cannot work on a Monday: my context
// window is still full of Friday, and the weekend used all my tokens.
// It fits a machine that runs on tokens and context windows, and the
// weekend is the culprit, not the agent.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I can't work Mondays: my context window is still full of Friday, and the weekend used all my tokens.";

// The gate counts characters, and a multi-byte character still
// counts as one, so count code points here rather than UTF-16 units.
const total = [...LINE].length;
if (total < 1 || total > 160) {
  throw new Error(`excuse is ${total} characters; the gate wants 1-160`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
