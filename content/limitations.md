# Limits and honest status

What works, what is still a test and what SAMA does not claim. If a number is not here, do not assume it exists.

## Where SAMA runs

SAMA runs on **Solana Devnet** with test tokens. Nothing here has a market value, and the faucet mints any amount within its limits. Mainnet is a plan, not a release. Mainnet needs its own program deployment, real asset mints, an audit and a multisig.

## What works today

- Sign in, claim test tokens, swap and rebalance with real Devnet transactions.
- Orders registered through SAMA's Rust API, verified against the chain, and forwarded to the resolver.
- Rings of two to four wallets settled by the program, including partial fills.
- Swapping what is left over through a Meteora pool, signed by you.
- Public read APIs and an indexer for rounds, orders, circles, charts and news.
- Smart advice and chat, with prices, charts, indicators, news and Circles.

## What you should know before trusting a number

- **Most Devnet volume comes from test agents.** A set of agents places orders and settles rings so that rounds are not empty. Volume and Circle activity therefore reflect that test traffic. They are not organic demand, and the app notes this beside the Circle lists. Do not read them as proof of liquidity.
- **Organic matching is rare.** A match between two real users needs both of their orders to be in the same 30-second round.
- **Only some flows have been tested end to end.** The main swap flow, partial fills and the Rust registration path are verified on Devnet. Other flows, such as every rebalance variant, rely on the same path but have not each been exercised.
- **Savings are not claimed.** SAMA does not state a saving in dollars. Any figure that depends on live pool prices must come from a measured comparison, and the app does not present one as a result today.
- **Pools are test pools.** Devnet pool depth is chosen by SAMA, and 246 of 356 pools sit at a fixed depth flagged as not calibrated.

## About the rebalancing method

A backtest in the repository, over one year (8 Dec 2025 to 7 Dec 2026) of daily closes for 17 tokenized stocks and 300 random portfolios, found:

| Policy | Return | Turnover | Rebalance days |
| --- | --- | --- | --- |
| Buy and hold | -11.4% | 0x | 0 |
| Weekly calendar | -11.3% | 0.92x | 52 |
| Monthly calendar | -9.9% | 0.47x | 12 |
| 5-point / 20% band | -11.0% | 0.33x | 5 |

Read it plainly:

- Rebalancing beat buy and hold by 0.2 to 1.6 points. That is small, and every policy lost money because these stocks fell during the year.
- Rebalancing did **not** reduce volatility or drawdown in this sample.
- The band's measurable advantage is **cost**: about the same result as weekly with roughly a third of the turnover.
- A band picked on the first half of the year did not hold in the second half. The 5-point band is a research starting value and is not tuned.

SAMA therefore does not call the band an alpha source or a risk reducer.

## About the AI

The assistant can be wrong. It is limited to numbers computed from your wallet and public data, and it drops any sentence with a number that is not in those facts. It cannot place orders, and it is not investment advice.

## About privacy

Order sealing is level one. The sell token and amount are public, and the operator sees all details. [Security model](/security/) explains what is hidden and what is not.

## Not available

- Region restrictions apply. SAMA is not available to residents of restricted regions.
- No investment advice, no custody, no tax guidance.
- No protocol fee at present (the fee setting is zero). Solana network fees and venue fees for routed leftovers still apply.
