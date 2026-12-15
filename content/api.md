# API reference

Read the Devnet configuration, asset catalog, prices and matching window that the SAMA frontend uses, and register orders. Reads are public GET requests.

## Base URLs

| Base | Serves |
| --- | --- |
| `https://api.samafi.xyz/v1` | The Rust API: config, assets, prices, quotes, orders, sign-in. |
| `https://api.samafi.xyz/v1/bot` | The resolver: current round window, RPC proxy and leftover routing. |
| `https://api.samafi.xyz/v1/idx` | The [indexer](/indexer/). |
| `https://api.samafi.xyz/v1/faucet` | The Devnet faucet. |

Every successful response is `{ "data": ..., "meta": { "request_id", "as_of", "source", ... } }`. The `meta.source` says where the data came from: `chain`, `coingecko` or `computed`. Responses that show CoinGecko data carry an attribution field. Show it.

## Read the configuration

```sh
curl -fsS https://api.samafi.xyz/v1/config
```

Read `data.cluster` and `data.program_id` before interpreting any wallet balances. The response also includes `api_version`, `server_time` and configuration for limits and fees. Check that the cluster agrees with the RPC you selected.

| Field | Meaning |
| --- | --- |
| `batch.duration_ms` | Window length of a round (30,000 on Devnet). |
| `price.max_age_ms`, `price.guard_bps`, `price.guard_bps_closed_market` | Maximum snapshot age and the guard bands in basis points. |
| `fee.protocol_bps` | Protocol fee. Zero today. |
| `limits.min_order_usd`, `limits.max_order_usd`, `limits.max_ring_len` | Order size and ring limits. |
| `slippage_options` | Accepted slippage values: `0.1`, `0.5`, `1.0`, `auto`. |
| `paused` | Whether the protocol or any asset is paused. |
| `rust_order_registration` | True when order registration goes through this API. |
| `attribution` | The data attribution to display (CoinGecko). |

## List assets

```sh
curl -fsS https://api.samafi.xyz/v1/assets
```

The response contains an array under `data`. Use the mint to identify a token on the selected cluster.

| Field | How to use it |
| --- | --- |
| `symbol`, `label` | Use the symbol for lookups and the label for display. |
| `mint`, `token_program` | Identify the token and its program. |
| `decimals` | Interpret raw token amounts. |
| `price`, `change_24h_pct` | Parse the price string and check that the result is finite and positive before quoting. |
| `volume_24h_usd`, `matched_24h_usd` | Activity in SAMA over 24 hours. |
| `tradable`, `exclusion` | Check eligibility and read the exclusion reason if present. |

## Read prices

```sh
curl -fsS https://api.samafi.xyz/v1/prices
```

Returns the latest CoinGecko snapshot: `snapshot_id`, `fetched_at`, `age_ms`, `stale` and a `prices` array with `symbol`, `price`, `change_24h_pct` and `market_open`. When `stale` is true, do not quote from it.

## Check the round

```sh
curl -fsS https://api.samafi.xyz/v1/bot/window
```

Inspect `paused`, `open`, `batch_no` and `closes_in_s` under `data`. The frontend waits for an open round with a batch number and at least 14 seconds remaining. This is the frontend's timing margin.

For the on-chain view of the current round, read `GET /v1/batches/current`: `batch_no`, `closes_at` and `state`.

The following example runs in Node.js 22 or later. It lists symbols present in both the tradable catalog and the current window. The window can change between requests.

```js
const base = "https://api.samafi.xyz/v1";

async function read(path) {
  const response = await fetch(base + path);
  if (!response.ok) throw new Error(path + " failed with " + response.status);
  return (await response.json()).data;
}

const [assets, round] = await Promise.all([
  read("/assets"),
  read("/bot/window"),
]);
const enabled = new Set(round.tradable);
const symbols = assets
  .filter(asset => asset.tradable && enabled.has(asset.symbol))
  .map(asset => asset.symbol);

console.log(round.batch_no, round.open, round.paused, symbols);
```

## Get a quote

```sh
curl -fsS https://api.samafi.xyz/v1/quote \
  -H 'content-type: application/json' \
  -d '{"from":"USDC","to":"NVDAX","amount":"100","mode":"in","slippage":"0.5"}'
```

`mode` is `in` when `amount` is what you sell, and `out` when it is what you want to receive. `slippage` is one of the accepted options. The quote returns `sell`, `receive`, `min_receive`, `rate`, `usd`, the `reference` prices with their age, a `guard` with the band, the current `batch`, and any `warnings`.

The quote includes a `jupiter` block with a market comparison when one is available. `saved_usd` is always `null` until a measured comparison exists: SAMA does not state a saving it has not measured.

The API refuses a quote when no round is open or when prices are too old, and says when to retry.

## Sign in

Order registration needs a session. The sign-in follows the sign-in-with-Solana pattern.

1. `POST /v1/auth/challenge` with `{ "address", "domain" }`. The domain must be on the API's allow-list. You receive a `message`, a `nonce` and an expiry.
2. Sign the message's UTF-8 bytes with your wallet and send `{ "address", "message", "signature" }` (base64 ed25519) to `POST /v1/auth/session`.
3. Use the returned `access_token` as a bearer token. Renew it with `POST /v1/auth/refresh` and `{ "refresh_token" }`, and end the session with `POST /v1/auth/logout`.

`GET /v1/me` returns the signed-in address.

## Register an order

After your `place_order` transaction confirms, register the sealed details:

```text
POST /v1/orders
{
  "order": "<order account address>",
  "place_signature": "<transaction signature>",
  "batch_no": 12345,
  "sealed": { "owner", "sell_mint", "sell_amount", "buy_mint", "min_receive", "nonce", "salt" },
  "options": { "route_remainder": true, "wait_minutes": 5 },
  "quote_id": "<optional>"
}
```

`salt` is 32 random bytes, base64. `nonce` is the unsigned 64-bit number as a string. `wait_minutes` is 1, 3 or 5. The API verifies the order on chain before accepting it, and returns an acknowledgement with the `order_id`, the round, `status`, the times and a `track_url`.

Read an order with `GET /v1/orders/{order_id}`. It returns the owner, round, `status` (see [Orders](/orders/#statuses)), the sell mint and amount, `filled_sell` and `received_total`.

## Health

`GET /healthz` returns OK when the process is running. `GET /readyz` returns OK when the API can read Solana.

## Smart advice endpoints

The frontend serves two server routes for the assistant. They run in the frontend, not in the Rust API.

| Route | Purpose |
| --- | --- |
| `POST /api/rebalance/advice` | A written explanation of the plan, from computed facts. |
| `POST /api/rebalance/chat` | A short conversation. The body has `facts`, `messages` (up to 12, each up to 600 characters) and `assets` (symbols and names). The reply is a short text and, optionally, an `action` such as `price`, `gauge`, `news` or `circles` for the app to show as a card. |

Both routes only accept symbols and computed numbers, never an address. They drop any sentence that contains a number that is not in the facts, and they are rate limited. They need `AI_BASE_URL`, `AI_API_KEY` and `AI_MODEL` on the server. See [Smart advice](/smart-advice/).

## Handle errors

Check the HTTP status before reading `data`. When the API returns a structured error, inspect `error.code`, `error.message` and `error.request_id`. Respect `error.retry_after_ms` when present.

A missing response after a wallet signature needs a different recovery path. [Check the order](/orders/#unknown-status) before asking for another signature.
