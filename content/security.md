# Security model

SAMA is non-custodial: your tokens stay in your wallet and the program can only move them inside a settlement that satisfies your order. This page says exactly what is guaranteed, what you still trust, and what has not been proven.

## What is guaranteed by the program

| Guarantee | How it works |
| --- | --- |
| **No custody** | SAMA has no vault and no balance. Tokens move directly from one owner's token account to the next owner's, inside one transaction. |
| **Limited permission** | Placing an order approves only the amount you are selling, to a program-derived address. Nothing else in your wallet is approved. |
| **Your minimum holds** | The program rejects any settlement that gives you less than your minimum. For a partial fill the minimum scales with the amount sold. |
| **Atomic rings** | Every leg of a ring settles in one transaction. If one leg fails, none moves. |
| **Exits always work** | Cancel, expire and revoke ignore the pause switch. A rejected or settled round lets every owner close an order at once. |
| **Details must match** | Revealed order details are re-hashed at settlement and must equal the commitment you signed. |
| **Safe token types** | Mints with extensions that can alter a transfer are refused when an asset is registered. |
| **Three separate keys** | The admin, keeper and matcher are different keys. One leaked key is not enough to do everything. |

## What you still trust

Be clear about these before you put in an amount that matters.

- **Prices are posted by a keeper.** The program checks the snapshot's age, the guard band and the order limit. It does not read an on-chain oracle. A compromised keeper key could post any price that the band allows. The band, the per-order limit, separate keys and the pause switch limit the damage. They do not remove it.
- **The matcher chooses the rings.** The program guarantees each leg's minimum and the band. It does not guarantee that a ring is the best one possible.
- **Sealing is level one.** The sell token and amount are public, the token approval is public, and the operator sees every detail. Do not describe it as private.
- **Routed leftovers are bookkeeping.** When a remainder is swapped on a market, the program cannot see that swap. It records what the matcher claims was received, floored by your proportional minimum. For leftovers you sign the swap yourself, so you see the quote before you sign.
- **One approval per token account.** A token account can have a single delegate amount. Placing a second order on the same token account replaces the first approval, so the first order may fail safe at settlement. Nothing moves when that happens.
- **Admin control.** A single admin key is the default on Devnet. A multisig is required before real funds.

## What has not been proven

- The settlement program has had **no external audit.**
- The ring arithmetic is covered by host tests, including a 20,000-case property test. The program has been exercised on Devnet, but only some flows have been tested end to end, and there is no published adversarial test suite.
- Transaction size for a four-leg ring is large, and address lookup tables for it are not in place.

Treat every instruction as unproven for real funds, and keep amounts small even on mainnet when that arrives.

## Wallet safety in the app

- SAMA uses **sign-in with your wallet** for its API. The message names the site and has a short life. The server accepts only the sites on its allow-list.
- **Embedded wallet.** The app can create a wallet for you with Privy. You can sign without a browser extension, and transaction prompts are shown inside SAMA.
- **No secrets in the browser.** Only public variables are bundled. Server keys (AI, analysts, CoinGecko) stay on the server.
- **The AI never sees your address.** [Smart advice](/smart-advice/) sends only symbols and computed numbers.

## What the server stores

- **Order receipts:** a record that an order was registered and forwarded, without the secret salt.
- **Public chain data:** rounds, orders and rings, as read from Solana.
- **No private keys,** and no balances: balances are read from Solana.

## Report a problem

Email [support@samafi.xyz](mailto:support@samafi.xyz) with the screen, the time and the public transaction signature. Do not send seed phrases or private keys. For a security issue, say so in the subject so it is handled first.
