# Circles

A Circle groups activity for a pair of tokens. Use it to see which pairs people swap, how much matched and who is active.

## Explore a pair

Open [Circles]({{app}}/circles), find a pair and select it. Look at the latest matches, the tokens involved and the 24-hour figures. Past volume describes completed activity. It cannot tell you whether a new order will fill.

A Circle shows:

- **Matched volume** in USD over the last 24 hours.
- **Swaps**, the number of fills, and **people**, the wallets involved.
- **Recent matches** with their amounts and times.
- **A chart** of the pair.

## Read volume with care

> **Note** On Devnet, test agents trade in many Circles so that rounds are not empty. Test agents may be part of the volume shown for a Circle. Do not read it as organic demand or proof of liquidity. See [Limits](/limitations/#what-you-should-know-before-trusting-a-number).

The top Circles are usually the ones where agents are most active.

## Circles in Smart advice

Ask Smart advice for "Top Circles", or for the Circles of one token ("circles for NVDAx"), and it shows the busiest ones with a link to each. The price card for a token also lists the pairs people swap it in. See [Smart advice](/smart-advice/).

## Circles and matching

A **Circle** describes a pair. A **ring** describes the set of orders that settle together, potentially across several Circles. A single ring of three wallets touches three Circles, one for each adjacent pair. See [How matching works](/matching/#rings).

## Read Circles from the API

The indexer serves the list of Circles and the detail of each pair. See [Indexer](/indexer/#look-up-a-wallet).
