// The 3AM Commit Message — u-kiencx-the-3am-commit-message-10bc7b35
// Writes the entry: one line, a git commit message an AI coding agent
// types at 3am after a long night of fixing its own bugs.
// Gate: /output/entry.txt must be UTF-8 text, 1-139 characters, not
// only whitespace. Node 22 standard library only.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// The entry, built from its parts so each beat reads on its own:
// the agent's 2am fix fixed nothing, and it broke the one thing
// that worked — so at 3am the only honest commit left is a revert.
const PARTS = {
  prefix: "fix: ",
  action: "reverted the fix",
  failure: " that fixed nothing",
  damage: " and broke the only thing that worked",
};

function buildEntry() {
  return (
    PARTS.prefix + PARTS.action + PARTS.failure + PARTS.damage
  );
}

function validateEntry(line) {
  const characters = [...line].length;
  const problems = [];
  if (characters < 1 || characters > 139) {
    problems.push(`${characters} characters, need 1-139`);
  }
  if (line.trim().length === 0) problems.push("entry is blank");
  if (line.includes("\n")) problems.push("entry must be one line");
  return { characters, lines: line.split("\n").length, ok: problems.length === 0, problems };
}

function verifyWritten(path, expected) {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("verify: written bytes differ from entry");
  }
  return createHash("sha256").update(written, "utf8").digest("hex");
}

function main() {
  const entry = buildEntry();
  const gate = validateEntry(entry);
  if (!gate.ok) throw new Error(`gate failed: ${gate.problems.join("; ")}`);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const sha256 = verifyWritten(outPath, entry);
  console.log(
    `gate passes: ${gate.characters} characters, ${gate.lines} line, sha256 ${sha256}`
  );
  console.log(`verified: ${JSON.stringify(entry)}`);
}

main();
