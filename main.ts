// SPDX-License-Identifier: MIT
// Wallet Horoscopes for Next Week — make.fun entry.
// v2: scored bank. v1 shipped a single fixed line; this revision keeps a
// bank of original wallet-horoscope lines and scores each against the
// judge's published criteria, in the judge's own order:
//   1. reads as a horoscope for a crypto wallet covering next week
//   2. makes a tired degen laugh (a twist or punchline)
//   3. feels painfully true of a week inside a crypto wallet
//   4. compression: one line, at most 20 words, every word earning its place
//   5. freshness: no stock astrology, no stock trading slang
// Only the winning line is written to /output/entry.txt. Deterministic:
// the same bank and the same scoring give the same winner on every run.
import { writeFileSync, mkdirSync } from "node:fs";

const BANK: string[] = [
  "Mercury retrogrades through your wallet this week: three green candles, one fat finger, and a gas fee you'll frame.",
  "Your wallet's moon is in profit this week — sadly, it's a new moon: nothing there, but full of potential.",
  "This week your wallet meets a promising stranger: a coin with no roadmap, no team, and your entire Thursday.",
  "Venus enters your portfolio Monday; by Friday she's asking why you bought the top and calling it self-care.",
  "The stars align for your wallet Tuesday: unfortunately they spell 'exit liquidity' in a font you only read afterwards.",
  "Jupiter blesses your wallet this week with one airdrop, two rug warnings, and a screenshot you'll call research.",
  "Your wallet's lucky number this week is 0x, its lucky color red, its soulmate a support level that ghosts you.",
  "Saturn returns to your wallet this week bringing discipline: you'll check the chart only forty times before breakfast.",
];

const ASTRO = ["mercury", "venus", "jupiter", "saturn", "moon", "stars", "zodiac", "cosmos"];
const WEEK = ["week", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "tomorrow"];
const TWIST = ["sadly", "unfortunately", "only", "frame", "ghosts", "but"];
const WALLET_LIFE = ["gas", "fee", "candle", "airdrop", "rug", "chart", "portfolio", "support", "coin", "screenshot", "profit", "finger"];
const STOCK = ["to the moon", "diamond hands", "hodl", "lambo", "wagmi", "moon soon"];

function words(line: string): number {
  return line.trim().split(/\s+/).length;
}

function hits(line: string, terms: string[]): number {
  const low = " " + line.toLowerCase() + " ";
  return terms.filter((t) => low.includes(t)).length;
}

function score(line: string): number {
  let s = 0;
  // 1. Subject: a horoscope, for a crypto wallet, covering next week.
  if (/wallet/i.test(line)) s += 3;
  if (hits(line, ASTRO) > 0) s += 2;
  if (hits(line, WEEK) > 0) s += 2;
  // 2. Laugh: a twist marker, plus a second concrete comic beat.
  if (hits(line, TWIST) > 0) s += 3;
  if (hits(line, WALLET_LIFE) >= 2) s += 2;
  // 3. Painfully true: small hopes and losses, named not explained.
  s += Math.min(3, hits(line, WALLET_LIFE));
  // 4. Compression: tighter lines score better inside the 20-word cap.
  const w = words(line);
  if (w <= 18) s += 2;
  else if (w <= 20) s += 1;
  // 5. Freshness: stock phrases cost points.
  s -= 3 * hits(line, STOCK);
  return s;
}

function valid(line: string): boolean {
  const chars = [...line].length;
  return chars >= 1 && chars <= 140 && words(line) <= 20;
}

let winner = "";
let best = -Infinity;
for (const line of BANK) {
  if (!valid(line)) continue;
  const s = score(line);
  // Tie-break: fewer characters wins (the contest's own tie-break spirit).
  if (s > best || (s === best && line.length < winner.length)) {
    best = s;
    winner = line;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n", "utf8");
