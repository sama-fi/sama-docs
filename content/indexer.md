# Indexer

The indexer organizes Solana records by round, transaction, Circle and wallet. Use these read endpoints to follow an order after placement.

## Find a round

```sh
curl -fsS 'https://api.samafi.xyz/v1/idx/rounds?limit=5&offset=0'
```

Read the rows in `data.items` and use `data.total` for pagination. Pass a returned `batch_no` to `GET /v1/idx/rounds/{batch_no}` for the round’s prices, orders and rings.

## Trace a transaction

```sh
curl -fsS 'https://api.samafi.xyz/v1/idx/txs?limit=5&offset=0'
```

Select a `signature` from a row and request `GET /v1/idx/tx/{signature}`. Check `ok`, `kinds` and `round`. An order placement may have entries in `orders` without any settled transfers in `legs`.

## Look up a wallet

Replace each placeholder with the corresponding public address or Circle identifier. All paths below are relative to `https://api.samafi.xyz/v1`.

| GET path | Response under data |
| --- | --- |
| `/idx/address/{address}?limit=50` | Wallet transactions, orders and fills. |
| `/idx/activity?address={address}&limit=100` | Match history in `items`, including display amounts and round numbers. |
| `/idx/circles` | Pairs and their activity in `items`. |
| `/idx/circles/{id}?limit=30` | Pair details and recent matches. |

## Interpret amounts

Raw token amounts such as `sell_amount` are integer strings. Keep them as strings or use `BigInt` for arithmetic to preserve precision. The activity fields `give_ui` and `receive_ui` are already display amounts.

Indexing can lag behind wallet confirmation. If the transaction is missing, check its Solana status and refresh the indexer before deciding whether another action is needed.
