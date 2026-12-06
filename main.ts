// Bitcoin Closing Price on 7 December — make.fun entry.
// Writes exactly one text to <MAKEFUN_OUTPUT_DIR>/entry.txt:
// one exact BTC/USD close call plus one sentence of concrete reasoning.
// Stdlib only, zero dependencies. Deterministic: the same bytes every run.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry text: one exact price, one sentence of reasoning, nothing else.
// Price $46,480: the post-crash bounce holds above the reclaimed $45,000
// level and grinds toward the 6 December high of $47,313 after the
// $40,843 capitulation wick. Binance.US daily closes: 5 Dec $43,085,
// 6 Dec $45,776 (+6.2%); CoinGecko ~$45,882 at 22:48 UTC 6 Dec (+6.05% 24h).
const ENTRY =
  "$46,480 — the post-crash bounce holds above the reclaimed $45,000 level " +
  "and grinds toward the 6 December high of $47,313 after the $40,843 capitulation wick.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(OUT_DIR, { recursive: true });

// Clear only the CONTENTS of the output dir; never remove the dir itself
// (the grader mounts it and it may be read-only at the top level).
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// The kit gate requires 1–240 UTF-8 chars, not only whitespace.
// Check it here so a bad edit fails loudly instead of shipping.
const byteLen = Buffer.byteLength(ENTRY, "utf8");
if (byteLen < 1 || byteLen > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-240 chars, got ${byteLen} bytes`);
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

console.log(ENTRY);
console.log(`Wrote ${outPath} (${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
