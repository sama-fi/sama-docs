# Rounds

SAMA matches orders in short rounds called batches. Each round has a fixed window, one set of prices and a clear sequence of states.

## What a round is

A round collects the orders placed during a short window, closes the window, pins one price per asset, and only then looks for matches. Because every order in a round is priced the same way, being first in the window gives no advantage.

On Devnet the current settings, from the public configuration endpoint, are:

| Setting | Value |
| --- | --- |
| Window length | 30 seconds |
| Maximum age of the price snapshot | 30 seconds |
| Price guard band | 5% (10% while the stock market is closed) |
| Largest ring | 4 orders |
| Order size limits | from $1 to $10,000 |
| Protocol fee | 0 |

Read the live values from [`GET /v1/config`](/api/#read-the-configuration). They can change between releases.

## The states of a round

| State | What happens |
| --- | --- |
| Open | Orders can be placed. A new round opens after the previous window ends. |
| Sealed | The window closed. No more orders enter this round. |
| Priced | A price snapshot with one price per asset is on chain. |
| Settling | Rings are settled, one atomic transaction each. |
| Settled | The round is complete. Unsold amounts can be closed by their owners. |
| Rejected | The keeper could not post a trustworthy snapshot, so nothing settles. Owners can close their orders immediately. |

A round can be rejected at any point before it settles. A rejection protects you: it means no trade happened at a price the program could not trust.

## Prices

The keeper posts a snapshot after the round is sealed. The source is CoinGecko, and each price is stored on chain as USD per whole token with eight decimals. The program refuses to settle against a snapshot older than the configured maximum age, and it checks every ring against the guard band. The band is wider while the stock market is closed, because tokenized stocks trade around the clock while their reference prices do not update as often.

> **Note** In the current release the prices are posted by a keeper key. The program checks their age, band and size, but it does not read an on-chain oracle account. Read the [security model](/security/#what-you-still-trust) for what this means.

## One order, one round

An order belongs to the round that was open when you placed it, and it can only settle in that round. It also carries an expiry later than the round's close. If the order is not matched in its round, nothing moves: you keep your tokens, and once the round has ended you can close the order and lower its approval. To try again, place a new order in a later round. You can leave the page while the round runs.

You can cancel an order yourself only while its round is still open.

## Between rounds

For a few seconds between one window ending and the next opening there is no open round. An order placed in that gap waits for the next window, so the swap button can say it is waiting for a round. This is normal and costs nothing.

## Follow a round

Open [Explorer]({{app}}/explorer), choose **Rounds** and select a round number. You will see its state, price snapshot, orders and rings. Developers can read the same data from the [indexer](/indexer/#find-a-round).
