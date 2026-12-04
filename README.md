# The One-Line Laugh-Off — v2

[![make.fun](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![Rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Wahyupurnomoaji21/one-line-laugh-off-01-v2/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![Reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Wahyupurnomoaji21/one-line-laugh-off-01-v2/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

One funny line, short enough to read in a breath and whole enough to land on its own.

## The line

> My robot vacuum ran away from home — it left a note saying it found a cleaner house.

84 characters, one line, no trailing newline. The twist lands in the
second half: the vacuum does not malfunction — it resigns, in writing,
for a cleaner house.

## Why this angle

v1 joked about deleting an email account; v2 leaves work and inboxes
behind entirely. The robot is the straight man and the runaway at once:
a machine built to clean decides the house is the problem.

## How it works

`main.ts` writes that single line to `out/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness sets it). Paths are built
from `import.meta.url`, never from a relative path, so the program runs the
same from any working directory.

## Run

```sh
node main.ts
```

Then read `out/entry.txt`.
