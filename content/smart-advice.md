# Smart advice

Smart advice is SAMA's assistant. It explains your portfolio, answers questions in chat and shows live cards for prices, indicators, news and Circles. It never signs or trades.

## Where to find it

Once your wallet is connected and your [target](/rebalance/#save-a-target) adds up to 100%, Smart advice appears on every page.

- **Desktop:** a bar docked at the bottom of the screen. Open it to chat. Use **Minimize to the side** to collapse it into a round button at the bottom right.
- **Phone:** a round button opens the assistant as a full screen of its own, with a back button.

When the advice asks for something, such as a rebalance, a small card appears above the collapsed button. Closing the card only snoozes it: it comes back every three minutes while the advice still applies.

## What it knows

Smart advice reads facts that SAMA computes in your browser from your wallet and public data:

- Your holdings, their weights against your target, and the tolerance band.
- The orders a rebalance would make.
- A technical read of each stock from its price history: trend, momentum, RSI and distance from its moving averages.
- How much of your portfolio's risk each stock carries.
- Company figures from annual reports.
- 24-hour volume in SAMA.

Only symbols and numbers leave your browser. Your wallet address is never sent to the AI.

## Ask it things

Type a question or tap a suggestion. Some questions are answered by the app itself, and the rest by the AI model. Either way the answer appears in the chat.

| You ask | What you get |
| --- | --- |
| "Why rebalance now?" | A plain-language explanation of your drift, band and plan, written by the AI. |
| "What is my biggest risk?" | The stock that dominates your portfolio's risk, with the figures behind it. |
| "Price of NVDAx" | A card with the price, 24-hour change, a 30-day chart, the pairs people swap it in, and a shortcut to swap. |
| "Indicators for NVDAx" | A dial from Strong sell to Strong buy, with the vote counts, RSI, distance from the 50-day average and 30-day move. |
| "News on NVDAx" | The latest CoinGecko articles for that token. Without a token you get crypto market news. |
| "Top Circles" | The busiest Circles, optionally for one token. |

It reads the whole conversation, so a follow-up such as "and Tesla?" or "the chart" refers to what you just discussed. You can misspell or shorten a name ("nvd", "harga tesla") and write in Indonesian. If it cannot tell which token you mean, it asks.

### The indicator dial

The dial summarises seven indicators that each cast a vote from 1 (strong sell) to 5 (strong buy): the price against its 20, 50 and 200-day averages, the 30 and 90-day move, the trend, and RSI. The needle shows the average vote. It describes the past. It is not an analyst opinion and not a forecast.

## What keeps it honest

- **No invented numbers.** Any sentence in an AI answer that contains a number that is not in the facts is dropped before you see it. The AI cannot make up a price, a return or a forecast.
- **Cards come from data, not from the model.** Prices, charts, pairs, indicators and news are drawn by the app from the indexer and CoinGecko. The model only chooses which card to show.
- **It cannot act.** It has no access to your wallet. You review and sign every order yourself.
- **It says what it cannot do.** For predictions, tax or assets outside SAMA's list, it says so.
- **It does not oversell rebalancing.** A backtest found rebalancing adds little return and mainly cuts the number of trades, so the AI is told to say that waiting inside the band is a valid answer.

## Limits

Chat requests are rate limited to a few per minute for each visitor. If the AI service is not configured or is busy, the app tells you and the rest of the page keeps working. Prices and cards still load without the AI.

## For developers

The chat endpoint is a route in the frontend, `POST /api/rebalance/chat`. See [Smart advice endpoints](/api/#smart-advice-endpoints).
