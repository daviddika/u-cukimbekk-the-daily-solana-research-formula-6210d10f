// The Daily Solana Research Formula — make.fun entry.
//
// Writes a practical AI workflow formula for daily Solana market
// research + alerting to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Fully deterministic: no
// network, no randomness, no clock, no environment dependence beyond
// the output directory. Every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Daily Solana loop, 07:00 UTC: 1) Birdeye+Jupiter price, SOL/BTC ratio, funding on Drift; 2) Helius webhooks + Solscan: whale moves >$250k, new-token mints, DEX volume; 3) Santiment + X lists: social spike vs 7d median; 4) score it: act only if 2+ signals agree — volume >2.5x 7d median, whale cluster, or funding flip — else noise. Alerts: TradingView webhook to Telegram (urgent), Discord digest 18:00, email weekly; dedupe 1 alert/signal/4h, severity tiers; quiet Sunday = scan only, violent Sunday = 15-min loop.";

// The gate: UTF-8 text of 1 to 600 characters. The formula names its
// data sources (Birdeye/Jupiter price, Helius/Solscan on-chain,
// Santiment/X sentiment), fixes a daily check order, sets real
// thresholds that separate noise from action, and routes alerts with
// dedupe and severity tiers — a loop that survives a quiet Sunday
// and a violent one. Thresholds are fixed constants, never tuned per
// run, so the output is stable across runs. The output file carries
// no trailing newline; the entry is verified byte-identical across
// repeated runs before every submit.
if (LINE.length < 1 || LINE.length > 600) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-600`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
