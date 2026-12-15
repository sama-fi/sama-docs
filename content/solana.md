# Solana integration

How SAMA uses Solana: what lives on chain, which Solana features it relies on, and what it deliberately keeps off chain.

## Why Solana

A round lasts 30 seconds, a ring can touch four wallets, and each settlement is one transaction. That needs fast finality, low fees and an account model that lets one program move tokens between wallets without holding them. Solana provides all three.

## What lives on chain

| On chain | Why |
| --- | --- |
| **The program** | The rules of settlement. Nobody, including SAMA, can bypass them. |
| **Round state** | Which round is open, sealed, priced or settled. |
| **Price snapshots** | The reference prices a round settles against, with their age. |
| **Orders and commitments** | What you committed to, so settlement can be checked against it. |
| **Settlements** | Every ring and every token transfer, as events anyone can read. |

## Solana features SAMA uses

- **SPL Token delegation.** An order approves exactly the sell amount to a program-derived authority (`approve_checked`). Tokens never leave your account until a settlement moves them. This is how SAMA stays non-custodial.
- **Program-derived addresses (PDAs).** Config, assets, rounds, snapshots, orders and the authority are PDAs, so their addresses follow from public seeds and nobody holds a key to them.
- **Token-2022.** Devnet twin mints are Token-2022 mints with metadata only. The program accepts a Token-2022 mint only if its extensions cannot change a transfer.
- **Atomic multi-leg transactions.** A ring of two to four legs settles in one transaction, so it either happens completely or not at all.
- **Events.** The program emits `OrderPlaced`, `RingSettled` and others, which the [indexer](/indexer/) reads to build rounds, Circles and Activity.
- **Anchor.** The program is written with Anchor, and its IDL is generated from the source.
- **Sign-in with Solana.** The API session starts with a message signed by your wallet.
- **Embedded wallets.** New users can sign in without an extension.
- **Wallet RPC and WebSocket.** The app confirms transactions by subscribing to signatures through a SAMA-run proxy.

## One order on chain

1. `place_order` creates an `Order` account and approves the amount.
2. The keeper runs `open_batch`, `seal_batch` and `post_prices`.
3. The matcher runs `settle_ring`, which transfers tokens between the owners' token accounts.
4. `mark_routed` records a remainder if one was swapped on a market.
5. `finalize_batch` ends the round.

See [Program](/contract/) for the accounts and instructions, and [Settlement](/settlement/) for the checks.

## What stays off chain

| Off chain | Why |
| --- | --- |
| **Matching search** | Finding rings is a computation over all orders in a round. The program only verifies the result. |
| **Order details before settlement** | Your minimum and target token stay behind the commitment. See [Settlement](/settlement/#what-the-commitment-is). |
| **Charts, news and indicators** | Reading history is not a Solana concern. They come from CoinGecko through the [indexer](/indexer/). |
| **The AI** | It explains. It cannot sign or move tokens. |

## Leftover swaps

For the part of an order that does not match, SAMA builds a normal Solana swap that you sign. On Devnet it goes through the asset's Meteora DAMM v2 pool against USDC, with one or two hops in a single transaction. On mainnet the plan is Jupiter. See [Leftovers](/leftovers/).

## Network facts

| Item | Value |
| --- | --- |
| Cluster | Devnet (mainnet is a plan, see [Roadmap](/roadmap/)) |
| Program id | `DS2jsGXHzJGdovHDCzMBjDeNY3UHBX9jA9icwxjiLTxm` |
| Authority PDA | Reported by `GET /v1/config` as `auth_pda` |
| Round window | 30 seconds |
| Ring size | 2 to 4 orders |

Read the live values from [`/v1/config`](/api/#read-the-configuration) and check any signature on a Solana explorer. [Verification](/verification/) shows how.
