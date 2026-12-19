import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

export function validate(text: string): string | null {
  if (text.length < 1 || text.length > 199) {
    return `entry must be 1-199 characters, got ${text.length}`;
  }
  if (text !== text.trimEnd()) {
    return "entry must not end with trailing whitespace";
  }
  return null;
}

function main(): void {
  assert.ok(SENTENCE.length >= 1 && SENTENCE.length <= 199, "sentence must be 1-199 characters");
  assert.equal(SENTENCE, SENTENCE.trimEnd(), "sentence must not end with trailing whitespace");
  const problem = validate(SENTENCE);
  if (problem) throw new Error(problem);
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, SENTENCE + "\n", "utf8");
  console.log(SENTENCE);
  console.log(`length: ${SENTENCE.length}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
