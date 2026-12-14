# Get help

Use the symptom you see in SAMA to decide what to check next. For an order issue, keep the transaction signature and round number handy.

## Wallet will not connect

Check that the wallet is unlocked and that you selected the intended Devnet account. Reopen **Connect wallet**. On a local build, verify the [Privy settings and allowed origin](/setup/#configure-devnet).

## Faucet is unavailable

The faucet only appears on Devnet. Complete the human check if required and inspect **Limits** for a cooldown or daily cap. See [Wallet and faucet](/wallet/) if you need test SOL.

## Pair or price unavailable

Return to [Swap]({{app}}/swap) and pick two different enabled tokens. If the asset list failed to load, retry the request. If the rate is unavailable, wait for a valid quote before signing.

## Order still pending

Search [Explorer]({{app}}/explorer) for the transaction signature. If Solana has confirmed placement, allow time for the round and indexer to update. Check the wallet’s fills and token balances before creating another order.

For an interrupted rebalance, check each submitted order and then [review a new plan](/rebalance/#recover-a-partial-plan) for the remaining assets.

## Contact support

Email [support@samafi.xyz](mailto:support@samafi.xyz) with the affected screen, the error message, the approximate time and the public transaction signature if available. Keep seed phrases, private keys and API credentials out of the report.
