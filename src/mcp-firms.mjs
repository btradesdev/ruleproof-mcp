// Extra firms for the RuleProof MCP only (no /prop-firms/ site page yet). Read on each firm's own help pages/terms on Dec 14, 2026.
// Same shape as FIRMS in data.mjs, plus `confirm` (firm's own rule page) and `checked`.
// eval/funded: 'ok' allowed, 'warn' restricted, 'no' not allowed.
export const EXTRA_FIRMS = [
  { slug: 'fundednext-futures', name: 'FundedNext Futures', short: 'FundedNext', eval: ['ok', 'Allowed'], funded: ['ok', 'Allowed'],
    via: 'Tradovate', copy: 'Your own accounts (also at other firms, same name); Tradovate copier, Replikanto',
    site: 'https://fundednext.com', checked: 'Dec 14, 2026',
    confirm: 'https://helpfutures.fundednext.com/en/articles/14298560-is-the-usage-of-automated-trading-systems-eas-and-bots-allowed-in-fundednext-futures' },
  { slug: 'bulenox', name: 'Bulenox', eval: ['warn', 'Needs approval from Bulenox first'], funded: ['warn', 'Needs approval from Bulenox first'],
    via: 'Rithmic (NinjaTrader, Tradovate, Quantower and others)', copy: 'Not confirmed: ask Bulenox',
    site: 'https://bulenox.com', checked: 'Dec 14, 2026', confirm: 'https://bulenox.com/legal/Terms_of_Use.pdf' },
  { slug: 'elite-trader-funding', name: 'Elite Trader Funding', short: 'ETF', eval: ['warn', 'Only with written authorization from ETF'], funded: ['warn', 'Only with written authorization from ETF'],
    via: 'Tradovate, Rithmic, NinjaTrader, TradingView', copy: 'Own ETF accounts only, approved copiers (Tradesyncer, Tradecopia, Replikanto compliance edition, platform copiers)',
    site: 'https://elitetraderfunding.app', checked: 'Dec 14, 2026', confirm: 'https://elitetraderfunding.app/terms-of-service' },
  { slug: 'earn2trade', name: 'Earn2Trade', short: 'E2T', eval: ['warn', 'Unclear: no explicit bot rule, ultra-fast or manipulative software banned'], funded: ['warn', 'Unclear: same rule on LiveSim/Live'],
    via: 'Rithmic, Tradovate/NinjaTrader/TradingView', copy: 'Trade copiers not allowed',
    site: 'https://earn2trade.com', checked: 'Dec 14, 2026',
    confirm: 'https://help.earn2trade.com/en/articles/9286647-prohibited-conduct-in-earn2trade-evaluations-and-in-the-livesim-live-trading-environment' },
  { slug: 'tradeday', name: 'TradeDay', eval: ['warn', 'Your own system only, on NinjaTrader/Tradovate/TradingView/Jigsaw/Quantower; no API access, no bought bots'],
    funded: ['warn', 'Same rule as evaluation'],
    via: 'NinjaTrader, Tradovate, TradingView, Jigsaw, Quantower', copy: 'Not confirmed; the same trades across different users are banned',
    site: 'https://tradeday.com', checked: 'Dec 14, 2026',
    confirm: 'https://tradeday.freshdesk.com/en/support/solutions/articles/103000085101-automated-algo-and-bot-trading' },
  { slug: 'alpha-futures', name: 'Alpha Futures', short: 'Alpha', eval: ['no', 'Not allowed (bots, AI and full automation banned)'], funded: ['no', 'Not allowed (all account types)'],
    via: 'AlphaTrader, TradingView (Plus500), WealthCharts, Deepcharts, Quantower', copy: 'Own accounts, one user (Tradecopia); group and reverse trading banned',
    site: 'https://alpha-futures.com', checked: 'Dec 14, 2026', confirm: 'https://help.alpha-futures.com/en/articles/9508585-prohibited-trading-practices' },
  { slug: 'top-one-futures', name: 'Top One Futures', short: 'Top One', eval: ['no', 'Not allowed (no EAs or bots)'], funded: ['no', 'Not allowed (no EAs or bots)'],
    via: 'Tradovate', copy: 'Own accounts of the same type and size (Tradovate copier; other copiers at your own risk)',
    site: 'https://toponefutures.com', checked: 'Dec 14, 2026', confirm: 'https://help.toponefutures.com/en/articles/10907920-can-i-use-ea-s-bots' },
  { slug: 'phidias', name: 'Phidias Propfirm', short: 'Phidias', eval: ['no', 'Not allowed (bots and fully automated algos banned; supervised semi-automation OK)'], funded: ['no', 'Not allowed'],
    via: 'Rithmic, dxFeed, Tradovate/NinjaTrader, DeepCharts', copy: 'Own accounts within the account limit; third-party copiers at your own risk',
    site: 'https://phidiaspropfirm.com', checked: 'Dec 14, 2026', confirm: 'https://phidiaspropfirm.com/regles' },
];

