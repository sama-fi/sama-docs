# Order lifecycle

Track three separate events for a swap. Your wallet submits a transaction, SAMA's API registers the order, and the program settles it. The indexer records the outcome.

## Before signing

The frontend checks whether the pair is enabled and the wallet has enough tokens and Devnet SOL. It waits for an open round with enough time left to submit (at least 14 seconds). Closing rounds can delay a wallet prompt.

## Placement

The wallet signs an approval and order placement in one transaction. Once Solana confirms it, the frontend registers the sealed order details with SAMA's API. Keep the placement signature and round number.

Registration is checked, not trusted. The API reads the order from Solana and compares the owner, amount and commitment with what you registered. If anything differs, it refuses the order. It stores a receipt without the secret salt, and forwards the order to the matcher.

## Statuses

The API reports the status of an order from what it reads on chain:

| Status | Meaning |
| --- | --- |
| `signed` | Placed, and its round is still open. |
| `finding`, `matching` | The round is closing and the matcher is searching. |
| `settling` | A ring is being settled. |
| `settled` | The whole amount sold. |
| `partially_matched` | Some of the amount sold. The rest is a [leftover](/leftovers/). |
| `routed` | A remainder was swapped on a market and recorded. |
| `rejected` | The round was rejected. Nothing moved. |
| `expired` | The round ended or the order passed its expiry without a full match. Nothing else moved. |
| `cancelled` | You cancelled while the round was open. |
| `failed` | Something went wrong on the way. Check the details and the signature. |

## Matching and settlement

The matcher looks for compatible orders. If a match settles, the resulting transaction records the transfers. Use the order address to connect the placement to its round and look for the corresponding fill under the wallet address.

## After the round

When the round ends, your order is closed out. Unsold amounts stay in your wallet. You can close the order account and lower the approval. Use **Swap the rest** or place a new order for what did not sell.

## Unknown status

If the matcher times out after confirmation, the original order still exists on Solana. The app can track it through the indexer, and `GET /v1/orders/{id}` reads it from the chain. Check the round, wallet activity and balances before you submit anything else.

A [rebalance](/rebalance/) can span several orders. Reconcile each one individually, especially when only part of a plan was submitted.

## Cancel

You can cancel an order while its round is open. After that, wait for the round to end and close it. See [Signing](/signing/#cancel-and-close).
