# Glossary

The words SAMA uses, in alphabetical order. Each term is used the same way everywhere in the app and in these guides.

## A to C

**Agent.** A test counterparty that SAMA runs on Devnet. Agents place orders and help settle rings so rounds are not empty. The product always says agent, not bot. See [Limits](/limitations/).

**Approval.** The permission your wallet gives the SAMA authority to move a set amount of one token. It covers only the amount you sell in an order.

**Asset.** A token SAMA can trade: a tokenized stock, an ETF-like product or USDC. See [Assets](/assets/).

**Authority (`auth`).** A program-derived address that holds no data and no tokens. It is the delegate owners approve.

**Band (tolerance band).** The distance a holding may drift from its target before Rebalance suggests an action. See [Rebalance](/rebalance/#the-band).

**Batch.** The on-chain name for a [round](/rounds/).

**Cash leg.** In Rebalance, USDC is the cash side of every plan, so money bought always equals money sold.

**Circle.** A pair of tokens and the matching activity around it, for example NVDAx and TSLAx. Circles let you see what traded and how much. See [Circles](/circles/).

**Commitment.** A 32-byte hash of your order's secret details. It is on chain; the details are revealed at settlement and must match it. See [Settlement](/settlement/#what-the-commitment-is).

## D to L

**Dial.** The speedometer in the indicator card, from Strong sell to Strong buy. See [Smart advice](/smart-advice/#ask-it-things).

**Drift.** The difference between a holding's current weight and its target, in percentage points.

**Dust.** A trade under $1. Rebalance skips it.

**Guard band.** The widest distance an exchange may be from the reference prices at settlement: 5%, or 10% while the stock market is closed.

**Keeper.** The key that opens, seals and prices rounds.

**Leftover.** The unmatched part of a partly filled order. You can finish it with a swap. See [Leftovers](/leftovers/).

## M to R

**Matcher.** The role that proposes rings and settles them, and the service that does the search.

**Minimum received.** The least you accept for an order. The program refuses to settle below it, and scales it for partial fills.

**Order.** One signed instruction to sell an amount of one token for another, with a minimum. See [Orders](/orders/).

**Reference price.** The CoinGecko price snapshot a round settles against.

**Review (quarterly).** An optional check that suggests a rebalance every calendar quarter even if no holding left its band.

**Ring.** A set of two to four orders that settle together because each one buys what the next one sells. See [How matching works](/matching/#rings).

**Round.** A short window in which orders are collected, priced and settled together. Also called a batch.

## S to Z

**Sealed order.** An order whose buy token and minimum are kept off the public record behind a commitment until settlement. This is level-one sealing, not privacy. See [Security model](/security/).

**Settlement.** The transaction in which the program moves tokens between wallets.

**Smart advice.** SAMA's assistant, with chat and live cards. See [Smart advice](/smart-advice/).

**Target.** The mix of assets you want to hold, as whole percentages that total 100%.

**Twin mint.** The Devnet test token that stands in for a real tokenized stock so it can be pooled. See [Assets](/assets/#test-tokens-not-the-real-ones).

**USDC.** The dollar stablecoin SAMA uses as the cash side of a rebalance. On Devnet it is a test clone.