// warnCaution: a 'warn' status means "allowed with conditions" (approval, platform), so it gives caution, not conflict.
// copyOwn: true | false | string; newsFlat: message (funded) when trading through news; hft false = banned.
export const EXTRA_DETAIL = {
  'fundednext-futures': { hft: false, copyOwn: true, copyOthers: false,
    rules: ['EAs and bots allowed on Challenge and FundedNext (funded) accounts through any Tradovate-connected integration. No setup support from the firm.', 'Latency abuse and order flooding banned. HFT can lead to termination.', 'Copy trading allowed across your own accounts, including at other firms, if every account is in your exact name.', 'Signal services not allowed.', 'News trading allowed on evaluation and funded.'] },
  'bulenox': { hft: false, warnCaution: true, pathNote: 'Get written approval from Bulenox management for your automation software before running it.',
    rules: ['Third-party algorithms and automation software must be reviewed and approved by Bulenox management before use (Terms of Use).', 'Scalping algorithms and hundreds of rapid trades are banned.', 'News trading allowed (CPI, FOMC, NFP), no blackout window stated.', 'Copy-trading policy not confirmed: ask Bulenox.'] },
  'elite-trader-funding': { hft: false, warnCaution: true, copyOwn: 'approved copiers only, own ETF accounts', copyOthers: false,
    newsFlat: 'Elite Trader Funding Elite (funded) accounts must be flat from 5 minutes before to 5 minutes after listed major events. Plan to pause around them.',
    pathNote: 'Get written authorization from Elite Trader Funding for webhook or bot execution before going live (Terms of Service, section ac).',
    rules: ['AI, bots, automated systems and copiers need written authorization from ETF; unauthorized automated trades do not count as genuine activity.', '10-second minimum hold per contract; speed-abusing HFT banned.', 'Copying only between your own ETF accounts with approved copiers; no copying to or from other firms.', 'Copying anyone else\'s trades or signals is banned.', 'Funded (Elite): flat 5 minutes before to 5 minutes after major events.'] },
  'earn2trade': { hft: false, warnCaution: true, copyOwn: false, copyOthers: false,
    pathNote: 'Earn2Trade has no explicit bot rule. Ask support to confirm webhook automation is allowed before running it.',
    rules: ['Software, AI or ultra-fast data entry that could manipulate the environment or give an unfair advantage is prohibited (evaluations and LiveSim/Live).', 'No explicit rule on bots or TradingView webhooks: ask Earn2Trade before automating.', 'Trade copiers are banned on every program.', 'All trading must be your own.'] },
  'tradeday': { hft: false, warnCaution: true, copyOthers: false,
    newsFlat: 'TradeDay auto-liquidates positions 2 minutes before tier-1 data releases and reopens 2 minutes after. Bracketing releases is banned.',
    pathNote: 'TradeDay allows your own system on its listed platforms but no API access. Webhook bridges that use the broker API may not qualify: confirm with TradeDay first.',
    rules: ['Your own automated system is allowed only on NinjaTrader, Tradovate, TradingView, Jigsaw or Quantower. No API access.', 'Algos and bots bought from a third party are forbidden.', 'Extremely high-frequency scalping and more than 200 trades a day are banned.', 'Positions are flattened 2 minutes before tier-1 data and trading reopens 2 minutes after.', 'Confirm TradeDay is still selling evaluations.'] },
  'alpha-futures': { hft: false, copyOwn: true, copyOthers: false,
    newsFlat: 'Alpha Futures Direct, Standard and Zero funded accounts allow no orders from 2 minutes before to 2 minutes after red-folder news.',
    rules: ['AI, bots and automated trading are prohibited on all account types.', 'Semi-automation (indicators that signal, trades placed manually) is allowed.', 'No 100+ trades a day.', 'Copying own accounts allowed when one user executes; group, reverse and automated copying banned.', 'Funded Direct/Standard/Zero: no orders 2 minutes either side of red-folder news.'] },
  'top-one-futures': { hft: false, copyOwn: true, copyOthers: false,
    newsFlat: 'Top One Futures Elite Daily funded accounts allow no trades from 2 minutes before to 2 minutes after high-impact news.',
    rules: ['No EAs or bots on any account: trades must be entered manually or semi-manually.', 'Signal services, group trading and bought pass systems banned.', 'Copying allowed between accounts of the same type and size, including your own accounts elsewhere.', 'Elite Daily funded: no trades 2 minutes either side of high-impact news.'] },
  'phidias': { hft: false, copyOwn: true,
    rules: ['Robots and fully automated algorithms are not permitted; semi-automated software only with active supervision of every trade.', 'No HFT.', 'Copy trading across your own accounts within the account limit; third-party copiers at your own risk.', 'News trading allowed.'] },
};

export const EXTRA_ALIASES = { fundednext: 'fundednext-futures', fnf: 'fundednext-futures', etf: 'elite-trader-funding', elite: 'elite-trader-funding', e2t: 'earn2trade', alpha: 'alpha-futures', topone: 'top-one-futures', toponefutures: 'top-one-futures', phidiaspropfirm: 'phidias' };
