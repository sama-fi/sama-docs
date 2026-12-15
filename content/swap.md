# Swap

Swap places one order to exchange a specific amount of an asset for another token. It is matched against other wallets' orders in the next round.

## Choose a pair

Open [Trade]({{app}}/swap) and select **Swap**. Use **You sell** to pick the input token. Enter the amount or use **Max** to fill in the available balance. Choose a different token under **You receive**.

Use the button between the fields to reverse the direction. Check both symbols again after flipping the pair.

You can also open a pair directly from a link such as `/swap?from=USDC&to=NVDAX`, which is how the Smart advice price card links to Swap.

## Read the quote

| Field | Meaning |
| --- | --- |
| You receive | An estimate based on the current reference price. |
| Minimum received | The lowest output the order accepts if it fills. The program rejects any settlement below it. |
| Reference price | The CoinGecko price the order is quoted against. |
| Slippage | How far below the estimate you accept. Choices are 0.1%, 0.5%, 1.0% or auto. |
| SAMA fee | The protocol fee shown for this order. It is currently zero. Solana network costs are separate. |

Select the displayed rate to invert its units. This changes how you read the price while keeping the order direction intact.

The estimate is a reference-price quote. SAMA does not promise that a match exists or that you will save anything compared with a pool.

## Sign the order

Select **Swap** and review the wallet prompt. One signature approves the amount you sell and places the order for the next round. If the app is waiting for a round to open, leave the form open until the wallet prompt appears.

Order size must be between $1 and $10,000 on Devnet. Read the live limits from [`/v1/config`](/api/#read-the-configuration).

## Follow the progress

After you sign, the button shows the stages: placing the order on Solana, finding a Circle, matching and settling. You can leave the page. The round takes about 30 seconds.

## Partial fills

An order can fill in part. The matched part settles in a ring at the reference price. The rest stays in your wallet. Your minimum scales with the part that sold. Use **Swap the rest** on the order card to finish the unmatched part through a market ([Leftovers](/leftovers/)).

## Verify a fill

Use [Activity and Explorer](/activity/) to check the assets exchanged and the transaction signature. If the app says **No fill confirmed**, check the order record before trying again. [Verification](/verification/) explains how to check the amounts yourself.
