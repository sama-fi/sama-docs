# Order lifecycle

Track three separate events for a swap. Your wallet submits a transaction, the matcher processes the order, and the indexer records the outcome.

## Before signing

The frontend checks whether the pair is enabled and the wallet has enough tokens and Devnet SOL. It waits for an open round with enough time left to submit. Closing rounds can delay a wallet prompt.

## Placement

The wallet signs an approval and order placement in one transaction. Once Solana confirms it, the frontend gives the sealed order details to the matcher. Keep the placement signature and round number.

## Matching and settlement

The matcher looks for compatible orders. If a match settles, the resulting transaction records the transfers. Use the order address to connect the placement to its round and look for the corresponding fill under the wallet address.

## Unknown status

If the matcher times out after confirmation, the original order still exists on Solana. The app can track it through the indexer. Check the round, wallet activity and balances before you submit anything else.

A [rebalance](/rebalance/) can span several orders. Reconcile each one individually, especially when only part of a plan was submitted.
