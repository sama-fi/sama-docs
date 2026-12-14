# Swap

Swap places one order to exchange a specific amount of an asset for another token.

## Choose a pair

Open [Trade]({{app}}/swap) and select **Swap**. Use **You sell** to pick the input token. Enter the amount or use **Max** to fill in the available balance. Choose a different token under **You receive**.

Use the button between the fields to reverse the direction. Check both symbols again after flipping the pair.

## Read the quote

| Field | Meaning |
| --- | --- |
| You receive | An estimate based on the current rate. |
| Minimum received | The lowest output the order accepts if it fills. |
| Reference price | The source used to price the quote. |
| SAMA fee | The app fee shown for this order. Solana network costs are separate. |

Select the displayed rate to invert its units. This changes how you read the price while keeping the order direction intact.

## Sign the order

Select **Swap** and review the wallet prompt. One signature submits the order for matching. If the app is waiting for a round to open, leave the form open until the wallet prompt appears.

## Verify a fill

Use [Activity and Explorer](/activity/) to check the assets exchanged and the transaction signature. If the app says **No fill confirmed**, check the order record before trying again.
