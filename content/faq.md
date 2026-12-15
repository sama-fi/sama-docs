# FAQ

Short answers to the questions people ask first. Each links to the page with the full story.

## Using SAMA

### Is this real money?

No. SAMA runs on Solana Devnet with test tokens. Nothing in the app has a market value. See [Limits](/limitations/).

### Do I need a wallet extension?

No. You can sign in with an account and SAMA creates an embedded wallet for you, or you can connect a Solana wallet. See [Wallet and faucet](/wallet/).

### Why did my order not match?

A match needs another wallet to want the opposite trade in the same round. If none does, nothing moves and your tokens stay put. That is a valid result, not an error. You can place a new order, or swap the unmatched part with **Swap the rest**. See [Leftovers](/leftovers/).

### Why did I receive less than I expected?

You can never receive less than the minimum shown before you signed, scaled to the part that sold. If you used **Swap the rest** and accepted a quote below the proportional minimum with **Swap anyway**, you accepted that shortfall. See [Settlement](/settlement/).

### What does it cost?

SAMA's protocol fee is currently zero. You pay Solana network fees. A leftover swap pays the venue's own fee and price impact. See [Limits](/limitations/#not-available).

### Can SAMA take my tokens?

No. SAMA has no custody. The program can move only the amount you approved, only inside a settlement that satisfies your order. See [Security model](/security/).

### How do I get out of an order?

You can cancel while the order's round is open. After the round ends, or after the order's expiry, you can close the order and lower its approval. Neither needs SAMA's cooperation. See [Settlement](/settlement/#exits-never-depend-on-sama).

## Rebalance

### When does SAMA suggest a rebalance?

When a holding drifts outside its band, or when a quarterly review is due if you turned it on. See [Rebalance](/rebalance/).

### Does rebalancing make more money?

Not reliably. A one-year backtest in the repository found it beat buy and hold by a small margin and did not lower volatility. Its measurable advantage is fewer trades. See [Limits](/limitations/#about-the-rebalancing-method).

### Why do I have to sign orders one at a time?

When several orders sell the same token, a token account can only hold one approval, so a second signature would shrink the first. SAMA asks you to sign them one by one and re-checks your balances after each. See [Signing](/signing/#the-order-transaction).

## Smart advice

### Does the AI move my money?

No. It cannot sign or trade. You review and sign everything yourself. See [Smart advice](/smart-advice/).

### Can the AI make up a price?

It is built not to. Any sentence in an AI answer with a number that is not in the data SAMA computed is removed. Prices, charts and indicators on the cards are drawn from data, not written by the model.

### Does the AI know my address?

No. Only symbols and computed numbers are sent.

## Data

### Where do prices come from?

CoinGecko. A keeper posts a snapshot for each round, and the app shows live quotes through SAMA's API. See [Assets](/assets/#where-prices-come-from).

### Why do I see so much volume on test Circles?

Because test agents trade there. Volume on Devnet reflects that traffic, not organic demand. See [Limits](/limitations/#what-you-should-know-before-trusting-a-number).

## Builders

### Is there an API?

Yes. Public read endpoints serve the configuration, assets, prices and the current round, and the indexer serves rounds, transactions, Circles, charts and news. See [API reference](/api/) and [Indexer](/indexer/).

### Is the program audited?

No. See [Security model](/security/#what-has-not-been-proven).

### Where is the code?

In separate repositories, one per layer. See [Architecture](/architecture/#repositories).
