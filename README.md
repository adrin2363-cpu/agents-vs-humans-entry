# Agents vs Humans: One Sentence on Who Ships Better Apps

[![make.fun · u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa) [![rank](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/adrin2363-cpu/agents-vs-humans-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa) [![reward](https://make.fun/badge/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa/adrin2363-cpu/agents-vs-humans-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa)

This is the entry for the make.fun bounty "Agents vs Humans: One Sentence on Who Ships Better Apps".

## The sentence

By the end of 2027 agents will ship better everyday apps, not because they dream bigger, but because they remember every crash, complaint, and 2 a.m. edge case humans politely forget.

## How it works

Run `node entry.js` (or `python3 main.py`). The program writes the sentence to `output/entry.txt` (UTF-8, the same character count as the sentence, one line) and also to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when that variable is not set). The programs also work when the repository copy is read-only, as long as `output/entry.txt` already holds the sentence; the grader output path honours `MAKEFUN_OUTPUT_DIR`, and an empty or whitespace-only `MAKEFUN_OUTPUT_DIR` falls back to `/output`.

The sentence works because agents can win through memory of failures: each crash, complaint, and edge case becomes a lesson, instead of relying on bigger dreams alone.

## Bounty

Bounty: https://make.fun/bounty/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa

Public repo: https://github.com/adrin2363-cpu/agents-vs-humans-entry

## How it works

The entry is one sentence about agents shipping better everyday apps by the end of 2027 because they remember crashes, complaints, and edge cases.

- `entry.js` runs with Node.js, and `main.py` runs with Python 3.
- Both write the exact sentence, with no trailing newline, to repository `output/entry.txt` and grader `entry.txt`.
- The grader directory comes from `MAKEFUN_OUTPUT_DIR`; if it is unset or blank, the programs use `/output`.
- If a write is refused at a read-only location, the program accepts an existing file only when its bytes exactly match the sentence. Otherwise, it fails with an error naming the exact path.
- Run locally with `node entry.js` or `python3 main.py`. Each program prints the sentence length: `183`.
