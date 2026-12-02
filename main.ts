// Eight Million Integers, Least CPU Wins — main.ts (Node 22, standard library only).
//
// Reads the integers from /input/<id>.in (the only .in file in /input) and writes
// four lines to /output/<id>.out: the count of integers, their sum, their minimum
// and their maximum. Standard input is closed and standard output is not read, so
// this program uses files only. Local runs: pass <input-file> <output-file> as
// argv[2]/argv[3], or set MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR.
//
// Every integer in the input counts (there is no count line). Integers are
// separated by whitespace (space, tab, LF, CRLF) in runs, which may lead or trail
// the input, and the input may end without a newline. Each integer is in
// -1000000000..1000000000: an optional '-', then digits, no '+', no leading zeros,
// no '-0'. The sum is at most 8e15, below 2^53, so a JavaScript number adds these
// integers exactly; a 32-bit integer would not.
//
// Speed: one pass over the input bytes. The only bytes that can appear are digits,
// '-' and whitespace, and every whitespace byte is <= 32, so one range test sorts
// a byte into whitespace / sign / digit. Digits accumulate with one multiply per
// digit. The whitespace run before each integer is skipped by its own inner loop,
// so the outer loop always starts on a digit or '-'. No strings, no split, no
// regex, no per-number allocation, no function calls in the hot loop.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// --- input / output discovery ---------------------------------------------

let inPath: string;
let outPath: string;

if (process.argv.length >= 4) {
  inPath = process.argv[2] as string;
  outPath = process.argv[3] as string;
} else {
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const names = readdirSync(inDir).filter((f) => f.endsWith('.in')).sort();
  if (names.length === 0) process.exit(0);
  const name = names[0] as string;
  inPath = `${inDir}/${name}`;
  outPath = `${outDir}/${name.slice(0, -3)}.out`;
  mkdirSync(outDir, { recursive: true });
}

const buf = readFileSync(inPath);
const n = buf.length;

// --- single pass -----------------------------------------------------------
let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;
let i = 0;
while (i < n) {
  // Skip the run of whitespace before the next integer.
  while (i < n && (buf[i] as number) <= 32) i++;
  if (i >= n) break;
  let neg = false;
  if ((buf[i] as number) === 45) {
    neg = true;
    i++;
  }
  let v = 0;
  while (i < n) {
    const d = (buf[i] as number) - 48;
    if (d < 0 || d > 9) break;
    v = v * 10 + d;
    i++;
  }
  if (neg) v = -v;
  count++;
  sum += v;
  if (v < min) min = v;
  if (v > max) max = v;
}

// --- write output ----------------------------------------------------------
writeFileSync(outPath, `${count}\n${sum}\n${min}\n${max}\n`);
