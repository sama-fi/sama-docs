# CoinGecko data

SAMA's prices, charts, candles and news come from CoinGecko. This page lists what is used, where, and how SAMA shows it.

## Where CoinGecko data is used

| Use | What it feeds | Where it runs |
| --- | --- | --- |
| **Reference prices** | The price snapshot every round settles against, and live quotes in Swap and Rebalance. | The Rust API and the resolver read CoinGecko prices. The keeper posts a snapshot on chain for each round. |
| **Quotes and minimums** | `min_receive` for each order, from the reference price and your slippage. | Rust API (`POST /v1/quote`) |
| **Price charts** | The 30-day and 365-day lines in Markets, in Circles and in the Smart advice price card. | The [indexer](/indexer/#charts-and-news), from CoinGecko market chart history |
| **Candles** | The candlestick view on asset pages. | The indexer, from CoinGecko OHLC data |
| **News** | News on asset pages and the news card in Smart advice. | The indexer, from the CoinGecko news endpoint |
| **SOL price** | SOL balance value and chart. | The indexer, from the CoinGecko markets endpoint |
| **Indicators and risk** | The technical read in [Smart advice](/smart-advice/): trend, RSI, moving averages, volatility and risk share. | Computed in the browser from the price history above |

## How the data decides something

CoinGecko data is not only decoration. Three decisions depend on it:

1. **What a settlement is worth.** The round's snapshot sets the exchange rate between tokens. The program checks every ring against it and against the guard band.
2. **What your minimum is.** The minimum on each order is the reference price less your slippage. The program refuses anything below it.
3. **What advice you get.** The rebalance advisor reads the price history for trend, momentum and risk, and Smart advice quotes those figures back to you. A sentence with a number that is not in that data is dropped.

## Keeping the data honest

- **Freshness is enforced.** The API refuses to quote from a snapshot older than the maximum age (30 seconds on Devnet), and the program refuses to settle against one.
- **Nothing is invented.** When CoinGecko has no price for an asset, the asset shows no price instead of an estimate.
- **Sources are labelled.** Every API response says where it came from (`meta.source` is `coingecko`, `chain` or `computed`).
- **The browser never calls CoinGecko.** It reads through SAMA's API and indexer, so the key stays on the server.
- **Savings are not claimed.** A saving is not computed from CoinGecko data and shown as a result. The quote's `saved_usd` stays `null` until a measured comparison exists.

## Attribution

Wherever SAMA shows CoinGecko data, it shows the CoinGecko name with a link to [coingecko.com](https://www.coingecko.com). API responses include an `attribution` field with the name and URL. If you build on SAMA's APIs, show it.

## Plans and keys

SAMA uses a CoinGecko Pro key for charts, candles and news. The key lives only on the servers that call CoinGecko and is never sent to the browser. If you run your own copy, you supply your own key through the server environment (`COINGECKO_API_KEY` for the Rust API, `COINGECKO_PRO_KEY` for the indexer). See [Local setup](/setup/).

## Limits to know about

- CoinGecko prices for tokenized stocks do not update with the stock exchange's tick. That is why the guard band is wider while the US market is closed.
- A price can be a few seconds old by the time a round settles. The snapshot's age is on chain.
- Coverage differs by token. A chart with few points, or no news, reflects what CoinGecko has.
