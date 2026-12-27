// JSONL object filter (Node 22).
// Reads the single /input/<id>.in file (or $MAKEFUN_INPUT_DIR under the
// local process driver) and writes every line that is exactly one JSON
// object, byte for byte plus one LF, to /output/<id>.out.
// A line ends at LF (0x0A) and nowhere else: a CR stays part of its line,
// and a final line without an LF is still a line. An empty input file
// produces an empty output file.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const LF = Buffer.from([0x0a]);

// True when the bytes in data[start..end) are one JSON object and nothing
// else. JSON.parse implements the RFC 8259 grammar exactly, so numbers,
// string escapes, duplicate keys and lone surrogate halves are judged by
// the grammar. The quick first-byte check only skips lines that cannot be
// an object: after JSON white space (space, tab, CR) an object must open
// with "{"; anything else (array, string, number, word, blank, or a
// character that is not JSON white space) is dropped without parsing.
function isObjectLine(data: Buffer, start: number, end: number): boolean {
  let i = start;
  while (i < end && (data[i] === 0x20 || data[i] === 0x09 || data[i] === 0x0d)) {
    i += 1;
  }
  if (i >= end || data[i] !== 0x7b) {
    return false;
  }
  try {
    const value: unknown = JSON.parse(data.toString("utf8", start, end));
    return value !== null && typeof value === "object" && !Array.isArray(value);
  } catch {
    return false;
  }
}

function main(): void {
  const names = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) {
    return;
  }
  const inputName = names[0];
  const id = inputName.slice(0, -".in".length);
  const data = readFileSync(join(inputDir, inputName));

  const kept: Buffer[] = [];
  let start = 0;
  while (start < data.length) {
    const lf = data.indexOf(0x0a, start);
    const end = lf === -1 ? data.length : lf;
    if (isObjectLine(data, start, end)) {
      // Original bytes unchanged (leading/trailing white space and any
      // CR included), then exactly one LF.
      kept.push(data.subarray(start, end), LF);
    }
    if (lf === -1) {
      break;
    }
    start = lf + 1;
  }

  try {
    mkdirSync(outputDir, { recursive: true });
  } catch {
    // The grader provides the output directory; if it already exists or
    // cannot be created here, the write below is the real test.
  }
  // Always write the answer file, even when nothing passed (empty file).
  writeFileSync(join(outputDir, `${id}.out`), Buffer.concat(kept));
}

main();
