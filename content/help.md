# Get help

Use the symptom you see in SAMA to decide what to check next. For an order issue, keep the transaction signature and round number handy.

## Wallet will not connect

Check that the wallet is unlocked and that you selected the intended Devnet account. Reopen **Connect wallet**. On a local build, verify the [Privy settings and allowed origin](/setup/#configure-devnet).

## Sign-in fails

The API accepts sign-in messages only for the sites on its allow-list. A local build on another port or a LAN address can be refused. Check the exact origin, and read [Signing](/signing/#the-sign-in-message).

## Faucet is unavailable

The faucet only appears on Devnet. Complete the human check if required and inspect **Limits** for a cooldown or daily cap. See [Wallet and faucet](/wallet/) if you need test SOL.

## Pair or price unavailable

Return to [Swap]({{app}}/swap) and pick two different enabled tokens. If the asset list failed to load, retry the request. If the rate is unavailable, wait for a valid quote before signing. A quote can also be refused when no round is open for the next few seconds, or when prices are too old: wait and try again.

## The swap button says it is waiting

No round is open, or the open round is about to close. The button waits for the next window, which opens within a few seconds. Leave the form open.

## Order still pending

Search [Explorer]({{app}}/explorer) for the transaction signature. If Solana has confirmed placement, allow time for the round and indexer to update. Check the wallet's fills and token balances before creating another order. See [Order lifecycle](/orders/).

For an interrupted rebalance, check each submitted order and then [review a new plan](/rebalance/#recover-a-partial-plan) for the remaining assets.

## My order did not match

That is a valid result. No ring included it, and your tokens never moved. Place a new order or use **Swap the rest** on a partial fill. See [Leftovers](/leftovers/).

## Swap the rest shows an error

If the wallet reports an error, check your balance and Explorer before signing again: the swap may already have landed. If the quote is below your minimum, the card shows the shortfall and asks you to confirm with **Swap anyway**. See [Leftovers](/leftovers/#if-the-wallet-reports-an-error).

## Smart advice does not answer

The AI service may be busy, rate limited or not configured. The app says which, and the price, chart, indicator, news and Circle cards still work without it. If a card is empty, the price history or news feed has no data for that token yet.

## Activity is missing an entry

Indexing can lag behind confirmation. Refresh after a few seconds. A swap you signed separately appears as **Meteora pool** on Devnet. If a transaction is still missing, check its status on a Solana explorer. See [Activity and Explorer](/activity/).

## Numbers look too good

On Devnet, test agents trade in many Circles and settle many rings. Volume reflects that. Read [Limits](/limitations/) before relying on any figure.

## Contact support

Email [support@samafi.xyz](mailto:support@samafi.xyz) with the affected screen, the error message, the approximate time and the public transaction signature if available. Keep seed phrases, private keys and API credentials out of the report.
