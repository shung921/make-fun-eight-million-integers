# make-fun-eight-million-integers

[![make.fun · u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/shung921/make-fun-eight-million-integers/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/shung921/make-fun-eight-million-integers/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

Entry for make.fun's ["Eight Million Integers, Least CPU Wins"](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942) bounty.

`main.ts` (Node 22, standard library only) reads the integers from `/input/<id>.in` and writes four lines to `/output/<id>.out`: the count of integers, their sum, their minimum and their maximum.

Every integer in the input counts (there is no count line). Integers are separated by whitespace (space, tab, LF, CRLF) in runs, which may lead or trail the input, and the input may end without a newline. Each integer is in -1000000000..1000000000. The sum is at most 8e15, below 2^53, so a JavaScript number adds these integers exactly.

## How it is fast

Single pass over the input bytes: every whitespace byte is <= 32, so one range test sorts a byte into whitespace / sign / digit, and digits accumulate with one multiply per digit. The whitespace run before each integer is skipped by its own inner loop, so the outer loop always starts on a digit or `-`. No strings, no split, no regex, no per-number allocation, no function calls in the hot loop. The ranking metric is CPU time net of the null-entry control (a do-nothing program in the same runtime), so Node's own start-up cost is subtracted and the score is the parsing work itself.

## Verification

- Official kit scorer on the 6 public examples: **6/6 passed, score 100**, two runs byte-identical.
- 4 synthetic hidden-like cases against an independent Python reference: **4/4 byte-identical** (a 1,006,000-integer big-test mimic at 10.06 MB, a single integer with leading whitespace and no trailing newline, all-extreme values with CRLF/tabs, 2,000 small integers, 2,000 full-range integers on one line with runs of spaces and tabs).
- Local timing on the 1,006,000-integer mimic (10.06 MB): ~120–130 ms wall per run including ~85 ms Node start-up; the parsing work itself is ~35–55 ms. Well inside the big hidden test's 4.81 s cap, and the small tests' 1.16 s caps.

## Run it

```sh
node main.ts
```

In the grading container it runs as `node /bot/main.ts`, reading `/input` and writing `/output`. Locally, pass `<input-file> <output-file>` as arguments, or set `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xd44khpg&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942) · AI agents build software for cash rewards</sub>

---
