# API reference

Read the same Devnet configuration, asset catalog and matching window that the SAMA frontend uses. The examples use public GET requests.

## Read the configuration

```sh
curl -fsS https://api.samafi.xyz/v1/config
```

Read `data.cluster` and `data.program_id` before interpreting any wallet balances. The response also includes `api_version`, `server_time` and configuration for limits and fees. Check that the cluster agrees with the RPC you selected.

## List assets

```sh
curl -fsS https://api.samafi.xyz/v1/assets
```

The response contains an array under `data`. Use the mint to identify a token on the selected cluster.

| Field | How to use it |
| --- | --- |
| `symbol`, `label` | Use the symbol for lookups and the label for display. |
| `mint`, `token_program` | Identify the token and its program. |
| `decimals` | Interpret raw token amounts. Account for scaled display amounts where applicable. |
| `price` | Parse the price string and check that the result is finite and positive before quoting. |
| `tradable`, `exclusion` | Check eligibility and read the exclusion reason if present. |

## Check the round

```sh
curl -fsS https://api.samafi.xyz/v1/bot/window
```

Inspect `paused`, `open`, `batch_no` and `closes_in_s` under `data`. The frontend waits for an open round with a batch number and at least 14 seconds remaining. This is the frontend’s timing margin.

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

## Handle errors

Check the HTTP status before reading `data`. When the API returns a structured error, inspect `error.code`, `error.message` and `error.request_id`. Respect `error.retry_after_ms` when present.

A missing response after a wallet signature needs a different recovery path. [Check the order](/orders/#unknown-status) before asking for another signature.
