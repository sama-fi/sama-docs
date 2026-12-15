# Target and rebalance

A target describes the share of your portfolio you want in each asset. Rebalance waits until a holding drifts outside its band, then proposes the orders that bring you back.

## Save a target

Open [Target]({{app}}/target), choose the assets to track and enter whole percentages that total **100%**. If the total falls short, you can assign the rest to USDC. If it exceeds 100%, you can scale every share down proportionally.

Select **Save target**. SAMA stores your target in this browser for the connected wallet. Saving the target leaves your balances unchanged.

## Review drift

Drift is the difference between current and target weights in percentage points. For example, a 30% holding with a 24% target is six points above target.

Open [Rebalance]({{app}}/rebalance). The status box tells you whether anything needs action, and it names the largest gap.

## The band

SAMA does not trade for every small move. A holding is **out of band** when its drift is larger than the wider of:

- 5 percentage points, or
- 20% of its own target (so a 40% target has a band of 8 points).

Inside the band, waiting is a valid answer, and the page says so. When one holding is out of band, the plan moves every tracked asset toward its target, not only the one that drifted.

You can also turn on a **Quarterly review**. It flags a review each calendar quarter, measured in UTC, even if no holding left its band.

## How a plan is made

1. **Size.** Every tracked asset moves to its target value. Trades under $1 are dropped as dust.
2. **Balance with USDC.** USDC is the cash leg: money bought always equals money sold. Whatever the dropped trades leave over is absorbed by USDC, and buys are scaled down if cash is short, so a plan never spends money you do not have.
3. **Orders.** Sells are paired with buys directly where possible, and the rest goes through USDC. Each order carries a minimum equal to the reference price less 1% slippage.

The plan card shows the total, the number of orders, the largest remaining gap if every order fills at its minimum, and any estimates, each labelled.

## Approve orders

Each order is sealed and signed from your wallet. Check the minimum shown for each order and **Minimum if all orders fill**. The total assumes every order fills.

- **One order:** select **Rebalance**.
- **Several orders that do not share a token:** select **Sign all**. The wallet asks for one signature per order, in sequence.
- **Several orders that sell the same token:** SAMA shows **One at a time**. A token account can hold only one approval at a time, so the orders are signed separately, and the plan is re-checked after each settles. The card names the best order to start with.

You can open **Details** on the review card to see why SAMA recommends starting there.

## After you sign

Follow the progress bar. Each order settles in its own round if it matches. When part of an order does not match, use **Swap the rest** on its card to finish it ([Leftovers](/leftovers/)).

## Recover a partial plan

If a later signature is declined or the matcher stops responding, earlier orders can still settle. Look up the confirmed orders in [Explorer]({{app}}/explorer), wait for the balances to update and review a fresh plan for the remaining difference.

## What to expect from rebalancing

A one-year backtest of SAMA's method found that rebalancing beat buy and hold by a small margin and mainly reduced the number of trades. It did not reduce volatility. See [Limits](/limitations/#about-the-rebalancing-method). SAMA does not claim that rebalancing makes money, and Smart advice says so when you ask.

## Ask for an explanation

Smart advice reads your drift, band, plan and a technical and fundamental read of each holding. Ask "Why rebalance now?" or "What is my biggest risk?". See [Smart advice](/smart-advice/).
