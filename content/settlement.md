# Settlement

Settlement is the moment the Solana program moves tokens between wallets. It is atomic: either every leg of a ring settles, or nothing moves.

## What the program checks

For each ring the matcher proposes, the `settle_ring` instruction checks the following in order. A single failure reverts the whole transaction.

1. **Batch state and price age.** The round must be priced, and the snapshot must be recent enough.
2. **Order ownership and remaining amount.** Each order must be open and still have the amount the ring asks to sell.
3. **Commitment.** The sealed details revealed for each leg must hash to the commitment the owner signed when placing the order.
4. **Ring shape.** The ring has two to four legs, every leg's buy token is the next leg's sell token, no token repeats, and no leg is zero.
5. **Price guard.** The exchange must stay inside the guard band around the snapshot prices.
6. **Order size.** The value of a leg cannot exceed the per-order limit.
7. **Minimum received.** Each owner must receive at least their minimum. For a partial fill the minimum is scaled in proportion to the amount sold, rounded up in the owner's favour.
8. **No overfill.** A leg cannot sell more than the order still holds.

Only then does the program transfer tokens from each owner's token account to the next owner. It does so as the delegate the owner approved when they placed the order. The program never holds a balance.

## What the commitment is

When you place an order, the chain sees the sell token, the sell amount and a 32-byte commitment. The commitment is a SHA-256 hash of your address, a nonce, the token you want, your minimum and a random salt. The details behind it are revealed to the matcher so it can propose rings, and the program re-hashes them at settlement. If the matcher reveals anything different from what you signed, the settlement fails with a commitment mismatch.

> **Note** This is a level-one seal. The sell token and amount are public, the token approval is public, and the operator sees the full details. It keeps your minimum and your target token out of the public order record during the round. It is not privacy against SAMA. Do not rely on it as such.

## What you see afterwards

| Outcome | Meaning |
| --- | --- |
| Filled | The order sold its full amount through rings. |
| Partly filled | Some of the amount settled. The rest is a [leftover](/leftovers/). |
| Not matched | No ring included the order before it expired. Your tokens never moved. |
| Rejected | The round was rejected, or a check failed. Your tokens never moved. |
| Cancelled | You cancelled while the order was open. |

Each ring produces a `RingSettled` event listing the orders and the amounts given and received. The [indexer](/indexer/) records it, and [Verification](/verification/) shows how to check the amounts yourself.

## When settlement fails

A failed settlement is not a loss. The usual causes are a price outside the band, an approval that no longer covers the amount (for example because you placed a second order on the same token account), or a balance that moved after the order was placed. In every case the transaction reverts and no tokens move. That ring does not happen in this round. Once the round has ended you can close the order, and your tokens never left your wallet.

## Exits never depend on SAMA

Cancel and close ignore the pause switch. You can cancel while the round is open. Once a round is rejected or settled, or the order is past its expiry, you can close the order and lower its approval. If the operator disappeared, you could still do both.
