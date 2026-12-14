# Local setup

Run the SAMA frontend against Solana Devnet. These steps apply to the trading app. The documentation site runs independently on port 3300.

## Install the frontend

From a checkout of the SAMA frontend, use Node.js 20.9 or newer and pnpm 10.34.9. Run the following in the directory containing the frontend’s package.json.

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env.local
```

If you already have `.env.local`, compare its values with the example. The copy command preserves your existing file.

## Configure Devnet

Set the following public variables in the frontend’s `.env.local` file.

```sh
NEXT_PUBLIC_API_URL=https://api.samafi.xyz
NEXT_PUBLIC_CLUSTER=devnet
NEXT_PUBLIC_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_RPC_WS_URL=wss://api.devnet.solana.com
```

Set `NEXT_PUBLIC_PRIVY_APP_ID` and the applicable `NEXT_PUBLIC_PRIVY_CLIENT_ID` from your Privy project for wallet login. Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY` when the faucet requires a human check.

Keep server credentials out of public variables. Optional server integrations use `SEC_USER_AGENT` for fundamentals, `FMP_API_KEY` for analyst ratings and `AI_BASE_URL`, `AI_API_KEY` and `AI_MODEL` for AI features.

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
pnpm build
```
