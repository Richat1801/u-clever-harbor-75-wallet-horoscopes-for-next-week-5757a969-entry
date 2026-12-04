# Wallet Horoscopes for Next Week

Entry for the make.fun bounty
`u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969`
($2, top 8; deadline 2026-12-05T12:05:00Z).

`main.ts` (Node 22, standard library only) deterministically writes one
original horoscope line for a crypto wallet covering next week to
`/output/entry.txt`:

> Next week, Mercury retrogrades straight into your portfolio: a coin you
> forgot moons, you sell the wrong one first.

115 characters, 19 words, inside the 1–140 character gate and the 20-word
cap. The program fails loudly if the line ever drifts outside either
limit instead of shipping an invalid entry.

Run: `node main.ts` (or `MAKEFUN_OUTPUT_DIR=<dir> node main.ts`).
