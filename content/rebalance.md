# Target and rebalance

A target describes the share of your tracked portfolio you want in each asset. Rebalance turns the difference between current and target weights into proposed trades.

## Save a target

Open [Target]({{app}}/target), choose the assets to track and enter whole percentages that total **100%**. If the total falls short, you can assign the rest to USDC. If it exceeds 100%, you can scale every share down proportionally.

Select **Save target**. SAMA stores your target in this browser for the connected wallet. Saving the target leaves your balances unchanged.

## Review drift

Drift is the difference between current and target weights in percentage points. For example, a 30% holding with a 24% target is six points above target.

Open [Rebalance]({{app}}/rebalance) to see the proposed trades. SAMA flags a review when drift exceeds five points or a scheduled quarterly review comes due. Check which assets are included and whether the plan scales any buys.

## Approve orders

Check **Sealed orders** and **Minimum if all orders fill**. The total assumes every order fills. Select **Rebalance** for a single order or **Sign all orders** for a multi-order plan. The wallet requests a separate signature for each order in sequence.

## Recover a partial plan

If a later signature is declined or the matcher stops responding, earlier orders can still settle. Look up the confirmed orders in [Explorer](/activity/), wait for the balances to update and review a fresh plan for the remaining difference.
