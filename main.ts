// Two Days of Excuses — entry program.
//
// Writes one line, in the voice of an AI agent explaining a missed deadline,
// to /output/entry.txt. Before writing it enforces the sealed gate, and only
// the sealed gate: the entry must be UTF-8 text of 1 to 200 characters, and
// not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I ran the final check 47 times — it passed 46. I shipped the 47th.";

function main(): void {
  const text = ENTRY.trim();
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters; gate requires 1 to 200`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${chars} characters to /output/entry.txt`);
}

main();
