// one-line-laugh-off — entry for make.fun "The One-Line Laugh-Off".
//
// The entry is a single funny line, free topic, short: a smart fridge
// emails its owner a performance review. Concrete (47 times a day,
// standing up like a raccoon), one breath, the twist lands on the last
// image — the fridge judging the human instead of the other way round.
//
// This program validates the line against the sealed gate (UTF-8 text,
// 1 to 200 characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads
// it back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "My smart fridge just emailed me a performance review: 'You open me 47 times a day and still eat standing up like a raccoon with Wi-Fi.'";

// The sealed gate from the competition kit: 1 to 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/[A-Za-z]/.test(text)) {
    throw new Error("entry must contain at least one letter");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  // The gate counts characters, but report bytes too: a tie on judge win
  // rate goes to the smaller text in bytes, and this line is plain ASCII,
  // where the two counts agree.
  const byteLength = Buffer.byteLength(ENTRY, "utf8");
  console.log(
    `wrote ${[...ENTRY].length} characters (${byteLength} bytes) to ${outPath}`,
  );
}

main();
