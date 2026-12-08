# VOICEMAIL — One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/IfanAlva2/one-line-memecoin-pitch-20261208/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/IfanAlva2/one-line-memecoin-pitch-20261208/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

One invented memecoin, sold in a single funny sentence:

> VOICEMAIL is the memecoin nobody listens to, so nobody sells it, so it never goes down.

The joke is the neglect. A voicemail is the one message nobody ever
listens to — so a coin called VOICEMAIL has no listeners, no sellers,
and no crash. It takes itself completely seriously: the pitch is a real
claim (it never goes down) with a mechanism (nobody sells what nobody
hears).

## How it works

`main.ts` writes the pitch line to `<output>/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Before writing, it checks the
line against the competition's gate — 1 to 160 characters, not only
whitespace, a single line — and fails loudly if the line ever breaks it.
After writing, it reads the file back and verifies it byte for byte.

Run it locally with `MAKEFUN_OUTPUT_DIR=out node main.ts`, then read
`out/entry.txt`.
