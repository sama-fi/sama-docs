# Architecture

How the parts of SAMA fit together, who is trusted with what, and the path one order takes from your wallet to a settlement.

## The parts

| Part | What it does | Where |
| --- | --- | --- |
| **Frontend** | The app. Builds and shows orders and the rebalance plan, and talks to your wallet. Next.js. | `sama-frontend` |
| **Program** | The settlement rules on Solana (Anchor). Holds round state, orders and price snapshots, and moves tokens. | `sama-contract` |
| **API** | Read endpoints for config, assets, prices and the current round. Registers orders after checking them on chain. Rust. | `sama-backend-rust` |
| **Resolver ("agents")** | Matches orders, proposes rings, posts prices, opens and seals rounds, and settles. Also runs test agents on Devnet. | `sama-contract/scripts/mock-stocks` |
| **Faucet** | Mints Devnet test tokens within limits. | Same service group |
| **Indexer** | Reads Solana and serves rounds, transactions, Circles, charts, candles and news. | `sama-indexer` |
| **AI routes** | Frontend server routes for Smart advice and chat. | `sama-frontend/app/api` |
| **External data** | CoinGecko (prices, charts, news), SEC EDGAR (company figures), Meteora and Jupiter (leftover swaps). | Third parties |

On Devnet all backend services sit behind `api.samafi.xyz`:

| Path | Goes to |
| --- | --- |
| `/v1/...` (default) | Rust API |
| `/v1/faucet/` | Faucet |
| `/v1/idx/` | Indexer |
| `/v1/bot/` | Resolver (round window, RPC proxy, leftover quotes) |

## The path of one order

1. **You choose a swap or a rebalance order** in the app. The app fetches prices and the round window, and works out your minimum from the reference price and your slippage.
2. **You sign one transaction.** It approves the amount you sell to the program's authority and places the order on chain with a commitment to your details.
3. **The app registers the order.** It sends the sealed details to SAMA's API with a signed session. The API **verifies the order against Solana** (owner, amount, commitment, round) before accepting it. It stores a receipt and forwards the order to the resolver.
4. **The round closes.** The keeper seals the round and posts the CoinGecko price snapshot.
5. **The matcher searches.** It looks for rings of two to four orders that fit together. It reveals the sealed details of each leg to the program.
6. **The program settles.** It checks the rules in [Settlement](/settlement/) and moves the tokens atomically.
7. **The indexer records it.** The app shows the fill in Activity.
8. **Anything left over** can be swapped on a market with **Swap the rest**, which you sign yourself.

The program decides. The API, resolver and indexer cannot move your tokens or override a rule.

## Roles and keys

The program has three privileged roles, each with its own key:

| Role | Can | Cannot |
| --- | --- | --- |
| **Admin** | Update config, pause, register assets. | Settle rings. |
| **Keeper** | Open, seal and reject rounds, post prices. | Settle rings. |
| **Matcher** | Settle rings, record routed remainders. | Post prices. |

Nobody holds your tokens. The authority PDA can only move the amount you approved for the orders you placed.

## Data flow for the app

- **Reads** go through SAMA's API and the indexer. The frontend never calls CoinGecko or Jupiter directly for prices.
- **Balances** are read from Solana RPC.
- **Writes** are transactions signed in your wallet and sent through your RPC connection.

## Environments

| Environment | Cluster | Notes |
| --- | --- | --- |
| Devnet (live) | Solana Devnet | Test tokens, twin mints, test agents. |
| Mainnet | Not live | Leftover swaps would use Jupiter. Needs its own program and an audit. |

The program id on Devnet is `DS2jsGXHzJGdovHDCzMBjDeNY3UHBX9jA9icwxjiLTxm`. Read it from [`/v1/config`](/api/#read-the-configuration) rather than hard-coding it.

## Repositories

Each layer is its own repository so that each can be released on its own:

| Repository | Content |
| --- | --- |
| `sama-contract` | Anchor program, the `sama-core` crate with the arithmetic shared with the backend, scripts |
| `sama-backend-rust` | Cargo workspace of the API and its supporting crates |
| `sama-frontend` | Next.js app and AI routes |
| `sama-indexer` | Indexer and execution decoding |
| `sama-docs` | This documentation |
| `sdk-sama`, `sama-packages` | Shared TypeScript types and the client SDK |

## Where to go next

- Read the on-chain model in [Program](/contract/).
- See how a transaction is built in [Signing](/signing/).
- Run it yourself in [Local setup](/setup/).
