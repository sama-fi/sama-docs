# Roadmap and changelog

What SAMA has built, and what is planned. The plan is a direction, not a promise: dates are given only for work that is done.

## Changelog

Dates are from December 2026.

### 15 to 16 December

- Order registration moved to the Rust API, which reads Solana and verifies each order (owner, amount, commitment) before accepting it. Receipts are stored without the secret salt.
- Smart advice gained chat, live cards for price, chart, pairs, indicators, news and Circles, a collapsible side dock with a recommendation card, and a full-screen page on phones.
- **Swap the rest** gained a progress button like the main swap, a below-minimum confirmation (**Swap anyway**), and recovery when the wallet reports an error after the swap landed.
- Activity now lists swaps made through a Meteora pool.
- The rebalance screen was decluttered into one plan card, and the "Find a partner" flow was removed from Swap and Rebalance.
- The end-to-end test script checks the proportional minimum.

### 14 December

- Devnet assets moved to **twin mints**, one test token per tokenized stock, each with a Meteora DAMM v2 pool against test USDC (356 pools: 110 calibrated from Jupiter price impact, 246 at a fixed depth).
- A leftover route was added: a quote and build step the user signs, in one or two hops through USDC.

### 7 to 8 December

- The program was deployed to Devnet, with the resolver, faucet and indexer behind `api.samafi.xyz`.
- The resolver (the test agents) began resolving user swaps and rebalances.
- The rebalance engine was rewritten: tolerance band, USDC cash leg, a dust floor and a quarterly review, followed by a backtest whose honest result is in [Limits](/limitations/#about-the-rebalancing-method).
- The advisor gained technical signals, risk share, and company figures from SEC filings.
- The indexer gained candles and charts up to 365 days from CoinGecko.

## Planned

These are directions. None has a date.

| Area | Plan |
| --- | --- |
| **Mainnet** | A mainnet program deployment with real tokenized-stock mints and Jupiter for leftovers. |
| **Audit** | An external audit of the program before real funds. |
| **Admin** | A multisig instead of a single admin key. |
| **Prices** | An on-chain oracle cross-check, so prices are no longer the keeper's word alone. |
| **Transaction size** | Address lookup tables so four-leg rings fit one transaction. |
| **Privacy** | Stronger order sealing than the current level one, for example with encrypted compute. |
| **Open resolvers** | Anyone can run a matcher, not only SAMA's. |
| **Organic liquidity** | Measure real matches against pool prices, and publish the result only when it is measured. |

## Known gaps

These are open problems, and they are listed because you would otherwise have to find them yourself.

- Matching volume on Devnet is mostly test agents.
- The program has no external audit.
- Only some flows have been tested end to end.
- Prices are posted by a keeper.
- Sealing is level one.

See [Limits](/limitations/) and the [security model](/security/).

## Tell us what you need

Email [support@samafi.xyz](mailto:support@samafi.xyz) with what you tried to do and what stopped you.
