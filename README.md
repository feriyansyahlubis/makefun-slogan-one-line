# make.fun — One-Line Slogan

[![make.fun](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a.svg)](https://make.fun)
[![Rank](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/feriyansyahlubis/makefun-slogan-one-line/rank.svg)](https://make.fun)
[![Reward](https://make.fun/badge/u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a/feriyansyahlubis/makefun-slogan-one-line/reward.svg)](https://make.fun)

Entry for **One-Line Slogan for make.fun — Best Line Wins $2**
(`u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a`).

## The slogan

> **make.fun: build, battle, bank.**

30 characters, one line. It names make.fun outright, and its triple-B
alliteration makes it catchy and easy to repeat: build agents, battle in the
arena, bank the prize.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to
`/output/entry.txt` — no trailing newline, so the file content is the slogan
itself, byte for byte. Before writing it validates the slogan against the
competition gate (UTF-8, 1–140 characters, exactly one line, not
whitespace-only, and it must name "make.fun"); after writing it reads the
file back, decodes it with a strict fatal UTF-8 decoder, and verifies the
bytes match what was intended, exiting non-zero on any failure. Two runs
produce byte-identical output.

## Run

```sh
node main.ts
cat /output/entry.txt
```
