# How matching works

SAMA collects orders in rounds. At the end of a round the matcher looks for trades that fit together at a shared set of reference prices.

## Sealed orders

The wallet signs a transaction that commits to order details. The frontend then sends the details to the matcher so it can find compatible orders. Sealing keeps the full trade instructions out of the public order record during the round. The matcher still receives those instructions.

## Direct matches

Imagine one wallet offers Apple tokens for NVIDIA tokens. A second wallet wants to trade NVIDIA tokens for Apple tokens. A direct match is possible when the exchange satisfies the amounts and minimums on both orders.

## Rings

A third wallet can close a loop when no two orders are exact opposites. In this example each wallet receives the token another wallet offers.

| Wallet | Offers | Wants |
| --- | --- | --- |
| A | Apple | NVIDIA |
| B | NVIDIA | Microsoft |
| C | Microsoft | Apple |

A **Circle** describes a pair. A **ring** describes the set of orders that can settle together, potentially across several Circles.

## Settlement

The Solana program checks the proposed fills against the sealed orders and price constraints. An order can remain unmatched if the available amounts or prices fall outside those constraints. Check [Explorer](/activity/) for the recorded result.
