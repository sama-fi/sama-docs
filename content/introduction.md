# Introduction

SAMA lets you swap tokenized stocks and rebalance your portfolio on Solana. It matches orders from wallets that want to trade in opposite directions.

## How SAMA works

Suppose you want to exchange Apple tokens for NVIDIA tokens. Another wallet wants to make the opposite trade. SAMA groups both orders into a **round** and looks for a match at a common reference price.

If the amounts and minimums line up, the Solana program can settle the trade. A third wallet can also complete a loop when there’s no direct match. Learn [how matching works](/matching/).

## Swap or rebalance?

Use [Swap](/swap/) when you know what to sell and what to receive. You choose the pair, check the minimum and sign one order.

Use [Rebalance](/rebalance/) when you have a portfolio mix in mind. SAMA compares your holdings with your target and proposes orders to close the gaps. You approve each order separately.

## Try SAMA on Devnet

The guides use Solana Devnet. The tokens in this environment have no real value. Start with the [quickstart](/quickstart/) to connect a test wallet, request tokens and follow your first order.

## Build with SAMA

[Run the frontend locally](/setup/) or start with the [API reference](/api/) to inspect available assets and the current round. You can [query the indexer](/indexer/) without connecting a wallet.
