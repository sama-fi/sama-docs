# Wallet and faucet

Use a Solana test wallet to hold Devnet assets, sign orders and check the balances that SAMA displays.

## Choose a wallet

SAMA supports two ways to sign in:

- **An account with an embedded wallet.** Sign in with an email or social account, and SAMA creates a Solana wallet for you with Privy. You sign inside the app and need no extension. SAMA does not hold the wallet's keys.
- **Your own Solana wallet.** Choose it in the connection dialog and approve the connection.

Either way, SAMA never asks for your seed phrase or private key. See [Signing](/signing/) for what each prompt does.

## Check your account

Select **Connect wallet**, then choose a connection method. Open the wallet menu and compare the address with the account you intend to use. After switching accounts, recheck the address and balances before trading.

## Prepare Devnet SOL

SAMA checks for at least **0.01 Devnet SOL** before placing an order when the balance is available. That threshold is a balance check. The transaction fee and the cost of creating accounts can differ.

If your balance is low, request test SOL for your Devnet address at the [Solana faucet](https://faucet.solana.com/). SAMA's own faucet supplies test USDC and stock tokens.

SOL pays network fees and can be sent. It is not a SAMA market and it has no Circle.

## Claim a test asset

1. Open [Faucet]({{app}}/faucet) in the Devnet app.
2. Complete **Human check** if it appears. Check **Limits** for the remaining daily allowance.
3. Select **Claim** beside an available token. Check the confirmation and then your portfolio.

Each token has its own cooldown, 24 hours by default, and a countdown shows when you can claim it again. A per-network daily limit and a global daily limit can also block a claim even after the token timer expires. The **Limits** panel shows the current values.

Claimed tokens are Devnet test tokens (see [Assets](/assets/#test-tokens-not-the-real-ones)). They have no value.

## Send and receive

Use [Send]({{app}}/send) to transfer a token to another address, and [Receive]({{app}}/receive) to show your address. Check the address and the token before you confirm a send: a transfer cannot be reversed.

## Check a missing balance

Compare the recipient of the claim with the address in the wallet menu. Check the claim signature on Devnet if available. If your balance still looks wrong, reopen the app: balances are read from Solana, so a stale view can lag by a few seconds. If you still see a discrepancy, follow the [help guide](/help/).

## Keep it safe

- Use a separate test account for Devnet. Never reuse a wallet that holds real funds.
- Do not paste a seed phrase into any website, including this one.
- Sign out on a shared computer.
