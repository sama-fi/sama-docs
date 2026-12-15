# Quickstart

Follow one Devnet order from your first test tokens to the transaction record in Explorer. It takes about five minutes.

## Before you start

- A modern browser. A wallet extension is optional: SAMA can create an embedded wallet for you.
- Devnet only. Nothing here uses real money.

## Connect a wallet

1. [Open SAMA]({{app}}/) and select **Connect wallet**.
2. Sign in with an account, or choose your Solana wallet in the connection dialog. Use a test account on Devnet.
3. Check the address that appears in the wallet menu. Keep the same account selected through the rest of this guide.

## Get test tokens

Open [Faucet]({{app}}/faucet), complete the human check if prompted and select **Claim** for a token you plan to sell. Return to **Home** to verify the balance. You also need Devnet SOL for account creation and transaction fees. See [Wallet and faucet](/wallet/).

## Submit a swap

1. Select **Trade** on desktop or **Swap** on mobile.
2. For **You sell**, choose the token you claimed and enter an amount within your balance.
3. For **You receive**, choose a different tradable token. Expand the details and check **Minimum received**.
4. Select **Swap**. If no round is open for the next few seconds, the button waits for one. Review the transaction in your wallet before signing.
5. Stay on the page while the progress bar runs, or leave: the round settles on its own.

## Check the outcome

Keep the transaction signature. A confirmation from Solana means the order was placed. A match still depends on other orders in the same round (about 30 seconds).

| What you see | What it means |
| --- | --- |
| Filled | The full amount settled. Your balances changed. |
| Partly filled | Part settled. Use **Swap the rest** to finish the unmatched part ([Leftovers](/leftovers/)). |
| Not matched | No ring included your order. Your tokens did not move. |

Look in [Activity]({{app}}/activity) for the fill. If none appears, check [Explorer]({{app}}/explorer) for the round and the transaction before you submit again. See [order lifecycle](/orders/) for the difference between placement and settlement.

## Try a rebalance

1. Open [Target]({{app}}/target), choose assets and enter percentages that total 100%.
2. Open [Rebalance]({{app}}/rebalance) to see how far each holding is from its target. If one is outside its band, SAMA proposes orders. See [Rebalance](/rebalance/).
3. Open Smart advice (the bar at the bottom of the screen, or the round button on a phone) and ask "Why rebalance now?". See [Smart advice](/smart-advice/).

## Verify it yourself

Pick the settlement transaction from Activity and compare your balance change with the minimum you saw. [Verification](/verification/) has a short script that does it for you.
