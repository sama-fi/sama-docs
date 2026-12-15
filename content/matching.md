# How matching works

SAMA collects orders in rounds. At the end of a round the matcher looks for trades that fit together at one shared set of reference prices, and the program settles them.

## Sealed orders

The wallet signs a transaction that commits to order details: the token you want, your minimum, a nonce and a secret salt. Only a hash of them, the **commitment**, goes on chain. The frontend then sends the details to SAMA's API, which verifies them against the chain and forwards them to the matcher so it can find compatible orders.

Sealing keeps your target token and minimum out of the public order record during the round. The matcher still receives those instructions, and the sell token and amount are public. See [Settlement](/settlement/#what-the-commitment-is) and the [security model](/security/).

## Direct matches

Imagine one wallet offers Apple tokens for NVIDIA tokens. A second wallet wants to trade NVIDIA tokens for Apple tokens. A direct match is possible when the exchange at the round's reference prices satisfies the amounts and minimums on both orders.

## Rings

A third wallet can close a loop when no two orders are exact opposites. In this example each wallet receives the token another wallet offers.

| Wallet | Offers | Wants |
| --- | --- | --- |
| A | Apple | NVIDIA |
| B | NVIDIA | Microsoft |
| C | Microsoft | Apple |

A **Circle** describes a pair. A **ring** describes the set of orders that can settle together, potentially across several Circles.

A ring has two to four orders. Each order buys what the next one sells, and the last buys what the first sells. A pair-only matcher would find nothing in the example above. SAMA looks at the whole round at once, so it can find the loop.

## Partial matches

Orders do not have to be the same size. If A sells $5,000 of Apple and B wants only $3,000 of it, the ring settles for $3,000, and A keeps the other $2,000 as a [leftover](/leftovers/). A partial fill respects each owner's minimum in proportion to the part that sold.

## What the matcher does and does not decide

| The matcher chooses | The program guarantees |
| --- | --- |
| Which orders form a ring | Every leg gets at least its minimum |
| The amounts in the ring | The exchange stays inside the guard band |
| The order of settlement | No order is filled beyond its amount |
| | The revealed details equal the commitment |

The program does not guarantee that a ring is the best possible one. It guarantees that a ring is valid for every owner in it. See [Security model](/security/#what-you-still-trust).

## Settlement

The Solana program checks the proposed fills against the sealed orders and price constraints. An order can remain unmatched if the available amounts or prices fall outside those constraints. Check [Explorer]({{app}}/explorer) for the recorded result, and read [Settlement](/settlement/) for the checks in order.

## When nothing matches

If nobody is heading the other way in a round, nothing settles. Nothing moves and nothing is lost. You can place a new order in a later round, or swap the amount on a market ([Leftovers](/leftovers/)).

## About the test agents

On Devnet, test agents place orders and act as counterparties so that real user orders can find a match. This is how the demo environment makes rounds meaningful. It also means that most matches you see on Devnet involve an agent. See [Limits](/limitations/).
