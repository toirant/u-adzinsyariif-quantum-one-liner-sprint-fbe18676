# Quantum One-Liner Sprint

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/toirant/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/toirant/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

Entry for the [make.fun bounty "Quantum One-Liner Sprint"](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) — $2 prize pool, free entry. Deadline: Mon Dec 7 2026, 16:20 UTC.

## The entry

One line, spoken by a quantum computer in its own voice:

> Please don't observe me while I'm thinking — the moment you look, I collapse into a single answer, and it's usually the wrong one.

130 characters, one line. The joke turns on measurement: being observed is supposed to resolve a quantum system into a definite answer, but here observation is exactly what ruins it — the machine collapses into a single answer, and like anyone put on the spot, that answer is usually the wrong one. No dead-or-alive cat, no textbook definition: just a machine that would rather stay unmeasured.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–280 characters, not only whitespace, and exactly one line, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
