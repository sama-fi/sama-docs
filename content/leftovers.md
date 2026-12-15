# Leftovers

When only part of an order finds a match, the rest is a leftover. SAMA never swaps it for you: you can finish it with one more signed swap.

## Why leftovers exist

Matching depends on someone else wanting the opposite trade at the same time. An order for $5,000 of Tesla tokens may find a counterpart for $3,000 of it. The matched $3,000 settles in a ring. The other $2,000 has no counterpart in that round.

An order settles only in the round it was placed in, so the unmatched part does not wait for you. You can place a new order for it in a later round, or finish now by swapping it on a regular market. That swap happens outside SAMA's matching and is not a SAMA settlement.

## Swap the rest

After a partial fill, the order card shows **Swap the rest**. It does the following:

1. Reads how much of the sold token is still in your wallet, because the order only delegates spending and the funds may already be gone.
2. Asks for a quote for the unmatched amount and shows what you would receive, the minimum, the price impact and which venue fills it.
3. Builds a single transaction that you sign in your own wallet. SAMA holds no funds and moves nothing on its own.

The button shows the same progress as the main swap: checking the amount, confirming in your wallet, confirming on Solana, then **Swap done**.

| Network | Venue |
| --- | --- |
| Devnet | The asset's own Meteora DAMM v2 pool against USDC. A swap between two stocks is two hops through USDC in one transaction. |
| Mainnet | Jupiter, which already routes these assets. |

## The minimum still applies

Your order's minimum applies in proportion to the part that was sold. The swap-the-rest quote is compared with the proportional minimum for the unmatched amount. When the quote falls short, SAMA does not hide it. It shows the shortfall as a percentage and asks you to confirm with **Swap anyway**. Nothing is signed until you do.

> **Tip** If the quote is below your minimum, a new order in a later round is a valid choice. The matched part has already settled, and the unmatched part is still yours.

## If the wallet reports an error

Some wallet errors, such as a WebSocket failure when confirming, happen after the transaction already landed. SAMA checks your balance and recent signatures. If the sold token left your wallet and a matching signature exists, the card shows **Swap done** and links to the transaction instead of asking you to try again. If it cannot tell, check the signature in Explorer before signing a second time.

## What the Devnet pools are

Devnet pools hold test tokens and exist so the leftover path can be exercised end to end. Their depth is a SAMA choice, not a market observation. Pools flagged as not calibrated are at a fixed minimum depth and their price impact is not real market data. See [Assets](/assets/#devnet-pools).

## Where separate swaps show up

A swap through a Meteora pool is not a SAMA match, so it has no Circle or round. It still appears in [Activity](/activity/) with the venue **Meteora pool**, so you can see everything that changed your balances.
