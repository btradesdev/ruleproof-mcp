// Single source of truth for site-wide facts. Update CHECKED when you re-verify.
export const SITE = {
  name: 'RuleProof',
  url: (process.env.SITE_URL || 'https://ruleproofhq.com').replace(/\/$/, ''),
  handle: '@RuleProofHQ',
  x: 'https://x.com/RuleProofHQ',
  tagline: 'Prop firm rules, checked. Automation that stays inside them.',
  description:
    'Dated, sourced guides on which futures prop firms allow automated trading, how their rules really work, and how to automate TradingView strategies safely.',
  checked: '2026-12-09',
  checkedLabel: 'Dec 9, 2026',
};

// Time-boxed partner sale. The banner hides itself after `ends` (site.js) and drops out of builds after it.
export const APEX_SALE = { pct: 90, ends: '2026-12-17T05:00:00Z', endsLabel: 'Dec 16, about 10 PM MT', checked: 'Dec 10, 2026',
  ex: { name: '25K Intraday Trail', list: 219, sale: 21.9, act: 115 }, naf: { name: '25K No Activation Fee Intraday', list: 690, sale: 69 } };

export const LINKS = {
  traderspost: 'https://traderspost.io/?via=RuleProof',
  apex: 'https://apextraderfunding.com/member/aff/go/btrades?c=RQPEMDQA',
  apexCode: 'RQPEMDQA',
  tradingview: 'https://www.tradingview.com/pricing?aff_id=1177271',
  pitmate: 'https://pitmate.io/?utm_source=ruleproof',
  trendspider: 'https://trendspider.com?_go=ruleproof',
};

// status: ok | warn | no
export const FIRMS = [
  {
    slug: 'topstep', name: 'Topstep', eval: ['ok', 'Allowed'], funded: ['ok', 'Allowed'],
    via: 'ProjectX (TopstepX API)', copy: 'Built-in TopstepX copier only',
    note: 'Needs your own ProjectX API subscription (about $29/mo). No bracket orders.',
    site: 'https://www.topstep.com',
    source: 'https://intercom.help/topstep-llc/en/articles/8284097-can-automated-strategies-be-used-in-the-trading-combine-and-funded-account',
  },
  {
    slug: 'tradeify', name: 'Tradeify', eval: ['ok', 'Allowed'], funded: ['ok', 'Allowed'],
    via: 'Tradovate', copy: 'Your own accounts only',
    note: 'Must be your own strategy, not shared or used at other firms. No HFT.',
    site: 'https://tradeify.co', source: 'https://help.tradeify.co/en/articles/10468318',
  },
  {
    slug: 'lucid-trading', name: 'Lucid Trading', eval: ['ok', 'Allowed'], funded: ['ok', 'Allowed'],
    via: 'Tradovate', copy: 'Own accounts, no cross-account hedging',
    note: 'No HFT or microscalping. LucidDaily funded: flat around high-impact US news.',
    site: 'https://lucidtrading.com', source: 'https://traderspost.io/assets/futures',
  },
  {
    slug: 'myfundedfutures', name: 'MyFundedFutures', eval: ['ok', 'Allowed'], funded: ['ok', 'Allowed'],
    via: 'Tradovate', copy: 'Own accounts reported OK; copying other people banned',
    note: 'No HFT, no exploiting sim fills. Never run someone else’s signals.',
    site: 'https://myfundedfutures.com',
    source: 'https://intercom.help/myfundedfutures/en/articles/8444599-fair-play-and-prohibited-trading-practices',
  },
  {
    slug: 'apex-trader-funding', name: 'Apex Trader Funding', short: 'Apex', eval: ['ok', 'Allowed'], funded: ['warn', 'No hands-off'],
    via: 'Tradovate', copy: 'Sources conflict, confirm with Apex',
    note: 'Since Mar 1, 2026, fully automated hands-off trading is banned on funded PAs. Semi-automation with active oversight is allowed.',
    site: 'https://apextraderfunding.com', source: 'https://blog.traderspost.io/article/automate-apex-trader-funding-with-traderspost',
  },
  {
    slug: 'take-profit-trader', name: 'Take Profit Trader', eval: ['no', 'No bots'], funded: ['no', 'No bots'],
    via: 'Tradovate', copy: 'Own accounts via approved copiers only',
    note: '“No Trading Bots or Algos” on Test, PRO and PRO+ accounts, including the new Intraday, Classic and EOD plans.',
    site: 'https://takeprofittrader.com', source: 'https://propvator.com/blog/take-profit-trader-automated-trading/',
  },
];

export const NAV = [
  { href: '/prop-firms/', label: 'Firm rules' },
  { href: '/guides/', label: 'Guides' },
  { href: '/tools/', label: 'Calculators' },
  { href: '/setup-odds/', label: 'Setup odds' },
  { href: '/traderspost/', label: 'TradersPost review' },
  { href: '/deals/', label: 'Deals' },
];

// Setup odds (from pitmate.io/odds, QQQ 1-min, 472 sessions, Dec 2024 to Nov 2026). c = chance baseline, 0 = none.
export const ODDS = [
  { q: '80% rule: value area fill', href: '/setup-odds/80-percent-rule/', v: 45, n: '49 of 108', c: 0 },
  { q: '5-min FVG, first retest held', href: '/setup-odds/fvg-retest/', v: 59, n: '2,177 of 3,720', c: 61 },
  { q: 'Inverted FVG, first retest held', href: '/setup-odds/fvg-retest/', v: 57, n: '1,339 of 2,369', c: 61 },
  { q: 'First 5-min close across VWAP, follow-through', v: 46, n: '180 of 391', c: 50 },
  { q: 'First VWAP touch after 30+ min away, held', v: 56, n: '168 of 302', c: 50 },
  { q: 'Clean opening range break, back in range same day', href: '/setup-odds/opening-range/', v: 94, n: '553 of 591', c: 0 },
  { q: 'Broken range retest after a long run, held', href: '/setup-odds/opening-range/', v: 16, n: '12 of 77', c: 22 },
  { q: 'Above the open at noon, morning low holds as low of day', href: '/setup-odds/opening-range/', v: 81, n: '211 of 260', c: 0 },
];
