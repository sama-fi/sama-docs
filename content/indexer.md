# Indexer

The indexer organizes Solana records by round, transaction, Circle and wallet, and serves prices, charts and news. Use these read endpoints to follow an order after placement. None of them needs a wallet.

## Base URL

All paths below are relative to `https://api.samafi.xyz/v1/idx`. Responses use `{ "data": ..., "meta": ... }`. Lists take `limit` and `offset`.

## Find a round

```sh
curl -fsS 'https://api.samafi.xyz/v1/idx/rounds?limit=5&offset=0'
```

Read the rows in `data.items` and use `data.total` for pagination. Pass a returned `batch_no` to `GET /v1/idx/rounds/{batch_no}` for the round's prices, orders and rings.

## Trace a transaction

```sh
curl -fsS 'https://api.samafi.xyz/v1/idx/txs?limit=5&offset=0'
```

Select a `signature` from a row and request `GET /v1/idx/tx/{signature}`. Check `ok`, `kinds` and `round`. An order placement may have entries in `orders` without any settled transfers in `legs`.

## Look up a wallet

Replace each placeholder with the corresponding public address or Circle identifier.

| GET path | Response under data |
| --- | --- |
| `/address/{address}?limit=50` | Wallet transactions, orders and fills. |
| `/activity?address={address}&limit=100` | Match history in `items`, including display amounts and round numbers. |
| `/circles` | Pairs and their activity in `items`. |
| `/circles/{id}?limit=30` | Pair details and recent matches. |
| `/search?q={text}` | Search across assets, Circles and addresses. |

## Charts and news

The indexer keeps price history from CoinGecko so the app and your own tools do not call CoinGecko directly.

| GET path | Response |
| --- | --- |
| `/chart?symbols=NVDAX,TSLAX&days=30` | Price series per symbol, up to 14 symbols and 365 days. |
| `/ohlc?symbols=NVDAX&days=30` | Candles for up to four symbols. |
| `/news?symbol=NVDAX&limit=5` | Recent CoinGecko articles for a token. Add `scope=market` for crypto market news. |
| `/stats` | Totals such as rounds, rings and matched volume. |
| `/daily?days=7` | Daily volume for up to 30 days. |
| `/sol` | SOL price, change and chart data. |

Each response carries the CoinGecko attribution where it applies. Show it.

## Interpret amounts

Raw token amounts such as `sell_amount` are integer strings. Keep them as strings or use `BigInt` for arithmetic to preserve precision. The activity fields `give_ui` and `receive_ui` are already display amounts.

Indexing can lag behind wallet confirmation. If the transaction is missing, check its Solana status and refresh the indexer before deciding whether another action is needed.

## Treat volume as test volume

On Devnet, test agents trade in many Circles, so volume and activity reflect that traffic. See [Limits](/limitations/#what-you-should-know-before-trusting-a-number).

## Health

`GET /healthz` returns `{ "ok": true }` when the indexer is running.
