# Signing

What your wallet signs in SAMA and why: one order transaction, an optional sign-in message and a leftover swap. Nothing else.

## What you sign

| Prompt | What it does | When |
| --- | --- | --- |
| **Order transaction** | Approves the sell amount for the program authority and places the order on chain. | Every swap and every rebalance order. |
| **Sign-in message** | Proves you own the wallet so SAMA's API can register your orders. Moves nothing. | When a session starts or expires. |
| **Leftover swap** | A normal swap on a market for the part that did not match. | Only if you choose **Swap the rest**. |

## The order transaction

One transaction contains:

1. **A token approval** of exactly the amount you sell, to the program's `auth` PDA, checked against the mint and its decimals.
2. **`place_order`**, which creates the order account with a commitment to your details and an expiry.

Check these in your wallet's preview before you sign. You are approving an amount, not an account.

### One approval per token account

A token account has a single delegate and a single approved amount. If you place a second order on the same token account, the new approval replaces the old one. The earlier order then fails safe at settlement and nothing moves. For a rebalance with several orders that sell the same token, SAMA asks you to sign them **one at a time**, and re-checks your balances after each settles.

## The minimum you set

Your minimum comes from the reference price, minus your slippage (1% by default for rebalance orders; choices of 0.1%, 0.5%, 1.0% or auto for swaps). It is part of the commitment. The program will refuse any settlement that gives you less, and scales it for partial fills.

## The sign-in message

The message follows the sign-in-with-Solana pattern. It names the site (for example `samafi.xyz`), a nonce and an expiry. The API only accepts a configured list of site names, so a message created for another site is refused. The session it creates is short-lived and refreshable. Signing out ends it.

The message does not approve a token and cannot move funds.

## Embedded wallets

If you sign in with email or a social account, SAMA creates an embedded Solana wallet with Privy. Transactions are signed inside the app without a browser extension. The wallet is yours: SAMA does not hold its keys.

## Cancel and close

You can cancel an order while its round is open. Once the round has ended (rejected or settled), or the order is past its expiry, you can close it. Both are transactions you sign. Each closes the order account and lowers the approval, unless another open order on the same token account still relies on it.

## What SAMA never asks for

- Your seed phrase or a private key.
- An approval larger than the amount you are selling.
- A signature to move tokens you did not put in an order.
- Permission to trade for you later.

If any prompt asks for more than the table above, do not sign and [tell us](/help/).

## For developers

The repository's SDK builds the same transactions: `buildPlaceOrder`, the commitment helper and the PDAs. The frontend builds the transaction in `modules/order/utils/build.ts` and submits the sealed details through `modules/match`. The API verifies the order against the chain before accepting it, so a transaction you build must match the details you register.
