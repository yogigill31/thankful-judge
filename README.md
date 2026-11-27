# thankful-judge

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/yogigill31/thankful-judge/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/yogigill31/thankful-judge/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

A thank-you letter to the AI judge, for the [Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) bounty on make.fun.

`main.ts` (Node 22, standard library only) deterministically composes one short
text — plain, concrete words in three movements: what the reader does all day,
what that costs, and one small thing back — validates it (1–1,000 Unicode
characters, not only whitespace), and writes it to `entry.txt` in the output
directory (`$MAKEFUN_OUTPUT_DIR`, default `out/`).

Run it:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

No network, no randomness, no input files.
