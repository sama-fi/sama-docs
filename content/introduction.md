# Introduction

Don't swap alone. SAMA lets you swap tokenized stocks and rebalance your portfolio on Solana by matching you with wallets that want the opposite trade.

## Don't swap alone

Most swaps are made alone: you meet a pool, and you pay its spread and price impact. But somewhere on the same chain another wallet is often making the opposite trade, and neither of you ever learns the other existed. SAMA brings you together. You trade with each other first, at one fair reference price, and only what stays unmatched goes to a market. That is the tagline, and it is also the design.

## What SAMA does

Suppose you want to exchange Apple tokens for NVIDIA tokens. Another wallet wants the opposite trade. SAMA collects both orders in a short **round**, looks for a match at one shared reference price, and lets the Solana program move the tokens directly between the two wallets. Your tokens never sit in a SAMA vault.

When no two orders are exact opposites, a third wallet can close a loop. A **ring** of two to four wallets settles in one atomic transaction. Learn [how matching works](/matching/), or read [why SAMA exists](/why-sama/).

## What you can do

| I want to... | Use |
| --- | --- |
| Look up a token, its chart, figures and news | [Markets](/markets/) |
| Exchange one token for another | [Swap](/swap/) |
| Keep my portfolio near a target mix | [Rebalance](/rebalance/) |
| Ask questions and get prices, indicators and news | [Smart advice](/smart-advice/) |
| See who trades which pair | [Circles](/circles/) |
| Check what happened to my orders | [Activity and Explorer](/activity/) |
| Finish the part of an order nobody matched | [Leftovers](/leftovers/) |

## Swap or rebalance?

Use [Swap](/swap/) when you know what to sell and what to receive. You choose the pair, check the minimum and sign one order.

Use [Rebalance](/rebalance/) when you have a portfolio mix in mind. SAMA compares your holdings with your target, waits until a holding leaves its band, and then proposes orders to close the gaps. You approve each order separately.

## What SAMA promises

- **Non-custodial.** Tokens stay in your wallet.
- **Your minimum holds.** The program rejects any settlement that gives you less.
- **You sign every order.** Nothing trades for you, including the AI.
- **No invented numbers.** Prices come from CoinGecko, results come from Solana, and nothing is estimated and shown as a result.

Read the full list, and what you still trust, in the [security model](/security/).

## Where SAMA is today

The guides describe **Solana Devnet**. The tokens there have no real value, test agents provide most of the activity, and the settlement program has not been audited. Read [Limits and honest status](/limitations/) before relying on any figure.

## Next steps

1. Follow the [quickstart](/quickstart/) to connect a wallet, claim test tokens and follow your first order.
2. Read [Wallet and faucet](/wallet/) if a balance does not show up.
3. Build on SAMA: [run the frontend locally](/setup/), read the [architecture](/architecture/), or call the [API](/api/) and [indexer](/indexer/) without a wallet.
4. Use the [brand kit](/brand/) for logos and colours.
