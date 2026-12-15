# Verification

You should not have to take SAMA's word for a result. This page shows how to check that a settlement happened, that you received what you were owed, and that the prices were fair.

## What you can check

| Claim | Where to check it |
| --- | --- |
| The order was placed | The placement signature on Solana Explorer, and the order record in the [indexer](/indexer/). |
| A ring settled | The settlement transaction, which carries a `RingSettled` event. |
| You received at least your minimum | Your token balance change in that transaction, compared with the minimum on your order. |
| The round's prices | The price snapshot of the round in [Explorer]({{app}}/explorer) or `GET /v1/idx/rounds/{batch_no}`. |
| Nothing else moved | The other token changes in the transaction. Only the ring's owners should change. |

## Check an order step by step

1. **Find the order.** In [Activity]({{app}}/activity), open the fill. Note the round number and the transaction signature.
2. **Open the transaction** on a Solana explorer. Check that it succeeded and that it calls the SAMA program (`DS2jsGXHzJGdovHDCzMBjDeNY3UHBX9jA9icwxjiLTxm` on Devnet).
3. **Read the token changes.** You should see your sold token decrease and your bought token increase by the amounts SAMA showed you.
4. **Check the minimum.** If the order sold the full amount, you must have received at least your minimum received. If it sold part, the minimum is `ceil(minimum × sold / original)`.
5. **Compare with the reference price.** The round's snapshot gives USD per token for each asset. The exchange rate of the ring should be within the guard band (5%, or 10% while the stock market is closed).

## Check balances yourself

This script reads a transaction from the RPC of your choice and prints each owner's token balance changes. It needs no SAMA service.

```js
const rpc = "https://api.devnet.solana.com";
const signature = process.argv[2];

const res = await fetch(rpc, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "getTransaction",
    params: [signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 0, commitment: "confirmed" }],
  }),
});
const tx = (await res.json()).result;
if (!tx) throw new Error("Transaction not found yet");
if (tx.meta.err) throw new Error("Transaction failed: " + JSON.stringify(tx.meta.err));

const pre = new Map(tx.meta.preTokenBalances.map((b) => [b.accountIndex, b]));
for (const post of tx.meta.postTokenBalances) {
  const before = BigInt(pre.get(post.accountIndex)?.uiTokenAmount.amount ?? "0");
  const delta = BigInt(post.uiTokenAmount.amount) - before;
  if (delta !== 0n) console.log(post.owner, post.mint, delta.toString());
}
```

Run it with `node check.mjs <signature>`. Amounts are raw integers, so divide by the token's decimals to read them.

## Check the commitment

Your order's commitment is the SHA-256 of your address, the nonce, the token you want, your minimum and the salt:

```text
sha256(owner || nonce_le_u64 || buy_mint || min_receive_le_u64 || salt)
```

The program computes the same hash at settlement, so a matching ring proves the details revealed to the matcher are the ones you signed. The repository's test vectors in `sama-contract/tests/vectors.json` pin the byte layout, and both the Rust and TypeScript code read them.

## Check the whole flow with the test script

The contract repository contains an end-to-end script, `scripts/mock-stocks/e2e-orders.mjs`. It claims test tokens, places a real order, waits for a ring and then asserts that the received amount satisfies the proportional minimum. Read it as a worked example of what to verify.

## If something does not add up

Keep the transaction signature and the round number, then follow [Get help](/help/). A result that violates a minimum, or a transfer that involves an account that is not in the ring, is the kind of thing we want to hear about.
