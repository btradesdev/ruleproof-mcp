# RuleProof MCP: prop firm automation preflight

**Is your trading bot allowed at your prop firm?** Ask your AI before it trades.

RuleProof is a free, read-only [MCP](https://modelcontextprotocol.io) server for futures prop traders. Connect it to Claude, ChatGPT or Cursor. Your assistant can then check an automated setup against the rules of 14 futures prop firms (Topstep, Tradeify, Lucid Trading, MyFundedFutures, Apex Trader Funding, Take Profit Trader, FundedNext Futures, Bulenox, Elite Trader Funding, Earn2Trade, TradeDay, Alpha Futures, Top One Futures, Phidias), see recent rule changes, find the firms that fit a strategy, show what you need to automate one, and handle sizing and rollover math.

- **Server URL:** `https://ruleproofhq.com/mcp` (Streamable HTTP, no auth)
- **Setup guide:** https://ruleproofhq.com/mcp-server/
- No sign-up, no account access, no personal data.

## Connect

**Claude (web/desktop):** Settings → Connectors → Add custom connector → paste `https://ruleproofhq.com/mcp`.

**Claude Code:**
```
claude mcp add --transport http ruleproof https://ruleproofhq.com/mcp
```

**ChatGPT:** add a custom MCP server (connector/app) with the URL and choose no authentication. Availability depends on your plan.

**Cursor / others:** add a remote Streamable HTTP server with the same URL.

## Tools

| Tool | What it answers |
|---|---|
| `check_automation_setup` | Does this setup (fully automated? copying to several accounts? HFT? news?) conflict with the firm's rules on an evaluation or funded account? Checks up to 25 setups at once. Returns `no_conflict_found`, `caution` or `conflict` with reasons, the date the rules were checked, and where to confirm at the firm. |
| `find_firms_for_strategy` | Which tracked firms fit how my strategy runs? |
| `get_automation_path` | What do I need to automate this firm (signals, bridge, connection), and what does it cost per month? |
| `list_prop_firms` / `get_firm_rules` | Automation, copy trading, HFT and news rules per firm. |
| `futures_rollover` | Front and next contract, roll date and last trading day for ES, MES, NQ, MNQ, YM, MYM, RTY, M2K. |
| `contracts_for_risk` | How many contracts fit a dollar risk for a given stop (12 contracts incl. micros, CL, GC). |
| `consistency_check` | Does my best day pass a consistency rule, and how much more profit do I need? |
| `rule_changes` | What prop firm rules changed recently? (dated log, filter by firm or date) |

**Prompts:** `prop_firm_preflight` (pairs with an account-reading MCP such as the [TradersPost MCP](https://ruleproofhq.com/guides/connect-claude-chatgpt-to-traderspost/) to check every live subscription), `size_from_daily_loss_limit`.

## Example

> I run a fully automated NQ strategy on 3 accounts. Which prop firms fit?

> Run a prop firm preflight on my automation. Read my TradersPost subscriptions, check each prop account with RuleProof, and give me one table. Don't change anything.

## Run it yourself

```
node server.mjs   # http://localhost:3000/mcp
```

No dependencies. Node 20+.

## Data and accuracy

Firm rules are summaries of each firm's published rules, re-checked regularly and dated in every answer. Firms change rules without notice: always confirm with your firm. Not financial advice. Futures trading involves substantial risk of loss.

The hosted server logs which tool was called, the firm, the verdict and an anonymous id that rotates daily. Nothing else, and nothing is sold or shared.

## Disclosure

RuleProof is an affiliate of TradersPost and other tools it mentions, and links marked affiliate may earn RuleProof a commission at no cost to you. Firm rule summaries are not sponsored.

MIT licensed.
