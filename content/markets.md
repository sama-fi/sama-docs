# Markets

Use Markets to look up a token, read its chart, figures and news, and check whether the current round accepts it.

## Find an asset

Open [Markets]({{app}}/markets) and search by name or ticker. Check the complete symbol and issuer. Two tokens linked to the same company can have different mints and balances. The list shows 24-hour change and, where there is any, how much traded through SAMA.

The catalog has 357 assets on Devnet. See [Assets](/assets/).

## Read the asset page

Select an asset to open its page. It has these parts:

| Part | What it shows | Source |
| --- | --- | --- |
| **Chart** | A price line or candles, for ranges from a day up to a year. | CoinGecko history through the [indexer](/indexer/#charts-and-news) |
| **Glance** | Price, change, and an indicator read of the trend. | Computed from the price history |
| **Key stats** | Market figures and technical indicators such as RSI and moving averages. | CoinGecko and the price history |
| **Fundamentals** | Revenue, margins, valuation and growth from the company's latest annual report. | SEC EDGAR filings |
| **Analysts** | Ratings and targets, where available. | A third-party analyst feed |
| **News** | Recent articles for the token, or crypto market news when there are none. | CoinGecko |

Change the time range to see the data available for that interval. A gap in the chart can mean the feed has too few observations. Coverage varies by symbol, and a part that has no data says so instead of guessing.

The displayed market price can change before the matching round closes. The round settles against its own price snapshot, not the number on screen ([Rounds](/rounds/#prices)).

## Read an indicator

Technical indicators describe the past: where the price is against its moving averages, how far it moved in 30 and 90 days, its trend and its RSI. They are not a forecast. The same indicators feed the dial in [Smart advice](/smart-advice/).

## Check availability

An asset can appear in the catalog while trading is disabled. Open [Swap](/swap/) to check the pair and quote. If either side is unavailable, choose another enabled pair.

Developers can compare the catalog with the current window in the [API reference](/api/#check-the-round).
