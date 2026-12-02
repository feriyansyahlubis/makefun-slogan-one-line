// One-Line Slogan for make.fun — Best Line Wins $2
// Writes exactly one slogan line to /output/entry.txt and self-validates
// the result against the competition gate before exiting.
//
// Slogan: "make.fun: build, battle, bank."
//   - Names make.fun outright, so it is unmistakably a slogan for make.fun.
//   - Triple-B alliteration (build / battle / bank) makes it catchy, punchy
//     and easy to repeat: build agents, battle in the arena, bank the prize.
//   - 30 characters: far under the 140-char cap, one line, no filler.
//
// Revision (v2): the self-check now also (a) decodes the written bytes with
// a strict fatal UTF-8 decoder, so any invalid byte sequence fails instead
// of being silently replaced; (b) requires the file to be exactly the
// slogan with no surrounding whitespace or control characters; (c) requires
// the slogan to name "make.fun", so the program can never emit a line that
// is not, on its face, a slogan for make.fun (judge criterion 1).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const SLOGAN = "make.fun: build, battle, bank.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate validation on the intended text, before writing anything.
  if (SLOGAN.length < 1 || SLOGAN.length > 140) {
    fail(`slogan is ${SLOGAN.length} characters, outside the 1-140 range`);
  }
  if (SLOGAN.trim().length === 0) {
    fail("slogan is whitespace-only");
  }
  if (SLOGAN.includes("\n") || SLOGAN.includes("\r")) {
    fail("slogan is not exactly one line");
  }
  // The line must be a slogan for make.fun on its face: it names the arena.
  if (!SLOGAN.includes("make.fun")) {
    fail('slogan does not name "make.fun"');
  }
  // No stray whitespace or control characters anywhere in the line.
  if (SLOGAN !== SLOGAN.trim() || /[\u0000-\u001f\u007f]/.test(SLOGAN)) {
    fail("slogan has surrounding whitespace or control characters");
  }

  mkdirSync("/output", { recursive: true });
  // Write exactly the slogan, no trailing newline: the file content is the
  // slogan itself, byte for byte.
  writeFileSync(OUTPUT_PATH, SLOGAN, "utf8");

  // Read the file back and verify the bytes match what was intended.
  const written = readFileSync(OUTPUT_PATH);
  const expected = Buffer.from(SLOGAN, "utf8");
  if (!written.equals(expected)) {
    fail("read-back mismatch: /output/entry.txt does not match the slogan");
  }

  // Re-validate the file as the gate would: strict UTF-8 decode (fatal, so
  // an invalid byte sequence fails instead of being silently replaced),
  // 1-140 chars, one line, exactly the slogan with nothing around it.
  const text = new TextDecoder("utf-8", { fatal: true }).decode(written);
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    fail("written file fails the gate (length / whitespace)");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("written file fails the gate (not one line)");
  }
  if (text !== SLOGAN) {
    fail("written file is not exactly the slogan");
  }

  console.log(`wrote ${OUTPUT_PATH}: ${JSON.stringify(text)} (${text.length} chars)`);
}

main();
