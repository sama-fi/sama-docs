# Quickstart

Follow a single Devnet order from your first test tokens to the transaction record in Explorer.

## Connect a test wallet

1. [Open SAMA]({{app}}/) and select **Connect wallet**.
2. Choose your Solana wallet in the connection dialog. Use a test account on Devnet.
3. Check the address that appears in the wallet menu. Keep the same account selected through the rest of this guide.

## Get test tokens

Open [Faucet]({{app}}/faucet), complete the human check if prompted and select **Claim** for a token you plan to sell. Return to **Home** to verify the balance. You’ll also need Devnet SOL for account creation and transaction fees. See [Wallet and faucet](/wallet/).

## Submit a swap

1. Select **Trade** on desktop or **Swap** on mobile.
2. For **You sell**, choose the token you claimed and enter an amount within your balance.
3. For **You receive**, choose a different tradable token. Expand the details and check **Minimum received**.
4. Select **Swap**. If the current round is closing, wait for the next one. Review the transaction in your wallet before signing.

## Check the outcome

Keep the transaction signature. A confirmation from Solana means the order was placed. A match still depends on other orders in the round.

Look in [Activity]({{app}}/activity) for a fill. If none appears, check [Explorer]({{app}}/explorer) for the round and transaction before submitting again. See [order lifecycle](/orders/) for the difference between placement and settlement.
