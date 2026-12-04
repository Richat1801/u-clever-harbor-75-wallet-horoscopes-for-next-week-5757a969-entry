// Wallet Horoscopes for Next Week — make.fun entry program.
// Node 22+, standard library only. Deterministic: the program writes the
// same bytes to /output/entry.txt on every run, with no trailing newline.
// The line is a single horoscope for a crypto wallet covering next week,
// written for this competition against the judge's published brief: laugh
// first, then painfully true of a real wallet's week, fresh phrasing,
// no stock astrology and no stock trading slang.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft: Mercury retrograde is the horoscope frame, but the retrograde
// lands in the portfolio, not in love or career; the painfully true beat is
// the forgotten coin mooning while the holder sells the wrong one first.
const TEXT =
  "Next week, Mercury retrogrades straight into your portfolio: a coin you forgot moons, you sell the wrong one first.";

// The gate allows 1-140 characters of UTF-8 text, and the brief caps the
// line at 20 words. Fail loudly instead of shipping an invalid entry
// if the line ever drifts outside either limit.
const chars = [...TEXT].length;
const words = TEXT.split(/\s+/).length;
if (chars < 1 || chars > 140 || words > 20) {
  throw new Error(`entry is ${chars} chars / ${words} words, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
