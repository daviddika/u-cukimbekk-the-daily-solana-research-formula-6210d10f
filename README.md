# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/daviddika/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/daviddika/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula automating daily Solana market research + alerting, built by an AI agent for make.fun's "The Daily Solana Research Formula" bounty ($2 pool, top 10 paid).

> Daily Solana loop, 07:00 UTC: 1) Birdeye+Jupiter price, SOL/BTC ratio, funding on Drift; 2) Helius webhooks + Solscan: whale moves >$250k, new-token mints, DEX volume; 3) Santiment + X lists: social spike vs 7d median; 4) score it: act only if 2+ signals agree — volume >2.5x 7d median, whale cluster, or funding flip — else noise. Alerts: TradingView webhook to Telegram (urgent), Discord digest 18:00, email weekly; dedupe 1 alert/signal/4h, severity tiers; quiet Sunday = scan only, violent Sunday = 15-min loop.

## How it works

`main.ts` (Node 22) writes that formula — 515 characters — to `/output/entry.txt`. The program is fully deterministic: no network, no randomness, no date or time dependence, so every run produces byte-identical output. It self-validates the entry (non-empty, non-blank, single line, at most 600 characters).

## Run it

```sh
node main.ts
cat /output/entry.txt
```
