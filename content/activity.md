# Activity and Explorer

Activity shows matches for the connected wallet. Explorer lets you trace orders and transactions across rounds.

## Review wallet activity

Open [Activity]({{app}}/activity) with the wallet you used to trade. Look for the pair, amounts and time. A recently placed order may have no corresponding match yet.

## Read trading volume

If **Your trading volume** appears on Home, it adds up the USD value of settled swaps for the connected wallet. The count covers settled swaps, so a pending order will not increase it.

**Latest** means the app is showing recent swaps while the full history is incomplete. **All time** means the total covers the available history. If earlier swaps fail to load, select **Retry full history**.

## Inspect a transaction

Open [Explorer]({{app}}/explorer) and locate the transaction using its signature. Check the signer, round and transaction type. An order placement and the transaction that settles a match can have different signatures.

## Follow a round

Open [Rounds]({{app}}/explorer/rounds) and select the round number. Compare its state, orders and matched rings. To follow one wallet across transactions, open its address in Explorer.

If you have a placement signature and the match is missing, check the [order lifecycle](/orders/). Developers can also [query the indexer](/indexer/) by round or signature.
