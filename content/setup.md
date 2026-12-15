# Local setup

Run the SAMA frontend against Solana Devnet, and optionally the other parts. These steps apply to the trading app. The documentation site runs independently on port 3300.

## What you need

| Tool | Version |
| --- | --- |
| Node.js | 20.9 or newer (22 for the test scripts) |
| pnpm | 10.34.9 |
| Rust | A stable toolchain, only to build the API or run its tests |

## Install the frontend

From a checkout of the SAMA frontend, run the following in the directory containing the frontend's package.json.

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env.local
```

If you already have `.env.local`, compare its values with the example. The copy command preserves your existing file.

## Configure Devnet

Set the following public variables in the frontend's `.env.local` file.

```sh
NEXT_PUBLIC_API_URL=https://api.samafi.xyz
NEXT_PUBLIC_CLUSTER=devnet
NEXT_PUBLIC_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_RPC_WS_URL=wss://api.devnet.solana.com
```

Set `NEXT_PUBLIC_PRIVY_APP_ID` and the applicable `NEXT_PUBLIC_PRIVY_CLIENT_ID` from your Privy project for wallet login. Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY` when the faucet requires a human check.

If `NEXT_PUBLIC_RPC_URL` points to SAMA's RPC proxy (`https://api.samafi.xyz/v1/bot/rpc`), the WebSocket address defaults to the matching `/v1/bot/ws` path. Set `NEXT_PUBLIC_RPC_WS_URL` to override it.

## Server-side variables

Keep server credentials out of public variables. They are read only by server routes and never reach the browser. All of them are optional: without them the related feature stays off.

| Variable | Used for |
| --- | --- |
| `SEC_USER_AGENT` | The identity sent to SEC EDGAR when reading company figures. Use your app name and a contact. |
| `FMP_API_KEY` | Analyst ratings in Markets. |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL` | Smart advice and chat. Any OpenAI-compatible gateway works. |

> **Warning** Never commit a real key, and never paste one into a chat or an issue. A leaked key must be rotated, not hidden.

Without the AI variables, the advice and chat routes answer that the AI is not configured, and the rest of the app, including price, chart, indicator, news and Circle cards, keeps working.

## Start and verify

```sh
pnpm dev
```

Visit [localhost:3200/swap](http://localhost:3200/swap). Check that the token selectors load and **Connect wallet** opens. Compare the [API cluster](/api/#read-the-configuration) with your RPC configuration before testing a transaction.

If a request succeeds in a terminal but fails in the browser, check the exact origin allowed by the API and Privy. Using a LAN IP or another port changes the origin. Restart the dev server after editing environment variables.

## Check a change

Run these checks from the frontend checkout. For a wallet change, also follow the [Devnet quickstart](/quickstart/) and check the resulting transaction in Explorer.

```sh
pnpm typecheck
node scripts/test.mjs
pnpm build
```

`node scripts/test.mjs` runs every `*.test.mjs` file next to the code it tests, including the rebalance engine, technical signals, company figures and the assistant's intent parser.

## Run the Rust API

The API in `sama-backend-rust` reads Solana and verifies orders on chain. To run its tests:

```sh
cargo test --locked --workspace
```

To run it, give it a Solana RPC URL and the allowed sign-in domains. Set these in the environment or its `.env`:

| Variable | Meaning |
| --- | --- |
| `SAMA_RPC_URL` | Solana RPC endpoint the API reads. Keep it private. |
| `SAMA_ALLOWED_DOMAINS` | Comma-separated site names accepted in sign-in messages (for example `localhost`). |
| `SAMA_MATCHER_URL` | Where verified orders are forwarded. |
| `SAMA_ORDER_STORE_DIR` | Where order receipts are written. |

`GET /readyz` returns OK when the API can read Solana. `GET /v1/config` reports `rust_order_registration: true` when the registration path is active.

## Run the end-to-end check

The contract repository contains `scripts/mock-stocks/e2e-orders.mjs`, which claims test tokens, places a real Devnet order, waits for a ring and asserts the received amount respects the proportional minimum. It needs a funded Devnet wallet and the API URL. Read the header of the script for its options before you run it.

## Run these docs

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The docs open on [localhost:3300](http://localhost:3300). See the README for build and test commands.
