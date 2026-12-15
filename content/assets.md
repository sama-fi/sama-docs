# Assets

SAMA trades tokenized stocks and ETFs against each other and against USDC. This page explains what is listed, how prices work and what is different about the Devnet tokens.

## What you can trade

The asset catalog on Devnet lists 357 assets: USDC and 356 tokenized stocks, ETFs and similar products. All of them are enabled for trading. Open [Markets]({{app}}/markets) to browse them, or read the list from [`GET /v1/assets`](/api/#list-assets).

Every asset has a symbol for lookups (for example `NVDAX`), a label for display (`NVDAx`), a name, a mint address, its decimals and the token program that owns it. Two tokens linked to the same company can have different mints, so check the full symbol and issuer.

SOL is different. It pays network fees and can be sent, and the app shows its CoinGecko price and chart, but it is not a SAMA market and it has no Circle.

## Where prices come from

- **Reference price for matching:** a snapshot of CoinGecko prices that a keeper posts on chain for each round. Every ring in the round settles against it ([Rounds](/rounds/#prices)).
- **Live quotes in the app:** CoinGecko prices through SAMA's API. The frontend does not call CoinGecko directly.
- **Charts and candles:** CoinGecko history served by the [indexer](/indexer/#charts-and-news), up to 365 days.
- **Company figures:** annual-report figures (such as revenue growth and valuation ratios) read from SEC EDGAR filings. They are context, not signals.
- **News:** CoinGecko news for the token, shown in Markets and in [Smart advice](/smart-advice/).

Prices are shown with CoinGecko attribution wherever they appear.

## Test tokens, not the real ones

The real tokenized-stock mints carry Token-2022 extensions that cannot be pooled on Solana DEXs. So the Devnet catalog uses **twin mints**: a test token for each stock that carries only metadata. They have no value. Balances from older test mints do not carry over to the twins.

A twin is minted for you by the [faucet](/wallet/#claim-a-test-asset). USDC on Devnet is a test clone as well.

## Devnet pools

Each twin has a Meteora DAMM v2 pool against the test USDC, which the [leftover](/leftovers/) route uses. Of the 356 pools:

- **110** have their depth calibrated from Jupiter mainnet price impact for the real asset.
- **246** sit at a fixed depth of $250,000 because no real market data was available. They are flagged `calibrated: false`, and must never be presented as market data.

Developers can read the pool list from `/data/pools.json` in the frontend.

## What the program accepts

An asset must be registered on chain before it can be sold in an order. Registration refuses Token-2022 mints with extensions that could change a transfer, including transfer hook, transfer fee, permanent delegate, pausable and scaled-amount mints. Only inert extensions (metadata and group) are accepted. This protects a ring from a token that behaves differently from what the order assumed.

An asset can also be paused on its own. A paused asset cannot be sold in new orders, and exits such as cancel and expire still work.

## Availability and exclusions

An asset can appear in the catalog while trading is disabled. The catalog entry carries a `tradable` flag and an `exclusion` reason when it is not enabled. If a pair does not work in [Swap](/swap/), pick another enabled pair.
