# Activity and Explorer

Activity shows what changed your balances. Explorer lets you trace orders, rounds and transactions across the network.

## Review wallet activity

Open [Activity]({{app}}/activity) with the wallet you used to trade. Look for the pair, amounts and time. A recently placed order may have no corresponding match yet.

Activity lists three kinds of entries:

| Kind | Meaning |
| --- | --- |
| **Matched swap** | A fill settled in a SAMA ring. It shows the Circle, the round and the price against the reference. |
| **Swap through a market** | A swap you signed separately, such as **Swap the rest**. On Devnet it shows the venue **Meteora pool**. It has no Circle or round. |
| **Other transactions** | Transfers, claims and similar. |

Open an entry to see the amounts, the venue, the signature and a link to the transaction.

## Read trading volume

If **Your trading volume** appears on Home, it adds up the USD value of settled swaps for the connected wallet. The count covers settled swaps, so a pending order will not increase it.

**Latest** means the app is showing recent swaps while the full history is incomplete. **All time** means the total covers the available history. If earlier swaps fail to load, select **Retry full history**.

## Inspect a transaction

Open [Explorer]({{app}}/explorer) and locate the transaction using its signature. Check the signer, round and transaction type. An order placement and the transaction that settles a match can have different signatures.

## Follow a round

Open [Rounds]({{app}}/explorer/rounds) and select the round number. Compare its state, price snapshot, orders and matched rings. To follow one wallet across transactions, open its address in Explorer.

If you have a placement signature and the match is missing, check the [order lifecycle](/orders/). Developers can also [query the indexer](/indexer/) by round or signature.

## Check it yourself

An explorer entry tells you what SAMA saw. To check it against the chain without trusting SAMA, follow [Verification](/verification/).
