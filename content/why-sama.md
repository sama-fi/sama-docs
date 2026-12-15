# Why SAMA

Don't swap alone. Moving from one tokenized stock to another normally means paying a pool twice. SAMA lets wallets that want opposite trades settle with each other first.

## The cost of trading alone

A swap from NVIDIA to Tesla tokens usually runs through a pool and a stablecoin. Each hop pays three things:

- **A spread or fee** to the pool or market maker.
- **Price impact**, because your order moves the pool's price a little.
- **Network fees** for every transaction.

A rebalance is a set of sells and buys, so it pays these costs several times. Meanwhile another wallet on the same chain is often making the opposite trade, and neither of you ever learns the other existed.

## What SAMA does instead

SAMA collects orders in short, scheduled [rounds](/rounds/). Inside a round it looks for orders that fit together and lets the Solana program move the tokens directly between the wallets involved, at one shared reference price from CoinGecko. Only what stays unmatched is left for you to decide, and you can finish it with a normal swap ([leftovers](/leftovers/)).

There are three shapes of match:

| Shape | Example | Result |
| --- | --- | --- |
| Direct pair | A sells Apple for NVIDIA, B sells NVIDIA for Apple | Both orders fill at the reference price. |
| Ring | A sells Apple for NVIDIA, B NVIDIA for Microsoft, C Microsoft for Apple | Three wallets settle in one atomic transaction. |
| Partial | Only part of an order has a counterpart | The matched part settles, the rest is yours to swap. |

SAMA's matching looks at the whole round at once, so a ring can run through up to four wallets. See [How matching works](/matching/).

## Principles that do not change

1. **Non-custodial.** Tokens stay in your wallet. You approve a limited amount for the SAMA program, and the program only moves it inside a settlement that satisfies your order. [Read the security model](/security/).
2. **Your minimum is a promise.** Every order carries a minimum amount to receive. The program rejects a settlement that falls below it, and scales that minimum down proportionally for a partial fill.
3. **You sign every order.** SAMA never trades for you. Rebalance proposes orders, Smart advice explains them, and your wallet asks for each signature.
4. **A round with no match is a valid result.** If nobody is heading the other way, nothing moves. That is not an error.

## Rebalancing, not only swapping

Most people hold tokenized stocks as a portfolio, not as single trades. SAMA's [Rebalance](/rebalance/) compares your holdings with a target mix, waits until a position drifts outside its band, and then proposes the smallest set of orders that brings you back. The band exists to avoid trading for its own sake: a backtest in the repository found the band's measurable advantage is lower turnover, not higher return ([limits](/limitations/)).

## Who it is for

- Holders of tokenized stocks who rebalance now and then and want to avoid paying the spread twice.
- Builders who want a transparent batch-matching venue with on-chain settlement and public read APIs ([architecture](/architecture/)).
- Reviewers who want to check a claim. Every round, order and settlement is on Solana and in the [indexer](/indexer/).

## Where SAMA is today

SAMA runs on **Solana Devnet**. Tokens there are test tokens with no market value, and the settlement program has not been externally audited. Test agents provide most of the activity, so a round with no volume of its own is normal. Read [Limits and honest status](/limitations/) before relying on any number you see.

> **Note** The name is Indonesian. *Sama* means "the same", and as *bersama* it means "together": two wallets holding the same shares, moving in opposite directions, settle together.
