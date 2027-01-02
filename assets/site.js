/* ============ BUZZWORD OF THE DAY ============
   Updated every morning by the scheduled "Buzzword of the Day" task with
   `node tools/set-buzzword.mjs <file.json>`. Don't hand-edit between the markers. */
/* BUZZWORD:START */
const BUZZWORD = {
  "date": "2027-01-02",
  "term": "Annual return",
  "def": "How much an investment gained or lost over one year, shown as a percentage of its value at the start. A total return also counts any dividends or interest paid.",
  "why": "The S&P 500 gained 6.1% in 2026, its weakest annual increase since 2022, the AP reported after the year's last trading day on Dec. 31.",
  "source": {
    "name": "AP via ABC News",
    "url": "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-thursday-12312026-139288967"
  },
  "link": "/financial-freedom/why-your-savings-rate-matters-more-than-returns/",
  "linkText": "Related: Why your savings rate matters more than returns"
};
/* BUZZWORD:END */

/* Category icons: simple line icons that take the surrounding text colour. */
const svgIcon = d => `<svg class="ic" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  "banking-credit": svgIcon('<path d="M12 3l9 5H3z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>'),
  "personal-finance": svgIcon('<path d="M17 5H5a2 2 0 0 0 0 4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5"/><circle cx="16" cy="14.5" r="1.2"/>'),
  "financial-freedom": svgIcon('<path d="M3 20l6-9 4 5 3-3.5 5 7.5z"/><path d="M14 3.5v6M14 3.5h4.5l-1.2 1.5 1.2 1.5H14"/>'),
  "trending": svgIcon('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
  "investing": svgIcon('<path d="M3 20.5h18M6 20v-6M11 20V8M16 20v-9M21 20V4"/>'),
  "insurance": svgIcon('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  "compound": svgIcon('<path d="M3 20h18"/><path d="M4 16c4 0 7-2 9-5s4-6 7-7"/><path d="M15 4h5v5"/>'),
  "debt": svgIcon('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>'),
  "emergency": svgIcon('<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6a2 2 0 0 0 4 0"/><path d="M12 3v0"/>'),
  "millionaire": svgIcon('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>'),
  "sheet": svgIcon('<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9.5h17M3.5 14.7h17M9.5 9.5V20"/>'),
  "mail": svgIcon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
};
// "top" = the three guides shown first on a topic page ("Popular"), picked from Search Console:
// most Google clicks first, then most Google impressions. Titles must also be in "posts".
// "posts" stays newest first, so new articles still go at the front of that list.
const CATS = [
  {slug:"trending", name:"Trending Posts", ico:ICON["trending"], color:"#b3401f", tint:"#fbe9e3",
   blurb:"The money stories and buzzwords everyone's searching this week.",
   metaDesc:"The money stories and buzzwords people are searching right now, explained in plain English: fresh takes on the headlines plus the most-read posts on the site.",
   intro:"The most-read posts on Rich With Reason, plus fresh takes on the money headlines and buzzwords people are searching right now — updated every week.",
   sub:["This Week","Buzzword Brief","Money News","Most Read","Reader Questions"],
   top:["How does an IPO work, and can you buy at the IPO price?","What happens when the Fed raises interest rates?","The 3-account system that makes saving automatic"],
   posts:["Warren Buffett dies at 96: what it means for investors","What is a stock market correction, and should you worry?","How does an IPO work, and can you buy at the IPO price?","How I Broke Into Private Equity: An Untraditional Path Into an Industry I Knew Little About","How a Banker Would Read Your Household Finances: 8 Company Terms Explained","What happens when the Fed raises interest rates?","What is a soft landing in economics?","The 3-account system that makes saving automatic","Are high-yield savings rates still worth it?","What the latest jobs report means for your wallet","'Loud budgeting' explained","Reader Q: Should I pay off debt or invest first?"],
   terms:[["Soft landing","When an economy slows without falling into recession."],["Loud budgeting","Openly saying no to spending that doesn't fit your goals."],["Recession","A significant, widespread decline in economic activity."]]},
  {slug:"personal-finance", name:"Personal Finance", ico:ICON["personal-finance"], color:"#7a4b12", tint:"#fbf3dd",
   blurb:"Budgeting, saving and everyday money habits that add up.",
   metaDesc:"Start here if you're new: budgeting, emergency funds, taxes, saving money and everyday money habits, explained step by step with no judgment and no jargon.",
   intro:"Start here if you're new. Budgeting, emergency funds, taxes and everyday money habits — explained step by step, with no judgment and no jargon.",
   sub:["Budgeting","Emergency Fund","Taxes","Saving Money","Money Habits"],
   steps:[["Track one month of spending","You can't change what you can't see.","/personal-finance/the-50-30-20-budget-explained-with-examples/"],["Build a starter emergency fund","Aim for $1,000, then 3–6 months of expenses.","/personal-finance/how-much-should-be-in-your-emergency-fund/"],["Choose a budget style","50/30/20, zero-based or pay-yourself-first.","/trending/the-3-account-system-that-makes-saving-automatic/"],["Set one money goal","Specific, dated and automated.","/personal-finance/sinking-funds-the-stress-free-way-to-save/"]],
   top:["Sinking funds: the stress-free way to save","20 painless ways to cut monthly bills","Tax refunds vs. adjusting your withholding"],
   posts:["What does 'Saver's Match' mean?","How much does Thanksgiving cost in 2026?","The 50/30/20 budget, explained with examples","How much should be in your emergency fund?","Sinking funds: the stress-free way to save","Tax refunds vs. adjusting your withholding","20 painless ways to cut monthly bills","How to talk about money with your partner"],
   terms:[["Net worth","What you own minus what you owe."],["Sinking fund","Saving monthly for a known future expense."],["Zero-based budget","Every dollar gets a job before the month begins."]]},
  {slug:"financial-freedom", name:"Financial Freedom", ico:ICON["financial-freedom"], color:"#0f5b3f", tint:"#e7f2ec",
   blurb:"FIRE, side income and the path to choosing how you spend your time.",
   metaDesc:"FIRE, the 4% rule, side hustles and passive income, explained in plain English, plus how to find your freedom number and reach financial freedom sooner.",
   intro:"Financial freedom means your money supports the life you want — not the other way around. Explore FIRE, passive income, side hustles and the mindset shifts that get you there sooner.",
   sub:["FIRE Movement","Side Hustles","Passive Income","Mindset","Early Retirement"],
   steps:[["Find your freedom number","Annual expenses × 25 — your starting target.","/financial-freedom/how-to-calculate-your-financial-independence-number/"],["Raise your savings rate","The single biggest lever on your timeline.","/financial-freedom/why-your-savings-rate-matters-more-than-returns/"],["Add a second income stream","Even $300/month changes the math.","/financial-freedom/12-side-hustles-you-can-start-this-weekend/"],["Invest the gap automatically","Make progress the default.","/compound-calculator/"]],
   top:["Passive income ideas that actually work","The 4% rule in plain English","What is FIRE? Lean, Fat and Coast explained"],
   posts:["What is FIRE? Lean, Fat and Coast explained","The 4% rule in plain English","12 side hustles you can start this weekend","How to calculate your financial independence number","Passive income ideas that actually work","Why your savings rate matters more than returns"],
   terms:[["FIRE","Financial Independence, Retire Early."],["Savings rate","The share of your income you keep and invest."],["Coast FI","Having enough invested that growth alone covers retirement."]]},
  {slug:"banking-credit", name:"Banking & Credit", ico:ICON["banking-credit"], color:"#1d4e89", tint:"#e6eef8",
   blurb:"Checking, savings, credit scores and cards — the foundation of every money move.",
   metaDesc:"Checking, savings, credit scores and credit cards, explained: how to pick the right accounts, build credit from scratch and use cards without paying interest.",
   intro:"Your bank account and credit score quietly shape the price you pay for almost everything. Learn how to pick the right accounts, build credit from scratch, and use cards without paying a cent in interest.",
   sub:["Credit Scores","Credit Cards","Savings Accounts","Checking","Debt Payoff"],
   steps:[["Know your score","Where to check it for free and what the number means.","/banking-credit/how-credit-scores-are-actually-calculated/"],["Pick a high-yield savings account","Stop letting your emergency fund earn almost nothing.","/banking-credit/high-yield-savings-vs-money-market-accounts/"],["Use one card, pay it in full","The simplest way to build credit without debt.","/banking-credit/how-to-build-credit-with-no-credit-history/"],["Automate your bills","Never pay a late fee again.","/banking-credit/overdraft-fees-how-to-avoid-them-for-good/"]],
   top:["How to build credit with no credit history","High-yield savings vs. money market accounts","Overdraft fees: how to avoid them for good"],
   posts:["What does 'buy now, pay later' mean?","How credit scores are actually calculated","High-yield savings vs. money market accounts","Balance transfer cards: when they're worth it","Debt snowball vs. avalanche: which wins?","How to build credit with no credit history","Overdraft fees: how to avoid them for good"],
   terms:[["APR","The yearly cost of borrowing, including interest."],["Credit utilization","How much of your available credit you're using — keep it under 30%."],["APY","What your savings actually earn in a year with compounding."]]},
  {slug:"investing", name:"Investing", ico:ICON["investing"], color:"#3b3a8f", tint:"#ecebfa",
   blurb:"Index funds, retirement accounts and growing money for the long run.",
   metaDesc:"Plain-English guides to index funds, ETFs, 401(k)s and IRAs: how they work, how to think about risk and how to build a simple portfolio you can stick with.",
   intro:"Investing doesn't have to be complicated. Learn how index funds, 401(k)s and IRAs work, how to think about risk, and how to build a simple portfolio you can stick with.",
   sub:["Index Funds","Retirement (401k/IRA)","Stocks","ETFs","Beginner Investing"],
   steps:[["Grab any employer match","It's an instant return on your money.","/trending/reader-q-should-i-pay-off-debt-or-invest-first/"],["Open a Roth or traditional IRA","Know the difference before you choose.","/investing/roth-ira-vs-traditional-ira-simply-explained/"],["Pick a low-cost index fund","Broad, diversified and cheap.","/investing/index-funds-vs-etfs-whats-the-difference/"],["Invest on autopilot","Dollar-cost averaging beats market timing.","/investing/dollar-cost-averaging-explained/"]],
   top:["What does 'circular financing' mean?","Index funds vs. ETFs: what's the difference?","Dollar-cost averaging, explained"],
   posts:["What does 'Santa Claus rally' mean?","5 Questions I Ask Before Buying a Stock for the Long Term","What does 'merger' mean?","What does 'crypto winter' mean?","What does 'post-quantum cryptography' mean?","What does 'AI bubble' mean?","Nvidia brings back Jensen Huang: what it means for investors","What does 'VIX' mean?","What does 'circular financing' mean?","Index funds vs. ETFs: what's the difference?","Roth IRA vs. traditional IRA, simply explained","How to start investing with $100","What is an expense ratio and why it matters","Dollar-cost averaging, explained","How to build a three-fund portfolio"],
   terms:[["Index fund","A fund that tracks a market index like the S&P 500."],["Expense ratio","The yearly fee a fund charges, as a % of your investment."],["Diversification","Spreading money across investments to reduce risk."]]},
  {slug:"insurance", name:"Insurance", ico:ICON["insurance"], color:"#0e6b73", tint:"#e3f3f4",
   blurb:"Life, health, auto and home coverage — protect what you've built.",
   metaDesc:"Plain-English guides to life, health, auto, home and disability insurance: what coverage you really need, how to compare policies and where people overpay.",
   intro:"Insurance protects everything else you're building. Understand what coverage you actually need, how to compare policies, and where people commonly overpay.",
   sub:["Life Insurance","Health Insurance","Auto Insurance","Home & Renters","Disability"],
   steps:[["List what you need to protect","Income, home, car, family.","/insurance/how-much-life-insurance-is-enough/"],["Learn the key terms","Premium, deductible, out-of-pocket max.","/insurance/hsa-vs-fsa-explained/"],["Compare at least three quotes","Prices vary more than you'd think.","/insurance/how-to-lower-your-car-insurance-premium/"],["Review coverage every year","Life changes; your policy should too.","/insurance/disability-insurance-the-coverage-most-people-skip/"]],
   top:["How to lower your car insurance premium","Why renters insurance is the best deal in finance","Term vs. whole life insurance: which do you need?"],
   posts:["Term vs. whole life insurance: which do you need?","How much life insurance is enough?","Why renters insurance is the best deal in finance","How to lower your car insurance premium","HSA vs. FSA explained","Disability insurance: the coverage most people skip"],
   terms:[["Premium","What you pay for coverage, monthly or yearly."],["Deductible","What you pay before insurance kicks in."],["Term life","Coverage for a set period, usually 10–30 years."]]},
];

/* ============ ARTICLES ============
   Add a new article by adding an entry keyed by its slug (the title in lowercase with
   dashes, e.g. "how-to-build-credit-with-no-credit-history"). Any card whose title has
   no entry here opens a "coming soon" page instead of a dead link. */
const ARTICLES = {
  "what-does-savers-match-mean": {
    cat:"personal-finance",
    title:"What does 'Saver's Match' mean?",
    dek:"A new federal retirement match starts with 2027 contributions, and it could add up to $1,000 a year to your account. Here's what the Saver's Match is, who qualifies, how to claim it and how it differs from the Saver's Credit.",
    metaDesc:"What is the Saver's Match? The new federal program adds up to $1,000 a year to eligible savers' retirement accounts. Who qualifies, income limits and how to claim it.",
    date:"Jan 1, 2027", read:"6 min read",
    seo:"What Is the Saver's Match? The $1,000 Retirement Match Explained",
    faq:[["What is the Saver's Match?","The Saver's Match is a federal program that deposits up to $1,000 a year into the retirement account of an eligible low- or moderate-income saver. It matches 50% of the first $2,000 contributed, starting with contributions made for 2027."],["Who qualifies for the Saver's Match?","You must be at least 18, not a full-time student and not claimed as a dependent. For 2027, the match phases out completely at modified adjusted gross income of $35,500 for single filers, $53,250 for heads of household and $71,000 for married couples filing jointly, according to the IRS."],["How do you claim the Saver's Match?","You claim it for 2027 contributions on your 2027 federal tax return, filed in 2028, using the new Form 8880-A. The IRS deposits the match into the retirement plan or IRA you designate, not into your refund."],["Does a Roth IRA qualify for the Saver's Match?","Yes, contributions to a Roth IRA count toward the match, the IRS says. But the Congressional Research Service notes the match itself must be deposited into a traditional, pre-tax account."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The <strong>Saver's Match</strong> is a new federal program that adds up to $1,000 a year to the retirement account of an eligible low- or moderate-income saver.</li>
<li>It matches 50% of the first $2,000 you contribute, and it counts contributions made for 2027 onward. You claim it on your 2027 tax return, filed in 2028.</li>
<li>It replaces the Saver's Credit, a tax break that only helped people who owed income tax. The match goes into your account even if you owe little or no tax.</li>
</ul></div>

<p>If "Saver's Match" keeps popping up in your feed, there's a reason. It starts with contributions made for 2027, which means January 1 is day one. The IRS sent out a <a href="https://www.irs.gov/newsroom/irs-reminder-savers-match-begins-in-2027" target="_blank" rel="noopener">reminder on December 3</a> and a <a href="https://content.govdelivery.com/accounts/USIRS/bulletins/436c146" target="_blank" rel="noopener">tax tip on December 17</a>, and <a href="https://kiplinger.com/taxes/big-federal-tax-changes-to-know-for-2027" target="_blank" rel="noopener">Kiplinger</a> put it first on its list of big federal tax changes for 2027. Here's what it means and whether it could put money in your pocket.</p>

<h2>What is the Saver's Match?</h2>
<p>The Saver's Match is a government matching contribution for retirement savers. It works a lot like an employer 401(k) match, except the U.S. Treasury pays it. According to the <a href="https://www.irs.gov/retirement-plans/savers-match" target="_blank" rel="noopener">IRS</a>, the match is 50% of the first $2,000 you put into a qualifying retirement plan or IRA each year, so the most you can get is $1,000 per person. For married couples filing jointly, the match is figured separately for each eligible spouse.</p>
<p>It was created by the SECURE 2.0 Act of 2022, the <a href="https://www.irs.gov/newsroom/irs-reminder-savers-match-begins-in-2027" target="_blank" rel="noopener">IRS says</a>, and it has been scheduled to start in 2027 ever since.</p>

<h2>Who qualifies for the Saver's Match?</h2>
<p>You need to be at least 18 by the end of the year, not a full-time student, not claimed as a dependent on someone else's return, and generally a U.S. resident, <a href="https://www.irs.gov/retirement-plans/savers-match" target="_blank" rel="noopener">per the IRS</a>. Your income also has to fall under these limits, based on modified adjusted gross income (MAGI) for 2027:</p>
<ul>
<li><strong>Single or married filing separately:</strong> full match up to $20,500; partial match from $20,501 to $35,499; no match at $35,500 or more.</li>
<li><strong>Head of household:</strong> full match up to $30,750; partial match from $30,751 to $53,249; no match at $53,250 or more.</li>
<li><strong>Married filing jointly:</strong> full match up to $41,000; partial match from $41,001 to $70,999; no match at $71,000 or more.</li>
</ul>
<p>In the partial range, the match shrinks as your income rises. The IRS says these limits will be adjusted for inflation after 2027. There's no minimum contribution.</p>

<h2>How does the Saver's Match work?</h2>
<p>The steps are simple:</p>
<ul>
<li><strong>Contribute.</strong> Put your own money into a 401(k), 403(b), governmental 457(b) or an IRA during 2027. Traditional and Roth contributions both count, <a href="https://www.irs.gov/newsroom/irs-reminder-savers-match-begins-in-2027" target="_blank" rel="noopener">the IRS says</a>.</li>
<li><strong>Claim it.</strong> When you file your 2027 return in 2028, you attach the new Form 8880-A to your Form 1040.</li>
<li><strong>Get the deposit.</strong> The match goes into the retirement plan or IRA you designate, not into your tax refund.</li>
</ul>
<p>One detail matters for Roth savers. The <a href="https://www.everycrsreport.com/files/2025-09-04_IF11159_872d41ab671a9ad933a2f10478e4699bd8f6a45b.html" target="_blank" rel="noopener">Congressional Research Service</a> explains that while Roth contributions qualify, the match itself must be deposited into a traditional (pre-tax) account. If you only have a Roth, you may need a traditional account to receive it. The IRS says that starting in 2027, TrumpIRA.gov will list financial institutions that offer IRAs able to accept the match. Not sure which account type fits you? See our guide to <a href="/investing/roth-ira-vs-traditional-ira-simply-explained/">Roth vs. traditional IRAs</a>.</p>

<h2>Saver's Match vs. Saver's Credit: what's the difference?</h2>
<p>The old Saver's Credit also rewarded retirement saving, but it was a nonrefundable tax credit. It could only lower a tax bill you already had, so many low-income workers got little or nothing from it, according to the <a href="https://www.everycrsreport.com/files/2025-09-04_IF11159_872d41ab671a9ad933a2f10478e4699bd8f6a45b.html" target="_blank" rel="noopener">Congressional Research Service</a>. CRS found that only 5.7% of taxpayers claimed it, with an average credit of $191.</p>
<p>The Saver's Match fixes that by paying into your account whether or not you owe tax. It replaces the Saver's Credit for retirement plan and IRA contributions, though the credit stays in place for contributions to ABLE accounts, <a href="https://www.irs.gov/newsroom/irs-reminder-savers-match-begins-in-2027" target="_blank" rel="noopener">the IRS says</a>. Contributions made for 2026 don't qualify for the match.</p>
<p>How many people could it help? The <a href="https://www.pew.org/zh/research-and-analysis/fact-sheets/2024/04/federal-savers-match-could-benefit-millions-of-low-to-moderate-income-americans" target="_blank" rel="noopener">Pew Charitable Trusts</a> wrote in 2024 that preliminary estimates show nearly 22 million Americans could benefit.</p>

<h2>What it means for your money</h2>
<ul>
<li><strong>Check your income.</strong> If your 2027 income could land under the limits above, this is close to free money for saving you may already be doing.</li>
<li><strong>Do the math.</strong> Saving about $167 a month adds up to $2,000 a year, enough for the full $1,000 match. Saving $1,000 earns up to $500.</li>
<li><strong>Treat it as long-term money.</strong> The IRS warns that withdrawals before age 59&frac12; may face extra taxes and restrictions, so only put in what you can leave alone. Build your <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">emergency fund</a> too.</li>
<li><strong>Remember it's separate from your employer's match.</strong> If your job offers a 401(k) match, you can get both.</li>
</ul>
<p>A bigger savings habit matters more than any single perk. Here's <a href="/financial-freedom/why-your-savings-rate-matters-more-than-returns/">why your savings rate matters more than returns</a>.</p>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Saver's Credit:</strong> the older, nonrefundable tax credit for retirement saving that the match mostly replaces.</li>
<li><strong>SECURE 2.0:</strong> the 2022 retirement law that created the Saver's Match.</li>
<li><strong>Employer match:</strong> money your employer adds to your 401(k) when you contribute.</li>
</ul>

<h2>The bottom line</h2>
<p>The Saver's Match is the government's version of a 401(k) match: save up to $2,000 for 2027 and, if your income qualifies, Uncle Sam adds up to $1,000 to your retirement account. You won't see the money until you file in 2028, but the saving that counts starts now.</p>

<p class="art-note">Figures cited are from the IRS, the Congressional Research Service and the Pew Charitable Trusts as of January 1, 2027, and the income limits change with inflation after 2027. Rules could change as the IRS finalizes guidance and Form 8880-A. This post is for education only and is not investment advice.</p>
`},
  "what-does-santa-claus-rally-mean": {
    cat:"investing",
    title:"What does 'Santa Claus rally' mean?",
    dek:"Wall Street watches the calendar every December. Here's what the Santa Claus rally is, when it starts and ends, how often it shows up, what happens when it doesn't, and what it means for your money.",
    metaDesc:"What is the Santa Claus rally? When it starts and ends, how often stocks rise in the window since 1950, what a missed rally means, and what to do about it.",
    date:"Dec 30, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is the Santa Claus Rally? When It Starts and What It Means",
    faq:[["What is the Santa Claus rally?","The Santa Claus rally is the tendency of the S&P 500 to rise over the last five trading days of December and the first two trading days of January. Yale Hirsch first published it in the 1973 Stock Trader's Almanac."],["When does the Santa Claus rally start and end?","It starts on the fifth-to-last trading day of the year and ends on the second trading day of January. For 2026, that window runs from December 24, 2026, through January 5, 2027, because markets are closed on Christmas and New Year's Day."],["How often does the Santa Claus rally happen?","LPL Financial found that from 1950 through 2025 the S&P 500 rose in this seven-day window 78% of the time, with an average gain of 1.3%. A typical seven-day stretch averaged 0.3% and rose 58% of the time."],["What happens if there is no Santa Claus rally?","Historically, returns afterward have been weaker but still positive on average. LPL found the S&P 500 averaged a 6.1% gain in the year after a negative Santa Claus rally, versus 10.4% after a positive one, and it gained over 20% in 2024 despite a down rally."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The <strong>Santa Claus rally</strong> is the stock market's habit of rising over the last five trading days of December and the first two trading days of January.</li>
<li>From 1950 through 2025, the S&P 500 rose in that window 78% of the time, with an average gain of 1.3%, according to LPL Financial.</li>
<li>This year's window runs from December 24 to January 5. The last three windows all ended with losses, so traders are watching closely.</li>
</ul></div>

<p>If "Santa Claus rally" is all over the market headlines this week, there's a reason. On December 30, <a href="https://fortune.com/2026/12/30/stocks-if-santa-claus-should-fail-to-call-bears-may-come-to-broad-and-wall/" target="_blank" rel="noopener">Fortune reported</a> that traders are "on edge as seasonal rally falters." Stocks have been pressured by higher bond yields and a Federal Reserve that <a href="https://www.bostonglobe.com/2026/12/26/business/inflation-fight-federal-reserve-holiday-shortened-week/" target="_blank" rel="noopener">raised rates this month</a>. Here's what the term means and how much weight to give it.</p>

<h2>What is the Santa Claus rally?</h2>
<p>The Santa Claus rally is a seasonal pattern, not a law of nature. It describes the tendency of the S&P 500 to gain over a specific seven-day stretch around the holidays. Yale Hirsch spotted it and first published it in the 1973 edition of the Stock Trader's Almanac, <a href="https://stocktradersalmanac.com/Alert/20260105.aspx" target="_blank" rel="noopener">according to the Almanac</a>, which his son Jeffrey Hirsch now runs.</p>
<p>Hirsch also left traders a rhyme that still gets quoted every December: "If Santa Claus should fail to call, bears may come to Broad and Wall." A bear market is a long, deep slide in stock prices, and Broad and Wall is the Manhattan street corner where the New York Stock Exchange stands.</p>

<h2>When does the Santa Claus rally start and end?</h2>
<p>The window covers the last five trading days of the year plus the first two trading days of the new year. It's measured from the close on the day before the window opens.</p>
<p>This year, markets are closed on Friday, December 25, and Friday, January 1. That makes the trading days December 24, 28, 29, 30 and 31, then January 4 and 5. <a href="https://www.forbes.com/sites/antoniopequenoiv/2026/12/25/whats-santa-giving-wall-street-his-rally-could-determine-how-history-sees-2026-stock-market/" target="_blank" rel="noopener">Forbes noted</a> that this year's window ends January 5.</p>

<h2>How often does the Santa Claus rally happen?</h2>
<p>More often than not. <a href="https://www.lpl.com/research/blog/will-the-santa-claus-rally-spark-a-bullish-start-to-2026.html" target="_blank" rel="noopener">LPL Financial's research</a> on data from 1950 through 2025 found:</p>
<ul>
<li><strong>Average gain in the window:</strong> 1.3% for the S&P 500.</li>
<li><strong>How often it rose:</strong> 78% of the time.</li>
<li><strong>A typical seven-day stretch, for comparison:</strong> an average gain of 0.3%, rising 58% of the time.</li>
</ul>
<p>Lately, though, Santa has been a no-show. The 2025-26 window ended with the S&P 500 down 0.11%, from 6,909.79 on December 23, 2025, to 6,902.05 on January 5, 2026, the <a href="https://stocktradersalmanac.com/Alert/20260105.aspx" target="_blank" rel="noopener">Stock Trader's Almanac reported</a>. The two windows before that were also negative.</p>

<h2>Why does the Santa Claus rally happen?</h2>
<p>Nobody knows for sure, and there's no single accepted explanation. <a href="https://www.chase.com/personal/investments/learning-and-insights/article/santa-claus-rally-december-is-usually-strong-month-for-stock-market" target="_blank" rel="noopener">Chase</a> lists a few common theories:</p>
<ul>
<li><strong>Tax timing.</strong> Some investors hold off on selling winners until January, which pushes their capital gains taxes into the next year.</li>
<li><strong>Quieter news.</strong> Companies tend to release fewer negative announcements around the holidays.</li>
<li><strong>Cash coming back.</strong> Money freed up by year-end tax-loss selling may be reinvested before the new year.</li>
</ul>

<h2>What happens if there's no Santa Claus rally?</h2>
<p>A missed rally sounds ominous, but the record is mixed. <a href="https://www.lpl.com/research/blog/will-the-santa-claus-rally-spark-a-bullish-start-to-2026.html" target="_blank" rel="noopener">LPL found</a> that from 1950 through 2025:</p>
<ul>
<li><strong>After a positive Santa Claus rally:</strong> January averaged a 1.4% gain, and the following year averaged 10.4%.</li>
<li><strong>After a negative one:</strong> January averaged a 0.1% loss, and the following year averaged 6.1%.</li>
</ul>
<p>Recent years show why one week is a weak forecast. The <a href="https://stocktradersalmanac.com/Alert/20260105.aspx" target="_blank" rel="noopener">Almanac noted</a> that 2024 began after a down rally and the S&P 500 still gained over 20% that year. In 2025, a down rally was followed by a tariff-driven selloff, and the index fell 18.9% from its February closing high to its April 8 closing low.</p>

<h2>Where this year's rally stands</h2>
<p>The window started well. The S&P 500 closed at 7,378.44 on December 23, <a href="https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12232026-139154854" target="_blank" rel="noopener">the AP reported</a>, then rose 0.7% on Christmas Eve. Then it slipped. On December 29 it closed at 7,393.40, about 0.2% above its December 23 close, as the 10-year Treasury yield rose to 5.06%, <a href="https://www.post-gazette.com/business/economy/stock-markets-today-december-29-2026-V27NEM334B3E5T2WCBUPFT24R4/" target="_blank" rel="noopener">the AP reported</a>. <strong>Update, January 1:</strong> Stocks fell again on December 30 and 31, and the S&P 500 <a href="https://www.cnbc.com/2026/12/30/stock-market-today-live-updates.html" target="_blank" rel="noopener">closed the year at 7,265.61</a>. That's about 1.5% below its December 23 close, with two trading days left in the window, January 4 and 5.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Don't trade on the calendar.</strong> A pattern that misses about one year in five, and has missed three years running, is not a plan. Seven trading days barely register in a decades-long retirement account.</li>
<li><strong>Keep investing on schedule.</strong> Steady contributions, like <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a>, take the guesswork out of timing.</li>
<li><strong>Stay diversified.</strong> A simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> spreads your risk so one rough week matters less.</li>
<li><strong>Know what a real drop looks like.</strong> Read up on <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a stock market correction is</a> before reacting to holiday headlines.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>January barometer:</strong> the idea that how the S&P 500 does in January hints at how it will do for the whole year.</li>
<li><strong>January effect:</strong> the theory that stocks, especially smaller ones, tend to rise in January.</li>
<li><strong>Tax-loss harvesting:</strong> selling investments at a loss to offset taxable gains, which many investors do in December.</li>
</ul>

<h2>The bottom line</h2>
<p>The Santa Claus rally is a real historical pattern: since 1950, the S&P 500 has usually risen over the last five trading days of December and the first two of January. But it's a tendency, not a promise. It has failed three years in a row, and the years that followed were a mix of strong gains and sharp drops. The best gift you can give your portfolio is a steady plan that doesn't depend on one week.</p>

<p class="art-note">Figures cited are from LPL Financial, the Stock Trader's Almanac, the Associated Press and other news reports as of January 1, 2027, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "how-i-broke-into-private-equity-an-untraditional-path-into-an-industry-i-knew-little-about": {
    cat:"trending",
    title:"How I Broke Into Private Equity: An Untraditional Path Into an Industry I Knew Little About",
    dek:"You don’t need the perfect résumé, an investment banking background, or connections to get your foot in the door. Sometimes you just need someone to give you an opportunity and the willingness to make the most of it.",
    metaDesc:"No investment banking background? How one finance grad got into private equity through fund accounting, and what to learn before you apply.",
    date:"Dec 28, 2026", read:"10 min read",
    seo:"How to Break Into Private Equity Without Investment Banking",
    faq:[["Can you get into private equity without investment banking experience?", "Yes. Investment banking is one path, but not the only one. Fund accounting, fund administration, investor relations, treasury, compliance and fund operations are other places to start."], ["What does a private equity fund accountant do?", "Fund accountants help track a fund's financial activity: capital contributions, distributions, management fees, expenses, investment valuations and financial reporting. Depending on the role, they also work with partnership agreements, investor allocations and distribution waterfalls."], ["What is a capital call in private equity?", "A capital call is a fund's request for its investors to pay in part of the money they already committed. The part of a commitment that hasn't been called yet is known as the unfunded commitment."], ["What should you learn before applying for a private equity job?", "Start with the three financial statements, debits and credits, Excel, and the difference between debt and equity. Then research private equity itself and the different roles within it."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Investment banking is one way into private equity, but it isn’t the only way</li>
<li>Fund accounting is an overlooked entry point that shows you how funds operate and how capital moves</li>
<li>Build a finance and accounting foundation, stay curious, and apply even if you don’t meet every qualification</li>
</ul></div>
<p>When people think about breaking into Private Equity, they often picture investment bankers, Ivy League graduates, years of financial modeling experience, and an extensive network of industry connections.</p>
<p>That’s certainly one path into the industry, but it’s not the only one.</p>
<p>I know because I didn’t take the traditional route.</p>
<p>I went to a top business school, had some relevant internship experience, and graduated with a foundation in finance and accounting. But I wasn’t coming out of school with an investment banking background or years of experience working with private funds. I didn’t have some special connection who opened the door for me, either.</p>
<p>What I did have was a basic understanding of finance, a willingness to learn, and an open mind.</p>
<p>Looking back, I was fortunate to get the opportunity. Luck was certainly on my side. But getting hired was only the beginning. What I did after walking through that door ultimately shaped my career.</p>
<p>I want to share how I got started, what I learned along the way, and what I’d tell someone today who is interested in building a career in Private Equity.</p>
<h2>Getting the Opportunity</h2>
<p>I’ll be honest: interviewing wasn’t necessarily my strongest skill.</p>
<p>I didn’t walk into the interview knowing everything about Private Equity. I wasn’t particularly polished, and I certainly didn’t have an answer for every technical question that came my way.</p>
<p>Instead, I tried to be open and honest with the interview team. I didn’t pretend to know something I didn’t. I explained my background, what I understood about finance and accounting, and my willingness to learn.</p>
<p>I had attended a strong business school and completed internships that gave me some exposure to finance. That experience helped me develop a foundation, but I still had a lot to learn.</p>
<p>I think sometimes people put too much pressure on themselves to check every box before applying for a job. They see a job description asking for experience with certain systems, investment structures, or financial processes and immediately count themselves out.</p>
<p>My experience taught me that you don’t always need to know everything before getting an opportunity. You need to demonstrate that you have a foundation to build on and the attitude to keep developing.</p>
<p>I was fortunate that the interview team saw something in me and gave me a chance.</p>
<p>And that’s an important part of my story. I didn’t have some extraordinary strategy for getting into Private Equity. I applied, interviewed, was honest about what I knew, and got an opportunity.</p>
<p>Sometimes luck gets you in the room. What you do afterward is what matters.</p>
<h2>The Learning Curve Was Real</h2>
<p>Once I started, I quickly realized that understanding finance in a classroom and applying it in the real world are two very different things.</p>
<p>Private Equity fund accounting has a learning curve, especially when you’re new to the industry.</p>
<p>There are capital calls, distributions, management fees, fund expenses, investment activity, financial statements, partnership agreements, and different fund structures to understand. On top of that, every organization has its own processes, systems, and expectations.</p>
<p>I spent a tremendous amount of time learning the job during those first few years.</p>
<p>I wasn’t afraid to ask questions, and I wasn’t afraid to spend extra time figuring something out. There were plenty of times I worked overtime because I wanted to understand my responsibilities, get comfortable with the work, and make myself someone my team could depend on.</p>
<p>I wanted to establish myself.</p>
<p>My mindset was that I had been given an opportunity that I didn’t want to take for granted. I knew there were other people who would have loved to be in my position, and I wanted to make sure I was making the most of it.</p>
<p>One thing I learned early is that there’s a difference between knowing how to complete a task and understanding why you’re completing it.</p>
<p>For example, processing a capital call is one thing. Understanding why the capital is being called, how it affects an investor’s unfunded commitment, and how that activity flows through the fund’s financial statements is another.</p>
<p>I started looking beyond the individual assignments and trying to understand the bigger picture.</p>
<p>That mindset made a difference in how quickly I developed.</p>
<h2>Become a Student of the Industry</h2>
<p>A lot of my learning didn’t happen at my desk during normal working hours.</p>
<p>I made an effort to stay informed about what was happening in the financial world. I started reading The Wall Street Journal, researching topics online, and looking up terminology whenever I came across something I didn’t understand.</p>
<p>If someone mentioned an investment strategy I wasn’t familiar with, I’d research it. If I came across a fund structure that was new to me, I’d try to understand how it worked. If I didn’t understand why something was being accounted for a certain way, I’d look into it.</p>
<p>I didn’t want to be someone who simply knew how to follow a process. I wanted to understand the business I was working in.</p>
<p>That curiosity became one of the most valuable habits I developed.</p>
<p>Private Equity is much broader than most people realize. When people hear the term, they usually think about investment professionals sourcing deals, <a href="/investing/what-does-merger-mean/">acquiring businesses</a>, and generating returns.</p>
<p>But there’s an entire operational and financial infrastructure behind those investments.</p>
<p>That’s where fund accounting comes in.</p>
<p>Fund accountants help track the financial activity of investment funds, including capital contributions, distributions, management fees, expenses, investment valuations, and financial reporting. Depending on the role, you’re also working with partnership agreements, investor allocations, and distribution waterfalls.</p>
<p>You’re essentially helping maintain the financial records that tell the story of what is happening inside a fund.</p>
<p>I think fund accounting is an overlooked entry point into the industry. You may not be on the investment team making acquisition decisions, but you’re gaining exposure to how funds operate, how capital moves, and how investors participate in the business.</p>
<p>And that knowledge can become extremely valuable as your career develops.</p>
<p>My advice is simple: never stop being curious. If you don’t understand something, look it up. If someone explains something to you, take the time to understand it beyond what you need for that particular assignment.</p>
<p>You don’t have to know everything, but you should always be learning something.</p>
<h2>Your Career Is an Investment, Too</h2>
<p>As I became more comfortable with my responsibilities, I started taking on additional work and looking for ways to improve.</p>
<p>I wanted to become more than someone who could complete an assigned task. I wanted to become someone who understood the process, could identify issues, communicate effectively, and take ownership.</p>
<p>Over time, I was fortunate enough to receive multiple promotions.</p>
<p>I don’t attribute that growth to one particular moment. It was the accumulation of learning, experience, taking on additional responsibilities, and consistently trying to get better.</p>
<p>There were things I understood when I first started that eventually became second nature. There were also entirely new areas of the business that I had to learn as I progressed.</p>
<p>That’s something I think people need to understand about building a career in finance: the learning never really stops.</p>
<p>You might start with a basic understanding of accounting, but eventually you’ll need to understand fund structures, investment strategies, financial reporting, and how different transactions affect investors.</p>
<p>You might start by completing assignments, but eventually you’ll be expected to review work, solve problems, communicate with different teams, and take responsibility for more complex processes.</p>
<p>The expectations change as you grow.</p>
<p>I also think there’s a misconception that career progression happens simply because you’ve been somewhere for a certain number of years. Time and experience matter, but they don’t automatically make you better at your job.</p>
<p>You have to be intentional about developing yourself.</p>
<h2>Be Willing to Put in the Work</h2>
<p>This is probably the part that some people won’t agree with, but I’ll share my perspective anyway.</p>
<p>If you’re serious about building a career in a competitive industry like Private Equity, you need to be willing to put in more than the bare minimum, particularly early in your career.</p>
<p>I’m not saying you need to work 80 hours a week forever or sacrifice your entire personal life for a job. That’s not sustainable, and it’s not the point.</p>
<p>But I do think there’s value in being willing to stay late to understand something, spend an extra hour developing a skill, or research a topic outside your normal responsibilities.</p>
<p>I certainly didn’t approach my first few years as a typical 9-to-5 where my learning stopped the moment I logged off.</p>
<p>I wanted to understand the industry. I wanted to become better at my job. I wanted to create opportunities for myself.</p>
<p>Sometimes that meant putting in additional hours at work. Other times it meant reading the WSJ, researching financial concepts, or simply taking the time to understand something I had encountered during the day.</p>
<p>Those small investments in yourself add up.</p>
<p>The reality is that nobody is going to care about your professional development as much as you do. Your employer may provide training and opportunities, but ultimately, it’s up to you to take advantage of them.</p>
<p>Don’t confuse being busy with getting better. Focus on developing skills that make you more valuable.</p>
<h2>What I’d Tell Someone Trying to Break Into Private Equity Today</h2>
<p>If I were starting over today, I’d focus on building a strong foundation in finance and accounting before worrying about the more complicated aspects of the industry.</p>
<p>Understand the <a href="/trending/how-a-banker-would-read-your-household-finances-8-company-terms-explained/">three financial statements</a>. Learn debits and credits. Become comfortable with Excel. Understand the difference between debt and equity, how investments generate returns, and how financial transactions affect a business.</p>
<p>From there, I’d start researching Private Equity and the different roles within the industry.</p>
<p>And don’t limit yourself to investment banking or investment associate positions.</p>
<p>There are opportunities in fund accounting, fund administration, investor relations, treasury, compliance, and fund operations. These roles provide different perspectives on the industry and can be excellent places to start.</p>
<p>I’d also encourage people to network with professionals already working in the space. You don’t need to approach every conversation looking for a job. Sometimes just asking someone about their career path or what they do day to day can provide insight you won’t find in a job description.</p>
<p>Most importantly, apply even if you don’t meet every single qualification.</p>
<p>You might not have the perfect résumé. You might not have worked at a recognizable financial institution. You might not have a connection who can get your application noticed.</p>
<p>Apply anyway.</p>
<p>Be honest about your experience, demonstrate that you understand the fundamentals, and make it clear that you’re willing to learn.</p>
<p>You never know which opportunity will be the one that gets you started.</p>
<h2>Final Thoughts</h2>
<p>When I look back at how I got into Private Equity, I realize how much of my career has been shaped by simply being willing to learn.</p>
<p>I didn’t start with extensive industry knowledge. I didn’t have everything figured out. I had a finance foundation, some relevant experience, an open mind, and an opportunity that I was fortunate enough to receive.</p>
<p>What followed was a lot of learning, some long days, plenty of questions, and a commitment to continually improving.</p>
<p>I’ve been fortunate to earn multiple promotions along the way, but I still approach my career with the same mindset: there’s always something new to learn.</p>
<p>If you’re interested in breaking into Private Equity, don’t convince yourself that you need to have the perfect background before taking the first step.</p>
<p>Find an entry point. Build your foundation. Be curious. Take ownership of your work. And when someone gives you an opportunity, make the most of it.</p>
<p>You don’t need someone to hand you an entire career. Sometimes you just need someone to give you your first opportunity. What you do with it is up to you.</p>
<p class="art-note">This article reflects my personal experience working in Private Equity fund accounting and my own professional perspectives. It is for educational purposes only and is not investment advice.</p>
`
  },
  "5-questions-i-ask-before-buying-a-stock-for-the-long-term": {
    cat:"investing",
    title:"5 Questions I Ask Before Buying a Stock for the Long Term",
    by:'<a href="https://dailywealthmindset.com/?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=five_stock_questions&amp;utm_content=byline" target="_blank" rel="noopener" style="text-decoration:underline">Daily Wealth Mindset</a> (guest post)',
    byName:"Daily Wealth Mindset", byUrl:"https://dailywealthmindset.com/",
    dek:"You buy a stock for $100 and the company doubles its earnings. Five years later, the stock could still be $100. Five questions to ask before you buy.",
    metaDesc:"What should you check before buying a stock? A guest post walks through 5 questions on earnings, customers, debt, P/E and what you already own.",
    date:"Dec 21, 2026", read:"8 min read",
    seo:"What to Look at Before Buying a Stock: 5 Questions to Ask",
    faq:[["What should I look at before buying a stock?", "Start with how the company makes money, whether customers could end up spending less, when its debt comes due, how much you're paying for each dollar of earnings and how much of the stock you already own through funds."], ["Can a stock stay flat if earnings double?", "Yes. If you pay 40 times earnings and buyers later pay only 20 times, earnings can double and the share price ends up where it started. Any dividends you received would add to your return."], ["What does a P/E ratio of 40 mean?", "It means the share price is 40 times the company's annual earnings per share. A $100 stock that earns $2.50 per share has a P/E of 40, so you're paying $40 for every dollar of annual earnings."], ["How do I check how much of a stock I own through ETFs?", "Find the stock's weight in each fund's latest list of holdings and multiply it by the amount you have in that fund. Add those together, then add the value of any shares you own directly."]],
    body:`
<div class="tldr"><b>The short version</b><ul>
<li>A company can double its earnings and still leave you with a stock worth what you paid, if buyers pay a lower price for each dollar of earnings</li>
<li>Before buying, check how the company makes money, whether customers could spend less, when its debt is due, how much growth you're paying for and how much of the stock you already own through funds</li>
<li>Write down what would change your mind before you buy, not after the price drops</li>
</ul></div>
<p>What would you pay for a dollar of the company’s earnings five years from now?</p>
<p>You buy a stock for $100 a share. Five years later, the company has doubled its earnings per share.</p>
<p><strong>How much money have you made?</strong></p>
<p>You could still be sitting on a $100 stock.</p>
<p>That’s one of the tougher parts of long-term investing. You can spend hours researching a company, get the most important part of your research right and still wonder if you would’ve been better off buying an index fund.</p>
<p>I’ll come back to that $100. Here are the five questions I ask before I buy a stock. I can usually answer the first without opening a financial statement.</p>
<p>Want my next stock breakdown in your inbox? <strong><a href="https://dailywealthmindset.com/?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=five_stock_questions&amp;utm_content=opening_cta" target="_blank" rel="noopener">Subscribe to Daily Wealth Mindset for free</a>.</strong></p>
<h2>1. How does the company make money?</h2>
<p>If my water heater breaks tonight, I’m probably going to Google “emergency plumber near me.” I won’t pay Google a dime. A plumber might.</p>
<p>Suppose a local plumber pays $12 every time somebody clicks his ad. If it takes ten clicks to book a job, he’s spending $120 to get a customer. If it takes twenty, he’s spending $240.</p>
<p>Now imagine Google makes it easier for me to see who’s actually available tonight. People who need help right away can skip the ads for businesses that are closed. Now it takes six clicks to book a job at $15 a click.</p>
<p>His cost to book a job just fell to $90. Google earns more for each click. I get hot water.</p>
<p>That’s the kind of detail I’m interested in when I look at Alphabet (GOOGL), Google’s parent company. If I’m going to own part of the business, I want to know why the person paying the bill would keep coming back.</p>
<p>When I looked at <a href="https://dailywealthmindset.com/p/sergey-brin-google-ai-alphabet-stock" target="_blank" rel="noopener">how Google could make money from AI answers</a>, I started with two numbers in Alphabet’s quarterly filing. In the third quarter of 2026, paid clicks on Google Search and related properties rose 8% from a year earlier. The average price per click rose 4%.</p>
<p>Those figures cover several products. They can’t tell me whether the plumber booked the job. But now I know who I’d like to talk to next. I’d learn a lot from a plumber who could show me what it cost him to land a customer a year ago and what it costs him today.</p>
<h2>2. Could a loyal customer end up spending less?</h2>
<p>If you asked a room full of designers whether they’d give up Photoshop, I’d bet quite a few would tell you they’d rather keep it.</p>
<p>That sounds like a pretty convincing argument for owning Adobe (ADBE). Think about how much time it takes to get good at a piece of software. Now imagine trying to convince everybody you work with to start over.</p>
<p>Then I started thinking about the person who approves the software budget.</p>
<p>Say you run a small design agency. Ten designers work for you, and you pay $50 a month for each person to use the software. That’s a $500 monthly bill. I’m using round numbers here so we can do the math in our heads.</p>
<p>Two designers leave. Your remaining eight have figured out how to use AI to get some of the more tedious work done faster. They can handle the client work for now, so you leave both positions open.</p>
<p>At renewal, the software company raises its price by 20%. You grumble a little, agree to the increase and renew every license you still need.</p>
<p><strong>Eight licenses at $60 each come to $480 a month.</strong></p>
<p>You’re happy with the product. The company got its price increase. Somehow, you’re sending it a smaller check.</p>
<img src="/assets/posts/software-bill-shrinks-at-renewal.jpg" alt="Ten licenses at $50 each cost $500 a month. At renewal, eight licenses at $60 each cost $480 a month." width="1200" height="630" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;margin:8px 0 20px">
<p>A 20% price increase still leaves the software company collecting $20 less each month.</p>
<p>Of course, if you’ve been turning down work for six months, those same tools might finally let you say yes to a few new clients. You could fill both openings, hire two more designers and find yourself paying for twelve licenses.</p>
<p>That’s where my research into <a href="https://dailywealthmindset.com/p/adobe-stock-earnings-ai-competitive-moat" target="_blank" rel="noopener">Adobe’s competitive advantage</a> took me. I still care how difficult it would be for a customer to switch. I also want to know what happens to spending when a customer decides to stay.</p>
<p>Adobe’s Creativity subscription revenue grew 6% year over year in the fourth quarter of its 2026 fiscal year. I’d like to know how much of that growth came from existing customers increasing their budgets and how much came from new ones.</p>
<p>If you use a product at work, you might already have a head start on this question. Who decides what your company pays for it? What would make them approve a bigger budget next year?</p>
<h2>3. When does the company have to pay back its debt?</h2>
<p>Spend twenty minutes trying to find a parking spot at Costco (COST) on a Saturday and you might start wondering whether you should own the stock.</p>
<p>You’d have a harder time figuring out why May 2027 matters to the company.</p>
<p>That date shows up in Note 4 of Costco’s 2026 annual report. It’s when the company is due to repay $1 billion it borrowed at 3% interest.</p>
<p>If you’ve ever had a fixed-rate mortgage, you already understand why the date matters. When <a href="/trending/what-happens-when-the-fed-raises-interest-rates/">the Federal Reserve raises interest rates</a>, the rate on your existing fixed-rate mortgage stays put. Start shopping for another house and you might find yourself doing some very different math.</p>
<p>Costco pays $30 million a year in interest on that $1 billion. Suppose it borrows the same amount again at 5% when the debt comes due. Its annual interest bill on that borrowing would climb to $50 million.</p>
<p>That’s an extra $20 million a year, even if the company sells exactly as many groceries and renews exactly as many memberships.</p>
<p>When I <a href="https://dailywealthmindset.com/p/how-to-invest-when-interest-rates-rise" target="_blank" rel="noopener">compared Costco’s borrowing options</a>, I got more interested in a different possibility. What if Costco just paid it off?</p>
<p>Paying it off would save $50 million a year in interest compared with refinancing at 5%. I’d also like to know what Costco could do with that $1 billion if it kept the cash. How many new warehouses could it open? What could those locations earn over the next ten years?</p>
<p>The 5% rate is an example. Costco has other choices, including paying off part of the debt and borrowing the rest.</p>
<p>You can do this exercise with a company on your own watchlist. Open its latest annual report and search for “long-term debt.” Find the next big payment, the interest rate and the date it’s due. Then check the latest quarterly report to see if anything has changed.</p>
<p>You’ve now got a specific question to listen for the next time management talks about how it plans to spend the company’s money.</p>
<h2>4. How much growth am I paying for?</h2>
<p>Let’s go back to that $100 stock.</p>
<p>When you bought it, the company earned $2.50 per share. Divide $100 by $2.50 and you get 40. That’s the price-to-earnings ratio, or P/E, you’ll see on a stock quote.</p>
<p><strong>You paid $40 for every dollar of annual earnings.</strong></p>
<p>Five years go by and earnings double to $5 per share. The company has done exactly what you hoped. Now you have to figure out what somebody else is willing to pay for those earnings.</p>
<div class="callout">
<p><em>At 40 times earnings, your share is worth $200.</em></p>
<p><em>At 30 times earnings, it’s worth $150.</em></p>
<p><em>At 20 times earnings, you’re right back at $100.</em></p>
</div>
<p>Any dividends you received would add to your return. For this example, we’re just looking at the share price.</p>
<p>So why would somebody pay half as much for a dollar of earnings five years from now?</p>
<p>Think back to that crowded Costco parking lot. Say a retailer has 50 stores and a long list of towns eager to get one. Five years later, it has 100 stores. To double again, it may need to put a second store in towns where it already does business.</p>
<p>How many shoppers at the new store would’ve driven across town to the old one anyway?</p>
<p>I had a similar question when I <a href="https://dailywealthmindset.com/p/nvidia-valuation-jensen-huang" target="_blank" rel="noopener">looked at Nvidia’s valuation</a>. I wanted to know what would convince a customer who bought chips for one data center to build another. How often was the equipment in use? What did customers pay to use it? Did the owner make enough to justify a second order?</p>
<p>The $100 stock is fictional. With Nvidia (NVDA), or any business I expect to grow quickly, I want to understand where the next few years of growth might come from.</p>
<p>Then I run the numbers again at a lower P/E. If the investment only looks appealing when the next buyer is every bit as excited as I am today, I’m happy to wait.</p>
<h2>5. How much of this stock do I already own?</h2>
<p>Suppose you’ve got $500 to invest and you’re thinking about buying your first shares of Procter &amp; Gamble (PG).</p>
<p>Before you place the order, take a look at the <a href="/investing/index-funds-vs-etfs-whats-the-difference/">exchange-traded funds</a> in your brokerage and retirement accounts. You might already have more money tied to P&amp;G than you think.</p>
<p>On December 15, 2026, Schwab reported that Procter &amp; Gamble accounted for 4.89% of the Schwab U.S. Dividend Equity ETF (SCHD). If you had $10,000 in SCHD that day, roughly $489 of your investment was tied to P&amp;G.</p>
<p>Put another $500 of cash into P&amp;G shares and you’d have about $989 riding on the same company.</p>
<p><strong>Your first direct purchase would’ve more than doubled your exposure.</strong></p>
<img src="/assets/posts/procter-gamble-in-schd.jpg" alt="Of the $989 in P&amp;G, about $489 comes from a $10,000 SCHD holding at the December 15, 2026 weight of 4.89%. Another $500 comes from P&amp;G shares bought directly." width="1200" height="630" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px;margin:8px 0 20px">
<p>In this example, nearly half the P&amp;G investment was already in the fund.</p>
<p>Something caught my eye when I <a href="https://dailywealthmindset.com/p/schd-4-percent-cap" target="_blank" rel="noopener">reviewed SCHD’s holdings</a>. The index the fund follows has a 4% limit on individual stocks. How could P&amp;G be above it?</p>
<p>The index applies that limit when it resets the weights. Prices keep moving afterward. A company can become a bigger piece of the fund without anyone buying another share.</p>
<p>That’s why I’d pull up the fund’s latest list of holdings. Multiply the percentage next to the stock by the amount you have in the fund. Do that for each fund that owns it, then add the current value of the shares you hold directly.</p>
<p>I might be perfectly happy doubling my exposure to P&amp;G. I’d just like to know I’m making that decision.</p>
<h2>What I’d write down before buying a stock</h2>
<p>Pick one company on your watchlist and finish this sentence.</p>
<p><strong>“I’d change my mind if…”</strong></p>
<p>For Adobe, I’d be concerned if design firms kept renewing but spent less each year because they needed fewer licenses. For Google, I’d want to know if businesses were starting to spend their advertising money elsewhere because it cost too much to bring in a customer.</p>
<p>Now imagine the stock drops 20% tomorrow. You’ve got something to go back to besides the price you paid.</p>
<p>Is the thing you were worried about actually happening? Or do you have a chance to buy the same business you liked yesterday for less money?</p>
<p>I’d rather spend a few minutes answering that question today than five years wondering why I paid that $100.</p>
<p><a href="https://dailywealthmindset.com/" target="_blank" rel="noopener">Daily Wealth Mindset</a> is a free newsletter about long-term investing, everyday money habits and building more freedom into your week.</p>
<p class="art-note">This is a guest post, and the views in it are the author's own. It's part of an article exchange in which Daily Wealth Mindset and Rich With Reason each wrote an article for the other's site. This article is for educational purposes only and is not investment advice. The $100 stock, plumber, design agency and 5% refinancing rate are made-up examples. Company and fund figures are from Alphabet, Adobe, Costco and Schwab as of the dates shown and will change. Investing involves risk, including loss of principal. Past performance doesn't guarantee future results.</p>
`
  },
  "how-a-banker-would-read-your-household-finances-8-company-terms-explained": {
    cat:"trending",
    title:"How a Banker Would Read Your Household Finances: 8 Company Terms Explained",
    by:'<a href="https://storinstitute.com/?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" target="_blank" rel="noopener nofollow" style="text-decoration:underline">STOR Institute</a> (guest post)',
    byName:"STOR Institute", byUrl:"https://storinstitute.com/",
    dek:"EBITDA, enterprise value and private equity sound like another language. You already use most of the ideas at home.",
    metaDesc:"What is EBITDA, enterprise value or private equity? A guest post explains 8 company finance terms using one made-up family's household budget.",
    date:"Dec 17, 2026", read:"8 min read",
    seo:"What Is EBITDA? 8 Banker Terms Explained With a Family Budget",
    faq:[["What is EBITDA?", "EBITDA stands for earnings before interest, taxes, depreciation and amortization. It shows what a company earns from its day-to-day business before paying interest on its debt, taxes and noncash charges such as wear and tear on equipment."], ["What is the difference between enterprise value and equity value?", "Enterprise value is what the whole business is worth, like the full price of a house. Equity value is the owners' share, like a homeowner's equity after the mortgage. The gap between the two is mostly debt minus cash."], ["What is free cash flow?", "Free cash flow is the cash a company has left after running the business and paying for investments such as new equipment. Companies can use it to pay down debt, pay dividends or buy back shares."], ["What is private credit?", "Private credit is lending to companies by investment funds instead of banks. These loans usually pay more interest than public bonds, but they are harder to sell and some borrowers carry a lot of debt."]],
    body:`

<div class="tldr"><b>The short version</b><ul>
<li>Bankers ask the same questions about a company that you ask about your own money: what comes in, what is left, what things are worth and what is owed</li>
<li>The eight terms below each have a household version, and we use one made-up family to explain them</li>
<li>Once you know the household version, company news gets much easier to follow</li>
</ul></div>
<p>I spent years in investment banking, where people rarely use a plain word if a three-letter one is available. The ideas underneath are simpler than they sound. Most of them are things you already do when you check your bank balance, look up what the house next door sold for, or wonder if you can afford a new roof.</p>
<p>So let’s analyse one household the way a banker would analyse a company. Meet the Parkers. They are made up, and so are their numbers, which are rounded to keep the math easy.</p>
<h2>Financial statements: the full picture of your money</h2>
<p>Say the Parkers apply for a loan. The lender wants to know three things: what they earn and spend, what they own and owe, and how cash moves through their bank account.</p>
<p>A company answers the same three questions with three reports. The
<strong>income statement</strong> shows what the company earned and the cost incurred to earn it. The <strong>balance sheet</strong> shows what the company owns and owes on one day. The <strong>cash flow statement</strong> shows the money that really came in and went out.</p>
<p>The rest of this article comes out of those three reports. If you have never opened a set of company financial statements, here is <a href="https://storinstitute.com/library/financial-statements-101-how-to-read-a-companys-numbers?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">how to analyse a company’s financial statements</a> from the beginning.</p>
<p>This is the Parkers’ year, laid out like a company’s income statement:</p>
<table class="fin-table">
<thead>
<tr>
<th><strong>The Parkers, one year</strong></th>
<th><strong>$</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>Pay before tax</td>
<td>110,000</td>
</tr>
<tr>
<td>Everyday running costs</td>
<td>(42,000)</td>
</tr>
<tr>
<td><strong>Left from day-to-day life (EBITDA)</strong></td>
<td><strong>68,000</strong></td>
</tr>
<tr>
<td>Wear and tear on the cars</td>
<td>(4,000)</td>
</tr>
<tr>
<td>Mortgage interest</td>
<td>(17,000)</td>
</tr>
<tr>
<td>Tax</td>
<td>(22,000)</td>
</tr>
<tr>
<td><strong>Left at the end of the year (net income)</strong></td>
<td><strong>25,000</strong></td>
</tr>
</tbody>
</table>
<p class="fin-cap">Illustrative example. Figures in parentheses are costs.</p>
<h2>EBITDA: what you earn before the mortgage and the tax bill</h2>
<p>EBITDA stands for earnings before interest, taxes, depreciation and amortization. For the Parkers, the equivalent would be pay of $110,000 minus everyday running costs of $42,000, which leaves $68,000.</p>
<p>Why stop there? Because it lets you compare two families fairly. If the Parkers and their neighbors have the same pay and the same bills, their day-to-day finances are equally strong, even if one has a big mortgage and the other family has none. Bankers do the same with companies that carry different amounts of debt.</p>
<p>The catch is that the mortgage and the taxes still have to be paid. A company that only talks about its EBITDA is like a friend who tells you what they have left after groceries and gas, but never mentions the mortgage. Here is <a href="https://storinstitute.com/library/what-is-ebitda-adjusted-ebitda-margins-and-multiples-explained?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">what EBITDA includes and what it leaves out</a>.</p>
<h2>Free cash flow: what’s left after the new roof</h2>
<p>The Parkers end the year with net income of $25,000. That number includes a $4,000 charge for wear and tear: they bought two cars for $40,000 and expect them to last ten years. No cash left their account for that wear and tear cost this year, so a banker would add that wear and tear cost back.</p>
<p>Then the roof needed replacing, for $12,000. That cash did go out. So their free cash flow is $25,000 plus $4,000 (the add-back) minus $12,000, making $17,000 of free cash flow.</p>
<p>This is the money they can choose what to do with, such as paying down the mortgage or topping up <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">their emergency fund</a>. Companies use theirs to repay debt, pay dividends or buy back shares. It is also why a company can report a healthy profit and still be short of cash. This guide follows the steps
<a href="https://storinstitute.com/library/free-cash-flow-explained-from-profit-to-cash?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">from profit to free cash flow</a>.</p>
<h2>Enterprise value: the house price, not just your share of it</h2>
<p>The Parkers’ house is worth $450,000 and they owe $300,000 on the mortgage. If someone asks what the house is worth, the answer is $450,000. If someone asks what the Parkers would walk away with before selling costs, the answer is $150,000.</p>
<p>Companies have both numbers too. <strong>Enterprise value</strong> is the whole house. <strong>Equity value</strong> is the owners’ share, which for a public company is its market value on the stock exchange. The difference is mostly debt, minus any cash the company holds.</p>
<p>This matters when you read that one company is “bigger” than another, or when a takeover price is quoted. Always verify which number you are looking at. Here is <a href="https://storinstitute.com/library/equity-value-vs-enterprise-value-getting-the-bridge-right?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">the difference between equity value and enterprise value</a>, worked through step by step.</p>
<h2>Comparables: what the house next door sold for</h2>
<p>How do the Parkers know their house is worth $450,000? They look at what sold nearby. Three similar homes went for $240, $250 and $260 a square foot. The average is $250, and their house is 1,800 square feet, so $450,000 is a fair estimate.</p>
<p>Bankers do this with companies too. Instead of a price per square foot, they often use enterprise value divided by EBITDA. If similar companies are worth about eight times their EBITDA, a company with EBITDA of $50 million might be worth around $400 million (8 times $50 million).</p>
<p>The hard part is picking neighbors that really are similar. A house on a busy road is not a fair match for one by the park, and a fast-growing company is not a fair match for a shrinking one. That is the skill in <a href="https://storinstitute.com/library/relative-valuation-getting-the-comparables-right?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">choosing the right comparable companies</a>.</p>
<h2>Discounted cash flow: what future rent is worth today</h2>
<p>Now the Parkers look at a small rental apartment. After costs, they expect it to bring in $10,000 a year for five years, and then to sell for $150,000. That adds up to $200,000. Should they pay $200,000 for it?</p>
<p>No, because a dollar in five years is worth less than a dollar today. If the Parkers want to earn 8% a year on their money, those future payments are worth about $142,000 now. Pay less than that and they should earn more than 8%, if the forecast is right.</p>
<p>That method is a discounted cash flow, or DCF. The answer depends heavily on the forecast and on the rate you choose, so treat it as a careful estimate and not a fact. You can see <a href="https://storinstitute.com/library/a-simple-guide-to-discounted-cash-flow-dcf-analysis?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">how a DCF works, step by step</a>.</p>
<h2>Private equity: buying a fixer-upper with a mortgage</h2>
<p>The Parkers’ cousin buys a run-down house for $200,000, using $60,000 of savings and a $140,000 mortgage, and spends another $30,000 fixing it up. Tenants’ rent covers the running costs and the loan payments. Three years later the house sells for $300,000, with $130,000 left on the loan.</p>
<p>The cousin keeps $170,000 before taxes and selling costs, after putting in $90,000. That is close to double.</p>
<p>Private equity firms do much the same with whole companies: buy with a lot of borrowed money, improve the business, pay down debt and sell. Borrowing works in both directions, though. If the house had sold for $200,000, the cousin would have kept only $70,000 and lost $20,000. Here is <a href="https://storinstitute.com/library/what-is-private-equity-how-pe-firms-make-money?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">how private equity firms make their money</a>. If you are more interested in two companies joining together, see <a href="/investing/what-does-merger-mean/">what a merger means</a>.</p>
<h2>Private credit: borrowing from someone who isn’t a bank</h2>
<p>Suppose the bank turns the cousin down, and a private lender says yes. The decision is quicker and the terms are more flexible, but the interest rate is higher.</p>
<p>Private credit is the company version. Investment funds lend directly to businesses, often ones that banks see as too risky or too complicated. The interest rate usually moves up and down with the wider market, so the borrower’s costs rise <a href="/trending/what-happens-when-the-fed-raises-interest-rates/">when the Fed raises interest rates</a>.</p>
<p>The investors behind those funds earn more than they would on most public bonds. In return, the loans are harder to sell and some borrowers carry a lot of debt. It is worth knowing <a href="https://storinstitute.com/library/what-is-private-credit-and-how-risky-is-it?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">how private credit works and how risky it is</a>, because pension funds and insurers are big investors in it.</p>
<h2>Where the comparison stops working</h2>
<p>A household is not a company. You don’t have shareholders, and your home is a place to live before it is an investment. Companies also have costs and accounting rules that a family never deals with. Use the household version to understand the idea, and then check how the company itself works out the number.</p>
<h2>The bottom line</h2>
<p>The next time a headline uses one of these terms, turn it back into a household question. Is this before or after the mortgage? Is that the house price, or the owner’s share? What did the neighbors sell for? You may not know the answer straight away, but you will know what to look for, and that is most of what a banker does.</p>
<p><strong>About the author:</strong> <a href="https://storinstitute.com/?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">STOR Institute</a> teaches finance in plain English. It was founded by a former vice president at a bulge-bracket investment bank, and publishes free articles and <a href="https://storinstitute.com/cheat-sheets?utm_source=richwithreason&amp;utm_medium=referral&amp;utm_campaign=guest_article" rel="noopener nofollow" target="_blank">one-page finance cheat sheets</a>.</p>
<p class="art-note">This is a guest post, and the views in it are the author's own. No money changed hands: it's part of an article exchange in which STOR Institute and Rich With Reason each wrote an article for the other's site. This article is for educational purposes only and is not investment, tax or legal advice. All household and company figures are made up for illustration. Investing, including in private equity and private credit, involves risk, including the possible loss of the money you invest, and past performance doesn't guarantee future results.</p>

`
  },
  "what-does-merger-mean": {
    cat:"investing",
    title:"What does 'merger' mean?",
    dek:"In December 2026, Tesla and SpaceX called off talks on a deal between two companies each worth more than $1.5 trillion. Here's what a merger is, how it differs from an acquisition, why deals fall apart and what happens to your shares.",
    metaDesc:"What is a merger? Tesla and SpaceX called off deal talks. See how a merger differs from an acquisition, why deals fall apart and what happens to shares.",
    date:"Dec 11, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is a Merger? What Happens to Your Shares, Explained",
    faq:[["What is a merger?","A merger is when two companies combine into one business. Shareholders typically receive shares in the combined company under a set formula, cash, or a mix of both."],["What is the difference between a merger and an acquisition?","In a merger, companies combine to create a new entity. In an acquisition, one company buys and absorbs the other and keeps its own structure, according to FINRA."],["What happens to my shares in a merger?","Depending on the deal's terms, your shares are exchanged for shares of the combined or buying company, cash, or both. Typically, holders of a majority of the target company's outstanding shares must approve the deal first, according to Investor.gov."],["Why did the Tesla and SpaceX merger talks end?","In SEC filings on December 7, 2026, Tesla said the two companies' special committees could not agree on terms, including valuation, and SpaceX said they could not agree on price and other terms."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A <strong>merger</strong> is when two companies combine into one. Shareholders usually get shares in the combined company, cash or a mix.</li>
<li>It's in the news because Tesla and SpaceX, both led by Elon Musk and each worth more than $1.5 trillion, ended merger talks on December 7, 2026 after failing to agree on terms, including valuation.</li>
<li>If you own a stock involved in a merger, you usually get a vote, and the deal can fall apart before it closes.</li>
</ul></div>

<p>One of the biggest finance stories of late 2026 was a deal that didn't happen. On December 7, Tesla and SpaceX said they had ended talks about combining, and Tesla shares fell 12% after the announcement, <a href="https://www.scmp.com/news/world/united-states-canada/article/3377187/tesla-spacex-end-mega-merger-talks-over-valuation-deadlock" target="_blank" rel="noopener">Reuters reported</a>. Here's what a merger is and what it means for your money.</p>

<h2>What is a merger?</h2>
<p>A merger is when two companies join to form one business. <a href="https://www.finra.org/investors/insights/how-mergers-acquisitions-impact-investors" target="_blank" rel="noopener">FINRA</a> describes it as companies that "combine to create a new entity," with the original shareholders receiving shares in the new firm under a "predetermined formula."</p>
<p>In headlines, "merger" is often used loosely for any big combination, including deals where one company is really buying the other.</p>

<h2>Merger vs. acquisition: what's the difference?</h2>
<ul>
<li><strong>Merger:</strong> two companies combine into a new, joint company.</li>
<li><strong>Acquisition:</strong> one company buys and absorbs the other and keeps its own structure, according to <a href="https://www.finra.org/investors/insights/how-mergers-acquisitions-impact-investors" target="_blank" rel="noopener">FINRA</a>.</li>
<li><strong>What the target's owners get:</strong> shares in the buyer, cash or other compensation, based on the agreed price.</li>
</ul>
<p>Together, the two are often called "M&amp;A."</p>

<h2>How a merger works, step by step</h2>
<ul>
<li><strong>Talks and valuation.</strong> The boards negotiate what each company is worth and what each side's owners will receive. When one person leads both companies, boards often hand this to a special committee. Tesla and SpaceX each formed one in October and left Musk out to avoid a conflict of interest, <a href="https://www.opb.org/article/2026/12/07/tesla-call-off-a-merger-at-least-for-now/" target="_blank" rel="noopener">NPR reported</a>.</li>
<li><strong>Shareholder vote.</strong> "Typically, a merger must be approved by the holders of a majority of the outstanding shares of the target company," according to <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/mergers" target="_blank" rel="noopener">Investor.gov</a>. The details arrive in a proxy statement or, when the deal pays in stock, a filing on Form S-4.</li>
<li><strong>Antitrust review.</strong> Parties to certain large deals must notify the FTC and the Justice Department and generally wait 30 days before closing, according to the <a href="https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/mergers/premerger-notification-merger-review-process" target="_blank" rel="noopener">FTC</a>.</li>
<li><strong>Closing.</strong> Your shares are converted into the new shares, cash or both, usually automatically by your brokerage.</li>
</ul>

<h2>Why the Tesla and SpaceX talks ended</h2>
<ul>
<li><strong>Tesla's side.</strong> In its <a href="https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm" target="_blank" rel="noopener">SEC filing</a>, Tesla said the special committees "have been unable to reach agreement on the terms," including valuation. It dissolved its committee.</li>
<li><strong>SpaceX's side.</strong> SpaceX said the parties could not agree "on price and other terms" and that it will focus on its stand-alone strategy, according to its <a href="https://s21.q4cdn.com/184289198/files/doc_news/2026/Dec/07/SpaceX-Discontinues-Evaluation-of-Potential-Tesla-Combination.pdf" target="_blank" rel="noopener">announcement</a>.</li>
<li><strong>The stakes.</strong> Both companies were valued above $1.5 trillion that morning, with SpaceX the seventh-largest U.S.-listed company by market value and Tesla the tenth, <a href="https://abc7ny.com/story/spacex-tesla-end-merger-discussions-says-sec-filing/20127810/" target="_blank" rel="noopener">ABC News reported</a>.</li>
</ul>
<p>The decision doesn't rule out a deal later, NPR noted.</p>

<h2>Why do mergers fall through?</h2>
<p>Disagreement over price is what ended this one. A deal can also stall if shareholders vote it down or regulators raise competition concerns. That's why FINRA warns that gains from merger buzz "might evaporate if enthusiasm wanes or no transaction materializes."</p>
<p>For scale, the 2000 combination of Vodafone and Mannesmann was called "the largest merger in history, valued at more than US$190 billion," by <a href="https://www.goldmansachs.com/our-firm/history/moments/2000-vodafone-mannesmann-merger.html" target="_blank" rel="noopener">Goldman Sachs</a>, which advised on it. A deal joining two companies each worth over $1.5 trillion would have been in a different league.</p>

<h2>What happens to my shares in a merger?</h2>
<ul>
<li><strong>Stock deal:</strong> your shares are swapped for shares of the combined or buying company under a set formula.</li>
<li><strong>Cash deal:</strong> you get a fixed amount of cash per share.</li>
<li><strong>Mixed deal:</strong> you get some of each, according to <a href="https://www.interactivebrokers.com/support/faq/content/730705374" target="_blank" rel="noopener">Interactive Brokers</a>.</li>
<li><strong>Your rights:</strong> you can vote, and if you think the price is unfair, you may have appraisal rights under state law, but <a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/mergers" target="_blank" rel="noopener">Investor.gov</a> warns you must follow the procedures exactly.</li>
</ul>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Don't trade on deal rumors.</strong> Tesla's drop shows how fast hopes can unwind when talks end.</li>
<li><strong>Check what you already own.</strong> Tesla is in the S&amp;P 500, so a broad index fund likely holds it. A simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> keeps one stock's swings in proportion.</li>
<li><strong>Be careful with hot new listings.</strong> SpaceX went public in June, ABC News reported. Here's <a href="/trending/how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price/">how an IPO works</a>.</li>
<li><strong>Expect swings.</strong> Read up on <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a correction is</a> before selling in a panic.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Acquisition:</strong> one company buying and absorbing another.</li>
<li><strong>Special committee:</strong> a group of independent board members set up to judge a deal when insiders have a conflict of interest.</li>
<li><strong>Merger arbitrage:</strong> buying a target's shares after a deal is announced to profit from the gap between their price and the deal price.</li>
</ul>

<h2>The bottom line</h2>
<p>A merger combines two companies into one, and shareholders end up with new shares, cash or both. Tesla and SpaceX showed in December 2026 that big talks can end with no deal at all. For everyday investors, the lesson is to own a diversified mix and not bet on headlines.</p>

<p class="art-note">Figures cited are from SEC filings, company announcements, FINRA, Investor.gov, the FTC and news reports as of December 11, 2026, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-does-crypto-winter-mean": {
    cat:"investing",
    title:"What does 'crypto winter' mean?",
    dek:"Bitcoin's closing price fell about 65% from its 2025 high in December 2026, and 'crypto winter' was suddenly everywhere. Here's what it means, how past crypto winters played out, how long they lasted and what it means for your money.",
    metaDesc:"What is a crypto winter? Bitcoin fell about 65% from its 2025 high in December 2026. Here's what it means and how long past crypto winters have lasted.",
    date:"Dec 9, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is a Crypto Winter? How Long Does It Last?",
    faq:[["What is a crypto winter?","A crypto winter is a long period when cryptocurrency prices fall sharply and stay down, trading slows and crypto businesses struggle. There is no official definition; it is the crypto version of a bear market."],["How long does a crypto winter last?","There is no set length. After bitcoin's December 2017 peak, its closing price did not top that high again until November 2020, and after its November 2021 peak it took until March 2024, based on Coinbase prices published by the St. Louis Fed."],["Are we in a crypto winter right now?","No one declares it officially, but many market watchers use the term now. On December 5, 2026, bitcoin closed at $43,063.24 on Coinbase, about 65% below its record close of $124,720.09 on October 5, 2025, according to St. Louis Fed (FRED) data. It ended 2026 at $49,181.15, still about 61% below the record."],["What causes a crypto winter?","Usually a shock to confidence, such as a major company failure, a fraud or a new worry about the technology, followed by heavy selling. The late-2026 slide deepened amid fears that quantum computers could one day break bitcoin's cryptography, Yahoo Finance reported."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Crypto winter</strong> is a long, deep slump in cryptocurrency prices, trading and enthusiasm. Think of it as a bear market for crypto that drags on for months or years.</li>
<li>It's in the news because bitcoin closed at $43,063.24 on Coinbase on December 5, 2026, about 65% below its October 2025 record close, according to data published by the St. Louis Fed.</li>
<li>Past crypto winters were brutal: bitcoin fell about 84% after its 2017 peak and about 77% after its 2021 peak, and each time it took two to three years to regain its old high.</li>
</ul></div>

<p>"Crypto winter" filled a lot of feeds at the end of 2026. Bitcoin dropped sharply in early December as fears grew that future quantum computers could break the cryptography that protects it, <a href="https://finance.yahoo.com/markets/crypto/article/bitcoin-plunges-below-43000-as-quantum-computing-fears-mount-235705075.html" target="_blank" rel="noopener">Yahoo Finance reported</a>. Here's what the phrase means, how a crypto winter unfolds and what it means for your money.</p>

<h2>What is a crypto winter?</h2>
<p>A crypto winter is a long stretch when cryptocurrency prices fall hard and stay down. Trading slows, new projects struggle to raise money, and some companies built on crypto shrink or fail.</p>
<p>There's no official definition, and no regulator declares one. <a href="https://www.techtarget.com/whatis/feature/Crypto-winter-explained-Everything-you-need-to-know" target="_blank" rel="noopener">TechTarget's explainer</a> describes it as declines across many cryptocurrencies that last at least three months, along with lower trading volume. It's the crypto version of a bear market.</p>

<h2>How a crypto winter works</h2>
<ul>
<li><strong>A shock hits confidence.</strong> It might be a big company failing, a fraud, a hack or a new worry about the technology itself.</li>
<li><strong>Selling feeds on itself.</strong> Bitcoin pays no interest or dividends, so its price depends heavily on what the next buyer will pay. When buyers pull back, prices can fall fast.</li>
<li><strong>Borrowed money makes it worse.</strong> Traders who bought with borrowed money can be forced to sell as prices drop, pushing prices lower still.</li>
<li><strong>Activity dries up.</strong> Trading volume falls, and crypto businesses cut back.</li>
</ul>
<p>The SEC's <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-asset-securities" target="_blank" rel="noopener">investor alert on crypto</a> warns that crypto asset securities "can be exceptionally volatile and speculative." It also notes that accounts at crypto firms don't get the SIPC, FDIC or NCUA protections that cover registered brokers, banks and credit unions.</p>

<h2>Are we in a crypto winter right now?</h2>
<p>No one makes it official, but the numbers look wintry. Here's what daily Coinbase closing prices published by the <a href="https://fred.stlouisfed.org/series/CBBTCUSD" target="_blank" rel="noopener">Federal Reserve Bank of St. Louis</a> show:</p>
<ul>
<li>Bitcoin closed at a record $124,720.09 on October 5, 2025.</li>
<li>It closed at $43,063.24 on December 5, 2026, about 65% below that peak.</li>
<li>From its December 2 close to its December 5 close, it fell about 27%.</li>
<li>It closed 2026 at <a href="https://fred.stlouisfed.org/series/CBBTCUSD" target="_blank" rel="noopener">$49,181.15</a> on December 31, up about 14% from that low but still about 61% below the record.</li>
</ul>
<p>The latest drop came as worries spread that quantum computers could one day crack the math behind bitcoin's digital signatures. (Here's <a href="/investing/what-does-post-quantum-cryptography-mean/">what post-quantum cryptography means</a>.) Developer Matt Corallo told <a href="https://finance.yahoo.com/markets/crypto/article/bitcoin-plunges-below-43000-as-quantum-computing-fears-mount-235705075.html" target="_blank" rel="noopener">Yahoo Finance</a>, "We intend to draft a set of proposals by the end of January 2027."</p>

<h2>How long does a crypto winter last?</h2>
<p>Bitcoin has only two full examples to learn from, and both were long. Using the same <a href="https://fred.stlouisfed.org/series/CBBTCUSD" target="_blank" rel="noopener">FRED closing prices</a>:</p>
<ul>
<li><strong>2018:</strong> Bitcoin closed at $19,650.01 on December 16, 2017, then fell to $3,183.00 by December 15, 2018, a drop of about 84%. It didn't close above its old high again until November 30, 2020, nearly three years after the peak.</li>
<li><strong>2022:</strong> Bitcoin closed at $67,510.06 on November 8, 2021, then fell to $15,850.62 on November 9, 2022, about 77% lower. In December 2022, the <a href="https://www.sec.gov/news/press-release/2022-219" target="_blank" rel="noopener">SEC charged</a> Sam Bankman-Fried, CEO and co-founder of crypto trading platform FTX, with defrauding investors. Bitcoin didn't top its 2021 high until March 4, 2024, about two years and four months after the peak.</li>
</ul>
<p>Two examples aren't a rule. A recovery isn't guaranteed, and past results don't predict future ones.</p>
<p>One thing is different from the last two winters: in January 2024, the SEC <a href="https://www.sec.gov/news/statement/gensler-statement-spot-bitcoin-011023" target="_blank" rel="noopener">approved spot bitcoin exchange-traded products</a>, so bitcoin is now easy to buy through funds in an ordinary brokerage account.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Only risk what you can afford to lose.</strong> The SEC's alert says the only money you should put at risk in any speculative investment is money you can afford to lose entirely.</li>
<li><strong>Know what you own.</strong> A bitcoin fund rises and falls with bitcoin. When the SEC approved those funds, then-Chair Gary Gensler still called bitcoin "primarily a speculative, volatile asset."</li>
<li><strong>Keep your safety net separate.</strong> Money for bills and surprises belongs in an <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">emergency fund</a>, not in crypto.</li>
<li><strong>Don't try to call the bottom.</strong> If you do choose to buy, <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a> spreads purchases over time so no single price decides your results.</li>
<li><strong>Keep the core of your plan diversified.</strong> A simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> doesn't depend on any one asset having a good year.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Bear market:</strong> a long, broad decline in market prices.</li>
<li><strong>HODL:</strong> crypto slang for holding on through price swings instead of selling.</li>
<li><strong>Capitulation:</strong> when discouraged investors give up and sell in large numbers, often late in a steep drop.</li>
</ul>

<h2>The bottom line</h2>
<p>A crypto winter is a long, cold stretch of falling prices and fading interest in crypto. Bitcoin's roughly 65% fall from its 2025 peak has put the phrase back in the headlines. Past winters lasted years, and there's no guarantee this one follows the same script. Keep crypto to money you can afford to lose, and keep the rest of your plan on track.</p>

<p class="art-note">Prices are daily Coinbase closing prices published by the Federal Reserve Bank of St. Louis (FRED), as of December 31, 2026, and will change. Crypto assets are highly volatile, and you can lose all of your investment. Past performance, including how past crypto winters played out, doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-does-ai-bubble-mean": {
    cat:"investing",
    title:"What does 'AI bubble' mean?",
    dek:"AI stocks had a brutal stretch in November 2026, and 'AI bubble' was the phrase on everyone's lips. Here's what it means, how bubbles inflate and pop, what the Fed is saying, and what it means for your money.",
    metaDesc:"What is the AI bubble? AI stocks had a brutal stretch in November 2026. Here's what it means, how bubbles inflate and pop, and what it means for you.",
    date:"Nov 27, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is the AI Bubble? Will It Burst? Explained Simply",
    faq:[["What is the AI bubble?", "It's the worry that prices of AI-linked stocks, such as chipmakers, cloud providers and AI software firms, have risen far beyond what those companies' future profits can justify, so they could fall sharply."], ["Is the AI bubble going to burst?", "No one knows for sure, and forecasters disagree. Bubbles are usually only confirmed after prices have already fallen, so it's safer to plan for big swings than to try to time them."], ["Is the AI bubble like the dot-com bubble?", "There are similarities, but Fed Governor Michael Barr said in November 2026 that the extra return investors demand for owning stocks is low, though not nearly as low as during the dot-com boom. In that era the Nasdaq lost 78.4% from its March 2000 peak to its 2002 low."], ["How can I protect my money from an AI bubble?", "Diversify across many investments, rebalance if one theme grows too large in your portfolio, and keep money you'll need soon out of stocks. The SEC's Investor.gov says diversification may help limit your losses."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The <strong>AI bubble</strong> is the worry that prices of AI-linked stocks have run far ahead of the profits those companies can realistically earn, so they could fall hard.</li>
<li>It's in the news because AI stocks had a brutal stretch: on November 20, 2026, the S&amp;P 500 fell 3.7% and slipped into a correction, and the Federal Reserve's latest survey found AI was the top-cited risk to the financial system.</li>
<li>Nobody knows whether this is a bubble until afterward. Diversifying and keeping a plan matters more than guessing.</li>
</ul></div>

<p>If "AI bubble" was the phrase you kept hearing over Thanksgiving week, there's a reason. On Friday, November 20, the S&amp;P 500 fell 3.7% and entered a correction, the Nasdaq Composite dropped more than 5%, and Nvidia slid about 14%, <a href="https://www.sbs.com.au/news/article/global-stocks-tumble-as-ai-bubble-fears-prompt-market-sell-off-with-anthropic-shares-falling/mhzp6bpkf" target="_blank" rel="noopener">AFP reported</a>. The selling spread to Asia the next Monday, <a href="https://www.aljazeera.com/news/2026/11/23/south-koreas-stock-market-tumbles-as-ai-bubble-fears-mount" target="_blank" rel="noopener">Al Jazeera reported</a>.</p>

<h2>What is the AI bubble?</h2>
<p>A market bubble is when the price of an asset rises well beyond what it's fundamentally worth, usually on hype and heavy demand, and then eventually crashes, as <a href="https://builtin.com/artificial-intelligence/ai-bubble" target="_blank" rel="noopener">Built In explains</a>. "The AI bubble" applies that idea to companies tied to artificial intelligence: chipmakers, cloud providers, data center builders and AI software firms.</p>
<p>Calling it a bubble is a claim, not a fact. People who use the term believe today's prices assume more future profit than AI will deliver. People who reject it argue AI is a real technology with real revenue, so high prices can be justified.</p>

<h2>How a bubble inflates, and how it pops</h2>
<ul>
<li><strong>A real story.</strong> Bubbles usually start with something genuinely new. AI qualifies: Gartner <a href="https://gartner.com/en/newsroom/press-releases/2026-09-16-gartner-forecasts-worldwide-ai-spending-to-grow-49-point-5-percent-in-2026" target="_blank" rel="noopener">forecast in September</a> that worldwide AI spending will total $2.7 trillion in 2026, up 49.5% from 2025.</li>
<li><strong>Rising prices pull in buyers.</strong> Gains attract more money and push prices higher.</li>
<li><strong>Spending runs ahead of profits.</strong> Companies borrow and build on the expectation of future demand. Gartner's <a href="https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027" target="_blank" rel="noopener">November forecast</a> expects AI spending to reach $4 trillion in 2027.</li>
<li><strong>Something breaks the spell.</strong> Disappointing results, rising interest rates or a scandal can make investors question the story. When many sell at once, prices fall fast.</li>
</ul>
<p>Part of the money flowing between AI firms also loops back as sales, a pattern we explain in <a href="/investing/what-does-circular-financing-mean/">what "circular financing" means</a>.</p>

<h2>What the Fed is saying</h2>
<p>The Federal Reserve's <a href="https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf" target="_blank" rel="noopener">November 2026 Financial Stability Report</a>, which reflects data as of October 28, said the ratio of S&amp;P 500 prices to earnings "stayed well above its historical median." In its fall survey of market contacts, "AI was the top-cited risk," and respondents "widely cited the risk of a sharp correction in AI-related equities."</p>
<p>The report also tracks the borrowing behind the boom. Debt issuance tied to advanced computing rose to more than $680 billion by October 2026, roughly five times the $130 billion issued in all of 2023. The largest U.S. bank holding companies have close to $1 trillion of exposure to large technology firms, data center developers, special financing vehicles and utilities tied to the buildout.</p>
<p>Fed Governor Michael Barr struck a measured tone in a <a href="https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm" target="_blank" rel="noopener">November 16 speech</a>. He noted that Fed policymakers "do not target levels of financial markets," and said that "given the still-limited amount of debt backing the current boom, I'm less concerned about direct losses."</p>

<h2>Is the AI bubble like the dot-com bubble?</h2>
<p>The dot-com era is the comparison everyone reaches for. The Nasdaq rose 86% in 1999 alone, according to <a href="https://www.goldmansachs.com/our-firm/history/moments/2000-dot-com-bubble" target="_blank" rel="noopener">Goldman Sachs' history</a>. It hit a record close of 5,048.62 on March 10, 2000, then lost 78.4% of its value by its 2002 low, and didn't set a new record until April 23, 2015, <a href="https://fortune.com/2015/04/23/nasdaq-supasses-internet-bubble-peak-to-set-new-record/" target="_blank" rel="noopener">Reuters reported</a>.</p>
<p>There are real differences. Barr said the extra return investors demand for owning stocks is low today, "though not nearly as low as the levels reached during the dot-com stock market boom." And the internet changed the world even though many dot-com stocks collapsed.</p>

<h2>Is the AI bubble going to burst?</h2>
<p>No one knows, and forecasters disagree. Capital Economics' James Reilly called an "AI bust in 2027" his central forecast, AFP reported, while Gartner's forecasts show AI spending still climbing fast. Bubbles are usually only confirmed after they pop.</p>

<h2>What happens to your money if it bursts?</h2>
<ul>
<li><strong>You probably own AI stocks already.</strong> A broad U.S. index fund holds many of the biggest AI names, so a sharp AI drop would hit most portfolios.</li>
<li><strong>Diversify.</strong> The SEC's <a href="https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset" target="_blank" rel="noopener">Investor.gov guide</a> calls spreading money among different investments to reduce risk "diversification," and says it may help "limit your losses." A simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> is one way to do it.</li>
<li><strong>Rebalance instead of chasing.</strong> If a hot theme has grown into a bigger slice of your portfolio than you planned, trim it back to your target mix.</li>
<li><strong>Keep near-term money out of stocks.</strong> Cash you'll need in the next few years belongs in savings, not in a volatile sector.</li>
<li><strong>Don't panic-sell.</strong> Read up on <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a stock market correction is</a> and consider steady investing through <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a>.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Correction:</strong> a drop of 10% or more from a recent high.</li>
<li><strong>Bear market:</strong> a drop of 20% or more from a recent high.</li>
</ul>

<h2>The bottom line</h2>
<p>"AI bubble" is shorthand for the fear that AI stock prices have outrun reality. The Fed is watching the valuations and the debt closely, but whether this is a bubble, and when it might deflate, can't be known in advance. For everyday investors, the takeaway is the same in booms and busts: stay diversified, keep your emergency money safe, and stick to a plan you set when markets were calm.</p>

<p class="art-note">Figures cited are from the Federal Reserve, Gartner, Goldman Sachs and news reports as of November 27, 2026, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "how-much-does-thanksgiving-cost-in-2026": {
    cat:"personal-finance",
    title:"How much does Thanksgiving cost in 2026?",
    dek:"Thanksgiving dinner cost more in 2026, mostly because of turkey, and then came a record Cyber Week. Here's what the meal cost, what shoppers spent and how to keep the holiday on budget.",
    metaDesc:"How much does Thanksgiving dinner cost in 2026? It's up this year, mostly because of turkey. See what the meal costs and how to keep the holiday on budget.",
    date:"Nov 26, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"How Much Does Thanksgiving Dinner Cost in 2026?",
    faq:[["How much does Thanksgiving dinner cost in 2026?","A classic Thanksgiving dinner for 10 costs $58.63 in 2026, or about $5.86 per person, according to the American Farm Bureau Federation's annual survey. That is up 6% from 2025 but more than 8% below the 2022 record."],["How much does a turkey cost for Thanksgiving 2026?","A 16-pound frozen turkey averages $23.68 in the Farm Bureau's 2026 survey, up $2.38, or 10%, from 2025. That is about $1.48 a pound, though some shoppers found sales as low as 69 cents a pound."],["Why is Thanksgiving dinner more expensive this year?","The Farm Bureau points to higher turkey prices from strong demand and tight inventories, plus costs beyond the farm such as fuel, record diesel prices, fertilizer and labor. About one-third of the menu items actually fell in price."],["How much did people spend on Black Friday 2026?","U.S. shoppers spent $13.1 billion online on Black Friday 2026, up 11.1% from 2025, according to Adobe. Cyber Week, from Thanksgiving through Cyber Monday, totaled a record $48.6 billion, up 9.9%."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A classic Thanksgiving dinner for 10 costs <strong>$58.63</strong> in 2026, up 6% from last year, according to the American Farm Bureau Federation's annual survey. That's about $5.86 per person.</li>
<li>Turkey is the big driver: a 16-pound frozen bird averages $23.68, up 10%.</li>
<li>The shopping weekend adds more. U.S. shoppers spent $48.6 billion online from Thanksgiving through Cyber Monday, up 9.9% from 2025, according to Adobe.</li>
</ul></div>

<p>Thanksgiving week can get pricey: a big meal, maybe travel, and then the deals of Black Friday and Cyber Monday. Here's what the numbers say about Thanksgiving spending in 2026, and how to keep the holiday from blowing up your budget.</p>

<h2>How much does Thanksgiving dinner cost in 2026?</h2>
<p>The American Farm Bureau Federation's 41st annual survey puts the cost of a classic Thanksgiving dinner for 10 people at <strong>$58.63</strong>, <a href="https://www.fb.org/intel/markets/thanksgiving-dinner-cost-ticks-upward-in-2026" target="_blank" rel="noopener">up 6% from a year ago</a>. That's still more than 8% below the record high in 2022. Farm Bureau economist Faith Parum put it at "about $5.86 per person," <a href="https://www.fb.org/newsline/farm-bureau-survey-shows-thanksgiving-cost-higher-in-2026" target="_blank" rel="noopener">in a Farm Bureau interview</a>.</p>
<p>The survey uses volunteer shoppers from all 50 states and Puerto Rico who price the items in a classic menu: turkey, stuffing, sweet potatoes, rolls, peas, cranberries, a veggie tray, pumpkin pie with whipped cream, milk, and more.</p>

<h2>How much does a turkey cost this year?</h2>
<p>The centerpiece costs more. A 16-pound frozen turkey averages <strong>$23.68</strong>, an increase of $2.38, or 10%, from 2025, <a href="https://www.fb.org/intel/markets/thanksgiving-dinner-cost-ticks-upward-in-2026" target="_blank" rel="noopener">the Farm Bureau says</a>. That works out to about $1.48 a pound. The Farm Bureau points to strong demand and tight inventories as the flock recovers from disease pressure.</p>
<p>Sales can beat the average by a lot. The Farm Bureau says some shoppers found turkey for as low as 69 cents a pound.</p>

<h2>Why is Thanksgiving dinner more expensive?</h2>
<p>It isn't just the bird. The Farm Bureau lists costs beyond the farm, including fuel for processing and transportation, record diesel costs, elevated fertilizer prices and higher labor expenses. It also notes that less than 6 cents of every dollar spent on food goes back to the farm.</p>
<p>Not everything went up. About one-third of the items fell in price:</p>
<ul>
<li><strong>Cheaper:</strong> the celery and carrot veggie tray (down 3.7%), frozen pie crusts (down 9 cents) and heavy whipping cream.</li>
<li><strong>Pricier:</strong> turkey, milk and cranberries had the biggest percentage increases. A 12-ounce bag of cranberries costs nearly 9% more.</li>
</ul>
<p>Where you live matters too. The Farm Bureau's regional averages:</p>
<ul>
<li><strong>Northeast:</strong> $61.57</li>
<li><strong>West:</strong> $58.74</li>
<li><strong>Midwest:</strong> $56.89</li>
<li><strong>South:</strong> $54.33</li>
</ul>

<h2>How much did people spend on Black Friday and Cyber Monday?</h2>
<p>Once the plates are cleared, the shopping starts. Adobe <a href="https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record" target="_blank" rel="noopener">reported these U.S. online sales</a>, which beat its September forecast of $47.5 billion for the week:</p>
<ul>
<li><strong>Thanksgiving Day:</strong> $7.1 billion, up 10.4% from 2025.</li>
<li><strong>Black Friday:</strong> $13.1 billion, up 11.1%.</li>
<li><strong>Cyber Monday:</strong> $15.6 billion, up 9.5%.</li>
<li><strong>Cyber Week</strong> (Thanksgiving through Cyber Monday): $48.6 billion, up 9.9%.</li>
</ul>
<p>Before the season, Adobe forecast that shoppers would put $21.3 billion of November and December online spending on buy now, pay later plans. If you're tempted, read our guide to <a href="/banking-credit/what-does-buy-now-pay-later-mean/">how buy now, pay later works</a> first.</p>
<p>Before the weekend, the National Retail Federation <a href="https://nrf.com/media-center/press-releases/183-million-consumers-expected-to-shop-during-thanksgiving-weekend" target="_blank" rel="noopener">expected 182.7 million people</a> to shop from Thanksgiving through Cyber Monday, down slightly from 186.9 million in 2025. About 69% of them planned to shop on Black Friday and 36% on Cyber Monday. One reason: 60% of consumers had started holiday shopping by early November, NRF's survey of 7,956 adults found.</p>

<h2>What it means for your wallet</h2>
<ul>
<li><strong>Set a holiday number first.</strong> Decide what the meal, travel and gifts can cost before you shop. A plan like the <a href="/personal-finance/the-50-30-20-budget-explained-with-examples/">50/30/20 budget</a> shows where the money can come from.</li>
<li><strong>Share the meal.</strong> At about $5.86 a person for the basics, a potluck where guests bring sides can cut the host's bill sharply.</li>
<li><strong>Shop the sales, not the headlines.</strong> A "deal" on something you didn't plan to buy is still spending. Make a list and compare prices before Black Friday.</li>
<li><strong>Save for next year now.</strong> A small monthly <a href="/personal-finance/sinking-funds-the-stress-free-way-to-save/">sinking fund</a> turns next year's holiday into something you've already paid for.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Cyber Week:</strong> the five days from Thanksgiving through Cyber Monday, the year's biggest stretch for online deals.</li>
<li><strong>Food inflation:</strong> the rise in grocery and restaurant prices over time.</li>
<li><strong>Doorbuster:</strong> a deeply discounted item meant to draw shoppers into a store, often in limited supply.</li>
</ul>

<h2>The bottom line</h2>
<p>Thanksgiving dinner costs a bit more this year, mostly because of turkey, but it's still below its 2022 peak. The bigger budget risk is often the shopping weekend that follows. Decide your spending limit ahead of time, split the cooking, and let a sinking fund do the work for next year.</p>

<p class="art-note">Figures are from the American Farm Bureau Federation, the National Retail Federation and Adobe as of January 1, 2027. Adobe's Cyber Week figures are its reported online totals; its buy now, pay later figure and the NRF's shopper count are forecasts. Prices vary by store and region. This post is for education only and is not investment advice.</p>
`},
  "what-does-buy-now-pay-later-mean": {
    cat:"banking-credit",
    title:"What does 'buy now, pay later' mean?",
    dek:"Shoppers are expected to put a record $21.3 billion on buy now, pay later this holiday season. Here's how 'pay in four' works, whether it affects your credit score, what happens if you miss a payment, and when it makes sense.",
    metaDesc:"How does buy now, pay later work? See how pay in four works, whether it affects your credit score, what happens if you miss a payment and when it makes sense.",
    date:"Nov 24, 2026", read:"6 min read",
    seo:"How Does Buy Now, Pay Later Work? Does It Affect Credit?",
    faq:[["How does buy now, pay later work?", "The most common plan, pay in four, splits a purchase into four equal interest-free installments. You pay the first at checkout and the other three every two weeks, so the purchase is paid off in about six weeks."], ["Does buy now, pay later affect your credit score?", "It depends on the lender and the score. The Federal Reserve noted that most BNPL providers were not reporting loans to the credit bureaus at the time of its 2025 survey. FICO has since introduced FICO Score 10 BNPL and FICO Score 10 T BNPL, which factor in BNPL loans for lenders that choose to use them."], ["What happens if you miss a buy now, pay later payment?", "You may be charged a late fee; the CFPB found fees were often around $7 per missed payment in 2021. An automatic payment can also overdraw your bank account, and unpaid loans can be charged off and sent to collections."], ["Is buy now, pay later a good idea?", "It can be for planned purchases you could pay for anyway, since pay-in-four plans usually charge no interest. It's riskier when used to stretch a tight budget or when several plans are open at once, because fees and overlapping due dates add up."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Buy now, pay later (BNPL)</strong> is a short-term loan at checkout that splits a purchase into a few payments, usually four interest-free installments over about six weeks.</li>
<li>It's in the news because Adobe expects shoppers to put a record $21.3 billion on BNPL this holiday season, and new Block data shows even high earners using it.</li>
<li>It can be a handy, interest-free tool, but missed payments can bring fees, bank overdrafts and debt that's easy to lose track of.</li>
</ul></div>

<p>If you've seen "Pay in 4" at checkout lately, you're not alone. Adobe forecasts that U.S. shoppers will spend a record $21.3 billion online with buy now, pay later from November 1 to December 31, up 6.6% from last year, according to its <a href="https://www.businesswire.com/news/home/20260928285775/en/Adobe-U.S.-Holiday-Shopping-Season-to-Hit-Record-$275.1-Billion-Online-Rising-6.7-YoY" target="_blank" rel="noopener">holiday forecast</a>. Here's how it works and what to watch out for.</p>

<h2>What is buy now, pay later?</h2>
<p>BNPL is a type of loan offered when you check out, online or in a store. Instead of paying the full price up front, you pay part of it now and the rest over the next few weeks or months. Apps such as Affirm, Afterpay, Klarna and PayPal offer it, often right on the retailer's checkout page.</p>

<h2>How does buy now, pay later work?</h2>
<p>The most common version is "pay in four." The Consumer Financial Protection Bureau (CFPB) <a href="https://files.consumerfinance.gov/f/documents/cfpb_buy-now-pay-later-market-trends-consumer-impacts_report_2022-09.pdf" target="_blank" rel="noopener">describes it</a> as a no-interest loan that splits a purchase into four equal installments: the first is paid at checkout, and the other three are due every two weeks over six weeks.</p>
<ul>
<li><strong>Example:</strong> a $200 jacket becomes four $50 payments. You pay $50 today and $50 every two weeks after that.</li>
<li><strong>Automatic payments:</strong> the remaining installments are usually charged to your debit or credit card on schedule.</li>
<li><strong>Longer plans exist.</strong> Some BNPL loans for bigger purchases run for months and can charge interest, so read the terms before you agree.</li>
</ul>

<h2>How popular is it?</h2>
<p>Sixteen percent of U.S. adults used BNPL in the prior 12 months, up from 10% in 2021, the Federal Reserve found in its <a href="https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-credit.htm" target="_blank" rel="noopener">2025 survey of household finances</a>, published in May 2026. Nearly half of users bought clothing and accessories with it, and one in five used it for groceries or food delivery.</p>
<p>It isn't only for people short on cash. Among people who use deferred payments, 69% of households earning $100,000 or more had used BNPL or checkout financing in the past 12 months, compared with 61% of those earning under $50,000, according to Block data <a href="https://www.cp24.com/news/money/2026/11/23/even-affluent-shoppers-are-embracing-buy-now-pay-later-block-data-shows/" target="_blank" rel="noopener">reported by Reuters</a> on November 23.</p>
<p>Why do people use it? In the Fed survey, the top reasons were wanting to spread out payments (31%) and that it was the only way they could afford the purchase (29%).</p>

<h2>Does buy now, pay later affect your credit score?</h2>
<p>It depends on the lender and the score. The Fed noted that when it ran its survey, most BNPL providers were not reporting loans to the credit bureaus, so on-time payments generally didn't help credit scores. Yet 53% of BNPL users wrongly believed that paying on time helps their score.</p>
<p>That's starting to change. In June 2025, FICO <a href="https://www.businesswire.com/news/home/20250623623014/en/FICO-Unveils-Groundbreaking-Credit-Scores-That-Incorporate-Buy-Now-Pay-Later-Data" target="_blank" rel="noopener">announced</a> two new scores, FICO Score 10 BNPL and FICO Score 10 T BNPL, that factor in BNPL loans. Lenders choose which score to use, so whether your BNPL history counts depends on who's checking. Our guide to <a href="/banking-credit/how-credit-scores-are-actually-calculated/">how credit scores are calculated</a> explains what matters most.</p>

<h2>What happens if you miss a BNPL payment?</h2>
<ul>
<li><strong>Late fees.</strong> The CFPB found late fees were often around $7 per missed payment on an average loan of $135, based on 2021 data. In the Fed survey, slightly more than a quarter of BNPL users had paid late at least once, and 64% of those were charged extra for it.</li>
<li><strong>Bank fees.</strong> Because payments are pulled automatically, a short balance can trigger an overdraft. Eleven percent of BNPL users had a payment cause an overdraft or non-sufficient funds fee in the prior year, the <a href="https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-credit.htm" target="_blank" rel="noopener">Fed found</a>. Here's <a href="/banking-credit/overdraft-fees-how-to-avoid-them-for-good/">how to avoid overdraft fees</a>.</li>
<li><strong>Collections.</strong> Unpaid loans can be charged off and sent to collections. The <a href="https://files.consumerfinance.gov/f/documents/cfpb_buy-now-pay-later-market-trends-consumer-impacts_report_2022-09.pdf" target="_blank" rel="noopener">CFPB</a> found 3.8% of borrowers had a BNPL loan charged off in 2021.</li>
</ul>

<h2>Is buy now, pay later a good idea?</h2>
<p>It can be, if you'd have paid cash anyway. Spreading a planned purchase over six weeks with no interest costs nothing extra, and it can beat a credit card balance that charges interest.</p>
<p>The risk is "loan stacking": several small plans from different apps, each due on a different day. Each one looks affordable, but together they can crowd your budget. A few habits help:</p>
<ul>
<li><strong>Use it only for things you'd buy anyway</strong>, not to stretch for something you can't afford.</li>
<li><strong>Track every plan</strong> and its due dates in one place.</li>
<li><strong>Keep a cushion</strong> in checking so automatic payments don't bounce.</li>
<li><strong>For big holiday costs, save ahead.</strong> A <a href="/personal-finance/sinking-funds-the-stress-free-way-to-save/">sinking fund</a> lets you pay in full without borrowing.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Pay in four:</strong> the standard BNPL plan of four payments over about six weeks.</li>
<li><strong>Loan stacking:</strong> having several BNPL loans open at once, often with different lenders.</li>
<li><strong>Charge-off:</strong> when a lender gives up on collecting a debt and writes it off as a loss, often passing it to collections.</li>
</ul>

<h2>The bottom line</h2>
<p>Buy now, pay later splits a purchase into a few short-term payments, often with no interest. Used for planned purchases and paid on time, it's a convenient tool. Used to stretch a tight budget, it can lead to fees, overdrafts and more debt than you meant to take on. Treat every plan like the loan it is.</p>

<p class="art-note">Figures cited are from the Federal Reserve, the CFPB, FICO, Adobe and news reports as of November 24, 2026, and will change. This post is for education only and is not financial advice.</p>
`},
  "how-credit-scores-are-actually-calculated": {
    cat:"banking-credit",
    title:"How credit scores are actually calculated",
    dek:"Five ingredients, one three-digit number. Here's what goes into your FICO score, how much each part counts, and which levers actually move it.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How Are Credit Scores Calculated? The 5 FICO Factors Explained",
    faq:[["What is a good credit score?", "On the FICO scale of 300 to 850, 670 to 739 is considered good, 740 to 799 very good and 800 or higher exceptional. Lenders usually save their best rates for scores in the very good range and above."], ["How long do late payments stay on your credit report?", "Up to seven years from the date the late payment was first reported. The damage fades as the late payment ages, especially if every payment after it is on time."], ["Does checking your own credit score lower it?", "No. Checking your own score or report is a soft inquiry and never affects your score. Only hard inquiries, which happen when you apply for credit, can lower it a few points."], ["What is the fastest way to raise my credit score?", "Pay down credit card balances so your utilization drops, ideally below 10% of your limits, and make every payment on time. Utilization changes can show up in your score as soon as the lower balance is reported."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Your FICO score is built from five factors: payment history (35%), amounts owed (30%), length of credit history (15%), credit mix (10%) and new credit (10%).</li>
<li>Paying on time and keeping your card balances low drive about two-thirds of your score.</li>
<li>Your income, savings and job aren't part of the formula at all.</li>
</ul></div>

<p>A credit score can feel like a grade handed down by a mysterious committee. It's actually the output of a formula, and once you know the formula you know exactly where to put your effort and where you're wasting it.</p>

<h2>First: which credit score?</h2>
<p>You don't have one credit score. You have dozens. Two companies build the models most lenders use: <strong>FICO</strong> and <strong>VantageScore</strong>. Both read the data in your credit reports from the three bureaus (Equifax, Experian and TransUnion), and their main versions score you from 300 to 850.</p>
<p>FICO is still used in most lending decisions. VantageScore has been gaining ground, though. In 2026, Fannie Mae and Freddie Mac began accepting VantageScore 4.0 for mortgages alongside classic FICO. That's why the score in your banking app may not match the one your lender pulls: it may be a different model, a different bureau or a different day. The good news is that both models reward the same habits.</p>

<h2>The five ingredients of a FICO score</h2>
<table class="weights">
<thead><tr><th>Factor</th><th>Weight</th><th style="width:34%"></th></tr></thead>
<tbody>
<tr><td>Payment history</td><td class="pct">35%</td><td><div class="wbar"><i style="width:100%"></i></div></td></tr>
<tr><td>Amounts owed</td><td class="pct">30%</td><td><div class="wbar"><i style="width:86%"></i></div></td></tr>
<tr><td>Length of credit history</td><td class="pct">15%</td><td><div class="wbar"><i style="width:43%"></i></div></td></tr>
<tr><td>Credit mix</td><td class="pct">10%</td><td><div class="wbar"><i style="width:29%"></i></div></td></tr>
<tr><td>New credit</td><td class="pct">10%</td><td><div class="wbar"><i style="width:29%"></i></div></td></tr>
</tbody></table>

<h3>1. Payment history (35%)</h3>
<p>This is the biggest piece, and it answers one question: do you pay what you owe, when you owe it? A payment usually isn't reported as late until it's at least 30 days past due. After that, each step (60 days, 90 days, collections) does more damage. A late payment can stay on your report for up to seven years, but its impact fades as it ages, especially if everything after it is on time.</p>
<div class="callout"><strong>Easiest win:</strong> Set up autopay for at least the minimum payment on every card and loan. Then pay the rest manually. One forgotten due date can cost you more points than months of good behavior earn.</div>

<h3>2. Amounts owed (30%)</h3>
<p>The key number here is your <strong>credit utilization</strong>: how much of your available credit you're using. If you have $5,000 in total card limits and $1,500 in balances, your utilization is 30%. Scoring models look at it overall and card by card.</p>
<p>The common advice is to stay under 30%, but people with the highest scores tend to sit in the single digits. One detail trips people up. Your card issuer usually reports your <em>statement</em> balance, not what you owe after you pay. So even if you pay in full every month, a big balance on statement day can show up as high utilization. Paying a chunk before your statement closes fixes that.</p>
<p>Utilization can also bounce back quickly. In classic FICO models, once a lower balance is reported, the score reflects it. Newer models such as VantageScore 4.0 also look at "trended data," meaning whether your balances have been rising or falling over time. That's another reason to pay balances down, not just move them around.</p>

<h3>3. Length of credit history (15%)</h3>
<p>This looks at the age of your oldest account, your newest account and the average age of all of them. You can't speed this one up. You can only avoid resetting it. That's why closing your oldest no-fee card is often a mistake. You lose its credit limit, which pushes utilization up. Over time you also lose its age once it eventually drops off your report.</p>

<h3>4. Credit mix (10%)</h3>
<p>Lenders like to see that you can handle different kinds of credit. That means <em>revolving</em> accounts like credit cards and <em>installment</em> loans like auto loans, student loans or a mortgage. It's a small factor. Never take out a loan just to improve your mix. The interest will cost far more than the few points it might add.</p>

<h3>5. New credit (10%)</h3>
<p>Each time you apply for credit, the lender usually does a <strong>hard inquiry</strong>. One inquiry typically costs only a few points. FICO counts it for 12 months, and it stays on your report for two years. Several new accounts in a short stretch can look risky, though. There's an exception for shoppers: multiple mortgage, auto or student loan inquiries within a short window are generally counted as one, so comparing rates won't hurt much. Checking your own score is a "soft" inquiry and never counts.</p>

<h2>What's <em>not</em> in your score</h2>
<p>Some things people assume matter don't show up at all. These include your income, savings balance, employer and job title, and age. Using a debit card doesn't count either, and neither does how often you check your own credit. Rent and utility payments usually don't count unless they're reported to the bureaus, though some newer models (including VantageScore 4.0) can use rent data when it's there.</p>

<h2>A quick example</h2>
<p>Maya and Luis both earn $60,000 and both have $5,000 in credit card limits.</p>
<ul>
<li><strong>Maya</strong> usually carries a $2,500 balance (50% utilization) and paid one bill 30+ days late last year.</li>
<li><strong>Luis</strong> pays in full every month and his statements show about $300 (6% utilization).</li>
</ul>
<p>Luis will almost certainly have the stronger score, by a wide margin, even though their income is identical. The two biggest factors, payment history and amounts owed, both favor him. Maya's fix doesn't need a raise. She needs autopay and a plan to bring that balance down.</p>

<h2>Your 5-minute action plan</h2>
<ol>
<li><strong>Pull your reports.</strong> You can get free reports from all three bureaus every week at <a href="https://www.annualcreditreport.com" target="_blank" rel="noopener">AnnualCreditReport.com</a>, the official site. Dispute anything that isn't yours.</li>
<li><strong>Turn on autopay</strong> for at least the minimum on every account.</li>
<li><strong>Find your utilization.</strong> Divide your total balances by your total limits. If it's over 30%, pay down balances or make a payment before your statement date.</li>
<li><strong>Keep your oldest no-fee card open.</strong> Put a small recurring bill on it so the issuer doesn't close it for inactivity.</li>
<li><strong>Space out applications.</strong> When you're rate-shopping for a loan, do it within a couple of weeks.</li>
</ol>

<h2>The bottom line</h2>
<p>About two-thirds of your FICO score comes down to two habits: paying on time and not using much of the credit you have. Get those right and most of the rest takes care of itself with time.</p>

<p class="art-note">Factor weights are FICO's published general guidelines; the exact impact of any action depends on your full credit profile and the scoring model a lender uses. This article is for education only and isn't financial advice.</p>
`},
  "high-yield-savings-vs-money-market-accounts": {
    cat:"banking-credit",
    title:"High-yield savings vs. money market accounts",
    dek:"They pay similar rates and carry the same insurance. The real difference is how you get your money out, and that should decide which one you open.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"High-Yield Savings vs. Money Market Account: Which Is Better?",
    faq:[["Is a money market account the same as a high-yield savings account?", "They're very similar. Both are insured bank deposits with variable rates. Money market accounts often add checks or a debit card and may need a higher minimum balance, while high-yield savings accounts usually have no minimum."], ["Are high-yield savings accounts safe?", "Yes, if the bank is FDIC-insured or the credit union is NCUA-insured. Your deposits are protected up to $250,000 per depositor, per institution, per ownership category."], ["Can you lose money in a money market account?", "Not in a money market account at an insured bank, which is a deposit protected by FDIC or NCUA insurance. A money market fund is different: it's an investment and isn't FDIC-insured, though it's generally low-risk."], ["How much interest will $10,000 earn in a high-yield savings account?", "At about 4% APY, roughly $400 in a year. At the national average savings rate of 0.43%, the same $10,000 would earn about $43."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Both are insured savings accounts that pay far more than a typical big-bank savings account.</li>
<li>A money market account usually adds checks or a debit card. A high-yield savings account usually pays a little more and has lower minimums.</li>
<li>For most emergency funds, a high-yield savings account at an online bank is the simpler choice.</li>
</ul></div>

<p>If your savings sit in the same bank as your checking account, there's a good chance they're earning almost nothing. Both high-yield savings accounts and money market accounts can fix that. They're closer cousins than their names suggest, so the choice comes down to a few practical details.</p>

<h2>What they have in common</h2>
<ul>
<li><strong>They're both bank deposits.</strong> At an FDIC-insured bank or NCUA-insured credit union, each is protected up to $250,000 per depositor, per institution, per ownership category.</li>
<li><strong>Their rates are variable.</strong> The rate can rise or fall at any time, usually following the Federal Reserve.</li>
<li><strong>They pay far more than average.</strong> In January 2027, the best high-yield savings accounts pay roughly 4.25% to 4.6% APY, while the <a href="https://www.fdic.gov/national-rates-and-rate-caps" target="_blank" rel="noopener">FDIC's national average</a> for savings is 0.43%. On $10,000, that's more than $425 a year versus about $43.</li>
</ul>

<h2>Where they differ</h2>
<table class="weights">
<thead><tr><th></th><th>High-yield savings</th><th>Money market account</th></tr></thead>
<tbody>
<tr><td>Typical top rates (Jan 2027)</td><td>~4.25% to 4.6% APY</td><td>~4.0% to 4.25% APY</td></tr>
<tr><td>Checks or debit card</td><td>Rarely</td><td>Often</td></tr>
<tr><td>Minimum balance</td><td>Often $0</td><td>Often $1,000 or more for the best rate</td></tr>
<tr><td>Rate tiers by balance</td><td>Sometimes</td><td>Common</td></tr>
<tr><td>Where you find the best ones</td><td>Online banks</td><td>Online banks and credit unions</td></tr>
</tbody></table>
<p>The big practical difference is access. With most high-yield savings accounts, you move money to checking first and then spend it, which usually takes one to two business days. A money market account often lets you write a check or use a debit card straight from the account.</p>

<div class="callout"><strong>Don't mix these up:</strong> A money market <em>account</em> is a bank deposit and is FDIC- or NCUA-insured. A money market <em>fund</em> is an investment you buy through a brokerage. It's generally low-risk, but it isn't FDIC-insured. Both are useful; they're just not the same thing.</div>

<h2>Which one should you choose?</h2>
<h3>Choose a high-yield savings account if…</h3>
<ul>
<li>You're building an emergency fund or saving for a goal like a car or a trip.</li>
<li>You want no minimum balance and no monthly fee.</li>
<li>A one- or two-day wait to reach your money is fine, or even helpful because it keeps you from dipping in.</li>
</ul>
<h3>Choose a money market account if…</h3>
<ul>
<li>You keep a larger balance and want to pay some big bills straight from savings, like a property tax bill or a contractor.</li>
<li>You can meet the minimum to earn the top rate.</li>
<li>You like having a checkbook for that money without parking it in a low-paying checking account.</li>
</ul>

<h2>What to check before you open either one</h2>
<ol>
<li><strong>The real APY and its conditions.</strong> Some top rates are promotional, last only a few months or apply only up to a set balance. Read the fine print.</li>
<li><strong>Fees and minimums.</strong> A $10 monthly fee can wipe out the interest on a small balance.</li>
<li><strong>Insurance.</strong> Confirm the bank is FDIC-insured or the credit union is NCUA-insured. Some apps hold your money at partner banks, so check which one.</li>
<li><strong>Withdrawal limits.</strong> The federal six-per-month limit was removed in 2020, but some banks still cap transfers or charge for extras.</li>
<li><strong>Transfer speed.</strong> Find out how long it takes to move money to your checking account.</li>
</ol>

<h2>A simple setup that works for most people</h2>
<p>Keep about one month of spending in checking. Put your emergency fund in a high-yield savings account at a separate online bank, so it isn't sitting one tap away. Then set up an automatic transfer on payday. If you later build a large cash cushion and want check-writing, a money market account can hold part of it.</p>

<h2>The bottom line</h2>
<p>The difference between these two accounts is small. The difference between either one and a 0.4% savings account is huge. Pick the one that fits how you'll use the money, and then automate your deposits.</p>

<p class="art-note">Rates quoted are approximate ranges for top accounts as of January 1, 2027, and change often. Always confirm the current APY and terms with the bank. This article is for education only and isn't financial advice.</p>
`},
  "balance-transfer-cards-when-theyre-worth-it": {
    cat:"banking-credit",
    title:"Balance transfer cards: when they're worth it",
    dek:"A 0% balance transfer can save you more than a thousand dollars in interest, or cost you a fee for nothing. Here's how to tell which one you're about to get.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Is a Balance Transfer Worth It? When 0% APR Cards Save You Money",
    faq:[["Does a balance transfer hurt your credit score?", "It can dip a few points at first because of the hard inquiry and new account. Over time it often helps, because your total available credit rises and your utilization falls as you pay the balance down."], ["How much is a balance transfer fee?", "Usually 3% to 5% of the amount you move. Transferring $6,000 with a 5% fee costs $300, which is added to your new balance."], ["What happens when the 0% balance transfer period ends?", "Any balance left starts charging the card's regular APR, which is often in the 20s. Divide your transferred balance by the number of 0% months to find the payment that clears it in time."], ["Can I transfer a balance between cards from the same bank?", "Usually not. Most issuers don't allow balance transfers between their own cards, so you'll typically need a card from a different bank."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A balance transfer moves debt from a high-interest card to a new card with 0% APR for a set time, usually for a 3% to 5% fee.</li>
<li>It pays off when you can clear most or all of the balance before the 0% period ends.</li>
<li>It backfires if you keep adding new debt or miss a payment.</li>
</ul></div>

<p>Credit card interest is brutal. Most regular card APRs today run from the high teens to the high twenties. A balance transfer card hits pause on that interest so more of every payment goes toward what you actually owe. Used well, it's one of the best debt tools there is. Used carelessly, it just moves the problem around.</p>

<h2>How a balance transfer works</h2>
<ol>
<li>You apply for a card with a 0% intro APR on balance transfers. Today the longest offers run up to about 21 months.</li>
<li>Once you're approved, you ask the new card to pay off your old card's balance, usually up to your new credit limit.</li>
<li>The new card adds a <strong>balance transfer fee</strong>, typically 3% to 5% of the amount moved.</li>
<li>You pay 0% interest on that balance until the intro period ends. After that, the card's regular APR applies to whatever is left.</li>
</ol>

<h2>The math: when it's worth it</h2>
<p>Say you owe <strong>$6,000 at 24% APR</strong> and can pay <strong>$300 a month</strong>.</p>
<ul>
<li><strong>Stay put:</strong> It takes about 26 months to pay off, and you pay roughly <strong>$1,740 in interest</strong>.</li>
<li><strong>Transfer to a 21-month 0% card with a 5% fee:</strong> The fee is $300, so you owe $6,300. At $300 a month, it's gone in exactly 21 months. Your total cost is <strong>$300</strong>.</li>
</ul>
<p>That's about <strong>$1,440 saved</strong>, and you're debt-free five months sooner. With a 3% fee the savings are even bigger.</p>

<div class="callout"><strong>Quick test:</strong> Divide your balance (plus the fee) by the number of 0% months. If you can comfortably pay that amount every month, a transfer is very likely worth it. If you can only pay half of it, you'll still save, but have a plan for what's left when the regular APR kicks in.</div>

<h2>When it's <em>not</em> worth it</h2>
<ul>
<li><strong>The balance is small.</strong> If you can pay off $800 in two or three months anyway, the fee may cost more than the interest you'd save.</li>
<li><strong>You'll keep using the old card.</strong> If the old card fills right back up, you end up with two balances instead of one.</li>
<li><strong>Your credit isn't strong enough.</strong> The best offers usually need good to excellent credit, roughly 670 or higher. A smaller credit limit may only cover part of your debt.</li>
<li><strong>The real problem is overspending.</strong> A transfer buys time. It doesn't fix a budget that runs short every month.</li>
</ul>

<h2>The fine print that trips people up</h2>
<ul>
<li><strong>Transfer deadlines.</strong> Many cards only give the 0% rate on transfers made within a set window after opening, often 60 to 120 days.</li>
<li><strong>Same-bank rule.</strong> You usually can't move a balance between two cards from the same issuer.</li>
<li><strong>New purchases.</strong> Some cards give 0% on transfers but not on purchases. New spending could start charging interest right away. Keep the card for the transfer only.</li>
<li><strong>Late payments.</strong> On many cards, one late payment can end the 0% rate early. Set up autopay for at least the minimum.</li>
<li><strong>Minimums aren't a plan.</strong> The required minimum payment is usually far too small to clear the balance in time. Set your own payment using the quick test above.</li>
</ul>

<h2>What happens to your credit score?</h2>
<p>Applying adds a hard inquiry and a new account, which may dip your score a few points at first. Over time, a transfer often <em>helps</em>. Your total available credit goes up, and as you pay the balance down, your utilization falls. Utilization is one of the biggest factors in your score. Keep the old card open, with a zero balance, so you don't lose that available credit.</p>

<h2>A step-by-step game plan</h2>
<ol>
<li>Add up the balances and APRs on every card.</li>
<li>Compare the 0% period length, the transfer fee and the regular APR after the intro period.</li>
<li>Do the quick test to work out your monthly payment.</li>
<li>Apply, then complete the transfer before the deadline.</li>
<li>Set up autopay for your planned payment, not just the minimum.</li>
<li>Put the old card somewhere out of reach, but keep it open.</li>
<li>Put a reminder in your calendar a few months before the 0% period ends.</li>
</ol>

<h2>The bottom line</h2>
<p>A balance transfer is worth it when three things are true: the interest you'll avoid is much bigger than the fee, you can pay off most of the balance before the 0% window closes, and you've stopped adding new debt. If all three are true, it's one of the fastest ways out of credit card debt.</p>

<p class="art-note">Card terms such as intro periods, fees and APRs vary and change often. Check the current offer details before applying. Example figures are rounded estimates. This article is for education only and isn't financial advice.</p>
`},
  "debt-snowball-vs-avalanche-which-wins": {
    cat:"banking-credit",
    title:"Debt snowball vs. avalanche: which wins?",
    dek:"One method saves the most money on paper. The other gets more people to the finish line. Here's how to choose, with real numbers.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Debt Snowball vs. Avalanche: Which Pays Off Debt Faster?",
    faq:[["Which is better, the debt snowball or the debt avalanche?", "The avalanche (highest interest rate first) saves the most money. The snowball (smallest balance first) gives quicker wins that keep many people motivated. The best one is the method you'll stick with."], ["How much more does the debt snowball cost?", "Often less than people expect. In our example with three debts and $625 a month, the snowball cost about $55 more in interest than the avalanche, but cleared the first debt 11 months sooner."], ["Should I use the snowball method on student loans and a mortgage?", "Most people leave a low-rate mortgage out and focus on consumer debts like credit cards, personal loans and car loans. Federal student loans may have repayment options worth checking before paying them off early."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Snowball:</strong> Pay off the smallest balance first. You get quick wins that keep you motivated.</li>
<li><strong>Avalanche:</strong> Pay off the highest interest rate first. It costs you the least in interest.</li>
<li>The money difference is often smaller than people expect. The best method is the one you'll keep doing.</li>
</ul></div>

<p>When you have several debts, it's hard to know where to send extra money. Both of these methods start the same way. You pay the minimum on everything, then put every extra dollar toward one target debt. When that debt is gone, its payment "rolls over" to the next one. The only difference is the order of the targets.</p>

<h2>The debt snowball</h2>
<p>List your debts from <strong>smallest balance to largest</strong>, no matter the interest rate. Attack the smallest one first.</p>
<p><strong>Why it works:</strong> You wipe out a whole debt fast, often within months. That means one less bill, one less due date and real proof that the plan is working. That momentum matters. Research on real borrowers suggests that fully clearing individual balances helps people stick with paying off debt.</p>

<h2>The debt avalanche</h2>
<p>List your debts from <strong>highest interest rate to lowest</strong>, no matter the balance. Attack the most expensive one first.</p>
<p><strong>Why it works:</strong> The highest rate is the debt that grows fastest, so knocking it out first means you pay the least total interest. It's the mathematically best order.</p>

<h2>Let's run the numbers</h2>
<p>Here's one example with three debts and a total budget of <strong>$625 a month</strong> (the minimums plus $300 extra):</p>
<table class="weights">
<thead><tr><th>Debt</th><th>Balance</th><th>APR</th><th>Minimum</th></tr></thead>
<tbody>
<tr><td>Store card</td><td>$800</td><td>20%</td><td>$25</td></tr>
<tr><td>Credit card</td><td>$4,500</td><td>26%</td><td>$90</td></tr>
<tr><td>Car loan</td><td>$7,000</td><td>7%</td><td>$210</td></tr>
</tbody></table>
<table class="weights">
<thead><tr><th></th><th>Snowball</th><th>Avalanche</th></tr></thead>
<tbody>
<tr><td>First debt paid off</td><td>Store card, month 3</td><td>Credit card, month 14</td></tr>
<tr><td>Debt-free in</td><td>23 months</td><td>23 months</td></tr>
<tr><td>Total interest paid</td><td>About $1,575</td><td>About $1,520</td></tr>
</tbody></table>
<p>The avalanche saves about <strong>$55</strong> here. The snowball gets you your first win <strong>11 months sooner</strong>. That's the real trade-off. The gap grows when your debts have very different rates and big balances, and shrinks when the rates are close.</p>
<p class="art-note" style="margin-top:0;border:0;padding:0">Example assumes fixed minimum payments and no new charges; figures are rounded.</p>

<h2>How to choose</h2>
<h3>Pick the snowball if…</h3>
<ul>
<li>You've tried to pay off debt before and lost steam.</li>
<li>You have a few small balances you could clear quickly.</li>
<li>Juggling lots of bills stresses you out and you want fewer of them fast.</li>
</ul>
<h3>Pick the avalanche if…</h3>
<ul>
<li>You're motivated by numbers and can stay on track without quick wins.</li>
<li>One debt has a much higher rate than the rest, like a 29% card next to a 6% student loan.</li>
<li>Your balances are large, so the interest savings could be big.</li>
</ul>
<div class="callout"><strong>Hybrid option:</strong> Knock out one or two tiny balances first for momentum, then switch to the avalanche for the rest. There's no rule against mixing them.</div>

<h2>Make either method work better</h2>
<ol>
<li><strong>Stop adding new debt.</strong> Neither method works if the balances keep growing. Use cash or debit while you pay down.</li>
<li><strong>Keep a small emergency fund.</strong> Even $1,000 keeps a surprise car repair from landing back on a card.</li>
<li><strong>Automate the minimums.</strong> Then make the extra payment by hand each payday so you see your progress.</li>
<li><strong>Lower the rates where you can.</strong> A 0% balance transfer or a lower-rate consolidation loan can speed up either plan.</li>
<li><strong>Roll over every freed-up dollar.</strong> When a debt is paid off, its whole payment goes to the next target. Don't let it disappear into spending.</li>
<li><strong>Track it visually.</strong> A simple chart on the fridge or a spreadsheet you cross off works surprisingly well.</li>
</ol>

<h2>The bottom line</h2>
<p>The avalanche wins on paper and the snowball often wins in real life. If you're sure you'll stick with it, choose the avalanche. If motivation has been the problem, choose the snowball and don't feel bad about the small extra cost. Getting to zero is what counts.</p>

<p class="art-note">This article is for education only and isn't financial advice. If you're struggling to make minimum payments, a nonprofit credit counselor (look for NFCC members) can help you review your options.</p>
`},
  "how-to-build-credit-with-no-credit-history": {
    cat:"banking-credit",
    title:"How to build credit with no credit history",
    dek:"No credit history means lenders can't score you yet. You can't skip that step, but you can get through it in months, not years.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Build Credit From Nothing: 5 Ways to Start With No History",
    faq:[["How can I build credit without a credit card?", "Try a credit-builder loan from a credit union or bank, ask to be added as an authorized user on a family member's card, or report rent and utility payments to the credit bureaus. Each of these can add on-time payments to your credit report without a card of your own."], ["How long does it take to build credit from nothing?", "Most people can get a FICO score after about six months of having an account reported to the credit bureaus. A solid score can follow within 6 to 12 months of on-time payments and low balances."], ["What is the easiest credit card to get with no credit?", "A secured credit card is usually the easiest. You put down a refundable deposit, often $200 to $500, which becomes your limit. Student cards and some starter cards are also designed for people with no history."], ["Do you need to carry a balance to build credit?", "No. That's a myth. Paying your full statement balance every month builds credit just as well and means you pay no interest."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>With no credit history, many scoring models can't produce a score for you at all. You're "credit invisible," not bad at credit.</li>
<li>The fastest ways to start are a secured credit card, a credit-builder loan or becoming an authorized user.</li>
<li>Pay on time and keep balances low, and a solid score can follow within about 6 to 12 months.</li>
</ul></div>

<p>It's the classic catch-22: you need credit to get credit. Students, new arrivals to the U.S. and people who've always paid cash run into it all the time. The good news is that there are products built for exactly this situation, and they work.</p>

<h2>Why you don't have a score yet</h2>
<p>A credit score is a summary of your credit report. If your report is empty or too thin, there's nothing to summarize. Classic FICO models generally need at least one account that's been open for about six months and has been reported in the last six months. VantageScore can often score you sooner. Either way, the first step is the same: get an account reporting to the credit bureaus.</p>

<h2>Five ways to start</h2>

<h3>1. A secured credit card</h3>
<p>You put down a refundable deposit, often $200 to $500, and that usually becomes your credit limit. Otherwise it works like any credit card, and your payments are reported to the bureaus. Many issuers review your account after several months of on-time payments and may "graduate" you to a regular card and return your deposit.</p>
<p><strong>Look for:</strong> no annual fee, reporting to all three bureaus (Equifax, Experian and TransUnion) and a clear path to an upgrade.</p>

<h3>2. A credit-builder loan</h3>
<p>These are offered by many credit unions, community banks and some apps. The lender holds the loan amount in a savings account while you make fixed monthly payments. When you're done, you get the money back, minus any interest and fees. You build payment history <em>and</em> savings at the same time. It also adds an installment loan to your credit mix.</p>

<h3>3. Become an authorized user</h3>
<p>A family member or partner with good credit habits adds you to their credit card. If that issuer reports authorized users, the card's history can show up on your report. Only do this with someone who pays on time and keeps a low balance, because their mistakes can show up on your report too. You don't even need to use the card.</p>

<h3>4. A starter or student card</h3>
<p>Some unsecured cards are designed for people with limited history, especially students. They usually come with low limits. Approval isn't guaranteed, so check for "pre-qualification" tools, which use a soft inquiry that won't affect your credit.</p>

<h3>5. Get credit for bills you already pay</h3>
<p>Rent-reporting services and some bank-data tools can add rent, utilities or phone payments to your credit file. They don't count in every scoring model, but newer ones, including VantageScore 4.0, can use rent data when it's reported.</p>

<h2>How to build credit without a credit card</h2>
<p>You don't need a card of your own to start. These options add on-time payments to your credit report without one:</p>
<ul>
<li><strong>A credit-builder loan.</strong> Your payments are reported to the bureaus, and you get the money back at the end. It's the most direct no-card option.</li>
<li><strong>Authorized user status.</strong> The card belongs to someone else, and you don't have to use it. If the issuer reports authorized users, the account's history can appear on your report.</li>
<li><strong>Rent reporting.</strong> Some landlords and rent-reporting services send your on-time rent payments to one or more bureaus. Ask your landlord first, and check for fees.</li>
<li><strong>Experian Boost.</strong> This free Experian tool can add on-time utility, phone and streaming payments from your bank account to your Experian report. It only helps scores that use Experian data.</li>
<li><strong>An installment loan you already need.</strong> A student loan or car loan paid on time also builds history. Don't borrow just to build credit, though. A credit-builder loan does that job for far less.</li>
</ul>
<p>One trade-off: a card is often the fastest way to show you can manage revolving credit, which is a big part of most scores. If you're avoiding cards because you worry about debt, a secured card with autopay set to the full balance carries very little risk.</p>

<div class="callout"><strong>Avoid:</strong> Anyone who promises to "create a new credit identity" or sells you a "CPN" instead of your Social Security number. That's fraud, and you could be the one held responsible. Also be wary of paying big fees for "credit repair" when you don't have any credit yet.</div>

<h2>Use your first account the right way</h2>
<ol>
<li><strong>Make a small purchase each month,</strong> like a streaming subscription or a tank of gas.</li>
<li><strong>Pay the full statement balance</strong> by the due date. You never need to carry a balance or pay interest to build credit. That's a myth.</li>
<li><strong>Keep your balance low.</strong> On a $300 limit, try to keep the reported balance under about $30 to $90.</li>
<li><strong>Turn on autopay</strong> so you never miss a payment. Payment history is the biggest part of your score.</li>
<li><strong>Don't apply for lots of cards at once.</strong> One or two accounts are enough to start.</li>
</ol>

<h2>A realistic timeline</h2>
<ul>
<li><strong>Month 0:</strong> Open a secured card or credit-builder loan. Ask a family member about adding you as an authorized user.</li>
<li><strong>Months 1 to 6:</strong> Small charges, paid in full and on time, every month.</li>
<li><strong>Around 6 months:</strong> Most scoring models can now give you a score. Check it for free through your bank or card app.</li>
<li><strong>Months 6 to 12:</strong> Ask about graduating your secured card. If you want a second account, consider one regular no-fee card.</li>
<li><strong>Beyond:</strong> Keep your oldest account open and let time work for you.</li>
</ul>

<h2>Check your progress</h2>
<p>You can pull your credit reports from all three bureaus for free every week at <a href="https://www.annualcreditreport.com" target="_blank" rel="noopener">AnnualCreditReport.com</a>. Make sure your new accounts appear and that the information is correct.</p>

<h2>The bottom line</h2>
<p>Starting from zero isn't a bad credit score. It's a blank page. Open one or two starter accounts, use them lightly and pay on time, every time. In a year you can have a credit history that opens the door to better cards, loans and apartments.</p>

<p class="art-note">Product terms vary by lender. Confirm that any account you open reports to the credit bureaus. This article is for education only and isn't financial advice.</p>
`},
  "overdraft-fees-how-to-avoid-them-for-good": {
    cat:"banking-credit",
    title:"Overdraft fees: how to avoid them for good",
    dek:"An overdraft fee can turn a $5 coffee into a $30 mistake. A few settings and habits can make sure it never happens to you again.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"How to Avoid Overdraft Fees: 6 Steps That Work",
    faq:[["Can I turn off overdraft protection?", "You can opt out of overdraft coverage for debit card and ATM transactions, and your bank can't charge an overdraft fee on those unless you opted in. Those purchases will simply be declined instead."], ["Will my bank refund an overdraft fee?", "Often, if it's a first-time or rare overdraft. Call, explain what happened and politely ask for a courtesy refund. Long-time customers in good standing usually have the best luck."], ["How much is an overdraft fee?", "Bankrate's most recent survey put the average at about $27, and many large banks still charge around $35. Some banks have dropped overdraft fees entirely."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>An overdraft happens when you spend more than is in your checking account and the bank covers it for a fee, often around $25 to $35.</li>
<li>You can opt out of overdraft coverage for debit card and ATM transactions. Then they're simply declined, with no fee.</li>
<li>Low-balance alerts, a small cushion and a bank with no overdraft fees take care of the rest.</li>
</ul></div>

<p>Overdraft fees are among the most frustrating costs in banking because they hit when money is already tight. Banks still collect billions of dollars from them every year. The good news is that they're almost entirely avoidable once you know how they work.</p>

<h2>How overdrafts work</h2>
<p>If a payment comes through and your balance can't cover it, your bank has two choices:</p>
<ul>
<li><strong>Pay it anyway</strong> and charge you an <strong>overdraft fee</strong>. Your balance goes negative.</li>
<li><strong>Reject it</strong> and possibly charge a <strong>non-sufficient funds (NSF) fee</strong>, which many banks have dropped.</li>
</ul>
<p>Bankrate's most recent survey put the average overdraft fee at about $27, and many large banks still charge around $35. Some charge it more than once a day, and some add an extra fee if you stay negative for several days. A few small purchases on a bad day can add up to $100 or more in fees.</p>

<h2>Step 1: Check your overdraft settings</h2>
<p>Under federal rules, a bank can't charge you an overdraft fee on <strong>ATM withdrawals or one-time debit card purchases</strong> unless you've opted in to overdraft coverage. Many people opted in without realizing it when they opened their account.</p>
<p>Log in to your bank app or call the bank and ask: <em>"Am I opted in to overdraft coverage for debit card and ATM transactions?"</em> If you are, opt out. A card swipe without enough money will just be declined, which is mildly embarrassing but free.</p>
<div class="callout"><strong>Note:</strong> Opting out covers debit card and ATM transactions. Checks, automatic bill payments and other recurring charges can still overdraw your account, so the next steps matter too.</div>

<h2>Step 2: Turn on low-balance alerts</h2>
<p>Almost every bank app can send a text or push alert when your balance drops below an amount you choose. Set it to something like $100 or $200, enough warning to move money or hold off on spending.</p>

<h2>Step 3: Link a backup account</h2>
<p>Many banks offer <strong>overdraft protection transfers</strong>. If checking runs short, the bank pulls money from your linked savings account. The transfer fee, if any, is usually much smaller than an overdraft fee, and at many banks it's free. Ask how yours works.</p>

<h2>Step 4: Keep a buffer</h2>
<p>Treat a small amount, say $100 to $200, as "zero." Don't count it as spending money. That buffer absorbs the timing surprises: a subscription that renews early or a payment that clears before your paycheck lands.</p>

<h2>Step 5: Line up your bill dates with payday</h2>
<p>Many overdrafts come from timing, not overspending. Most companies will let you change a due date. Move your big bills to just after payday so the money is there when they're paid.</p>

<h2>Step 6: Consider a bank that doesn't charge overdraft fees</h2>
<p>A number of banks, including several large ones and many online banks, have dropped overdraft fees entirely. Others give you a grace period or a small "cushion" before any fee applies. If your bank still charges $35 per overdraft, switching may be the simplest fix of all.</p>

<h2>Already got hit? Ask for a refund</h2>
<p>If it's a first-time or rare overdraft, call your bank and politely ask them to waive the fee. Banks often refund one, especially for long-time customers. It takes five minutes and frequently works.</p>

<h2>Watch out for the "cheap" fixes</h2>
<p>Paycheck advance apps and payday loans can look like an easy way out of an overdraft. Some charge "tips" or express fees that work out to very high costs for a short loan. Use them rarely, if ever. A small emergency fund is the real long-term fix.</p>

<h2>Your 10-minute checklist</h2>
<ol>
<li>Opt out of debit and ATM overdraft coverage.</li>
<li>Set a low-balance alert.</li>
<li>Link your savings account for overdraft protection transfers.</li>
<li>Pick your buffer amount and treat it as zero.</li>
<li>Move bill due dates to right after payday.</li>
<li>Compare your bank's fees with no-overdraft-fee banks.</li>
</ol>

<h2>The bottom line</h2>
<p>Overdraft fees aren't a cost of having a bank account. They're a setting you can usually turn off, plus a couple of habits that keep the rest away. Spend 10 minutes on it today and you may never pay one again.</p>

<p class="art-note">Overdraft policies vary by bank and change often. Check your account agreement for current terms. This article is for education only and isn't financial advice.</p>
`},
  "what-is-fire-lean-fat-and-coast-explained": {
    cat:"financial-freedom",
    title:"What is FIRE? Lean, Fat and Coast explained",
    dek:"FIRE stands for Financial Independence, Retire Early. It isn't one plan but a family of them. Here's how each version works and who it fits.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"What Is FIRE? Lean, Fat, Coast and Barista FIRE Explained",
    faq:[["How much money do you need for FIRE?", "A common target is 25 times your yearly spending, based on the 4% rule. If you spend $40,000 a year, that's about $1 million. Early retirees often use 28 to 30 times for extra safety."], ["What is Coast FIRE?", "It's having enough invested that, without adding another dollar, growth should carry you to your full retirement number by a traditional retirement age. You still work to cover today's bills."], ["What is Barista FIRE?", "Your investments cover part of your living costs and part-time or flexible work covers the rest, often a job that also provides health insurance."], ["How do early retirees get health insurance?", "Most use the ACA marketplace before Medicare starts at 65. Premiums depend on income, so budgeting for health care is a key part of any early retirement plan."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>FIRE means saving and investing aggressively until your investments can cover your living costs, so work becomes optional.</li>
<li>The most common target is about <strong>25 times your yearly spending</strong>.</li>
<li>Lean, Fat, Coast and Barista FIRE are different trade-offs between how much you spend and how soon you're free.</li>
</ul></div>

<p>The FIRE movement started with a simple idea that sounds radical: if you save a big share of your income and invest it, you can reach the point where your investments pay your bills decades before traditional retirement age. Some people use that freedom to stop working completely. Many more use it to work on their own terms.</p>

<h2>The core math</h2>
<p>Most FIRE plans are built on the "4% rule," a rule of thumb from retirement research. It suggests that a diversified portfolio can support yearly withdrawals of about 4% of its starting value, adjusted for inflation, for around 30 years. Flip that around and you get the classic target:</p>
<div class="callout"><strong>FI number = your yearly spending × 25</strong><br>Spend $40,000 a year? Your target is about $1,000,000. Spend $30,000? About $750,000.</div>
<p>That's why FIRE is as much about spending as earning. Every dollar you cut from your yearly costs lowers your target by $25 <em>and</em> frees up another dollar to invest.</p>

<h2>The four main flavors</h2>

<h3>Lean FIRE</h3>
<p><strong>What it is:</strong> Reaching independence on a minimalist budget, often well under the typical household's spending.</p>
<p><strong>Pros:</strong> A smaller target means you can get there fastest.</p>
<p><strong>Cons:</strong> Thin margin for surprises like medical bills, a new roof or inflation. Lean FIRE works best for people who genuinely enjoy a simple life, not for those white-knuckling it.</p>

<h3>Fat FIRE</h3>
<p><strong>What it is:</strong> Independence with a comfortable or generous budget, often $100,000 a year or more.</p>
<p><strong>Pros:</strong> Plenty of cushion, and room for travel, hobbies and helping family.</p>
<p><strong>Cons:</strong> A target of $2.5 million or more usually takes a high income, a long runway or both.</p>

<h3>Coast FIRE</h3>
<p><strong>What it is:</strong> You've saved enough that, <em>without adding another dollar</em>, your investments should grow to your full retirement number by a traditional retirement age. You still work to pay today's bills, but you no longer need to save for retirement.</p>
<p><strong>Example:</strong> If you want $1 million (in today's dollars) at 65 and expect about 5% growth after inflation, you'd need roughly $181,000 invested at age 30 to "coast" there.</p>
<p><strong>Pros:</strong> Huge pressure relief. You can take a lower-paying job you love, work part-time or take a career break.</p>

<h3>Barista FIRE</h3>
<p><strong>What it is:</strong> Your investments cover part of your costs, and part-time or flexible work covers the rest. The name comes from the idea of a part-time job that also offers health insurance.</p>
<p><strong>Pros:</strong> You leave full-time work years earlier than with full FIRE, and the work you keep can add structure and social connection.</p>

<table class="weights">
<thead><tr><th>Version</th><th>Yearly spending</th><th>Target (×25)</th><th>Still working?</th></tr></thead>
<tbody>
<tr><td>Lean</td><td>$35,000</td><td>$875,000</td><td>Optional</td></tr>
<tr><td>Classic</td><td>$60,000</td><td>$1.5 million</td><td>Optional</td></tr>
<tr><td>Fat</td><td>$120,000</td><td>$3 million</td><td>Optional</td></tr>
<tr><td>Coast</td><td>Any</td><td>Enough to grow into it</td><td>Yes, but no need to save</td></tr>
<tr><td>Barista</td><td>Any</td><td>Partial</td><td>Part-time</td></tr>
</tbody></table>

<h2>What makes FIRE work</h2>
<ol>
<li><strong>A high savings rate.</strong> This is the single biggest lever. Someone saving 50% of their take-home pay can reach independence in roughly 17 years, compared with about 37 years at a 20% savings rate (assuming 5% growth after inflation).</li>
<li><strong>Low-cost, diversified investing.</strong> Most FIRE followers use broad index funds with tiny fees.</li>
<li><strong>Using tax-advantaged accounts.</strong> 401(k)s, IRAs and HSAs cut your tax bill while you build wealth.</li>
<li><strong>Growing your income.</strong> Raises, job changes and side income speed things up more than extreme frugality alone.</li>
</ol>

<h2>The challenges nobody should skip</h2>
<ul>
<li><strong>Health insurance before 65.</strong> Without an employer plan, you'll likely use the ACA marketplace. Budget for it carefully.</li>
<li><strong>Getting to your retirement money early.</strong> Withdrawals from 401(k)s and IRAs before 59½ usually come with a 10% penalty, though there are legal workarounds, such as withdrawing Roth contributions (not earnings) or using certain IRS-approved payment plans. Early retirees often keep a taxable brokerage account as a "bridge."</li>
<li><strong>Longer time horizons.</strong> A 40- or 50-year retirement is longer than the 30 years the 4% rule was built for. Many early retirees plan with a lower withdrawal rate, around 3.25% to 3.5%, or stay flexible with their spending.</li>
<li><strong>The human side.</strong> Some people find that the hardest part of early retirement is purpose, not money. Plan what you're retiring <em>to</em>.</li>
</ul>

<h2>How to start, even if early retirement isn't your goal</h2>
<ol>
<li>Track your spending for one month to find your real yearly number.</li>
<li>Multiply by 25 to see your rough FI number.</li>
<li>Calculate your savings rate: what you save and invest divided by your take-home pay.</li>
<li>Raise it by a few points, and then automate it.</li>
</ol>

<h2>The bottom line</h2>
<p>You don't have to retire at 40 to benefit from FIRE thinking. Knowing your number, spending on purpose and investing the gap gives you options, whether that's retiring early, switching careers or simply sleeping better.</p>

<p class="art-note">Examples are simplified and assume steady returns. Real markets go up and down, and your situation may differ. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't financial advice.</p>
`},
  "the-4-rule-in-plain-english": {
    cat:"financial-freedom",
    title:"The 4% rule in plain English",
    dek:"It's the most famous number in retirement planning, and the most misunderstood. Here's what the 4% rule actually says, where it came from and how experts see it today.",
    metaDesc:"What is the 4% rule? Here's what retirement planning's most famous number actually says, where it came from and how experts see it today, in plain English.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is the 4% Rule for Retirement? Explained in Plain English",
    faq:[["How does the 4% rule work?", "Withdraw 4% of your savings in your first year of retirement, then take the same dollar amount each year after, adjusted for inflation. Historically, that lasted at least 30 years in nearly every period studied."], ["Is the 4% rule still valid in 2027?", "It's still a reasonable starting point. Morningstar's estimate for 2027 retirees is 4.1%, up from 3.9% a year earlier, while the rule's creator, Bill Bengen, now suggests 4.7% for a more diversified portfolio."], ["How much do I need to retire using the 4% rule?", "Multiply the yearly spending your portfolio must cover by 25. To withdraw $50,000 a year, you'd need about $1.25 million."], ["Does the 4% rule work for early retirement?", "It was built for 30-year retirements. If you retire in your 40s, many planners suggest a lower rate of about 3.25% to 3.5%, or staying flexible with spending."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The 4% rule says you can withdraw about 4% of your savings in your first year of retirement, raise that dollar amount with inflation each year, and very likely not run out of money for 30 years.</li>
<li>Its creator, Bill Bengen, now puts the number at 4.7%. Morningstar's estimate for 2027 retirees is 4.1%.</li>
<li>Treat it as a starting point for planning, not a guarantee.</li>
</ul></div>

<p>"How much can I spend in retirement without running out of money?" It's one of the hardest questions in personal finance. The 4% rule is the most popular short answer. To use it well, you need to know what's behind it.</p>

<h2>Where the 4% rule came from</h2>
<p>In 1994, financial planner William Bengen studied historical U.S. stock and bond returns going back decades. He asked a simple question: what's the highest starting withdrawal rate that would have survived <em>every</em> 30-year retirement in history, including the worst ones, like retiring just before the high inflation of the late 1960s and 1970s?</p>
<p>His answer was about 4%. A few years later, the well-known "Trinity study" reached similar conclusions. The rule stuck.</p>

<h2>How it actually works</h2>
<p>People often get this part wrong. The rule <strong>isn't</strong> "withdraw 4% of whatever your balance is each year." It works like this:</p>
<ol>
<li>In <strong>year one</strong>, withdraw 4% of your starting portfolio.</li>
<li>In <strong>each later year</strong>, take the same <em>dollar amount</em> as the year before, adjusted for inflation, no matter what the market did.</li>
</ol>
<div class="callout"><strong>Example:</strong> You retire with $1,000,000. In year one you withdraw $40,000. If inflation runs 3% that year, year two's withdrawal is $41,200. Year three adjusts again from there.</div>

<h2>Flip it around to find your target</h2>
<p>If 4% of your savings is what you can spend, then you need about <strong>25 times</strong> your yearly spending to retire. Planning to spend $50,000 a year from your portfolio? Your target is about $1.25 million. That's where the popular "×25" rule comes from.</p>

<h2>So is it 4%, 4.7% or 4.1%?</h2>
<p>The rule has been revisited many times, and today's experts land on slightly different numbers:</p>
<table class="weights">
<thead><tr><th>Source</th><th>Starting rate</th><th>Why it differs</th></tr></thead>
<tbody>
<tr><td>Original rule (1994)</td><td class="pct">4.0%</td><td>Historical worst case, simple stock and bond mix</td></tr>
<tr><td>Bill Bengen (2025 update)</td><td class="pct">4.7%</td><td>Adds more asset classes for broader diversification</td></tr>
<tr><td>Morningstar (2027 retirees)</td><td class="pct">4.1%</td><td>Forward-looking estimates of returns and inflation, 90% success rate</td></tr>
</tbody></table>
<p>These numbers aren't really in conflict. They answer slightly different questions. Bengen's figure comes from history with a more diversified portfolio. Morningstar's comes from projecting future returns, and it rose from 3.9% for 2026 retirees. Both say you'll probably be safe starting somewhere around 4%.</p>

<h2>What the rule doesn't account for</h2>
<ul>
<li><strong>Retirements longer than 30 years.</strong> If you retire at 45, your money may need to last 45 years or more. Early retirees often plan around 3.25% to 3.5%.</li>
<li><strong>Taxes and fees.</strong> The 4% is a pre-tax withdrawal. High investment fees reduce what you can safely take.</li>
<li><strong>Your actual portfolio.</strong> The research assumes a diversified mix of stocks and bonds. A portfolio that's all cash or all one stock behaves very differently.</li>
<li><strong>Other income.</strong> Social Security, pensions or part-time work reduce how much you need from your portfolio.</li>
<li><strong>Your flexibility.</strong> The rule assumes you never cut spending, even in a crash. Real people usually do adjust.</li>
</ul>

<h2>The case for being flexible</h2>
<p>The fixed-dollar approach is deliberately cautious. It was designed to survive the worst periods in history. In most periods, retirees following it ended up with more money than they started with. Bengen himself has noted that the average safe withdrawal rate across history was much higher than his worst-case figure.</p>
<p>That's why many planners recommend <strong>guardrails</strong>: start near 4%, trim spending a little after a bad market year and give yourself a raise after strong years. Morningstar's research finds that retirees who are willing to adjust spending can start meaningfully higher than 4.1%.</p>

<h2>How to use the 4% rule today</h2>
<ol>
<li><strong>Use it for planning.</strong> Multiply your expected yearly spending (minus Social Security or pension income) by 25 to set a savings target.</li>
<li><strong>Adjust for your timeline.</strong> Retiring early? Use 28 to 30 times your spending to add a margin of safety.</li>
<li><strong>Keep a cash buffer.</strong> One to two years of spending in cash or short-term bonds can keep you from selling stocks in a downturn.</li>
<li><strong>Revisit every year.</strong> Check your spending, your portfolio and the markets, and adjust.</li>
<li><strong>Get personalized help</strong> as you get close to retirement. Taxes, Social Security timing and account withdrawals can change the math a lot.</li>
</ol>

<h2>The bottom line</h2>
<p>The 4% rule is a useful, research-backed rule of thumb. It turns "how much do I need?" into a number you can work toward. Just remember it describes a cautious starting point, not a promise. Pair it with flexibility and an annual check-up, and it's a solid foundation for a retirement plan.</p>

<p class="art-note">Withdrawal research is based on historical data and forecasts that may not repeat. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't financial, tax or investment advice.</p>
`},
  "12-side-hustles-you-can-start-this-weekend": {
    cat:"financial-freedom",
    title:"12 side hustles you can start this weekend",
    dek:"No big investment, no business degree. Here are 12 realistic ways to earn extra money starting this weekend, plus the tax basics most people miss.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"7 min read",
    seo:"12 Side Hustles You Can Start This Weekend (and How They're Taxed)",
    faq:[["Do I have to pay taxes on side hustle income?", "Yes. All side income is taxable, even if you don't receive a tax form. If you net $400 or more from self-employment in a year, you generally also owe self-employment tax of about 15.3%."], ["How much should I set aside for taxes on a side hustle?", "A common rule of thumb is 25% to 30% of what you earn. Keep it in a separate savings account so it's ready at tax time."], ["Will I get a 1099-K for my side hustle?", "For 2026 and 2027, payment apps and marketplaces generally send a Form 1099-K only if you receive more than $20,000 and more than 200 transactions. You still have to report income below that."], ["What is the easiest side hustle to start?", "Ones that use skills or things you already have, like pet sitting, odd jobs, tutoring or selling items you no longer use. They cost little to start and can earn money the same week."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The best side hustle uses skills or things you already have, so you can start fast and cheap.</li>
<li>Even $300 to $500 a month, if you invest it, can change your long-term finances.</li>
<li>Side income is taxable. Set aside 25% to 30% of what you earn for taxes.</li>
</ul></div>

<p>A side hustle is one of the fastest ways to speed up any money goal, whether that's paying off debt, building an emergency fund or investing toward financial freedom. Investing an extra $300 a month for 10 years at 5% growth after inflation adds up to about $45,000. Here are 12 options you can realistically start in a weekend, grouped by what they need from you.</p>

<h2>Use your time and energy</h2>

<h3>1. Pet sitting and dog walking</h3>
<p>Apps like Rover and Wag connect you with local pet owners, or you can just tell your neighbors. Startup cost: basically nothing. Best for animal lovers with flexible hours.</p>

<h3>2. Food and grocery delivery</h3>
<p>Sign up with a delivery app and work whenever you want. Approval can take a few days, so apply now. Remember that gas and wear on your car come out of your earnings, so track your mileage.</p>

<h3>3. Odd jobs and errands</h3>
<p>Furniture assembly, moving help, yard work and mounting TVs are always in demand. Post on TaskRabbit or Nextdoor, or ask friends to spread the word.</p>

<h3>4. House cleaning or car detailing</h3>
<p>The supplies cost under $100, and repeat clients turn this into steady monthly income. Before-and-after photos make great marketing.</p>

<h2>Use your skills</h2>

<h3>5. Tutoring</h3>
<p>Help students with math, reading, test prep or a language you speak well. Sessions can be online, so your market isn't limited to your town.</p>

<h3>6. Freelance writing, editing or design</h3>
<p>Small businesses always need help with website copy, social posts, flyers and logos. Start with two or three samples, even ones you made for practice, and pitch local businesses or freelance marketplaces.</p>

<h3>7. Virtual assistant work</h3>
<p>Managing inboxes and calendars, entering data and booking travel can all be done remotely. If you're organized and good with common office software, this is a natural fit.</p>

<h3>8. Teach what you know</h3>
<p>Cooking, guitar, fitness, Excel, photography: if you're good at something, someone wants to learn it. Start with one small class or a one-on-one session.</p>

<h2>Use your stuff</h2>

<h3>9. Sell things you no longer use</h3>
<p>Clothes, electronics, furniture and baby gear sell well on Facebook Marketplace, eBay and Poshmark. It's a one-time boost, but it often funds your next hustle.</p>

<h3>10. Flip thrift and yard-sale finds</h3>
<p>Once you've learned what sells by clearing out your own closet, buy underpriced items and resell them. Focus on one niche you know, like sneakers, vintage clothes or tools.</p>

<h3>11. Rent out what sits idle</h3>
<p>Peer-to-peer platforms let you rent out your car, parking space, storage space or camera gear. Read the insurance terms carefully before you list anything.</p>

<h3>12. Sell simple digital products</h3>
<p>Printable planners, budget spreadsheets, templates or a short guide on something you know can sell on platforms like Etsy over and over. It takes up-front work, but there's no inventory.</p>

<div class="callout"><strong>Pick your hustle in 3 questions:</strong> What am I already good at? What do people already ask me for help with? How many hours a week do I realistically have? The best fit is usually where all three overlap.</div>

<h2>The tax basics (don't skip this)</h2>
<ul>
<li><strong>All side income is taxable,</strong> whether or not you get a tax form for it.</li>
<li><strong>Self-employment tax applies.</strong> If you net $400 or more from self-employment in a year, you generally owe self-employment tax (about 15.3% for Social Security and Medicare) on top of income tax.</li>
<li><strong>Know the forms.</strong> For 2026 and 2027, payment apps and marketplaces generally only send a Form 1099-K if you receive more than $20,000 <em>and</em> more than 200 transactions. Businesses that pay you directly send a 1099-NEC once they pay you $2,000 or more in 2026, or $2,100 or more in 2027. Not getting a form doesn't mean the income is tax-free.</li>
<li><strong>Set money aside.</strong> Move 25% to 30% of every payment into a separate savings account for taxes.</li>
<li><strong>Pay quarterly if you need to.</strong> If you'll owe $1,000 or more for the year, the IRS generally expects quarterly estimated payments.</li>
<li><strong>Track your expenses.</strong> Supplies, a portion of your phone bill and business mileage may be deductible, which lowers what you owe.</li>
</ul>

<h2>Make the money actually matter</h2>
<p>Side hustle income tends to disappear into everyday spending unless you give it a job. Open a separate account for it, set aside the tax portion, and then send the rest straight to your goal: extra debt payments, your emergency fund or an investment account.</p>

<h2>Your weekend plan</h2>
<ol>
<li><strong>Saturday morning:</strong> Choose one hustle using the three questions above.</li>
<li><strong>Saturday afternoon:</strong> Create your profile or listing, or tell 10 people you're offering the service.</li>
<li><strong>Sunday:</strong> Open a separate savings account for side income and taxes.</li>
<li><strong>Next week:</strong> Do your first job, ask for a review, and decide what to do with your first $100.</li>
</ol>

<h2>The bottom line</h2>
<p>The best side hustle is the one you'll actually start. Keep it simple, take care of the taxes and point every extra dollar at a goal. That's how a few weekend hours turn into real financial progress.</p>

<p class="art-note">Platform rules, pay and availability vary by location. Tax rules summarized here are general and for 2026 and 2027; check with a tax professional about your situation. This article is for education only and isn't financial or tax advice.</p>
`},
  "how-to-calculate-your-financial-independence-number": {
    cat:"financial-freedom",
    title:"How to calculate your financial independence number",
    dek:"Your FI number is the amount of invested money that could cover your living costs for life. Here's how to work out yours in about 15 minutes.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Calculate Your Financial Independence Number (FI Number)",
    faq:[["What is an FI number?", "The amount of invested money that could cover your living costs for life. A common formula is your yearly spending minus other reliable income, such as Social Security, times 25."], ["Should I include my house in my FI number?", "Usually not. Your home only counts toward financial independence if you plan to sell it or rent it out. Otherwise it doesn't produce income to live on."], ["What multiplier should I use for early retirement?", "Use 28 to 30 times your yearly spending instead of 25 if you plan to retire early or want extra safety, because your money may need to last 40 years or more."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>FI number = (yearly spending − other reliable income) × 25.</strong></li>
<li>Use 28 to 30 instead of 25 if you plan to retire early or want extra safety.</li>
<li>Recalculate once a year. Your number changes as your life does.</li>
</ul></div>

<p>"Financial independence" can feel vague and far away. Your FI number makes it concrete: it's the size of the investment portfolio that could pay your bills without a paycheck. Once you know it, every savings decision has a clear target.</p>

<h2>Step 1: Find your real yearly spending</h2>
<p>This is the most important input, and the one most people guess at. Don't estimate. Look it up:</p>
<ul>
<li>Pull 3 to 12 months of bank and credit card statements.</li>
<li>Add up everything you spent, including irregular costs like car repairs, gifts, travel and annual subscriptions.</li>
<li>Multiply your monthly average by 12.</li>
</ul>
<p>Then adjust for retirement. You'll stop saving for retirement and stop paying payroll taxes, and you might pay off your mortgage. But health insurance before Medicare, travel and home maintenance might go <em>up</em>.</p>

<h2>Step 2: Subtract reliable income</h2>
<p>Any income you'll have without working reduces how much your portfolio has to cover:</p>
<ul>
<li>Social Security. You can see your estimate at ssa.gov with a free my Social Security account.</li>
<li>A pension.</li>
<li>Rental income, after expenses.</li>
<li>Part-time work you actually plan to do.</li>
</ul>
<p>If you're retiring well before Social Security age, you may need to plan in two phases: a "bridge" period before benefits start, and the years after.</p>

<h2>Step 3: Multiply by your safety factor</h2>
<p>The classic multiplier is <strong>25</strong>. It comes from the 4% rule, which suggests a diversified portfolio can support yearly withdrawals of about 4% of its starting value, adjusted for inflation, for about 30 years.</p>
<table class="weights">
<thead><tr><th>Your situation</th><th>Multiplier</th><th>Withdrawal rate</th></tr></thead>
<tbody>
<tr><td>Traditional retirement (~30 years)</td><td class="pct">25×</td><td>4.0%</td></tr>
<tr><td>Want a little extra cushion</td><td class="pct">28×</td><td>~3.6%</td></tr>
<tr><td>Early retirement (40+ years)</td><td class="pct">30×</td><td>~3.3%</td></tr>
</tbody></table>

<h2>A worked example</h2>
<p>Dana spends <strong>$48,000 a year</strong>. At full retirement age she expects about <strong>$18,000 a year</strong> from Social Security.</p>
<ul>
<li>Spending her portfolio must cover: $48,000 − $18,000 = <strong>$30,000</strong></li>
<li>FI number at 25×: $30,000 × 25 = <strong>$750,000</strong></li>
<li>With extra cushion at 28×: <strong>$840,000</strong></li>
</ul>
<p>If Dana wants to stop working <em>before</em> Social Security starts, she'll also need enough set aside to cover the full $48,000 during those bridge years.</p>

<div class="callout"><strong>The hidden lever:</strong> Every $100 a month you permanently cut from your spending lowers your FI number by about $30,000 ($1,200 a year × 25). Cutting spending works twice: it shrinks your target and frees more money to invest.</div>

<h2>Step 4: Find your timeline</h2>
<p>Now compare your FI number with what you have and what you save each year. A rough rule: the higher your <strong>savings rate</strong> (the share of take-home pay you save and invest), the faster you get there. Starting from zero and assuming about 5% growth after inflation:</p>
<table class="weights">
<thead><tr><th>Savings rate</th><th>Years to FI (approx.)</th></tr></thead>
<tbody>
<tr><td>10%</td><td>52</td></tr>
<tr><td>20%</td><td>37</td></tr>
<tr><td>30%</td><td>28</td></tr>
<tr><td>50%</td><td>17</td></tr>
<tr><td>70%</td><td>9</td></tr>
</tbody></table>
<p>Online FIRE calculators can model your exact numbers, including what you've already saved.</p>

<h2>Also calculate your "Coast FI" number</h2>
<p>Coast FI is the amount you'd need invested <em>today</em> so that growth alone gets you to your FI number by your target age, even if you never save another dollar. The formula is:</p>
<div class="callout"><strong>Coast FI = FI number ÷ (1 + growth rate)<sup>years until retirement</sup></strong><br>Example: a $1,000,000 goal in 35 years at 5% growth after inflation is $1,000,000 ÷ 1.05<sup>35</sup> ≈ <strong>$181,000</strong> today.</div>
<p>Hitting Coast FI is a huge milestone. It means you could take a lower-stress job or work part-time and still be on track for retirement.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Underestimating spending.</strong> Forgetting irregular costs is the number-one error. Add a 10% buffer if you're unsure.</li>
<li><strong>Forgetting health care.</strong> If you retire before 65, budget for marketplace insurance and out-of-pocket costs.</li>
<li><strong>Ignoring taxes.</strong> Withdrawals from traditional 401(k)s and IRAs are taxed as income. Your spending number should include those taxes.</li>
<li><strong>Counting your home.</strong> Your house only counts toward FI if you plan to sell it or rent it out. Otherwise, leave it out.</li>
</ul>

<h2>Do it now: your 15-minute worksheet</h2>
<ol>
<li>Yearly spending: $______</li>
<li>Minus reliable yearly income in retirement: $______</li>
<li>= Amount your portfolio must cover: $______</li>
<li>× 25 (or 28 to 30 for early retirement) = <strong>Your FI number: $______</strong></li>
<li>Current invested assets: $______ → percent of the way there: ______%</li>
</ol>

<h2>The bottom line</h2>
<p>Your FI number turns a fuzzy dream into a measurable goal. Calculate it, write it down and check it once a year. Watching that "percent of the way there" number climb is one of the most motivating things in personal finance.</p>

<p class="art-note">Calculations are simplified and assume steady growth; real returns vary. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't financial advice.</p>
`},
  "passive-income-ideas-that-actually-work": {
    cat:"financial-freedom",
    title:"Passive income ideas that actually work",
    dek:"Most passive income takes money, work or both up front. Here's an honest look at what works, what it really requires and what to avoid.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"7 min read",
    seo:"Passive Income Investments and Ideas That Actually Work",
    faq:[["How do you invest for passive income?", "Start with an emergency fund in a high-yield savings account, then invest a fixed amount every month in low-cost, diversified index funds through a 401(k), IRA or brokerage account. Reinvest the dividends and interest until the portfolio is large enough to pay you."], ["What is the most passive form of income?", "Income from money you've already saved: interest from high-yield savings, Treasury bills and CDs, and dividends from index funds. They take almost no ongoing work but require capital first."], ["How much do you need invested to earn $1,000 a month?", "Roughly $300,000, using a 4% yearly withdrawal rate as a guide. That's why steady investing over time is the real engine of passive income."], ["Are passive income courses worth it?", "Be careful. Courses that promise to replace your salary in weeks, guaranteed returns or income from recruiting others are common red flags for scams."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Truly passive income usually comes from money you've already saved: interest, dividends and investment growth.</li>
<li>"Semi-passive" income like rentals and digital products takes real work up front and some upkeep.</li>
<li>If someone promises big, guaranteed passive income for little money, it's almost always a scam.</li>
</ul></div>

<p>"Make money while you sleep" is one of the most appealing ideas in personal finance, and one of the most oversold. Passive income is real, and it's the foundation of financial independence. But nearly all of it requires one of two things up front: <strong>capital</strong> (money to invest) or <strong>effort</strong> (time to build something). Here's an honest guide.</p>

<h2>Level 1: Truly passive (requires capital)</h2>

<h3>High-yield savings and money market accounts</h3>
<p><strong>What it is:</strong> Interest from FDIC- or NCUA-insured accounts. As of January 2027, top high-yield savings accounts pay more than 4% APY.</p>
<p><strong>Effort:</strong> Almost none. <strong>Risk:</strong> Very low, but rates are variable and may not always beat inflation.</p>
<p><strong>Best for:</strong> Your emergency fund and short-term goals. It's not a long-term wealth builder on its own.</p>

<h3>Treasury bills and CDs</h3>
<p><strong>What it is:</strong> Short-term government debt or bank certificates that pay a fixed rate for a set time. Interest on Treasuries is exempt from state and local income tax.</p>
<p><strong>Effort:</strong> Low. <strong>Risk:</strong> Very low if you hold to maturity.</p>

<h3>Dividend-paying index funds</h3>
<p><strong>What it is:</strong> Broad stock index funds pay out a share of company profits as dividends, usually every quarter. You can reinvest them automatically.</p>
<p><strong>Effort:</strong> Low. <strong>Risk:</strong> Moderate to high. Stock prices and dividends rise and fall.</p>
<p><strong>Best for:</strong> Long-term wealth. Over decades, the growth of a diversified portfolio does most of the work. Dividends are a bonus, not the whole story.</p>

<h3>Bond funds</h3>
<p><strong>What it is:</strong> A fund holding many bonds, which pays out the interest they earn.</p>
<p><strong>Effort:</strong> Low. <strong>Risk:</strong> Lower than stocks, but bond prices fall when interest rates rise.</p>

<h3>REITs (real estate investment trusts)</h3>
<p><strong>What it is:</strong> Companies that own income-producing real estate and must pay out most of their taxable income to shareholders. You can buy them like stocks or through index funds.</p>
<p><strong>Effort:</strong> Low. <strong>Risk:</strong> Moderate. It's real estate exposure without being a landlord.</p>

<div class="callout"><strong>How much do you need?</strong> To earn $1,000 a month ($12,000 a year) from a portfolio you could draw about 4% from each year, you'd need roughly $300,000 invested. That's why consistent investing over time is the real engine of passive income.</div>

<h2>Level 2: Semi-passive (requires effort, then upkeep)</h2>

<h3>Rental property</h3>
<p><strong>What it is:</strong> Buying a home or unit and renting it out.</p>
<p><strong>Reality check:</strong> You need a down payment, cash for repairs, good tenants and either your own time or a property manager (often 8% to 12% of rent). Run the numbers on vacancies, maintenance, insurance and taxes before you buy.</p>
<p><strong>Upside:</strong> Rental income plus potential appreciation and tax benefits.</p>

<h3>House hacking</h3>
<p><strong>What it is:</strong> Renting out a room, basement unit or the other side of a duplex you live in.</p>
<p><strong>Upside:</strong> It can sharply cut your own housing costs, which is one of the fastest ways to raise your savings rate.</p>

<h3>Digital products</h3>
<p><strong>What it is:</strong> Templates, printables, e-books, online courses or stock photos you create once and sell many times.</p>
<p><strong>Reality check:</strong> Creating it is the easy part. Marketing is the hard part. Most products earn little; a few do very well. Expect to update and promote them.</p>

<h3>Content with ads or affiliate links</h3>
<p><strong>What it is:</strong> A blog, YouTube channel or newsletter that earns from ads and referrals.</p>
<p><strong>Reality check:</strong> It often takes a year or more of steady publishing before meaningful income shows up. It's closer to building a small business than earning passive income.</p>

<h3>Renting out your stuff</h3>
<p><strong>What it is:</strong> Listing a car, parking spot, storage space or equipment on a peer-to-peer platform.</p>
<p><strong>Reality check:</strong> Check insurance and wear and tear carefully. It's simple to start, but there's some coordination involved.</p>

<h2>Red flags: avoid these</h2>
<ul>
<li><strong>"Guaranteed" high returns.</strong> Real investments don't guarantee 2% a month.</li>
<li><strong>Pay-to-join programs</strong> where income depends on recruiting others. That's the hallmark of a pyramid scheme.</li>
<li><strong>Crypto "staking" or "trading bot" offers</strong> from strangers on social media or dating apps.</li>
<li><strong>Expensive courses</strong> that promise you'll replace your salary in weeks.</li>
<li><strong>Pressure to act now</strong> or keep it secret.</li>
</ul>

<h2>A realistic passive income plan</h2>
<ol>
<li><strong>Build your base:</strong> An emergency fund in a high-yield savings account.</li>
<li><strong>Automate investing:</strong> Invest a fixed amount every month in low-cost, diversified index funds through your 401(k), IRA or brokerage account.</li>
<li><strong>Add one active-to-passive project if you want:</strong> a digital product, content or a rental, but only one at a time.</li>
<li><strong>Reinvest:</strong> Plow dividends and side income back in until the portfolio is large enough to live on.</li>
</ol>

<h2>The bottom line</h2>
<p>The most reliable passive income isn't a clever trick. It's a growing pile of invested money that pays you back. Every other idea on this list works best as a way to feed that pile faster.</p>

<p class="art-note">Rates cited are approximate as of January 2027 and change often. Investments can lose value. Past performance doesn't guarantee future results. This article is for education only and isn't financial or investment advice.</p>
`},
  "why-your-savings-rate-matters-more-than-returns": {
    cat:"financial-freedom",
    title:"Why your savings rate matters more than returns",
    dek:"You can't control what the market does. You can control how much you save. For most people, especially early on, that's the number that decides when they're free.",
    metaDesc:"You can't control the market, but you can control how much you save. For most people, that savings rate, not returns, decides when they reach freedom.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Why Your Savings Rate Matters More Than Investment Returns",
    faq:[["What is a good savings rate?", "Saving 15% to 20% of your income is a solid goal for most people. Higher rates, like 30% to 50%, are how people reach financial independence much earlier."], ["How do you calculate your savings rate?", "Divide the money you save and invest each month by your take-home pay. If you take home $4,000 and save $600, your savings rate is 15%."], ["How many years to financial independence at a 50% savings rate?", "Roughly 17 years starting from zero, assuming about 5% growth after inflation. At a 20% savings rate, it's about 37 years."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Your savings rate is the share of your take-home pay that you save and invest.</li>
<li>Early in your journey, what you put in matters far more than what your investments earn.</li>
<li>A higher savings rate helps twice: you invest more <em>and</em> you need less to live on.</li>
</ul></div>

<p>People spend hours hunting for the "best" investment, trying to squeeze an extra 1% or 2% of return out of the market. Meanwhile the most powerful number in their financial life gets almost no attention: how much they actually save. Here's why your savings rate deserves the spotlight.</p>

<h2>What is a savings rate?</h2>
<div class="callout"><strong>Savings rate = (money saved and invested) ÷ (take-home pay)</strong><br>Example: You take home $4,000 a month and put $600 into your 401(k), IRA and savings. Your savings rate is 15%. If your employer adds a match, many people count that too.</div>
<p>Some people calculate it from gross (pre-tax) income. Either way works. Just be consistent so you can track it over time.</p>

<h2>Reason 1: Early on, contributions beat growth</h2>
<p>When your balance is small, even great returns don't add up to much in dollars. A 10% return on $5,000 is $500. Adding $500 a month is $6,000 a year. For the first several years, <strong>your deposits drive almost all of your progress</strong>. Returns only take over once your balance gets large.</p>

<h2>Reason 2: Saving more beats earning more, by a lot</h2>
<p>Here's a 20-year example for someone earning $60,000 a year:</p>
<table class="weights">
<thead><tr><th>Scenario</th><th>Saves each year</th><th>Return</th><th>After 20 years</th></tr></thead>
<tbody>
<tr><td>A: Chases returns</td><td>$9,000 (15%)</td><td>8%</td><td>~$412,000</td></tr>
<tr><td>B: Saves more</td><td>$15,000 (25%)</td><td>6%</td><td>~$552,000</td></tr>
</tbody></table>
<p>Person B earned a <em>lower</em> return every single year and still ended up with about <strong>$140,000 more</strong>. And B's result is far more certain. Nobody can guarantee 8% a year, but you can set your savings rate yourself.</p>

<h2>Reason 3: It works on both sides of the equation</h2>
<p>This is the part most people miss. When you save more, you're also proving you can live on less. That lowers the amount you need to retire. A common target is about 25 times your yearly spending, so:</p>
<ul>
<li>Living on $60,000 a year → you need about $1.5 million.</li>
<li>Living on $50,000 a year → you need about $1.25 million.</li>
</ul>
<p>Raising your savings rate speeds you toward the finish line <em>and</em> moves the finish line closer to you.</p>

<h2>The savings rate timeline</h2>
<p>Starting from zero, assuming about 5% growth after inflation and a target of 25 times your spending, here's roughly how long it takes to reach financial independence:</p>
<table class="weights">
<thead><tr><th>Savings rate</th><th>Years to FI</th><th style="width:40%"></th></tr></thead>
<tbody>
<tr><td>10%</td><td class="pct">52</td><td><div class="wbar"><i style="width:100%"></i></div></td></tr>
<tr><td>20%</td><td class="pct">37</td><td><div class="wbar"><i style="width:71%"></i></div></td></tr>
<tr><td>30%</td><td class="pct">28</td><td><div class="wbar"><i style="width:54%"></i></div></td></tr>
<tr><td>40%</td><td class="pct">22</td><td><div class="wbar"><i style="width:42%"></i></div></td></tr>
<tr><td>50%</td><td class="pct">17</td><td><div class="wbar"><i style="width:33%"></i></div></td></tr>
<tr><td>60%</td><td class="pct">13</td><td><div class="wbar"><i style="width:25%"></i></div></td></tr>
<tr><td>70%</td><td class="pct">9</td><td><div class="wbar"><i style="width:17%"></i></div></td></tr>
</tbody></table>
<p>Notice that this table barely mentions investment returns. Your savings rate alone sets the rough timeline.</p>

<h2>Returns still matter, so get the basics right</h2>
<p>None of this means investing doesn't matter. Over decades, returns do most of the heavy lifting. But you don't need to be clever to get good returns. You need to avoid the things that drag them down:</p>
<ul>
<li><strong>Keep fees low.</strong> A 1% yearly fee can take a big bite out of a lifetime of returns. Broad index funds often cost under 0.10%.</li>
<li><strong>Stay diversified.</strong> Own the whole market instead of a handful of stocks.</li>
<li><strong>Don't panic-sell.</strong> Selling after a crash locks in losses and misses the recovery.</li>
<li><strong>Use tax-advantaged accounts.</strong> Your 401(k), IRA and HSA let more of your money stay invested.</li>
</ul>
<p>Do these four things and your returns will mostly take care of themselves. That leaves your energy for the lever you actually control.</p>

<h2>How to raise your savings rate without misery</h2>
<ol>
<li><strong>Pay yourself first.</strong> Automate transfers on payday so saving happens before spending.</li>
<li><strong>Save your raises.</strong> Each time your pay goes up, send at least half of the increase to savings. You won't miss money you never got used to.</li>
<li><strong>Go after the big three.</strong> Housing, transportation and food usually make up most of a budget. One win here beats dozens of small cuts.</li>
<li><strong>Grab the full employer match.</strong> It's an instant, risk-free boost to your savings rate.</li>
<li><strong>Raise it 1% at a time.</strong> Many 401(k) plans can do this for you automatically every year.</li>
<li><strong>Add income.</strong> A side hustle invested in full can add 5 to 10 points to your rate.</li>
</ol>

<h2>The bottom line</h2>
<p>You can't control the market. You can control your savings rate, and for most people it's the number that decides how soon they're free. Calculate yours today, write it down and try to nudge it up a little every few months.</p>

<p class="art-note">Examples assume steady returns for illustration; real returns vary year to year and are not guaranteed. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't financial advice.</p>
`},
  "the-50-30-20-budget-explained-with-examples": {
    cat:"personal-finance",
    title:"The 50/30/20 budget, explained with examples",
    dek:"Three buckets, one paycheck, no spreadsheet obsession. Here's how the 50/30/20 budget works, with real numbers, and how to adjust it when life doesn't fit the formula.",
    metaDesc:"The 50/30/20 rule splits your paycheck into three buckets. See how it works with real numbers, and how to adjust it when life doesn't fit the formula.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"The 50/30/20 Rule: How to Budget Your Paycheck (With Examples)",
    faq:[["What is the 50/30/20 rule?", "A budgeting guideline that splits your take-home pay into 50% for needs, 30% for wants and 20% for savings and extra debt payments. It was popularized by Elizabeth Warren and Amelia Warren Tyagi in their book All Your Worth."], ["Is the 50/30/20 rule based on gross or net income?", "Net, meaning your take-home pay after taxes. If retirement contributions or health insurance come out of your paycheck first, add them back into the right bucket."], ["What if my needs are more than 50% of my income?", "That's common, especially in high-rent areas. Try a 60/20/20 split by trimming wants, or start at 60/30/10 and raise savings by 1% every few months."], ["How do you do the 50/30/20 rule on $3,000 a month?", "Put about $1,500 toward needs, $900 toward wants and $600 toward savings and extra debt payments. Automate the $600 on payday so it happens first."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Split your take-home pay into three buckets: <strong>50% needs, 30% wants and 20% savings and debt payoff</strong>.</li>
<li>It's simple enough to start in 15 minutes and flexible enough to last.</li>
<li>If your needs take more than 50%, adjust the percentages. The habit matters more than the exact split.</li>
</ul></div>

<p>Most budgets fail because they're too complicated. Tracking 40 categories down to the dollar is exhausting, and most people give up by February. The 50/30/20 budget, popularized by Senator Elizabeth Warren and her daughter Amelia Warren Tyagi in their book <em>All Your Worth</em>, takes the opposite approach: three big buckets and a few simple rules.</p>

<h2>The three buckets</h2>

<h3>50% → Needs</h3>
<p>Things you must pay to live and work, the bills that would cause real problems if you skipped them:</p>
<ul>
<li>Rent or mortgage, property taxes and renters or homeowners insurance</li>
<li>Utilities, phone and internet</li>
<li>Groceries (not restaurants)</li>
<li>Transportation: car payment, gas, insurance and transit</li>
<li>Health insurance and medical costs</li>
<li>Minimum payments on debts</li>
<li>Childcare</li>
</ul>

<h3>30% → Wants</h3>
<p>Everything that makes life enjoyable but isn't essential: dining out, streaming, hobbies, travel, shopping, gym memberships and upgrades (the nicer phone, the bigger apartment).</p>

<h3>20% → Savings and debt payoff</h3>
<p>Money that improves your future: emergency fund deposits, retirement contributions, investing, and any debt payments <em>above</em> the minimum.</p>

<div class="callout"><strong>Use take-home pay.</strong> The 50/30/20 split is based on what actually lands in your bank account after taxes. If money for your 401(k) or health insurance comes out of your paycheck before you see it, add it back to the right bucket so the math reflects reality.</div>

<h2>Example 1: $4,000 a month take-home</h2>
<table class="weights">
<thead><tr><th>Bucket</th><th>Target</th><th>What it could cover</th></tr></thead>
<tbody>
<tr><td>Needs (50%)</td><td class="pct">$2,000</td><td>$1,250 rent, $400 groceries, $200 car insurance and gas, $150 utilities and phone</td></tr>
<tr><td>Wants (30%)</td><td class="pct">$1,200</td><td>Dining out, subscriptions, hobbies, a travel fund</td></tr>
<tr><td>Savings (20%)</td><td class="pct">$800</td><td>$400 to a Roth IRA, $250 to an emergency fund, $150 extra on a credit card</td></tr>
</tbody></table>

<h2>Example 2: $6,500 a month (two earners)</h2>
<table class="weights">
<thead><tr><th>Bucket</th><th>Target</th><th>What it could cover</th></tr></thead>
<tbody>
<tr><td>Needs (50%)</td><td class="pct">$3,250</td><td>Mortgage, utilities, groceries, two car payments and childcare</td></tr>
<tr><td>Wants (30%)</td><td class="pct">$1,950</td><td>Family activities, dining out, vacations</td></tr>
<tr><td>Savings (20%)</td><td class="pct">$1,300</td><td>Retirement accounts, a college fund and an emergency fund</td></tr>
</tbody></table>

<h2>When your numbers don't fit</h2>
<p>In many high-cost cities, rent alone can eat 40% of take-home pay. If your needs come in above 50%, you're not failing. You're normal. Try one of these:</p>
<ul>
<li><strong>60/20/20:</strong> Squeeze wants to protect your savings. This is the most common adjustment.</li>
<li><strong>60/30/10 for now:</strong> If money is very tight, start saving 10% and raise it by 1% every few months.</li>
<li><strong>Work on the big needs over time.</strong> A roommate, a cheaper car or refinancing a loan can move your needs back toward 50%.</li>
</ul>
<p>On the flip side, if you're already comfortably under 50% on needs, consider a <strong>50/20/30</strong> split, putting 30% toward savings to reach your goals faster.</p>

<h2>The tricky gray areas</h2>
<ul>
<li><strong>Groceries vs. takeout:</strong> Basic groceries are a need. The fancy cheese and the delivery fees are wants.</li>
<li><strong>Phone plan:</strong> A basic plan is a need. The newest phone on a payment plan is partly a want.</li>
<li><strong>Gym:</strong> Usually a want, unless it's genuinely essential to your health. Be honest with yourself.</li>
<li><strong>Debt:</strong> Minimum payments are needs. Anything extra counts toward the 20%.</li>
</ul>

<h2>How to set it up in 15 minutes</h2>
<ol>
<li><strong>Find your monthly take-home pay.</strong> Check your last two paychecks.</li>
<li><strong>Do the math:</strong> multiply by 0.5, 0.3 and 0.2.</li>
<li><strong>List your fixed needs</strong> and total them. Are you above or below 50%?</li>
<li><strong>Automate the 20% first.</strong> Set transfers to savings and investments for payday.</li>
<li><strong>Use two checking accounts</strong> (optional but powerful): one for bills, one for spending money. Whatever's in the "wants" account is yours to spend guilt-free.</li>
<li><strong>Check in monthly.</strong> Look at your bank and card statements and see how close you came.</li>
</ol>

<h2>Pros and cons</h2>
<p><strong>Pros:</strong> It's simple, flexible and guilt-free about fun spending, and it builds savings automatically.</p>
<p><strong>Cons:</strong> It's less precise than zero-based budgeting, the "needs" line can get fuzzy, and 20% may not be enough if you have big goals like early retirement.</p>

<h2>The bottom line</h2>
<p>The 50/30/20 budget works because it focuses on the big picture: cover your needs, enjoy your life and pay your future self first. Start with the standard split, adjust it to fit your real life and automate the 20%. That alone puts you ahead of most people.</p>

<p class="art-note">Examples are illustrative. Your ideal split depends on your income, location and goals. This article is for education only and isn't financial advice.</p>
`},
  "how-much-should-be-in-your-emergency-fund": {
    cat:"personal-finance",
    title:"How much should be in your emergency fund?",
    dek:"Three months? Six? A year? The right answer depends on how stable your income is and who depends on you. Here's how to find your number and build it.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"How Much Should I Have in My Emergency Fund? (3, 6 or 12 Months)",
    faq:[["How many months should an emergency fund cover?", "Three to six months of essential expenses for most people. Aim for six to 12 months if your income is irregular, you're self-employed or you're the only earner in your household."], ["Is $1,000 enough for an emergency fund?", "It's a good starter fund that covers most car repairs and surprise bills. Once you have it, keep building toward three to six months of essential expenses."], ["Where should I keep my emergency fund?", "In a high-yield savings or money market account at an FDIC- or NCUA-insured institution, ideally at a different bank from your checking account so it's easy to reach but not too easy to spend."], ["Should I invest my emergency fund?", "No. Emergencies like job losses often happen during market downturns, so your emergency money should sit somewhere safe and stable, not in stocks or crypto."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Start with a <strong>$1,000 to $2,000</strong> starter fund, then build up to <strong>3 to 6 months of essential expenses</strong>.</li>
<li>Aim higher, 6 to 12 months, if your income is irregular, you're the only earner or you work in an unstable industry.</li>
<li>Keep it in a high-yield savings account that's separate from your checking account.</li>
</ul></div>

<p>An emergency fund is the most boring part of personal finance, and the most important. It's what turns a job loss, a car repair or a surprise medical bill from a crisis into an inconvenience. Without one, emergencies usually land on a credit card at 20%+ interest, and the debt can follow you for years.</p>

<h2>Step 1: Calculate your essential monthly expenses</h2>
<p>Your emergency fund should cover what you <em>must</em> pay, not your full lifestyle. Add up:</p>
<ul>
<li>Rent or mortgage</li>
<li>Utilities, phone and internet</li>
<li>Groceries</li>
<li>Transportation</li>
<li>Insurance premiums</li>
<li>Minimum debt payments</li>
<li>Childcare and essential medical costs</li>
</ul>
<p>Leave out dining out, travel and shopping. In a real emergency, those get cut first.</p>

<h2>Step 2: Pick your number of months</h2>
<table class="weights">
<thead><tr><th>Your situation</th><th>Target</th></tr></thead>
<tbody>
<tr><td>Stable salaried job, dual income, no kids</td><td class="pct">3 months</td></tr>
<tr><td>Stable job, single income or kids</td><td class="pct">4–6 months</td></tr>
<tr><td>Commission, freelance, gig or seasonal income</td><td class="pct">6–12 months</td></tr>
<tr><td>Self-employed or business owner</td><td class="pct">6–12 months</td></tr>
<tr><td>Older home or older car, health issues</td><td class="pct">Add 1–2 months</td></tr>
<tr><td>Near retirement or in a specialized field</td><td class="pct">6+ months</td></tr>
</tbody></table>
<p>Ask yourself: <em>If I lost my income tomorrow, how long would it realistically take to replace it?</em> That's a good guide to how many months you need.</p>

<h2>Step 3: Do the math</h2>
<div class="callout"><strong>Example:</strong> Marcus has essential expenses of $3,200 a month. He has a stable job, but he's the only earner for his family of three, so he picks 5 months. <strong>His target: $3,200 × 5 = $16,000.</strong></div>
<p>If that number feels huge, that's normal. Nobody builds it overnight. Break it into milestones.</p>

<h2>Build it in stages</h2>
<ol>
<li><strong>Starter fund: $1,000 to $2,000.</strong> This covers the most common emergencies, like car repairs, an urgent vet bill or a broken appliance. Build this first, even while paying down debt.</li>
<li><strong>One month of essentials.</strong> Now a short gap in income won't wreck you.</li>
<li><strong>Three months.</strong> You're protected against most job changes and medical surprises.</li>
<li><strong>Your full target.</strong> Then shift your savings toward investing and other goals.</li>
</ol>

<h2>Where to keep it</h2>
<p>Your emergency fund has two jobs: be <strong>safe</strong> and be <strong>available</strong>. Earning a return is a distant third.</p>
<ul>
<li><strong>Best:</strong> A high-yield savings account at an FDIC-insured bank or NCUA-insured credit union. As of January 2027, the top accounts pay more than 4% APY, far above the national average.</li>
<li><strong>Also fine:</strong> A money market account. For a large fund, consider a mix, such as a "CD ladder" or Treasury bills for the portion you're unlikely to need right away.</li>
<li><strong>Avoid:</strong> Stocks or crypto. Emergencies and market crashes often arrive together, such as when layoffs hit during a recession.</li>
</ul>
<p>Keep it at a <em>different</em> bank from your checking account. One or two days of transfer time is just enough friction to stop "emergency" pizza.</p>

<h2>What counts as an emergency?</h2>
<p>A simple test: is it <strong>unexpected</strong>, <strong>necessary</strong> and <strong>urgent</strong>?</p>
<ul>
<li>✓ Job loss or reduced hours</li>
<li>✓ Medical or dental bills</li>
<li>✓ Essential car or home repairs</li>
<li>✓ Emergency travel for family</li>
<li>✗ Holiday gifts, vacations or annual insurance premiums. These are predictable, so plan for them with <em>sinking funds</em> instead.</li>
</ul>

<h2>How to build it faster</h2>
<ul>
<li><strong>Automate it.</strong> Set a transfer for payday, even $25 or $50.</li>
<li><strong>Use windfalls.</strong> Put tax refunds, bonuses or side hustle income straight in.</li>
<li><strong>Cancel and redirect.</strong> Cut one or two subscriptions and send that money to savings.</li>
<li><strong>Round up.</strong> Many banks offer round-up features that move spare change into savings.</li>
</ul>

<h2>Should you invest or build the emergency fund first?</h2>
<p>A common order: (1) build a starter fund, (2) get your full employer 401(k) match, (3) pay off high-interest debt, (4) finish your full emergency fund, and (5) invest more. The match is free money, so don't skip it while you build savings.</p>

<h2>After you use it</h2>
<p>That's exactly what it's for, so don't feel guilty. Once the emergency is handled, pause extra goals and rebuild the fund before moving on.</p>

<h2>The bottom line</h2>
<p>Start with $1,000, work toward 3 to 6 months of essential expenses and keep the money safe and separate. It won't make you rich, but it will protect everything else you're building.</p>

<p class="art-note">Rates mentioned are approximate as of January 2027. This article is for education only and isn't financial advice.</p>
`},
  "sinking-funds-the-stress-free-way-to-save": {
    cat:"personal-finance",
    title:"Sinking funds: the stress-free way to save",
    dek:"Most \"surprise\" expenses aren't surprises at all: holidays, car registration, annual subscriptions. A sinking fund turns them into small monthly amounts so they never hit hard again.",
    metaDesc:"What is a sinking fund? It turns expenses you can see coming, like holidays and car registration, into small monthly amounts so they never hit hard again.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"What Is a Sinking Fund? How to Save for Expenses You Know Are Coming",
    faq:[["What is the difference between a sinking fund and an emergency fund?", "A sinking fund is for known, planned costs like holidays or car registration. An emergency fund is for unexpected costs like a job loss or medical bill. Keeping them separate protects your emergency money."], ["How do you calculate a sinking fund?", "Divide the expected cost by the number of months until you need it. A $1,200 holiday budget 12 months away means saving $100 a month."], ["Where should I keep sinking funds?", "A high-yield savings account works well. Many online banks let you create named buckets inside one account, such as Car, Holidays and Travel."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A sinking fund is money you set aside each month for a <strong>known future expense</strong>.</li>
<li>Formula: <strong>cost ÷ months until you need it = monthly amount</strong>.</li>
<li>It keeps predictable costs from landing on a credit card or raiding your emergency fund.</li>
</ul></div>

<p>Have you ever had a month where everything seemed to come due at once: the car insurance, a wedding gift, back-to-school shopping and an annual subscription renewal? None of those are emergencies. They're predictable. The problem is that they arrive in lumps, while your paycheck arrives in steady pieces. Sinking funds fix that mismatch.</p>

<h2>What is a sinking fund?</h2>
<p>The term comes from corporate finance, where companies set aside money over time to pay off a future debt. For personal finance, it simply means:</p>
<div class="callout"><strong>Saving a little each month for a specific, expected expense, so the full amount is ready when the bill arrives.</strong></div>

<h2>Sinking fund vs. emergency fund</h2>
<table class="weights">
<thead><tr><th></th><th>Sinking fund</th><th>Emergency fund</th></tr></thead>
<tbody>
<tr><td>Purpose</td><td>Known, planned costs</td><td>Unknown, unplanned costs</td></tr>
<tr><td>Examples</td><td>Holidays, car registration, vacation</td><td>Job loss, medical bills, a major repair</td></tr>
<tr><td>Spending it</td><td>Expected, that's the point</td><td>Only in true emergencies</td></tr>
</tbody></table>
<p>Without sinking funds, predictable expenses often get paid from your emergency fund, which leaves you exposed when a real emergency hits.</p>

<h2>How to calculate it</h2>
<p>Take the expected cost and divide it by the number of months until you need it.</p>
<table class="weights">
<thead><tr><th>Expense</th><th>Cost</th><th>Months away</th><th>Monthly</th></tr></thead>
<tbody>
<tr><td>Holiday gifts and travel</td><td>$1,200</td><td>12</td><td class="pct">$100</td></tr>
<tr><td>Car insurance (paid every 6 months)</td><td>$720</td><td>6</td><td class="pct">$120</td></tr>
<tr><td>Summer vacation</td><td>$1,800</td><td>9</td><td class="pct">$200</td></tr>
<tr><td>Car maintenance and tires</td><td>$900</td><td>12</td><td class="pct">$75</td></tr>
<tr><td>Annual subscriptions</td><td>$240</td><td>12</td><td class="pct">$20</td></tr>
</tbody></table>
<p>Total: <strong>$515 a month</strong>. That may sound like a lot, but those costs were coming anyway. Now they're spread out instead of arriving as a $1,800 shock in June.</p>

<h2>Common sinking fund categories</h2>
<ul>
<li><strong>Car:</strong> registration, maintenance, tires, insurance deductible, eventual replacement</li>
<li><strong>Home:</strong> repairs, appliances, property taxes, HOA fees</li>
<li><strong>Holidays and gifts:</strong> birthdays, weddings, baby showers</li>
<li><strong>Travel</strong></li>
<li><strong>Medical:</strong> deductibles, dental work, glasses</li>
<li><strong>Kids:</strong> school supplies, activities, camps</li>
<li><strong>Pets:</strong> checkups and grooming</li>
<li><strong>Annual bills:</strong> subscriptions, memberships, insurance premiums</li>
<li><strong>Tech:</strong> replacing your phone or laptop</li>
<li><strong>Big goals:</strong> a down payment or a new car</li>
</ul>

<h2>Where to keep sinking funds</h2>
<p>Use a <strong>high-yield savings account</strong> so your money earns interest while it waits. To keep the categories separate, you have options:</p>
<ul>
<li><strong>Bucket features:</strong> Many online banks let you create named sub-accounts or "buckets" (Car, Holidays, Travel) inside one savings account.</li>
<li><strong>Multiple accounts:</strong> Open a few free savings accounts and nickname each one.</li>
<li><strong>One account plus a tracker:</strong> Keep everything in one account and track each category's balance in a simple spreadsheet.</li>
</ul>

<h2>How to start (even on a tight budget)</h2>
<ol>
<li><strong>Look back 12 months.</strong> Scan your statements for irregular expenses. Those are your sinking fund categories.</li>
<li><strong>Pick your top three.</strong> Don't try to fund 15 categories at once. Start with the ones that hurt most.</li>
<li><strong>Do the math</strong> and set up automatic transfers on payday.</li>
<li><strong>Spend from the fund</strong> when the bill comes, guilt-free. That's what it's for.</li>
<li><strong>Add categories</strong> as your budget allows.</li>
</ol>

<div class="callout"><strong>Starting late?</strong> If the holidays are 2 months away and you need $600, you'd need $300 a month. If that's too much, save what you can now, scale back the spending a little this year, and start next year's fund in January at $50 a month.</div>

<h2>Why it feels so good</h2>
<p>Sinking funds change how spending feels. When you've saved $1,200 for the holidays, spending it is a planned choice, not a source of guilt. And when the car needs new tires, it's a mild annoyance instead of a crisis.</p>

<h2>The bottom line</h2>
<p>If you know it's coming, save for it. Sinking funds turn lumpy expenses into small, predictable payments, protect your emergency fund and keep your credit cards clear. Pick three categories and start this payday.</p>

<p class="art-note">This article is for education only and isn't financial advice.</p>
`},
  "tax-refunds-vs-adjusting-your-withholding": {
    cat:"personal-finance",
    title:"Tax refunds vs. adjusting your withholding",
    dek:"Your W-4 sets how much tax comes out of each paycheck, which sets your refund. See which W-4 lines change it and whether to keep the refund or take more pay.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"7 min read",
    seo:"How Your W-4 Affects Your Tax Refund (and How to Change It)",
    faq:[["How does the W-4 affect your tax refund?", "Your W-4 doesn't change how much tax you owe. It changes how much your employer withholds from each paycheck. More withholding means a bigger refund, and less withholding means bigger paychecks but a smaller refund or a balance due."], ["What should I put for extra withholding on my W-4?", "Step 4(c) asks for an extra dollar amount to withhold each pay period. Estimate how much more tax you'll owe for the year, then divide it by the paychecks you have left. For example, $1,200 spread over 24 paychecks is $50 each."], ["Is it better to get a big tax refund or owe?", "Aim for a small refund. A big refund means you overpaid all year without interest. Owing a lot can bring an underpayment penalty. A few hundred dollars back is a comfortable middle ground."], ["How do I avoid an underpayment penalty?", "Generally, you're safe if your withholding and estimated payments cover at least 90% of this year's tax or 100% of last year's tax (110% if your income is higher)."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A refund means you overpaid taxes during the year. The IRS returns it without interest.</li>
<li>Adjusting your W-4 can move that money into your paychecks, which could mean a few hundred dollars more each month.</li>
<li>A refund isn't wrong. It's a trade-off between convenience and control.</li>
</ul></div>

<p><strong>How does the W-4 affect your refund?</strong> Your W-4 doesn't change how much tax you owe for the year. It changes how much your employer takes out of each paycheck along the way. Withhold more and your refund grows. Withhold less and your paychecks grow, but your refund shrinks or turns into a bill.</p>

<p>Through mid-April of the 2026 filing season, the average federal refund was about $3,400, according to IRS data. For many households it's the biggest single deposit of the year. But it's worth asking: is a giant refund actually the best way to get that money?</p>

<h2>How withholding works</h2>
<p>When you start a job, you fill out a <strong>Form W-4</strong>. Your employer uses it to estimate how much federal income tax to take out of each paycheck. At tax time, you compare what was withheld with what you actually owe:</p>
<ul>
<li>Withheld <strong>more</strong> than you owe → you get a <strong>refund</strong>.</li>
<li>Withheld <strong>less</strong> than you owe → you <strong>owe</strong> a balance, and possibly a penalty if it's large.</li>
</ul>
<p>A refund isn't a gift. It's money you lent the government for free.</p>

<h2>Which W-4 lines change your refund</h2>
<p>The current Form W-4 doesn't use "allowances" anymore. Instead, a few steps move your withholding up or down. Here's how each one affects your refund, based on the <a href="https://www.irs.gov/pub/irs-pdf/fw4.pdf" target="_blank" rel="noopener">2027 Form W-4</a>:</p>
<table class="weights">
<thead><tr><th>W-4 step</th><th>What it does</th><th>Effect on your refund</th></tr></thead>
<tbody>
<tr><td>Step 2: Multiple jobs or spouse works</td><td>Accounts for a second job or a working spouse</td><td>Raises withholding, so a bigger refund or a smaller bill</td></tr>
<tr><td>Step 3: Dependents and other credits</td><td>Claims credits such as the child tax credit</td><td>Lowers withholding, so bigger paychecks and a smaller refund</td></tr>
<tr><td>Step 4(a): Other income</td><td>Adds income that has no tax taken out, like interest, dividends or self-employment income</td><td>Raises withholding</td></tr>
<tr><td>Step 4(b): Deductions</td><td>Claims deductions beyond the standard deduction</td><td>Lowers withholding</td></tr>
<tr><td>Step 4(c): Extra withholding</td><td>Takes out an extra dollar amount every paycheck</td><td>Raises withholding, dollar for dollar</td></tr>
</tbody></table>

<h3>What to put for extra withholding (Step 4c)</h3>
<p>Step 4(c) is the simplest dial on the form. Enter the extra amount you want taken out of each paycheck. To pick a number, estimate how much more tax you expect to owe for the year, then divide it by the paychecks you have left.</p>
<p><strong>Example:</strong> You expect to owe $1,200 more than you're having withheld, and you have 24 paychecks left. Entering $50 in Step 4(c) covers it. If you'd rather get a bigger refund, enter more. To shrink a refund, lower or remove any extra amount you entered before.</p>

<h2>The case for adjusting your withholding</h2>
<ul>
<li><strong>More money every month.</strong> A $3,000 refund is about $250 a month, or $115 per paycheck if you're paid every two weeks.</li>
<li><strong>Put it to work right away.</strong> That money could pay down a credit card charging 20%+ interest, build your emergency fund or go into investments.</li>
<li><strong>Less temptation.</strong> Big refunds often get spent on impulse. Smaller monthly amounts can go into a planned budget.</li>
<li><strong>Less reliance on credit.</strong> Extra cash flow means you're less likely to put surprises on a card.</li>
</ul>

<h2>The case for keeping your refund</h2>
<ul>
<li><strong>Forced savings.</strong> If extra money in your paycheck would just disappear, a refund guarantees a lump sum once a year.</li>
<li><strong>A goal for the lump sum.</strong> Some people plan around it to pay off a debt, fund a vacation or top up an emergency fund.</li>
<li><strong>Peace of mind.</strong> No risk of an unexpected bill in April.</li>
<li><strong>Refundable credits.</strong> If most of your refund comes from credits like the Earned Income Tax Credit or the refundable portion of the Child Tax Credit, it isn't overwithholding. Those credits are paid out when you file.</li>
</ul>

<div class="callout"><strong>Middle ground:</strong> Aim for a <strong>small refund</strong>, a few hundred dollars. You keep most of the money in your paycheck but still have a cushion against owing.</div>

<h2>Why your refund might change this year</h2>
<p>Tax law changes in 2025 added several new deductions, including temporary deductions for some tip and overtime income, a bigger deduction for seniors and a deduction for some car loan interest. These helped push average refunds higher in 2026. If you qualify for any of them, your withholding may now be higher than it needs to be. It's worth a fresh check.</p>

<h2>How to adjust your withholding</h2>
<ol>
<li><strong>Grab your latest pay stub</strong> and last year's tax return.</li>
<li><strong>Use the IRS Tax Withholding Estimator</strong> at irs.gov. It's free and walks you through your situation.</li>
<li><strong>Fill out a new W-4</strong> based on the results and give it to your employer, usually through your HR or payroll portal.</li>
<li><strong>Check your next pay stub</strong> to confirm the change took effect.</li>
<li><strong>Re-check after big life changes:</strong> marriage, divorce, a new baby, a second job or a big raise.</li>
</ol>

<h2>Common W-4 situations</h2>
<ul>
<li><strong>Two jobs, or both spouses work:</strong> These households are the most likely to <em>under</em>-withhold. Use the estimator or the "Multiple Jobs" step on the W-4.</li>
<li><strong>Side income:</strong> If you have freelance or gig income, you can have extra tax withheld from your main job's paycheck instead of making separate quarterly payments.</li>
<li><strong>Big deductions or credits:</strong> If you expect large deductions, the W-4 lets you account for them so less is withheld. The 2027 form's Step 4(b) worksheet still includes the newer deductions for qualified tips, overtime, car loan interest and people 65 or older.</li>
</ul>

<h2>Don't overcorrect</h2>
<p>Withholding too little can leave you with a bill in April and possibly an underpayment penalty. In general, you can avoid a penalty if you've paid at least 90% of this year's tax or 100% of last year's (110% if your income is higher). Make small adjustments and check them.</p>

<h2>What to do with the extra paycheck money</h2>
<p>Adjusting only helps if the money goes somewhere useful. Before you change your W-4, decide where the extra will go and automate it:</p>
<ol>
<li>Pay down high-interest debt.</li>
<li>Build your emergency fund.</li>
<li>Increase your retirement contributions.</li>
<li>Fund your sinking funds.</li>
</ol>

<h2>The bottom line</h2>
<p>If you're disciplined with money, adjusting your withholding gives you control of your cash all year. If you'd rather have a forced savings plan, a refund works, just know what it is. Either way, run the IRS estimator once a year so the choice is yours, not an accident.</p>

<p class="art-note">Tax rules change and individual situations vary. Consider talking with a tax professional. This article is for education only and isn't tax advice.</p>
`},
  "20-painless-ways-to-cut-monthly-bills": {
    cat:"personal-finance",
    title:"20 painless ways to cut monthly bills",
    dek:"You don't need to give up everything you enjoy to save money. These 20 moves trim recurring bills, most in under an hour, and the savings repeat every month.",
    date:"Nov 17, 2026", read:"7 min read",
    seo:"How to Lower Your Monthly Bills: 20 Easy Ways to Save",
    faq:[["What bills can I negotiate?", "Internet, cable, phone plans, car and home insurance, credit card interest rates and some medical bills are often negotiable. Ask for current promotions and mention competitor prices."], ["What is the fastest way to cut monthly expenses?", "Audit your subscriptions, shop your car insurance, and switch to a cheaper phone plan. Those three alone can save $100 a month for many households, and the savings repeat every month."], ["How do I find subscriptions I forgot about?", "Scan three months of bank and credit card statements for recurring charges. Many banking apps also list recurring payments in one place."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Recurring bills are the best place to save. Cut once and you save every month.</li>
<li>Start with the biggest bills: insurance, phone, internet and subscriptions.</li>
<li>Send every dollar you save to a goal, or it will quietly get spent.</li>
</ul></div>

<p>Cutting your latte saves a few dollars. Cutting a bill saves money every single month without any willpower. Here are 20 ways to lower recurring costs, grouped by category. Pick the five that fit you best and do them this week.</p>

<h2>Subscriptions and memberships</h2>
<ol>
<li><strong>Audit every subscription.</strong> Look through three months of bank and card statements. Most people find at least one subscription they forgot about.</li>
<li><strong>Rotate streaming services.</strong> Keep one or two at a time. Binge a show, cancel and switch next month.</li>
<li><strong>Switch to annual plans</strong> for services you'll definitely keep. They're often 15% to 20% cheaper than paying monthly.</li>
<li><strong>Check for bundles and perks.</strong> Your phone plan, credit card or another subscription may already include a streaming service or cloud storage you're paying for separately.</li>
<li><strong>Use your library.</strong> Many libraries offer free e-books, audiobooks, movies and even online courses.</li>
</ol>

<h2>Phone and internet</h2>
<ol start="6">
<li><strong>Try a prepaid or budget carrier.</strong> Many smaller carriers run on the same major networks for much less.</li>
<li><strong>Right-size your data.</strong> Check how much you actually use. Many people pay for unlimited data and use a fraction of it.</li>
<li><strong>Call your internet provider.</strong> Ask about current promotions or mention competitor prices. Retention departments often have discounts.</li>
<li><strong>Return rented equipment.</strong> Buying your own modem and router can pay for itself within a year.</li>
<li><strong>Check for low-income programs.</strong> Many internet providers offer discounted plans for qualifying households.</li>
</ol>

<h2>Insurance</h2>
<ol start="11">
<li><strong>Shop your car insurance every year.</strong> Rates for the same coverage can vary a lot between companies.</li>
<li><strong>Raise your deductibles,</strong> if your emergency fund can cover them. Going from a $250 to a $1,000 deductible can noticeably lower premiums.</li>
<li><strong>Bundle home or renters and auto</strong> with one insurer for a multi-policy discount.</li>
<li><strong>Ask about discounts:</strong> safe driver, good student, low mileage, paperless billing, paying in full and safe-driving tracking apps.</li>
</ol>

<h2>Utilities and home</h2>
<ol start="15">
<li><strong>Use a smart or programmable thermostat.</strong> Turning it back a few degrees while you sleep or are away adds up.</li>
<li><strong>Switch to LED bulbs</strong> and use smart power strips to stop "vampire" power drain.</li>
<li><strong>Check for utility programs.</strong> Many utilities offer free energy audits, rebates or budget billing to smooth out seasonal spikes.</li>
</ol>

<h2>Debt and banking</h2>
<ol start="18">
<li><strong>Ask for a lower credit card APR.</strong> If you've paid on time, call and ask. It sometimes works, and it costs nothing to try.</li>
<li><strong>Look at refinancing</strong> high-interest loans or moving card balances to a 0% balance transfer offer.</li>
<li><strong>Stop paying bank fees.</strong> Switch to a no-fee checking account, opt out of overdraft coverage and set low-balance alerts.</li>
</ol>

<div class="callout"><strong>How much could you save?</strong> Cancelling two subscriptions ($25), switching phone plans ($30) and shopping your car insurance ($40) adds up to about $95 a month, or more than $1,100 a year. Invested, that's real money over time.</div>

<h2>A simple script for negotiating</h2>
<p>Negotiating feels awkward, but it's often the fastest win. Try this:</p>
<p><em>"Hi, I've been a customer for [X] years. I'm reviewing my budget and I've seen lower prices from [competitor]. Are there any promotions or plans that could lower my bill? If not, I'd like to know my options for cancelling."</em></p>
<p>Be polite, be ready to actually switch, and ask to speak with the retention or loyalty department.</p>

<h2>Make the savings stick</h2>
<ol>
<li><strong>Track your wins.</strong> Write down each bill you cut and how much you're saving.</li>
<li><strong>Redirect the money immediately.</strong> Increase an automatic transfer to savings or debt by the same amount.</li>
<li><strong>Set a yearly reminder.</strong> Prices creep up. Review your bills every year.</li>
</ol>

<h2>The bottom line</h2>
<p>You don't have to give up what you love to save money. Cut the bills you don't notice, negotiate the ones you need and send every saved dollar to a goal. An hour of work this week can pay you back every month for years.</p>

<p class="art-note">Savings vary by provider and location. This article is for education only and isn't financial advice.</p>
`},
  "how-to-talk-about-money-with-your-partner": {
    cat:"personal-finance",
    title:"How to talk about money with your partner",
    dek:"Money is one of the most common sources of tension in relationships, and one of the best ways to build trust. Here's how to start the conversation and keep it going.",
    metaDesc:"How to talk about money with your partner without fighting: how to start the conversation, keep it going and turn a common source of tension into trust.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Talk About Money With Your Partner (Without Fighting)",
    faq:[["When should couples talk about money?", "Before big commitments like moving in, getting engaged or combining accounts, and then regularly. A short monthly money date keeps small issues from becoming big ones."], ["Should couples combine finances?", "There's no single right answer. Many couples use a joint account for shared bills plus separate personal accounts. Others combine everything or keep everything separate. Pick what feels fair to both of you."], ["How do couples split bills with different incomes?", "Many split shared costs in proportion to income. If one partner earns 60% of the household income, they cover 60% of shared bills, which often feels fairer than 50/50."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Start with goals and values, not numbers or blame.</li>
<li>Share the full picture: income, debts, credit and spending habits.</li>
<li>Pick a system for combining money that feels fair to both of you, then check in regularly.</li>
</ul></div>

<p>Many couples avoid talking about money until something goes wrong: a surprise bill, a hidden debt or an argument over a purchase. But couples who talk openly about money tend to make better decisions and feel more like a team. Here's how to have the conversation without it turning into a fight.</p>

<h2>Why money talks feel hard</h2>
<p>Money is never just money. It's tied to how you grew up, what you fear and what you dream about. One partner may have grown up watching parents struggle and now feels anxious about spending. The other may have learned that money is meant to be enjoyed. Neither is wrong. Understanding <em>why</em> you each feel the way you do makes the numbers much easier to discuss.</p>

<h2>Before the conversation</h2>
<ul>
<li><strong>Choose the right time.</strong> Not when you're tired, rushed or already arguing. Schedule it like a date: coffee on a Saturday morning works well.</li>
<li><strong>Set the tone.</strong> Say it's about working as a team, not judging each other.</li>
<li><strong>Do a little prep.</strong> Each of you can jot down your income, debts and rough monthly spending, plus one or two things you'd love to do with money.</li>
</ul>

<h2>Start with these questions</h2>
<p>Begin with values and goals before you get to the spreadsheets:</p>
<ol>
<li>What did money look like in your home growing up?</li>
<li>What does "financial security" mean to you?</li>
<li>What's one thing you'd love to do or have in the next five years?</li>
<li>What's your biggest money worry right now?</li>
<li>What's a purchase you think is worth spending a lot on? What feels wasteful to you?</li>
</ol>
<p>Listen more than you talk. You're trying to understand, not to win.</p>

<h2>Then share the full picture</h2>
<p>Once you trust each other, put everything on the table:</p>
<ul>
<li>Income from every source</li>
<li>Debts: student loans, credit cards, car loans, money owed to family</li>
<li>Credit scores</li>
<li>Savings and retirement accounts</li>
<li>Regular spending and subscriptions</li>
</ul>
<div class="callout"><strong>Be honest about debt.</strong> Hidden debt is one of the most damaging forms of "financial infidelity." It's much better to share it early, with a plan, than to have it discovered later.</div>

<h2>Choose how to combine your money</h2>
<p>There's no single right answer. Common setups include:</p>
<table class="weights">
<thead><tr><th>System</th><th>How it works</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>All joint</td><td>All income goes into shared accounts</td><td>Couples with fully shared goals and similar habits</td></tr>
<tr><td>Yours, mine and ours</td><td>A joint account for shared bills plus separate personal accounts</td><td>Most couples: shared goals with some independence</td></tr>
<tr><td>Fully separate</td><td>Each pays an agreed share of costs</td><td>New relationships, or couples who strongly value independence</td></tr>
</tbody></table>
<p>For uneven incomes, many couples split shared costs <strong>in proportion to income</strong>. If one partner earns 60% of the household income, they cover 60% of shared bills. That often feels fairer than a 50/50 split.</p>

<h2>Set ground rules</h2>
<ul>
<li><strong>A "check-in" amount:</strong> Agree that any purchase over a set amount ($200? $500?) gets discussed first.</li>
<li><strong>Personal spending money:</strong> Each person gets an amount to spend with no questions asked. This prevents a lot of arguments.</li>
<li><strong>Shared goals:</strong> Pick one or two to work on together, like an emergency fund, a vacation or paying off a credit card.</li>
</ul>

<h2>Keep the conversation going</h2>
<p>One talk isn't enough. Set up a regular <strong>money date</strong>, monthly or every couple of weeks, for about 30 minutes:</p>
<ol>
<li>Celebrate one win since last time.</li>
<li>Review spending against your plan.</li>
<li>Look at upcoming expenses.</li>
<li>Check progress on your shared goals.</li>
<li>Decide on one thing to adjust.</li>
</ol>
<p>Keep it short and positive. Order takeout or pour a glass of wine. Make it something you look forward to.</p>

<h2>When you disagree</h2>
<ul>
<li>Focus on the specific decision, not your partner's character. Say "I'm worried about this purchase," not "You're bad with money."</li>
<li>Look for the goal underneath: security, freedom, fun, status.</li>
<li>Try a compromise, like a trial period or splitting the difference.</li>
<li>If money arguments keep repeating, a financial counselor or couples therapist can help.</li>
</ul>

<h2>The bottom line</h2>
<p>Talking about money is a skill, and like any skill it gets easier with practice. Start with values, share the full picture, pick a fair system and check in regularly. The goal isn't to agree on everything. It's to make decisions as a team.</p>

<p class="art-note">If you're in a relationship where money is used to control or limit you, that's a form of financial abuse. Support is available through the National Domestic Violence Hotline at 1-800-799-7233. This article is for education only and isn't financial advice.</p>
`},
  "index-funds-vs-etfs-whats-the-difference": {
    cat:"investing",
    title:"Index funds vs. ETFs: what's the difference?",
    dek:"They're often described as rivals, but an ETF can be an index fund, and many index funds come in both forms. Here's what actually separates them and how to choose.",
    metaDesc:"An ETF can be an index fund, and many index funds come in both forms. Here's what really separates index funds and ETFs, and how to choose between them.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Index Funds vs. ETFs: What's the Difference and Which Should You Buy?",
    faq:[["ETF vs. index fund: which is better?", "Neither is better for everyone. A low-cost index ETF is usually the better fit in a taxable brokerage account or when you invest small amounts. A low-cost index mutual fund is often easier for automatic investing and inside a 401(k). The fees and what the fund tracks matter far more than the wrapper."], ["Is an ETF an index fund?", "Many are. 'Index fund' describes the strategy of tracking a market index, while 'ETF' describes how the fund trades. Most popular ETFs are index funds, but some ETFs are actively managed."], ["What is a good expense ratio for an index fund?", "For a broad U.S. stock index fund or ETF, under 0.10% is excellent and under 0.20% is good."], ["Can you lose money in an index fund?", "Yes. Index funds rise and fall with the market, so they can lose value, especially in the short term. Over long periods, broad stock indexes have historically grown."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>An <strong>index fund</strong> is a strategy: it tracks a market index instead of picking stocks.</li>
<li>An <strong>ETF</strong> is a wrapper: a fund that trades on the stock market like a share.</li>
<li>Many popular ETFs <em>are</em> index funds. The real choice is usually between an index <strong>mutual fund</strong> and an index <strong>ETF</strong>, and both can be excellent.</li>
</ul></div>

<p><strong>The quick answer:</strong> an index fund is <em>what</em> a fund does, tracking a market index. An ETF is <em>how</em> it trades, on the stock market during the day. Many funds are both. So the real question is usually index mutual fund vs. index ETF, and the comparison table below shows the differences.</p>

<p>If you've started reading about investing, you've probably seen advice like "just buy index funds" next to "ETFs are the best way to start." It sounds like two competing options. They aren't, exactly. Once you see how the terms fit together, the choice gets much simpler.</p>

<h2>What is an index fund?</h2>
<p>An index fund owns all, or a representative sample, of the investments in a market index, such as the S&amp;P 500 (500 large U.S. companies) or a "total market" index covering thousands of stocks. It doesn't try to beat the market. It tries to <em>be</em> the market.</p>
<p>Why that's powerful:</p>
<ul>
<li><strong>Low costs.</strong> There are no expensive analysts picking stocks. In 2025 the average index equity mutual fund cost investors just 0.05% a year, according to the Investment Company Institute.</li>
<li><strong>Instant diversification.</strong> One fund can hold hundreds or thousands of companies.</li>
<li><strong>Strong long-term results.</strong> Over long periods, most actively managed funds fail to beat their index after fees.</li>
</ul>

<h2>What is an ETF?</h2>
<p>An exchange-traded fund is a fund that trades on a stock exchange throughout the day, just like an individual stock. Most ETFs track an index, so they're index funds too. Some ETFs are actively managed, and some track narrow or complex strategies.</p>

<h2>The real comparison: index mutual fund vs. index ETF</h2>
<table class="weights">
<thead><tr><th></th><th>Index mutual fund</th><th>Index ETF</th></tr></thead>
<tbody>
<tr><td>How you buy</td><td>Directly from the fund company or a brokerage, at one price after the market closes</td><td>Like a stock, at the market price during the trading day</td></tr>
<tr><td>Minimum investment</td><td>Sometimes $1,000 to $3,000; some are $0</td><td>The price of one share, or $1 with fractional shares</td></tr>
<tr><td>Automatic investing</td><td>Easy: invest exact dollar amounts on a schedule</td><td>Depends on the brokerage; many now allow it</td></tr>
<tr><td>Costs</td><td>Very low for broad index funds</td><td>Very low for broad index ETFs</td></tr>
<tr><td>Tax efficiency (taxable accounts)</td><td>Good</td><td>Usually better, thanks to how ETFs are built</td></tr>
<tr><td>Moving to another brokerage</td><td>Some funds are only available at one company</td><td>Can be held at almost any brokerage</td></tr>
</tbody></table>

<h3>Why ETFs tend to be more tax-efficient</h3>
<p>When mutual fund investors cash out, the fund sometimes has to sell holdings, which can create capital gains distributions for <em>everyone</em> in the fund. ETFs usually handle redemptions in a way that avoids selling, so they distribute fewer taxable gains. This only matters in a regular taxable brokerage account. In a 401(k) or IRA, it doesn't matter.</p>

<h2>Which one should you choose?</h2>
<h3>Choose an index ETF if…</h3>
<ul>
<li>You're investing in a regular taxable brokerage account.</li>
<li>You're starting small and want to buy with any amount.</li>
<li>You want flexibility to move your account to any brokerage.</li>
</ul>
<h3>Choose an index mutual fund if…</h3>
<ul>
<li>You want to automatically invest an exact dollar amount every payday.</li>
<li>You're investing inside a 401(k), where mutual funds are often the only option.</li>
<li>You like not seeing prices bounce around during the day. It removes the temptation to trade.</li>
</ul>
<div class="callout"><strong>Honest answer:</strong> For a long-term investor, the difference between a low-cost S&amp;P 500 index mutual fund and a low-cost S&amp;P 500 index ETF is tiny. Picking a broad, cheap fund and investing consistently matters far more than which wrapper it comes in.</div>

<h2>What to look for in any index fund or ETF</h2>
<ol>
<li><strong>Expense ratio:</strong> For broad U.S. stock index funds, look for well under 0.20%, ideally under 0.10%.</li>
<li><strong>What it tracks:</strong> Broad indexes (total market, S&amp;P 500, total international, total bond) are best for most people.</li>
<li><strong>Size and trading volume:</strong> For ETFs, larger, heavily traded funds usually have tighter bid-ask spreads (the small gap between buying and selling prices).</li>
<li><strong>Tracking:</strong> A good fund stays very close to its index's return.</li>
</ol>

<h2>Watch out for these</h2>
<ul>
<li><strong>Leveraged and inverse ETFs</strong> (often labeled 2x, 3x or "short"). They're built for short-term trading and can lose value over time even if the market goes nowhere.</li>
<li><strong>Very narrow themes,</strong> such as a single trend or technology. They're more concentrated and often more expensive.</li>
<li><strong>Overtrading.</strong> Being able to trade ETFs all day is a feature, not an invitation.</li>
</ul>

<h2>The bottom line</h2>
<p>"Index fund" describes <em>what</em> a fund owns. "ETF" describes <em>how</em> you buy it. For most people, a broad, low-cost index fund, in either form, is one of the best investing tools available. Pick the one that fits your account, then focus on investing regularly.</p>

<p class="art-note">Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't investment advice.</p>
`},
  "roth-ira-vs-traditional-ira-simply-explained": {
    cat:"investing",
    title:"Roth IRA vs. traditional IRA, simply explained",
    dek:"Both help you save for retirement with big tax advantages. The difference is when you pay the tax: now or later. Here's how to pick, with 2026 and 2027 limits.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"Roth IRA vs. Traditional IRA: Which Is Better for You? (2027 Limits)",
    faq:[["What is the Roth IRA contribution limit for 2027?", "$7,500 in total across all your IRAs, or $8,600 if you're 50 or older. The limit is the same as in 2026 and is shared between Roth and traditional IRAs."], ["What is the Roth IRA income limit for 2027?", "For 2027, eligibility phases out between $158,000 and $173,000 of income for single filers, and between $250,000 and $260,000 for married couples filing jointly. For 2026 contributions, the ranges are $153,000 to $168,000 and $242,000 to $252,000."], ["Can I withdraw from a Roth IRA before 59 1/2?", "You can withdraw your contributions at any time, tax- and penalty-free. Earnings generally need you to be 59 1/2 and have had a Roth for five years to come out tax-free."], ["Can I have a 401(k) and a Roth IRA?", "Yes. You can contribute to both in the same year, as long as you meet the Roth IRA's income rules."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Traditional IRA:</strong> You may get a tax deduction now and pay tax when you withdraw in retirement.</li>
<li><strong>Roth IRA:</strong> You pay tax now, and qualified withdrawals in retirement are tax-free.</li>
<li>For 2026 and 2027, you can contribute up to <strong>$7,500</strong> a year in total across your IRAs ($8,600 if you're 50 or older).</li>
</ul></div>

<p>An IRA (individual retirement account) is an account you open yourself, separate from any workplace plan, that gives your investments special tax treatment. The big question is which type to choose. It mostly comes down to one thing: <strong>do you expect your tax rate to be higher now or in retirement?</strong></p>

<h2>Side by side</h2>
<table class="weights">
<thead><tr><th></th><th>Traditional IRA</th><th>Roth IRA</th></tr></thead>
<tbody>
<tr><td>Tax break</td><td>Contributions may be tax-deductible now</td><td>No deduction now</td></tr>
<tr><td>Growth</td><td>Tax-deferred</td><td>Tax-free</td></tr>
<tr><td>Withdrawals in retirement</td><td>Taxed as ordinary income</td><td>Tax-free if qualified</td></tr>
<tr><td>Contribution limit (2026 and 2027)</td><td colspan="2">$7,500 combined; $8,600 if 50+</td></tr>
<tr><td>Income limits to contribute</td><td>None, but deductibility can phase out if you have a workplace plan</td><td>Yes. In 2027 it phases out at $158,000–$173,000 (single) and $250,000–$260,000 (married filing jointly). For 2026: $153,000–$168,000 and $242,000–$252,000</td></tr>
<tr><td>Required minimum distributions</td><td>Yes, starting in your 70s</td><td>None for the original owner</td></tr>
<tr><td>Early access to contributions</td><td>Generally taxed plus a 10% penalty before 59½</td><td>Contributions (not earnings) can be withdrawn any time, tax- and penalty-free</td></tr>
</tbody></table>

<h2>How the tax trade-off works</h2>
<p>Imagine you put $7,500 into an IRA and it grows to $60,000 by retirement.</p>
<ul>
<li><strong>Traditional:</strong> You might save on taxes this year. In retirement, all $60,000 is taxed as income when you withdraw it.</li>
<li><strong>Roth:</strong> You pay taxes on the $7,500 this year. In retirement, the full $60,000 is yours, tax-free.</li>
</ul>
<p>If your tax rate in retirement is <em>higher</em> than today, the Roth wins. If it's <em>lower</em>, the traditional IRA usually wins. If it's the same, they come out about even.</p>

<h2>When a Roth IRA usually makes sense</h2>
<ul>
<li>You're early in your career and in a lower tax bracket than you expect to be later.</li>
<li>You want tax-free income in retirement and flexibility to manage taxes then.</li>
<li>You value being able to withdraw your contributions in an emergency.</li>
<li>You'd like to avoid required minimum distributions.</li>
</ul>

<h2>When a traditional IRA usually makes sense</h2>
<ul>
<li>You're in your peak earning years and a high tax bracket now.</li>
<li>You expect a lower income in retirement.</li>
<li>Your income is too high to contribute to a Roth directly, though you may still be able to use a "backdoor Roth." Talk with a tax professional first.</li>
<li>You need the deduction to lower your taxable income this year.</li>
</ul>

<div class="callout"><strong>Can't decide? Split it.</strong> Nobody knows future tax rates. Having some money in each type ("tax diversification") gives you flexibility to choose which account to withdraw from in retirement.</div>

<h2>Common questions</h2>
<h3>Can I have both an IRA and a 401(k)?</h3>
<p>Yes. You can contribute to both. If you or your spouse is covered by a workplace plan, your traditional IRA deduction may be limited based on income, but you can still contribute.</p>
<h3>Can I have both a Roth and a traditional IRA?</h3>
<p>Yes, but the $7,500 limit is shared between them. You could put $4,000 in one and $3,500 in the other.</p>
<h3>What's the deadline?</h3>
<p>You can generally make contributions for a tax year until that year's tax filing deadline, usually in mid-April of the following year. That means early 2027 is still a window for 2026 contributions, under the 2026 income limits.</p>
<h3>What does "qualified" mean for Roth withdrawals?</h3>
<p>Generally, you must be at least 59½ and have had a Roth IRA for at least five years for earnings to come out tax-free.</p>
<h3>Do I need earned income?</h3>
<p>Yes. You (or your spouse, if filing jointly) need earned income at least equal to what you contribute.</p>

<h2>How to open one</h2>
<ol>
<li>Choose a low-cost brokerage.</li>
<li>Open a Roth or traditional IRA online. It takes about 15 minutes.</li>
<li>Fund it with a transfer from your bank account, and set up automatic monthly contributions if you can.</li>
<li><strong>Invest the money.</strong> Many people forget this step and leave contributions sitting in cash. A broad index fund or target-date fund is a simple choice.</li>
</ol>

<h2>The bottom line</h2>
<p>Roth means pay tax now and none later. Traditional means a possible tax break now and pay tax later. If you're unsure and eligible, a Roth is a great default for many younger savers. Most importantly, open one, contribute regularly and invest the money.</p>

<p class="art-note">Limits shown are for 2026 and 2027, from <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" target="_blank" rel="noopener">the IRS</a>, and change over time. Tax situations vary, so consider consulting a tax professional. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't tax or investment advice.</p>
`},
  "how-to-start-investing-with-100": {
    cat:"investing",
    title:"How to start investing with $100",
    dek:"You don't need thousands of dollars to start investing. With $100 and the right first steps, you can own a slice of thousands of companies by this afternoon.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Start Investing With $100: A Beginner's Step-by-Step Guide",
    faq:[["Can you really start investing with $100?", "Yes. Many brokerages have $0 minimums, no trading commissions and fractional shares, so $100 can buy a slice of a broad index fund holding hundreds of companies."], ["What should a beginner invest $100 in?", "A broad, low-cost index fund or ETF, such as a total U.S. stock market or S&P 500 fund, or a target-date fund in a retirement account. Skip single 'hot' stocks for now."], ["How much will $100 a month be worth in 30 years?", "About $113,000 at a 7% average annual return, even though you'd only put in $36,000. Real returns vary year to year."], ["Should I pay off debt before investing?", "If you have credit card debt at 20% or more, paying it down usually comes first. Do grab any employer 401(k) match, though, because that's free money."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Many brokerages have $0 minimums, no trading commissions and fractional shares, so $100 is enough to start.</li>
<li>Put it in a broad, low-cost index fund or ETF, not a single "hot" stock.</li>
<li>The habit matters more than the first amount. $100 a month for 30 years at 7% grows to about $113,000.</li>
</ul></div>

<p>One of the biggest myths about investing is that you need a lot of money to begin. Not long ago, high minimums and trading fees made small investments impractical. Today, $100 can buy a diversified portfolio. Here's exactly how to do it.</p>

<h2>Before you invest: a quick checklist</h2>
<ul>
<li><strong>High-interest debt?</strong> If you're paying 20%+ on a credit card, paying it down is a guaranteed "return" that beats the stock market. Consider tackling it first.</li>
<li><strong>Emergency cushion?</strong> Have at least a small emergency fund so you won't need to sell investments when something goes wrong.</li>
<li><strong>Time horizon?</strong> Stock investing is for money you won't need for at least five years. Shorter-term money belongs in savings.</li>
</ul>

<h2>Step 1: Choose your account</h2>
<table class="weights">
<thead><tr><th>Account</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>401(k) at work</td><td>If your employer offers a match, start here. The match is free money.</td></tr>
<tr><td>Roth IRA</td><td>Long-term retirement savings with tax-free growth. A great choice for many beginners.</td></tr>
<tr><td>Taxable brokerage account</td><td>Flexible investing for goals other than retirement. No contribution limits or withdrawal rules.</td></tr>
</tbody></table>

<h2>Step 2: Pick a brokerage</h2>
<p>Look for:</p>
<ul>
<li>$0 account minimums and $0 commissions on stock and ETF trades</li>
<li><strong>Fractional shares</strong>, so you can buy $10 of a fund even if one share costs $500</li>
<li>Automatic recurring investments</li>
<li>A simple app and good customer support</li>
</ul>
<p>Most large, well-known brokerages now offer all of these.</p>

<h2>Step 3: Choose what to buy</h2>
<p>With $100, keep it simple and diversified. Three beginner-friendly options:</p>
<ol>
<li><strong>A total U.S. stock market or S&amp;P 500 index fund or ETF.</strong> You own a small piece of hundreds or thousands of companies, for a very low fee.</li>
<li><strong>A total world stock index fund.</strong> U.S. and international companies in one fund.</li>
<li><strong>A target-date fund,</strong> named for the year you plan to retire, like 2060. It holds a mix of stocks and bonds and automatically becomes more conservative over time. It's a great "set it and forget it" option, especially in an IRA.</li>
</ol>
<div class="callout"><strong>Skip for now:</strong> individual "hot" stocks, crypto, options and anything promising fast gains. With a small amount, one bad pick can wipe out most of it. Diversification protects you.</div>

<h2>Step 4: Buy, then automate</h2>
<ol>
<li>Transfer your $100 from your bank to your new account.</li>
<li>Search for your chosen fund's ticker symbol.</li>
<li>Enter the dollar amount to invest, using fractional shares if needed, and confirm.</li>
<li>Set up a <strong>recurring investment</strong>, even $25 or $50 every payday.</li>
<li>Turn on <strong>dividend reinvestment</strong> so dividends automatically buy more shares.</li>
</ol>

<h2>What $100 a month can become</h2>
<p>Assuming an average 7% annual return (real returns vary year to year):</p>
<table class="weights">
<thead><tr><th>Years</th><th>You put in</th><th>Could grow to</th></tr></thead>
<tbody>
<tr><td>10</td><td>$12,000</td><td>~$17,000</td></tr>
<tr><td>20</td><td>$24,000</td><td>~$49,000</td></tr>
<tr><td>30</td><td>$36,000</td><td>~$113,000</td></tr>
</tbody></table>
<p>Most of that 30-year total comes from growth, not deposits. That's compounding, and it rewards starting early far more than starting big.</p>

<h2>Beginner mistakes to avoid</h2>
<ul>
<li><strong>Checking your balance every day.</strong> Markets swing. Daily checking leads to emotional decisions.</li>
<li><strong>Selling in a downturn.</strong> Drops are normal. Historically, patient investors who stayed invested have recovered and grown.</li>
<li><strong>Chasing what's hot.</strong> By the time something is trending on social media, the easy gains are often gone.</li>
<li><strong>Paying high fees.</strong> A 1% yearly fee can quietly take a large share of your long-term growth.</li>
<li><strong>Waiting for the "right time."</strong> Time in the market beats timing the market.</li>
</ul>

<h2>The bottom line</h2>
<p>$100 is enough to become an investor today. Open the right account, buy a broad, low-cost fund, automate small contributions and leave it alone. The amount will grow with your income. The habit is what makes the difference.</p>

<p class="art-note">Return figures are hypothetical and assume a steady 7% annual return for illustration; actual returns vary and aren't guaranteed. Investing involves risk, including loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't investment advice.</p>
`},
  "what-is-an-expense-ratio-and-why-it-matters": {
    cat:"investing",
    title:"What is an expense ratio and why it matters",
    dek:"It's a fee you never see on a bill, and that's exactly why it's easy to ignore. Over a lifetime of investing, the difference between a cheap fund and an expensive one can reach tens of thousands of dollars.",
    metaDesc:"What is an expense ratio? It's a yearly fund fee you never see on a bill. Over a lifetime, a cheap fund vs. a costly one can cost tens of thousands of dollars.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"What Is an Expense Ratio? What's Good and Why It Matters",
    faq:[["What is a good expense ratio?", "For broad stock or bond index funds, under 0.10% is excellent and under 0.20% is good. Actively managed funds often charge 0.50% to 1% or more."], ["How is an expense ratio charged?", "It's taken automatically from the fund's assets throughout the year, so you never get a bill. The returns you see are already after the fee."], ["Is a 1% expense ratio high?", "Yes, by today's standards. Investing $500 a month for 30 years, a 1% fund could leave you about $92,000 less than a 0.05% fund, assuming the same 7% market return."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>An expense ratio is the yearly fee a fund charges, as a percentage of your investment.</li>
<li>It's taken automatically from the fund's returns, so you never see a bill.</li>
<li>Investing $500 a month for 30 years, the difference between a 0.05% fund and a 1% fund could be about <strong>$92,000</strong>.</li>
</ul></div>

<p>When you buy a mutual fund or ETF, you pay the fund company to run it. That cost is the <strong>expense ratio</strong>. It's one of the few things in investing you can control completely, and one of the best predictors of how much of the market's return you'll actually keep.</p>

<h2>How it works</h2>
<p>An expense ratio of 0.10% means you pay $1 a year for every $1,000 invested. The fee isn't charged separately. It's quietly deducted from the fund's assets, so the returns you see are already net of fees.</p>
<table class="weights">
<thead><tr><th>Expense ratio</th><th>Yearly cost on $10,000</th><th>Yearly cost on $100,000</th></tr></thead>
<tbody>
<tr><td>0.03%</td><td>$3</td><td>$30</td></tr>
<tr><td>0.10%</td><td>$10</td><td>$100</td></tr>
<tr><td>0.50%</td><td>$50</td><td>$500</td></tr>
<tr><td>1.00%</td><td>$100</td><td>$1,000</td></tr>
</tbody></table>

<h2>Why small percentages become big money</h2>
<p>Fees compound just like returns, but against you. Every dollar paid in fees is a dollar that never gets to grow. Here's someone investing <strong>$500 a month for 30 years</strong>, assuming the market returns 7% a year before fees:</p>
<table class="weights">
<thead><tr><th>Expense ratio</th><th>Ending balance</th><th style="width:34%"></th></tr></thead>
<tbody>
<tr><td>0.05%</td><td class="pct">~$579,000</td><td><div class="wbar"><i style="width:100%"></i></div></td></tr>
<tr><td>0.40%</td><td class="pct">~$543,000</td><td><div class="wbar"><i style="width:94%"></i></div></td></tr>
<tr><td>1.00%</td><td class="pct">~$487,000</td><td><div class="wbar"><i style="width:84%"></i></div></td></tr>
</tbody></table>
<p>Same deposits, same market. The only difference is the fee, and the gap between the cheapest and the most expensive is about <strong>$92,000</strong>.</p>

<h2>What's a "good" expense ratio?</h2>
<p>Fees have fallen dramatically. According to the Investment Company Institute, the average expense ratio investors paid for equity mutual funds dropped from 1.04% in 1996 to 0.40% in 2025. Index equity mutual funds averaged just 0.05%. A rough guide:</p>
<ul>
<li><strong>Broad stock or bond index funds and ETFs:</strong> under 0.10% is excellent; under 0.20% is good.</li>
<li><strong>Target-date funds:</strong> under 0.30% is reasonable; index-based versions are often much cheaper.</li>
<li><strong>Actively managed funds:</strong> often 0.50% to 1%+. Ask whether the manager is really likely to earn that back.</li>
<li><strong>Specialty or niche ETFs:</strong> often 0.30% to 0.75%+.</li>
</ul>

<h2>Do more expensive funds perform better?</h2>
<p>Usually, no. Research has repeatedly found that most actively managed funds trail their benchmark index over long periods, largely because of their higher costs. A low fee doesn't guarantee great performance, but a high fee is a guaranteed headwind.</p>

<h2>Other costs to watch</h2>
<p>The expense ratio isn't the only fee investors pay:</p>
<ul>
<li><strong>Sales loads:</strong> a commission of up to several percent when you buy or sell some mutual funds. Look for "no-load" funds.</li>
<li><strong>Advisory fees:</strong> often around 1% a year of your assets, charged on top of fund expenses.</li>
<li><strong>Account fees:</strong> annual maintenance or inactivity fees at some brokerages.</li>
<li><strong>401(k) administrative fees:</strong> check your plan's annual fee disclosure.</li>
</ul>

<h2>How to find a fund's expense ratio</h2>
<ol>
<li>Search the fund's ticker symbol on your brokerage's site or the fund company's website.</li>
<li>Look for "expense ratio" or "net expense ratio" on the summary page.</li>
<li>For your 401(k), check the plan's investment lineup or fee disclosure document.</li>
</ol>

<h2>What to do today</h2>
<ol>
<li>List every fund you own and its expense ratio.</li>
<li>Flag anything above 0.50% and ask whether a cheaper option holds similar investments.</li>
<li>In your 401(k), see if a low-cost index fund is available. Most plans have at least one.</li>
<li>In taxable accounts, consider any capital gains taxes before switching funds.</li>
</ol>

<h2>The bottom line</h2>
<p>You can't control the market, but you can control what you pay. Choosing low-cost funds is one of the simplest, most reliable ways to keep more of your returns, and over decades it can be worth as much as years of extra saving.</p>

<p class="art-note">Examples are hypothetical and assume steady returns; actual results vary. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't investment advice.</p>
`},
  "dollar-cost-averaging-explained": {
    cat:"investing",
    title:"Dollar-cost averaging, explained",
    dek:"Investing the same amount on a regular schedule takes emotion out of the market. Here's how dollar-cost averaging works, what the research says, and when investing all at once is better.",
    metaDesc:"What is dollar-cost averaging? Investing the same amount on a schedule takes emotion out of it. Here's what the research says and when a lump sum is better.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"What Is Dollar-Cost Averaging? Does It Beat Investing a Lump Sum?",
    faq:[["Is dollar-cost averaging a good strategy?", "For money you earn over time, yes. Investing a fixed amount every payday builds the habit and removes the temptation to time the market."], ["Is it better to invest a lump sum or dollar-cost average?", "Historically, investing a lump sum right away beat spreading it out about two-thirds of the time, according to Vanguard's research. Spreading it out can still make sense if a big early drop would make you panic."], ["Should I stop investing when the market drops?", "No. That's when dollar-cost averaging works best, because each fixed investment buys more shares at lower prices."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Dollar-cost averaging (DCA) means investing a fixed amount on a regular schedule, no matter what the market is doing.</li>
<li>If you invest from each paycheck, you're already doing it, and that's a great habit.</li>
<li>If you have a lump sum, investing it all at once has historically come out ahead about two-thirds of the time, but DCA can reduce regret.</li>
</ul></div>

<p>Trying to "buy low and sell high" sounds simple. In practice, almost nobody can predict when the market will rise or fall. Dollar-cost averaging sidesteps the problem completely: you stop trying to time the market and simply invest on a schedule.</p>

<h2>How it works</h2>
<p>Say you invest $200 on the first of every month into an index fund. When prices are high, your $200 buys fewer shares. When prices drop, the same $200 buys more shares.</p>
<table class="weights">
<thead><tr><th>Month</th><th>Investment</th><th>Share price</th><th>Shares bought</th></tr></thead>
<tbody>
<tr><td>January</td><td>$200</td><td>$50</td><td>4.0</td></tr>
<tr><td>February</td><td>$200</td><td>$40</td><td>5.0</td></tr>
<tr><td>March</td><td>$200</td><td>$25</td><td>8.0</td></tr>
<tr><td>April</td><td>$200</td><td>$50</td><td>4.0</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$800</strong></td><td>Avg. price: $41.25</td><td><strong>21.0</strong></td></tr>
</tbody></table>
<p>You bought 21 shares for $800, an average cost of about <strong>$38.10 a share</strong>, which is <em>lower</em> than the average market price of $41.25. You automatically bought more when prices were low. Once the price recovered to $50, your shares were worth $1,050.</p>

<h2>The benefits</h2>
<ul>
<li><strong>Removes emotion.</strong> You don't have to decide whether "now is a good time." Fear and excitement both lead to bad decisions.</li>
<li><strong>Turns downturns into opportunities.</strong> Market drops mean your regular investment buys more.</li>
<li><strong>Builds a habit.</strong> Investing becomes automatic, like paying a bill.</li>
<li><strong>Fits how most people earn.</strong> Investing a set amount from each paycheck is natural.</li>
</ul>

<h2>DCA vs. investing a lump sum all at once</h2>
<p>This is where it gets interesting. If you <em>already have</em> a large sum, such as an inheritance, a bonus or money from selling a house, should you invest it all now or spread it out?</p>
<p>Vanguard studied this using market data from 1976 to 2022. Investing a lump sum right away beat spreading it out over a year about <strong>68% of the time</strong>. The reason is simple: markets rise more often than they fall, so money waiting on the sidelines usually misses gains.</p>
<p>But DCA beat holding the money in cash most of the time, and it does better during the less common periods when markets fall soon after you invest.</p>

<div class="callout"><strong>So which should you choose?</strong> If you can handle seeing your investment drop soon after you buy, investing the lump sum has better odds. If a big early drop would make you panic and sell, or keep you from investing at all, spreading it over 3 to 12 months is a perfectly reasonable compromise.</div>

<h2>Common questions</h2>
<h3>How often should I invest?</h3>
<p>Matching your pay schedule (every two weeks or monthly) works well. The exact frequency matters far less than being consistent.</p>
<h3>Should I stop during a market crash?</h3>
<p>No. That's when DCA does its best work, because you're buying more shares at lower prices. Stopping during a downturn defeats the purpose.</p>
<h3>Does DCA guarantee a profit?</h3>
<p>No. It reduces the risk of investing everything at a bad moment, but it can't protect you if the investment itself falls over the long term. That's why it works best with diversified funds.</p>
<h3>What should I DCA into?</h3>
<p>Broad, low-cost index funds or target-date funds are ideal. DCA into a single risky stock still carries a lot of single-stock risk.</p>

<h2>How to set it up</h2>
<ol>
<li>Choose your account: a 401(k), IRA or brokerage account.</li>
<li>Pick a diversified, low-cost fund.</li>
<li>Set up an automatic recurring investment on payday.</li>
<li>Turn on dividend reinvestment.</li>
<li>Raise the amount whenever your income goes up.</li>
<li>Then ignore the daily market news.</li>
</ol>

<h2>The bottom line</h2>
<p>For money you earn over time, dollar-cost averaging is one of the simplest, most effective investing habits there is. For money you already have, investing it all at once usually wins, but DCA is a fine choice if it helps you get invested and stay invested.</p>

<p class="art-note">Examples are hypothetical. Past performance doesn't guarantee future results. Investing involves risk. This article is for education only and isn't investment advice.</p>
`},
  "how-to-build-a-three-fund-portfolio": {
    cat:"investing",
    title:"How to build a three-fund portfolio",
    dek:"Three low-cost index funds can give you a globally diversified portfolio that's simple to manage and hard to beat. Here's how to build one and choose your mix.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Build a Three-Fund Portfolio (Simple Bogleheads Strategy)",
    faq:[["What are the three funds in a three-fund portfolio?", "A total U.S. stock market fund, a total international stock fund and a total U.S. bond market fund. Together they hold thousands of stocks and bonds at very low cost."], ["What is a good allocation for a three-fund portfolio?", "It depends on your timeline and comfort with risk. Someone 20 or more years from retirement might hold about 60% U.S. stocks, 30% international and 10% bonds, shifting toward bonds over time."], ["How often should I rebalance?", "Once a year, or when a fund drifts more than about 5 percentage points from its target. Directing new contributions to the underweight fund avoids selling."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A three-fund portfolio holds a <strong>total U.S. stock fund</strong>, a <strong>total international stock fund</strong> and a <strong>total bond fund</strong>.</li>
<li>Together they cover thousands of stocks and bonds worldwide, at very low cost.</li>
<li>Your main decision is the mix between stocks and bonds, which depends on your timeline and comfort with risk.</li>
</ul></div>

<p>Investing can feel like it requires dozens of funds and constant tinkering. It doesn't. The three-fund portfolio, popularized by the Bogleheads community (fans of Vanguard founder John Bogle), shows that three broad index funds can give you nearly everything a well-diversified investor needs.</p>

<h2>The three funds</h2>
<table class="weights">
<thead><tr><th>Fund</th><th>What it holds</th><th>Role</th></tr></thead>
<tbody>
<tr><td>1. Total U.S. stock market</td><td>Thousands of U.S. companies, large and small</td><td>Main growth engine</td></tr>
<tr><td>2. Total international stock</td><td>Thousands of companies in developed and emerging markets</td><td>Global diversification</td></tr>
<tr><td>3. Total U.S. bond market</td><td>Government and high-quality corporate bonds</td><td>Stability and income; cushions stock drops</td></tr>
</tbody></table>
<p>Most major fund companies offer all three as low-cost index mutual funds or ETFs, often for well under 0.10% a year.</p>

<h2>Why it works</h2>
<ul>
<li><strong>Maximum diversification:</strong> You own a slice of most of the world's public companies and the U.S. bond market.</li>
<li><strong>Rock-bottom costs:</strong> Broad index funds are among the cheapest investments available.</li>
<li><strong>Simplicity:</strong> Three funds are easy to understand, track and rebalance.</li>
<li><strong>No guessing:</strong> You don't need to pick sectors, countries or stocks.</li>
</ul>

<h2>Step 1: Choose your stock and bond mix</h2>
<p>Stocks grow more over long periods but swing more. Bonds grow less but steady the ride. A few sample mixes:</p>
<table class="weights">
<thead><tr><th>Profile</th><th>U.S. stocks</th><th>Int'l stocks</th><th>Bonds</th></tr></thead>
<tbody>
<tr><td>Aggressive (20+ years to go)</td><td>60%</td><td>30%</td><td>10%</td></tr>
<tr><td>Moderate (10–20 years)</td><td>45%</td><td>25%</td><td>30%</td></tr>
<tr><td>Conservative (near or in retirement)</td><td>30%</td><td>15%</td><td>55%</td></tr>
</tbody></table>
<p>One classic rule of thumb is to hold roughly your age, or your age minus 10 to 20, as a percentage in bonds. It's only a starting point. The right mix is one you can stick with during a market crash.</p>
<div class="callout"><strong>Gut check:</strong> If your portfolio dropped 30% in a year, which has happened before, would you hold steady or sell? If you'd sell, add more bonds. Ending up with a mix you'll abandon in a panic is worse than having a slightly lower expected return.</div>

<h2>Step 2: Decide your international share</h2>
<p>Common approaches range from about 20% to 40% of your <em>stock</em> money in international funds. Global market-weight is closer to the high end. Many investors land around 30%. International stocks add diversification because U.S. and foreign markets don't always move together.</p>

<h2>Step 3: Place funds in the right accounts</h2>
<p>If you have more than one account type, where you hold each fund can save taxes:</p>
<ul>
<li><strong>Bonds</strong> often fit best in tax-advantaged accounts like a 401(k) or traditional IRA, because their interest is taxed as ordinary income.</li>
<li><strong>U.S. and international stock funds</strong> are relatively tax-efficient in taxable accounts. International funds held in a taxable account may also qualify you for the foreign tax credit.</li>
<li>If your 401(k) lacks one of the three, use the closest option there and fill the gap in your IRA or brokerage account. Think of all your accounts as one portfolio.</li>
</ul>

<h2>Step 4: Rebalance once a year</h2>
<p>Over time, the investments that do well grow into a bigger share of your portfolio, so your mix drifts. Once a year (or when any fund is more than about 5 percentage points off target):</p>
<ol>
<li>Check your current percentages.</li>
<li>Direct new contributions to whichever fund is below target. This avoids selling and taxes.</li>
<li>If needed, sell some of the overweight fund and buy the underweight one, preferably inside tax-advantaged accounts.</li>
</ol>
<p>Rebalancing forces you to buy low and sell high, without any guessing.</p>

<h2>A simpler alternative: one fund</h2>
<p>If even three funds feels like too much, a <strong>target-date fund</strong> or a balanced "all-in-one" fund holds a similar mix inside a single fund and rebalances automatically. You pay a bit more in fees, but there's nothing to manage. Just don't combine a target-date fund with other funds unless you understand how they overlap.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Adding "just one more" fund.</strong> Extra funds usually overlap with what you already own and add complexity.</li>
<li><strong>Changing your mix after the market moves.</strong> Decide your mix when you're calm, and stick to it.</li>
<li><strong>Never rebalancing.</strong> Your risk level drifts without you noticing.</li>
<li><strong>Getting too conservative too early.</strong> Long-term goals need growth to beat inflation.</li>
</ul>

<h2>The bottom line</h2>
<p>Three low-cost index funds, a mix you can live with and a yearly rebalance: that's a complete investment plan. It's not exciting, and that's exactly why it works.</p>

<p class="art-note">Sample allocations are illustrative, not recommendations. Investing involves risk, including loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't investment advice.</p>
`},
  "term-vs-whole-life-insurance-which-do-you-need": {
    cat:"insurance",
    title:"Term vs. whole life insurance: which do you need?",
    dek:"One is simple, temporary and cheap. The other is permanent, complex and expensive. Here's how term and whole life insurance really compare, and why most families start with term.",
    metaDesc:"Term life is simple, temporary and cheap. Whole life is permanent, complex and expensive. Here's how they compare, and why most families start with term.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Term vs. Whole Life Insurance: Which Do You Really Need?",
    faq:[["Is term or whole life insurance better?", "For most families who need to replace income while kids are young or a mortgage is unpaid, term is better. It's far cheaper for the same coverage. Whole life fits specific needs like lifelong dependents or estate planning."], ["How much does term life insurance cost?", "A healthy 30-year-old non-smoker can often get a 20-year, $500,000 policy for roughly $20 to $30 a month in 2026. Rates depend on age, health and the insurer."], ["What happens when term life insurance ends?", "Coverage stops and nothing is paid out. Many policies let you convert to permanent coverage without a new medical exam, which is worth looking for when you buy."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Term life</strong> covers you for a set period, like 20 or 30 years. It's pure protection and very affordable.</li>
<li><strong>Whole life</strong> covers you for life and builds cash value, but costs many times more for the same death benefit.</li>
<li>Most people who need life insurance to protect dependents are well served by term.</li>
</ul></div>

<p>Life insurance exists for one main reason: to replace your income or cover your obligations if you die while people depend on you. Both term and whole life do that. The difference is in how long they last, what else they do and how much they cost.</p>

<h2>Term life insurance</h2>
<p>You choose a coverage amount and a term, typically 10, 20 or 30 years. If you die during the term, your beneficiaries get the death benefit, usually tax-free. If you outlive the term, the policy ends and nothing is paid out.</p>
<p><strong>Cost:</strong> Very low for young, healthy people. A healthy 30-year-old non-smoker can often get a 20-year, $500,000 policy for roughly $20 to $30 a month in 2026. Premiums stay the same for the whole term.</p>

<h2>Whole life insurance</h2>
<p>Whole life is a type of permanent insurance. It covers you for your entire life as long as you pay premiums, and it includes a <strong>cash value</strong> account that grows slowly at a guaranteed rate. You can borrow against the cash value or surrender the policy for it.</p>
<p><strong>Cost:</strong> High. The same $500,000 of coverage for that 30-year-old could cost several hundred dollars a month, often 10 times as much or more than term.</p>

<h2>Side by side</h2>
<table class="weights">
<thead><tr><th></th><th>Term life</th><th>Whole life</th></tr></thead>
<tbody>
<tr><td>How long it lasts</td><td>A set number of years</td><td>Your whole life</td></tr>
<tr><td>Premiums</td><td>Low; fixed for the term</td><td>High; usually fixed for life</td></tr>
<tr><td>Cash value</td><td>None</td><td>Yes, grows slowly</td></tr>
<tr><td>Complexity</td><td>Simple</td><td>Complex: fees, surrender charges, loan terms</td></tr>
<tr><td>Best for</td><td>Replacing income while dependents rely on you</td><td>Lifelong needs, certain estate-planning goals</td></tr>
</tbody></table>

<h2>"Buy term and invest the difference"</h2>
<p>This is the classic argument for term. Because term costs so much less, you can buy it and invest the money you save in a 401(k), IRA or index funds. For most people, those investments are likely to grow more over time than whole life cash value, and you keep control of the money.</p>
<div class="callout"><strong>Example:</strong> If term costs $25 a month and whole life costs $350, the difference is $325 a month. Invested for 20 years at a 6% average return, that's roughly $150,000, and you still had $500,000 of protection the whole time.</div>
<p>This only works if you actually invest the difference. If you'd spend it, whole life's forced savings could look more appealing, though it's an expensive way to save.</p>

<h2>When whole life (or other permanent insurance) can make sense</h2>
<ul>
<li><strong>Lifelong dependents,</strong> such as a child with special needs who will need support after you're gone.</li>
<li><strong>Estate planning</strong> for high-net-worth families, for example to provide money to pay estate taxes or to equalize an inheritance.</li>
<li><strong>Business needs,</strong> like funding a buy-sell agreement.</li>
<li><strong>You've already maxed out</strong> your 401(k), IRA and HSA and want another tax-advantaged option. Get unbiased advice first.</li>
</ul>

<h2>Questions to ask before buying whole life</h2>
<ul>
<li>How much of my first few years of premiums goes to commissions and fees?</li>
<li>What's the guaranteed cash value after 5, 10 and 20 years, and what's the surrender charge if I cancel?</li>
<li>What happens if I can't afford the premiums later?</li>
<li>How do policy loans affect the death benefit?</li>
</ul>
<p>Whole life is often sold by agents who earn large commissions on it. That doesn't make it bad, but it's a reason to get a second opinion, ideally from a fee-only financial planner who doesn't sell insurance.</p>

<h2>How to choose a term length</h2>
<p>Match your term to how long people will depend on your income:</p>
<ul>
<li>Until your youngest child finishes school or college.</li>
<li>Until your mortgage is paid off.</li>
<li>Until you expect to have enough saved that your family wouldn't need the payout.</li>
</ul>
<p>Some people "ladder" policies, for example a 30-year policy plus a 20-year policy, so coverage steps down as their needs shrink.</p>

<h2>Tips for buying term</h2>
<ol>
<li><strong>Buy while you're young and healthy.</strong> Rates are based on age and health when you apply.</li>
<li><strong>Compare several insurers.</strong> Prices for the same coverage vary, and an independent broker can shop many companies at once.</li>
<li><strong>Check the insurer's financial strength rating.</strong></li>
<li><strong>Look for a conversion option,</strong> which lets you convert to permanent coverage later without a new medical exam.</li>
<li><strong>Don't rely only on work coverage.</strong> Employer life insurance is often only 1 to 2 times your salary and usually ends if you leave the job.</li>
</ol>

<h2>The bottom line</h2>
<p>For most families, term life insurance provides the protection they need at a price they can afford, leaving more money to invest. Whole life has a place for specific needs, but it's a complex, expensive product, so understand exactly what you're buying.</p>

<p class="art-note">Rates are rough 2026 estimates for healthy non-smokers and vary by insurer, age, health and state. This article is for education only and isn't insurance or financial advice.</p>
`},
  "how-much-life-insurance-is-enough": {
    cat:"insurance",
    title:"How much life insurance is enough?",
    dek:"Too little leaves your family exposed; too much wastes money every month. Here's a simple way to calculate the coverage you actually need.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How Much Life Insurance Do I Need? A Simple Way to Calculate It",
    faq:[["How much life insurance do I need?", "A quick rule of thumb is 10 to 12 times your income. For a more accurate number, add up your debts, the income your family would need, your mortgage and education costs, then subtract savings and existing coverage."], ["Is life insurance through work enough?", "Usually not. Employer coverage is often only 1 to 2 times your salary and typically ends when you leave the job."], ["Do stay-at-home parents need life insurance?", "Often, yes. Replacing childcare, transportation and household work can cost tens of thousands of dollars a year, so many families insure both parents."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>If no one depends on your income, you may not need life insurance at all.</li>
<li>A quick rule of thumb is <strong>10 to 12 times your income</strong>, but a needs-based calculation is more accurate.</li>
<li>Add up what your family would need, subtract what you already have, and round up.</li>
</ul></div>

<p>Life insurance is about one question: <em>If I died tomorrow, how much money would the people who depend on me need?</em> Here's how to answer it.</p>

<h2>First: do you need life insurance?</h2>
<p><strong>You probably do if:</strong></p>
<ul>
<li>You have children or other dependents.</li>
<li>A spouse or partner relies on your income to pay the mortgage or bills.</li>
<li>Someone co-signed a debt with you, like a private student loan.</li>
<li>You're a stay-at-home parent. Replacing childcare and household work costs real money.</li>
</ul>
<p><strong>You may not if:</strong> you're single with no dependents, or you already have enough savings to cover your family's needs.</p>

<h2>Method 1: The quick rule of thumb</h2>
<p>Multiply your yearly income by <strong>10 to 12</strong>. If you earn $70,000, that's $700,000 to $840,000. It's a reasonable starting point but ignores your debts, savings and family situation.</p>

<h2>Method 2: The DIME method</h2>
<p>DIME stands for Debt, Income, Mortgage and Education. Add up:</p>
<table class="weights">
<thead><tr><th>Category</th><th>What to include</th><th>Example</th></tr></thead>
<tbody>
<tr><td><strong>D</strong>ebt</td><td>Car loans, credit cards, personal loans, plus final expenses</td><td>$30,000</td></tr>
<tr><td><strong>I</strong>ncome</td><td>Your income × the number of years your family would need it</td><td>$70,000 × 10 = $700,000</td></tr>
<tr><td><strong>M</strong>ortgage</td><td>Remaining mortgage balance</td><td>$250,000</td></tr>
<tr><td><strong>E</strong>ducation</td><td>Expected college or school costs for your kids</td><td>$100,000</td></tr>
<tr><td colspan="2"><strong>Total need</strong></td><td><strong>$1,080,000</strong></td></tr>
</tbody></table>

<h2>Step 3: Subtract what you already have</h2>
<ul>
<li>Savings and investments your family could use</li>
<li>Existing life insurance, including from work (but remember it usually ends if you change jobs)</li>
<li>Social Security survivor benefits, which can be significant for families with young children</li>
</ul>
<div class="callout"><strong>Example continued:</strong> Total need of $1,080,000, minus $80,000 in savings and $70,000 of work coverage, leaves $930,000. Round up and this family might choose a <strong>$1 million</strong> term policy.</div>

<h2>Adjust for your situation</h2>
<ul>
<li><strong>Your partner's income:</strong> If your partner earns a good income, they may need less replacement income from your policy.</li>
<li><strong>Childcare:</strong> If your death would mean paying for childcare that you currently provide, add it.</li>
<li><strong>Inflation:</strong> A payout that seems large today buys less in 15 years. Rounding up helps.</li>
<li><strong>Your plan for the money:</strong> If your family would invest the payout and draw from it, a larger amount can produce ongoing income.</li>
</ul>

<h2>Don't forget a stay-at-home parent</h2>
<p>A parent who doesn't earn a paycheck still provides enormous value: childcare, transportation, cooking and household management. Replacing those services can cost tens of thousands of dollars a year. Many families insure both parents.</p>

<h2>How long should coverage last?</h2>
<p>For most families, <strong>term life insurance</strong> is the best fit. Choose a term that lasts until:</p>
<ul>
<li>Your youngest child is financially independent.</li>
<li>Your mortgage is paid off.</li>
<li>Your savings would be enough to support your family.</li>
</ul>
<p>Because term life is relatively inexpensive for healthy people, buying a little more coverage than you think you need is often affordable.</p>

<h2>Review it regularly</h2>
<p>Revisit your coverage after major life events:</p>
<ul>
<li>Marriage or divorce</li>
<li>A new baby or adoption</li>
<li>Buying a home</li>
<li>A big raise or a career change</li>
<li>Paying off major debts</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><strong>Relying only on work coverage,</strong> which is often just 1 to 2 times your salary.</li>
<li><strong>Insuring only the main earner.</strong></li>
<li><strong>Waiting.</strong> Premiums rise with age and health issues.</li>
<li><strong>Not naming beneficiaries</strong> or forgetting to update them after life changes.</li>
<li><strong>Naming a minor child as a direct beneficiary.</strong> Consider a trust or a custodian instead. An estate attorney can help.</li>
</ul>

<h2>The bottom line</h2>
<p>Use 10 to 12 times your income as a starting point, then refine it with the DIME method and subtract what you already have. The right amount lets the people you love keep their home, stay on track and grieve without money worries.</p>

<p class="art-note">This article is for education only and isn't insurance or financial advice. Consider a licensed professional for your situation.</p>
`},
  "why-renters-insurance-is-the-best-deal-in-finance": {
    cat:"insurance",
    title:"Why renters insurance is the best deal in finance",
    dek:"For about the cost of a streaming subscription, renters insurance protects your belongings, covers you if someone gets hurt and pays for a hotel if your home becomes unlivable.",
    metaDesc:"Is renters insurance worth it? For about the cost of streaming, it protects your belongings, covers you if someone gets hurt and pays for a hotel after a fire.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"Is Renters Insurance Worth It? What It Covers and What It Costs",
    faq:[["How much is renters insurance a month?", "Typically about $13 to $23 a month in 2026, depending on where you live and how much coverage you choose."], ["What does renters insurance cover?", "Your belongings against risks like fire, theft and certain water damage, your liability if someone is hurt or you damage someone else's property, and extra living costs if your home becomes unlivable."], ["Does my landlord's insurance cover my stuff?", "No. Your landlord's policy covers the building, not your belongings or your personal liability."], ["Does renters insurance cover floods?", "No. Floods and earthquakes need separate policies."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Renters insurance typically costs about <strong>$13 to $23 a month</strong> in 2026, depending on the study and where you live.</li>
<li>It covers your belongings, your liability if someone is hurt and extra living costs if you're displaced.</li>
<li>Your landlord's insurance covers the building, not your stuff and not you.</li>
</ul></div>

<p>Many renters skip insurance because they assume they don't own enough to protect, or that their landlord's policy covers them. Both are usually wrong. For a small monthly cost, renters insurance offers some of the best value for money in personal finance.</p>

<h2>What renters insurance covers</h2>

<h3>1. Your personal property</h3>
<p>Your belongings are covered against risks like fire, smoke, theft, vandalism, certain water damage (such as a burst pipe) and windstorms. Coverage usually follows your belongings, too, so a laptop stolen from your car or a bag stolen while traveling may be covered.</p>

<h3>2. Personal liability</h3>
<p>If a guest slips in your apartment, or you accidentally cause damage to someone else's property (say your overflowing bathtub floods the unit below), liability coverage helps pay for their medical bills, repairs and legal costs. Policies often include $100,000 or more. This may be the most valuable part of the whole policy.</p>

<h3>3. Additional living expenses</h3>
<p>If a covered event like a fire makes your home unlivable, this helps pay for a hotel, restaurant meals and other extra costs while repairs happen.</p>

<h3>4. Medical payments to others</h3>
<p>Small medical bills for guests injured in your home, regardless of who was at fault.</p>

<h2>What it usually doesn't cover</h2>
<ul>
<li><strong>Floods and earthquakes.</strong> These require separate policies.</li>
<li><strong>Your roommate's belongings,</strong> unless they're named on your policy.</li>
<li><strong>High-value items above certain limits,</strong> like jewelry, watches or collectibles. Add a "rider" (extra coverage) for these.</li>
<li><strong>Pest damage and general wear and tear.</strong></li>
<li><strong>Your car.</strong> Auto insurance covers the car, though belongings stolen from it may be covered by renters insurance.</li>
</ul>

<h2>Why it's such a good deal</h2>
<p>Think about what it would cost to replace everything you own: clothes, furniture, electronics, kitchen gear, bedding. For most people, that adds up to $20,000 or more, far more than they'd guess. Now add potential liability for an injury lawsuit. Renters insurance protects against all of that for roughly the price of a couple of coffees a month.</p>
<div class="callout"><strong>Quick test:</strong> Walk through your home and estimate what it would cost to replace everything if it disappeared tomorrow. Could you afford it out of savings? If not, renters insurance is worth it.</div>

<h2>Key choices when buying</h2>
<h3>Replacement cost vs. actual cash value</h3>
<p><strong>Actual cash value</strong> pays what your items are worth today, after depreciation, so a five-year-old laptop might get you very little. <strong>Replacement cost</strong> pays what it costs to buy a new equivalent. Replacement cost costs a bit more, and it's usually worth it.</p>
<h3>Coverage amount</h3>
<p>Make a quick home inventory (photos or a video of each room work) to estimate your belongings' value. Many renters need $20,000 to $50,000 of property coverage.</p>
<h3>Deductible</h3>
<p>This is what you pay before insurance kicks in, often $250 to $1,000. A higher deductible lowers your premium, but make sure you could cover it from savings.</p>

<h2>How to save on renters insurance</h2>
<ul>
<li><strong>Bundle it with car insurance.</strong> Multi-policy discounts are common and can make renters insurance nearly free.</li>
<li><strong>Ask about safety discounts</strong> for smoke detectors, deadbolts and security systems.</li>
<li><strong>Pay annually</strong> instead of monthly if there's a discount.</li>
<li><strong>Compare a few quotes.</strong> Prices vary by insurer and location.</li>
</ul>

<h2>Filing a claim: be prepared</h2>
<ol>
<li>Keep a home inventory: photos, a video walkthrough and receipts for big purchases.</li>
<li>Store it in the cloud, not just on a device that could be lost in the same event.</li>
<li>After a loss, document the damage, file a police report if anything was stolen, and contact your insurer quickly.</li>
</ol>

<h2>The bottom line</h2>
<p>Renters insurance protects everything you own, shields you from lawsuits and gives you a place to stay if disaster strikes, all for a small monthly cost. If you rent and don't have it, getting a quote takes about 10 minutes.</p>

<p class="art-note">Average costs are 2026 estimates from several rate studies and vary by location and coverage. Coverage details vary by policy, so read yours carefully. This article is for education only and isn't insurance advice.</p>
`},
  "how-to-lower-your-car-insurance-premium": {
    cat:"insurance",
    title:"How to lower your car insurance premium",
    dek:"Full-coverage car insurance now averages well over $2,000 a year. Here are the moves that can lower your bill without leaving you underinsured.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"How to Lower Your Car Insurance: 9 Ways to Pay Less",
    faq:[["Why is my car insurance so expensive?", "Rates depend on your age, driving record, location, car model, coverage and, in most states, a credit-based insurance score. Rates have also risen nationally as repair costs have climbed."], ["How often should I shop for car insurance?", "Every year at renewal, and after big changes like moving, marriage, buying a car or a ticket dropping off your record. Prices for the same coverage vary a lot between insurers."], ["Does raising my deductible lower my premium?", "Yes. Going from $250 or $500 to $1,000 can noticeably lower your premium. Make sure your emergency fund can cover the deductible."], ["When should I drop full coverage?", "Consider dropping collision and comprehensive if their yearly cost is more than about 10% of your car's value and you could afford to replace the car. Never drop them on a financed or leased car."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Shopping around is the biggest lever. Different insurers can charge very different prices for the same driver.</li>
<li>Raising your deductible, bundling policies and asking for every discount can cut your premium further.</li>
<li>Don't save money by dropping liability coverage to state minimums. That can cost you far more after a serious accident.</li>
</ul></div>

<p>Car insurance has become a major household expense. Insurify's mid-2026 data put the national average for full coverage at about $2,237 a year, and other rate studies come in higher. The good news: many drivers are paying more than they need to. Here's how to bring your bill down.</p>

<h2>1. Shop around every year</h2>
<p>Insurers price risk differently, so quotes for the same coverage can vary by hundreds or even thousands of dollars. Get at least three quotes:</p>
<ul>
<li>When your policy renews</li>
<li>After a life change: moving, marriage, a new car or a ticket dropping off your record</li>
<li>If your rate jumps unexpectedly</li>
</ul>
<p>Compare the exact same coverage limits and deductibles so the comparison is fair. An independent agent can shop several companies at once.</p>

<h2>2. Raise your deductible</h2>
<p>Your deductible is what you pay out of pocket before collision or comprehensive coverage kicks in. Raising it from $250 or $500 to $1,000 can noticeably lower your premium. Just make sure your emergency fund can cover it.</p>

<h2>3. Bundle your policies</h2>
<p>Buying auto plus home or renters insurance from the same company often earns a multi-policy discount. Insuring multiple cars on one policy usually helps too.</p>

<h2>4. Ask about every discount</h2>
<p>Many discounts aren't applied automatically. Ask about:</p>
<ul>
<li>Safe driver or claims-free discounts</li>
<li>Good student discounts for young drivers</li>
<li>Defensive driving course completion</li>
<li>Low-mileage discounts if you drive less than average</li>
<li>Paying in full, autopay and paperless billing</li>
<li>Safety and anti-theft features on your car</li>
<li>Professional, alumni, employer or military affiliations</li>
</ul>

<h2>5. Try usage-based insurance</h2>
<p>"Telematics" programs use an app or a plug-in device to track how you drive: speed, hard braking, phone use and time of day. Safe drivers can earn meaningful discounts. If you often drive late at night or brake hard, it may not help, so ask how the program affects your rate before you join.</p>

<h2>6. Reconsider coverage on an older car</h2>
<p><strong>Collision</strong> and <strong>comprehensive</strong> coverage pay to repair or replace <em>your</em> car. If your car is worth only a few thousand dollars, the cost of that coverage plus your deductible may not be worth it.</p>
<div class="callout"><strong>Rule of thumb:</strong> If your yearly collision and comprehensive premium is more than about 10% of your car's value, and you could afford to replace the car yourself, consider dropping those coverages. Never drop them if you have a loan or lease; your lender will require them.</div>

<h2>7. Improve your credit</h2>
<p>In most states, insurers can use a credit-based insurance score to set rates. Paying bills on time and keeping credit card balances low can lead to lower premiums over time. (A few states, including California, Hawaii, Massachusetts and Michigan, limit or ban this practice.)</p>

<h2>8. Choose your next car carefully</h2>
<p>Insurance costs vary widely by model. Cars with high repair costs, high theft rates or lots of horsepower cost more to insure. Get insurance quotes <em>before</em> you buy.</p>

<h2>9. Keep a clean record</h2>
<p>Tickets and at-fault accidents can raise your rate for three to five years. Safe driving is the best long-term discount there is.</p>

<h2>What not to cut</h2>
<p><strong>Liability coverage</strong> pays for injuries and damage you cause to others. State minimums are often very low. In a serious accident, medical bills and repairs can quickly exceed them, and you could be personally responsible for the rest. Many experts suggest limits of at least 100/300/100 ($100,000 per person, $300,000 per accident for injuries and $100,000 for property damage) if you can afford it.</p>
<p>Also think twice before dropping <strong>uninsured/underinsured motorist coverage</strong>, which protects you if the other driver has too little insurance or none.</p>

<h2>Your 30-minute plan</h2>
<ol>
<li>Pull out your current policy's coverage page.</li>
<li>Get three quotes for the same coverage.</li>
<li>Ask each insurer to check every discount you might qualify for.</li>
<li>Price out a higher deductible.</li>
<li>Switch, or ask your current insurer to match the best quote.</li>
</ol>

<h2>The bottom line</h2>
<p>You can't control what insurers charge, but you can control how often you shop, which discounts you claim and how you set up your coverage. A half hour of comparison shopping is often the best-paid work you'll do all year.</p>

<p class="art-note">Average cost figures come from 2026 rate studies and vary by source. Rules on credit-based pricing and coverage requirements vary by state. This article is for education only and isn't insurance advice.</p>
`},
  "hsa-vs-fsa-explained": {
    cat:"insurance",
    title:"HSA vs. FSA explained",
    dek:"Both let you pay for health costs with pre-tax money. But one is yours forever and can be invested, while the other is mostly use-it-or-lose-it. Here's how they compare, with 2027 limits.",
    metaDesc:"HSA vs. FSA: both pay health costs with pre-tax money, but an HSA is yours to keep and invest, while an FSA is mostly use-it-or-lose-it. With 2027 limits.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"HSA vs. FSA: Differences, 2027 Limits and Which to Choose",
    faq:[["What are the HSA contribution limits for 2027?", "$4,500 for self-only coverage and $9,000 for family coverage, plus an extra $1,000 if you're 55 or older. For 2026, the limits are $4,400 and $8,750."], ["What is the FSA limit for 2027?", "$3,500 per employee for a health FSA, up from $3,400 in 2026. Plans that allow a carryover can let up to $700 of 2027 money roll into 2028."], ["Can I have an HSA and an FSA at the same time?", "Not a general-purpose health FSA. You can pair an HSA with a limited-purpose FSA that covers only dental and vision costs."], ["What happens to my HSA if I change jobs?", "It's yours to keep. The money stays in your account and you can keep using it or investing it."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>HSA (Health Savings Account):</strong> requires an HSA-eligible health plan, rolls over forever, can be invested and stays with you if you change jobs.</li>
<li><strong>FSA (Flexible Spending Account):</strong> offered through your employer and mostly use-it-or-lose-it each year.</li>
<li>2027 limits: HSA <strong>$4,500</strong> (self) or <strong>$9,000</strong> (family); health FSA <strong>$3,500</strong>.</li>
</ul></div>

<p>Health costs are a big part of most budgets. HSAs and FSAs let you pay for many of them with money that's never taxed, which can save you hundreds or even thousands of dollars a year. But they work very differently.</p>

<h2>Side by side</h2>
<table class="weights">
<thead><tr><th></th><th>HSA</th><th>Health FSA</th></tr></thead>
<tbody>
<tr><td>Who can open one</td><td>People with an HSA-eligible health plan</td><td>Employees whose employer offers one</td></tr>
<tr><td>2027 contribution limit</td><td>$4,500 self-only; $9,000 family; +$1,000 if 55+</td><td>$3,500 per employee</td></tr>
<tr><td>2026 contribution limit</td><td>$4,400 self-only; $8,750 family; +$1,000 if 55+</td><td>$3,400 per employee</td></tr>
<tr><td>Unused money</td><td>Rolls over every year, forever</td><td>Lost at year-end, unless the plan allows a carryover (up to $680 from 2026, $700 from 2027) or a grace period</td></tr>
<tr><td>Can you invest it?</td><td>Yes, at most providers</td><td>No</td></tr>
<tr><td>If you change jobs</td><td>The account is yours</td><td>Usually forfeited</td></tr>
<tr><td>Change contributions mid-year?</td><td>Yes</td><td>Generally only with a qualifying life event</td></tr>
<tr><td>Money available</td><td>As you contribute it</td><td>Your full annual amount on day one</td></tr>
</tbody></table>

<h2>The HSA: a triple tax advantage</h2>
<p>An HSA is the only account in the tax code with three tax breaks:</p>
<ol>
<li><strong>Contributions</strong> are tax-deductible, or pre-tax if made through payroll.</li>
<li><strong>Growth</strong> is tax-free.</li>
<li><strong>Withdrawals</strong> for qualified medical expenses are tax-free.</li>
</ol>
<p>After age 65, you can withdraw for any reason without penalty. Non-medical withdrawals are taxed as income, like a traditional IRA. That's why many people treat an HSA as a stealth retirement account: they pay current medical costs out of pocket, invest the HSA and save receipts so they can reimburse themselves tax-free years later.</p>

<h3>Who qualifies for an HSA in 2027?</h3>
<ul>
<li>You must be enrolled in an HSA-eligible plan. Traditionally that's a high-deductible health plan, with a minimum deductible of $1,750 for self-only or $3,500 for family coverage in 2027.</li>
<li><strong>Since 2026:</strong> Under the 2025 tax law, bronze and catastrophic plans on the ACA marketplace now count as HSA-eligible. Certain direct primary care arrangements no longer disqualify you either.</li>
<li>You can't be enrolled in Medicare or claimed as someone's dependent, and generally can't have other non-qualifying health coverage, including a general-purpose FSA.</li>
</ul>

<h2>The FSA: simple, but use it or lose it</h2>
<p>An FSA lets you set aside pre-tax money from your paycheck for medical costs like copays, prescriptions, dental work and glasses. Two big perks: you can use your <em>whole</em> annual election on January 1, even before you've contributed it, and you don't need a high-deductible plan.</p>
<p>The catch is the use-it-or-lose-it rule. Employers can offer either a carryover (up to $680 from 2026 into 2027, and $700 from 2027 into 2028) or a grace period of up to two and a half months, but not both, or neither.</p>
<div class="callout"><strong>FSA tip:</strong> Estimate conservatively. Add up predictable costs like prescriptions, regular copays, planned dental work and glasses, and contribute about that much. Don't guess high.</div>

<h2>What about a "limited-purpose" FSA?</h2>
<p>If you have an HSA, some employers offer a <strong>limited-purpose FSA</strong> for dental and vision costs only. You can have both, which lets you save HSA money for later while covering dental and vision expenses with the FSA.</p>

<h2>What can you spend them on?</h2>
<p>Qualified medical expenses include deductibles, copays, prescriptions, dental and vision care, many over-the-counter medicines, menstrual care products, and some equipment and services. Check IRS Publication 502 or your plan administrator for the full list.</p>

<h2>Which should you choose?</h2>
<h3>An HSA is often better if…</h3>
<ul>
<li>You're generally healthy and have an HSA-eligible plan.</li>
<li>You can afford to cover the deductible if needed.</li>
<li>You want a long-term, investable, tax-free account.</li>
</ul>
<h3>An FSA may be better if…</h3>
<ul>
<li>Your employer doesn't offer an HSA-eligible plan.</li>
<li>You have predictable medical costs each year.</li>
<li>You prefer a lower-deductible health plan.</li>
</ul>

<h2>Don't forget the dependent care FSA</h2>
<p>This is a separate account for childcare costs, not medical bills. The 2025 tax law raised its limit to $7,500 per household starting in 2026. If you pay for daycare or after-school care, ask your employer about it.</p>

<h2>The bottom line</h2>
<p>An FSA is a handy way to save on predictable health costs this year. An HSA does that too, plus it can grow into a powerful long-term account. If you're eligible for an HSA, it's one of the best deals in the tax code.</p>

<p class="art-note">Limits shown are for 2026 and 2027 and change yearly (<a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" target="_blank" rel="noopener">HSA limits</a> and <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" target="_blank" rel="noopener">FSA limits</a> from the IRS). Plan rules vary by employer. This article is for education only and isn't tax or insurance advice.</p>
`},
  "disability-insurance-the-coverage-most-people-skip": {
    cat:"insurance",
    title:"Disability insurance: the coverage most people skip",
    dek:"Your ability to earn an income may be your biggest financial asset. Disability insurance protects it, yet many workers have little or none. Here's how it works and how much you need.",
    metaDesc:"Do you need disability insurance? Your ability to earn an income may be your biggest financial asset. Here's how the coverage works and how much you need.",
    date:"Nov 17, 2026", read:"6 min read",
    seo:"Do I Need Disability Insurance? How It Works and What It Costs",
    faq:[["Do I need disability insurance?", "If you rely on your paycheck, likely yes. The Social Security Administration estimates more than 1 in 4 of today's 20-year-olds will become disabled before retirement age."], ["How much does disability insurance cost?", "Individual long-term disability insurance commonly costs about 1% to 3% of your annual income, depending on your age, health, job and the policy's features."], ["What is own-occupation disability insurance?", "A policy that pays if you can't do your specific job, even if you could do a different one. It's the strongest type of protection and costs more."], ["Is employer disability insurance enough?", "Often not. Group plans usually replace around 60% of pay up to a monthly cap, may be taxable and usually end when you leave the job."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Disability insurance replaces part of your income if illness or injury keeps you from working.</li>
<li>The Social Security Administration estimates that more than 1 in 4 of today's 20-year-olds will become disabled before reaching retirement age.</li>
<li>Look for coverage that replaces about 60% to 70% of your income, ideally with an "own-occupation" definition.</li>
</ul></div>

<p>People insure their homes, cars and phones, but often not the thing that pays for all of them: their paycheck. If you're 30 and earn $60,000 a year, you could earn more than $2 million over your career. Disability insurance protects that future income.</p>

<h2>Why disability coverage matters</h2>
<p>Most disabilities aren't caused by dramatic accidents. Illnesses like cancer, heart disease, back problems and mental health conditions are among the leading causes. Many people assume government benefits will cover them, but Social Security Disability Insurance (SSDI) has strict qualifying rules, often involves a long approval process and typically replaces only a modest portion of income.</p>

<h2>Short-term vs. long-term disability</h2>
<table class="weights">
<thead><tr><th></th><th>Short-term disability</th><th>Long-term disability</th></tr></thead>
<tbody>
<tr><td>Starts</td><td>After a few days to two weeks</td><td>After a waiting period, often 90 days</td></tr>
<tr><td>Lasts</td><td>A few months, often up to 6</td><td>Years, sometimes until age 65 or 67</td></tr>
<tr><td>Typical income replacement</td><td>Often 60% to 70%</td><td>Often around 60%</td></tr>
<tr><td>Best for</td><td>Recovery from surgery, injury or childbirth</td><td>Serious, long-lasting illness or injury</td></tr>
</tbody></table>
<p>Long-term disability coverage is the more important of the two. A few months without income is painful, but your emergency fund may cover it. Years without income is a financial catastrophe.</p>

<h2>Check what you have through work</h2>
<p>Many employers offer group disability insurance. Find out:</p>
<ul>
<li><strong>How much income it replaces,</strong> and whether there's a monthly cap. A 60% benefit capped at $5,000 a month may cover far less than 60% if you earn more.</li>
<li><strong>Whether benefits are taxable.</strong> If your employer pays the premium, benefits are usually taxable. If you pay with after-tax dollars, benefits are usually tax-free.</li>
<li><strong>How "disability" is defined.</strong> More on that below.</li>
<li><strong>Whether you can take it with you.</strong> Group coverage usually ends when you leave the job.</li>
</ul>

<h2>Key features of a good policy</h2>
<h3>Definition of disability</h3>
<ul>
<li><strong>Own-occupation:</strong> pays if you can't do <em>your</em> specific job, even if you could do another one. This is the strongest protection and especially valuable for specialized professionals.</li>
<li><strong>Any-occupation:</strong> pays only if you can't do <em>any</em> job you're reasonably suited for. Easier to qualify for coverage, harder to collect.</li>
</ul>
<h3>Elimination (waiting) period</h3>
<p>The time between becoming disabled and receiving benefits. A 90-day wait is common and keeps premiums lower, as long as your emergency fund can bridge the gap.</p>
<h3>Benefit period</h3>
<p>How long benefits last. To age 65 or 67 offers the most protection.</p>
<h3>Useful add-ons ("riders")</h3>
<ul>
<li><strong>Non-cancelable / guaranteed renewable:</strong> The insurer can't cancel your policy or raise your premium as long as you pay.</li>
<li><strong>Residual or partial disability:</strong> pays a partial benefit if you can only work reduced hours.</li>
<li><strong>Cost-of-living adjustment:</strong> increases benefits with inflation during a long claim.</li>
<li><strong>Future increase option:</strong> lets you buy more coverage as your income grows, without new medical underwriting.</li>
</ul>

<h2>What does it cost?</h2>
<p>Individual long-term disability insurance commonly costs <strong>1% to 3% of your annual income</strong>. The price depends on your age, health, job, benefit amount, waiting period and features. Riskier jobs and stronger definitions cost more.</p>
<div class="callout"><strong>Example:</strong> On a $60,000 salary, 2% is $1,200 a year, or $100 a month. In return, you could protect $3,000 or more a month of income for decades if something happens.</div>

<h2>How to get covered</h2>
<ol>
<li><strong>Enroll in your employer's plan</strong> if it's offered. It's usually the cheapest coverage available.</li>
<li><strong>Calculate your gap.</strong> Compare your take-home pay with what your work policy would actually pay.</li>
<li><strong>Consider an individual policy</strong> to fill the gap or provide coverage you can keep if you change jobs.</li>
<li><strong>Self-employed?</strong> You have no employer coverage, so an individual policy is especially important.</li>
<li><strong>Work with an independent broker</strong> who can compare several insurers.</li>
</ol>

<h2>The bottom line</h2>
<p>Disability is more common than most people expect, and the financial impact can be devastating. Check your work coverage today, find out what it actually pays, and fill any gap. It's one of the most important and most overlooked parts of a solid financial plan.</p>

<p class="art-note">Policy features and costs vary by insurer and state. This article is for education only and isn't insurance or financial advice.</p>
`},
  "nvidia-brings-back-jensen-huang-what-it-means-for-investors": {
    cat:"investing",
    title:"Nvidia brings back Jensen Huang: what it means for investors",
    dek:"Nvidia's board reinstated Jensen Huang as CEO less than two weeks after he resigned, and the stock jumped before the bell. Here's what happened, how markets reacted, and what key person risk means for your money.",
    metaDesc:"Nvidia reinstated Jensen Huang as CEO less than two weeks after he resigned. Here's what happened, how markets reacted and what key person risk means for you.",
    date:"Nov 23, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"Nvidia Reinstates Jensen Huang: What It Means for Investors",
    faq:[["Why did Jensen Huang resign from Nvidia?", "Nvidia's board accepted his resignation on November 11, 2026, and the company's announcement gave no reason. Reuters reported he resigned after revelations of extramarital affairs, including one with a businesswoman U.S. authorities suspect of spying for China, an allegation Beijing denies."], ["Is Jensen Huang back as Nvidia CEO?", "Yes. Nvidia's board unanimously reinstated him as president, CEO and board member, effective immediately, on November 22, 2026, and announced it on November 23. An independent board committee's investigation will continue."], ["Why did Nvidia stock jump on November 23, 2026?", "Investors welcomed Huang's return. Nvidia shares were up 27% at $159.48 in premarket trading as of 9 a.m. ET on November 23, according to 24/7 Wall St., after closing at $125.53 on November 20. The stock later gave back much of the jump and closed 2026 at $134.85."], ["What is key person risk?", "Key person risk is the chance that a company loses value because it depends heavily on one person, such as a founder or CEO. Nvidia's stock fell about 28% between Huang's exit on November 11 and November 20, then jumped when he was reinstated."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Nvidia's board brought back Jensen Huang as president, CEO and board member, effective immediately, less than two weeks after accepting his resignation.</li>
<li>Investors cheered. Nvidia shares were up about 27% before the market opened on Monday, November 23, and stock futures rose broadly. Much of that jump later faded: the stock closed 2026 at $134.85.</li>
<li>The episode is a real-world lesson in <strong>key person risk</strong>: how much a company's value can depend on one leader.</li>
</ul></div>

<p>Few companies have had a stranger two weeks than Nvidia. Its longtime CEO left, its stock fell hard, and then the board asked him back. Here's what happened, how markets reacted, and what it means for everyday investors.</p>

<h2>Why did Jensen Huang resign?</h2>
<p>On November 11, Nvidia's board accepted Huang's resignation as president, CEO and director, effective immediately, according to the company's <a href="https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvda-20261111.htm" target="_blank" rel="noopener">SEC filing</a>. The company's <a href="https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm" target="_blank" rel="noopener">announcement</a> gave no reason. It named Chief Financial Officer Colette Kress interim CEO, made director Harvey C. Jones the board's first-ever chair and said it would search for a permanent CEO.</p>
<p><a href="https://www.investing.com/news/stock-market-news/nvidia-reinstates-jensen-huang-as-ceo-5045809" target="_blank" rel="noopener">Reuters reported</a> that Huang resigned after revelations of extramarital affairs, including one with a businesswoman U.S. authorities suspect of spying for China, an allegation Beijing denies.</p>

<h2>Is Jensen Huang back as Nvidia's CEO?</h2>
<p>Yes. On November 22, the board reinstated Huang as president, CEO and board member, effective immediately, according to an <a href="https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nvda-20261122.htm" target="_blank" rel="noopener">SEC filing</a> released Monday. Reuters called it a sharp reversal from the board's decision just days earlier to rule out his return.</p>
<p>In its <a href="https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm" target="_blank" rel="noopener">press release</a>, Nvidia said:</p>
<ul>
<li><strong>The vote was unanimous.</strong> The board said it was "satisfied with respect to Mr. Huang's candor and ability to lead NVIDIA."</li>
<li><strong>Washington weighed in.</strong> The board said it "received input from senior levels of the United States government" and is confident his return "poses no national security risk."</li>
<li><strong>The investigation continues.</strong> A committee of independent directors, working with independent counsel, will see its investigation through to the end. Huang said he fully supports it.</li>
<li><strong>New guardrails.</strong> Nvidia is creating a National Security and Export Control Committee of independent directors and is searching for a chief compliance officer. Jones stays on as chair, and Kress continues as CFO.</li>
</ul>

<h2>Why did Nvidia stock jump on November 23?</h2>
<p>Because investors are betting the company is better off with its founder in charge. Before the bell, Nvidia was up 27% at $159.48 as of 9 a.m. ET, <a href="https://247wallst.com/investing/2026/11/23/nvidia-stock-soars-27-before-the-bell-after-its-board-reinstated-jensen-huang-as-ceo-it-still-needs-50-to-get-back-to-its-record/" target="_blank" rel="noopener">24/7 Wall St. reported</a>. Premarket prices can change sharply once regular trading starts.</p>
<p>That bounce follows a steep slide. According to <a href="https://finance.yahoo.com/quote/NVDA/history" target="_blank" rel="noopener">Yahoo Finance price data</a>:</p>
<ul>
<li>Nvidia closed at $173.73 on November 11, the day the board accepted Huang's resignation.</li>
<li>It closed at $125.53 on Friday, November 20, down about 28% from November 11. Friday alone it fell 14%.</li>
<li>Its October 6 close was $239.24, so even after Monday's early jump the stock would need to rise about 50% to get back there.</li>
</ul>
<p>Not all of that drop was about Huang. Friday's selloff came after Reuters reported that the SEC was probing Nvidia's accounting, and the whole AI trade was under pressure. Nvidia's release says the company "will continue to cooperate with ongoing government investigations and inquiries."</p>

<h2>How did the broader market react?</h2>
<p>The relief spread. By 7:29 a.m. ET, Nasdaq 100 futures were up 3.1%, S&P 500 futures 2.5% and Dow futures 1.8%, <a href="https://za.investing.com/news/stock-market-news/tsx-futures-rise-as-wall-street-bounces-following-ai-selloff-4592158" target="_blank" rel="noopener">Investing.com reported</a>. That came after a brutal Friday, when the S&P 500 fell 3.7% to 6,910.39 and the Nasdaq Composite fell 5.3% to 22,617.73. Deutsche Bank strategists wrote that "a lot of bad news is already being priced."</p>
<p>One morning doesn't make a trend. The AI selloff had several causes, and the <a href="/investing/what-does-circular-financing-mean/">worries about AI financing</a> haven't gone away.</p>

<p><strong>Update, January 1:</strong> Nvidia <a href="https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/" target="_blank" rel="noopener">closed 2026 at $134.85</a>, down <a href="https://finance.yahoo.com/markets/stocks/articles/nvidia-closes-2026-down-28-213814032.html" target="_blank" rel="noopener">roughly 28% for the year</a> and below its November 23 premarket price, amid regulatory scrutiny and worries about AI spending.</p>

<h2>What is key person risk?</h2>
<p>Key person risk is the danger that a company loses value because it depends heavily on one person, often a founder or CEO. When that person leaves suddenly, investors have to guess how the business will run without them. Nvidia's two weeks show both sides: the stock fell after Huang left and jumped when he came back.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Single stocks can swing wildly.</strong> Nvidia lost more than a quarter of its value in under two weeks. That's why a <a href="/investing/how-to-build-a-three-fund-portfolio/">diversified portfolio</a> beats betting on one company.</li>
<li><strong>You probably own some Nvidia already.</strong> Broad U.S. index funds hold it, so its swings show up in your account even if you never bought it directly.</li>
<li><strong>Don't chase headlines.</strong> Buying after a 27% jump, or selling after a 14% drop, means trading on news that's already priced in. Steady investing, like <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a>, takes the guesswork out.</li>
<li><strong>Watch governance, not just growth.</strong> Boards, succession plans and compliance matter, and Nvidia's new committees are a sign investors noticed.</li>
</ul>

<h2>The bottom line</h2>
<p>Nvidia's board reversed course and brought Jensen Huang back, and the stock surged before the open on November 23. But it gave back much of that jump and ended 2026 far below its October level. For most people, the lesson is the one markets keep teaching: diversify, think long term, and don't let one company's drama run your plan.</p>

<p class="art-note">Figures are from Nvidia's SEC filings, Yahoo Finance price data and news reports as of the morning of November 23, 2026, unless marked as updated, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-does-vix-mean": {
    cat:"investing",
    title:"What does 'VIX' mean?",
    dek:"Wall Street's 'fear gauge' jumped in November 2026 as stocks slid. Here's what the VIX measures, how it works, what history says about high readings, and what it means for your money.",
    metaDesc:"What is the VIX? Wall Street's 'fear gauge' jumped as stocks slid. Here's what the VIX measures, how it works and what history says about high readings.",
    date:"Nov 22, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is the VIX Index? The Stock Market Fear Gauge Explained",
    faq:[["What is the VIX index?", "The VIX, or Cboe Volatility Index, measures the 30-day expected volatility of the S&P 500, calculated from the prices of S&P 500 index put and call options. Cboe introduced it in 1993 and updated the method in 2003."], ["What is a normal VIX level?", "There is no official normal level. The VIX averaged 15.39 in calm 2019 and 32.69 in crisis-year 2008, according to SIFMA, and Cboe explains that a reading of 16 means an expected move of about 1% a day."], ["What is the highest the VIX has ever been?", "The VIX closed at a record 82.69 on March 16, 2020, as the pandemic hit markets. Its highest intraday reading was 89.53 on October 24, 2008, according to Cboe."], ["Can you invest in the VIX?", "Not directly. FINRA notes the VIX itself is not investible, and products linked to VIX futures generally aren't designed to be buy-and-hold investments and can lose value quickly."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>The <strong>VIX</strong> is the Cboe Volatility Index. It uses S&amp;P 500 option prices to estimate how much traders expect the index to swing over the next 30 days.</li>
<li>It's often called Wall Street's "fear gauge" because it tends to jump when stocks fall fast. It rose from 19.30 on November 13 to 28.44 on November 19, 2026, and climbed again as stocks sank on November 20.</li>
<li>A high VIX signals uncertainty, not a forecast of where stocks go next. For most long-term investors, it's a reason to check your plan, not to panic.</li>
</ul></div>

<p>When you hear the words "fear gauge," you're hearing about the VIX. It made headlines in November 2026, when stocks had a rough week: on Friday, November 20, the S&amp;P 500 fell 3.70% and closed in correction territory, while the Nasdaq Composite dropped 5.28%, <a href="https://www.schwab.com/learn/story/market-volatility" target="_blank" rel="noopener">Charles Schwab reported</a>. Here's what the VIX means and what it does and doesn't tell you.</p>

<h2>What is the VIX index?</h2>
<p>The VIX is an index run by Cboe Global Markets, the options exchange company. According to <a href="https://cdn.cboe.com/resources/vix/VIX_Methodology.pdf" target="_blank" rel="noopener">Cboe's methodology</a>, "The VIX Index measures 30-day expected volatility of the S&amp;P 500 Index." In plain English, it's the market's best guess about how bumpy the next month will be for large U.S. stocks.</p>
<p>Cboe introduced the VIX in 1993. In 2003 it worked with Goldman Sachs to update how the index is calculated, and that newer method is the basis for the VIX quoted today, <a href="https://cdn.cboe.com/resources/vix/VIX_Methodology.pdf" target="_blank" rel="noopener">Cboe says</a>.</p>

<h2>How the VIX works</h2>
<p>The VIX doesn't look at past stock prices. It looks at what people pay right now for S&amp;P 500 options.</p>
<ul>
<li><strong>Options are a kind of insurance.</strong> A put option pays off if stocks fall, and a call option pays off if they rise. When investors get nervous, they pay more for that protection.</li>
<li><strong>Prices reveal expectations.</strong> Cboe calculates the VIX "by aggregating the weighted prices of S&amp;P 500 Index puts and calls" over a wide range of strike prices, according to its <a href="https://cdn.cboe.com/resources/vix/VIX_Methodology.pdf" target="_blank" rel="noopener">methodology</a>. Pricier options mean a higher VIX.</li>
<li><strong>It's an annual number.</strong> Cboe <a href="https://www.cboe.com/insights/posts/what-the-vix-and-vix-1-d-indices-attempt-to-measure-and-how-they-differ" target="_blank" rel="noopener">explains</a> that a VIX of 16 means an expected move of about 16% up or down over a year, which works out to a daily range of about 1%.</li>
<li><strong>It has no direction.</strong> Cboe calls the reading "non-directional." The VIX tells you how big traders expect moves to be, not whether stocks will go up or down.</li>
</ul>
<p>A quick rule of thumb follows from Cboe's example: divide the VIX by 16 to estimate the expected daily move. A VIX of 32 suggests traders expect the S&amp;P 500 to move about 2% a day, up or down.</p>

<h2>Why the VIX jumped in November 2026</h2>
<p>The VIX climbed steadily as the week's selloff in AI and chip stocks deepened. Official Cboe closing values published by the <a href="https://fred.stlouisfed.org/series/VIXCLS" target="_blank" rel="noopener">St. Louis Fed's FRED database</a> show:</p>
<ul>
<li><strong>Friday, November 13:</strong> 19.30</li>
<li><strong>Monday, November 16:</strong> 22.91</li>
<li><strong>Tuesday, November 17:</strong> 25.46</li>
<li><strong>Wednesday, November 18:</strong> 24.56</li>
<li><strong>Thursday, November 19:</strong> 28.44</li>
</ul>
<p>On Friday, November 20, the VIX jumped again. Yahoo Finance's market data showed a close of 35.89, and <a href="https://finance.yahoo.com/markets/stocks/articles/stock-market-today-futures-plunge-131303598.html" target="_blank" rel="noopener">Investopedia reported</a> it was the highest mark since last year's tariff turmoil. Cboe's official figure for that day had not yet been posted to FRED when this was written.</p>
<p>Behind the fear is a mix of worries. Kevin Gordon, head of macro research at the Schwab Center for Financial Research, said investors "are increasingly pricing in both a Fed that has to battle sticky inflation and an economy that might see slower growth if AI spending declines," <a href="https://www.schwab.com/learn/story/market-volatility" target="_blank" rel="noopener">Schwab reported</a>.</p>

<h2>What is a normal VIX level?</h2>
<p>There's no official "normal" level, but history gives a range. Readings in the mid-30s are high, yet far from the extremes.</p>
<ul>
<li><strong>Calm years sit in the teens.</strong> The VIX averaged 15.39 in 2019, according to <a href="https://www.sifma.org/wp-content/uploads/2020/04/SIFMA-Insights-Spotlight-VIX_final.pdf" target="_blank" rel="noopener">SIFMA research</a>.</li>
<li><strong>Crises push it much higher.</strong> During the 2008 financial crisis, the VIX averaged 32.69 for the year, SIFMA found. It hit an intraday high of 89.53 on October 24, 2008, <a href="https://certification.cboe.com/insights/posts/inside-volatility-trading-extraordinary-times" target="_blank" rel="noopener">according to Cboe</a>.</li>
<li><strong>The record close came in 2020.</strong> As the pandemic hit markets, the VIX closed at a record 82.69 on March 16, 2020, <a href="https://www.cnbc.com/2020/03/16/wall-streets-fear-gauge-hits-highest-level-ever.html" target="_blank" rel="noopener">CNBC reported</a>.</li>
</ul>
<p>Spikes like these have tended to fade, but on no set timeline. Cboe itself says the VIX does not, "nor is it intended to, offer insight into tomorrow's market movement."</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Treat it as a weather report.</strong> A high VIX means rough conditions are expected. It doesn't tell you to sell, and selling after a big drop can lock in losses.</li>
<li><strong>Check your timeline.</strong> Money you'll need within a few years belongs in safer places, like an <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">emergency fund</a>, not in stocks.</li>
<li><strong>Keep investing on schedule.</strong> If you invest a set amount each month, <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a> means volatile months buy more shares at lower prices.</li>
<li><strong>Be wary of "VIX" products.</strong> You can't buy the VIX itself. Exchange-traded products linked to VIX futures "generally aren't designed to be used as buy-and-hold investments" and can "quickly lose some or all of their value in a very short time," <a href="https://www.finra.org/investors/insights/volatility-linked-exchange-traded-products" target="_blank" rel="noopener">FINRA warns</a>.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Implied volatility:</strong> how much movement the price of an option suggests traders expect.</li>
<li><strong>Correction:</strong> a drop of 10% or more from a recent high. Here's <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a stock market correction means for you</a>.</li>
<li><strong>Bear market:</strong> a drop of 20% or more from a recent high.</li>
</ul>

<h2>The bottom line</h2>
<p>The VIX turns options prices into one number that shows how nervous traders are about the next 30 days. In November 2026 it rose sharply as stocks fell, which is exactly what the "fear gauge" is built to do. A high reading is a cue to review your plan and timeline, not a prediction of tomorrow.</p>

<p class="art-note">VIX readings change every trading day; figures cited are as of November 20, 2026, from Cboe, FRED, SIFMA, FINRA and news reports. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "warren-buffett-dies-at-96-what-it-means-for-investors": {
    cat:"trending",
    title:"Warren Buffett dies at 96: what it means for investors",
    dek:"Warren Buffett died on December 1 at 96. Here's who runs Berkshire Hathaway now, what happens to his fortune and his shares, how his record stacked up against the market, and the advice he left for everyday investors.",
    metaDesc:"Warren Buffett died on December 1 at 96. Here's who runs Berkshire Hathaway now, what happens to his fortune and shares, and the advice he left for investors.",
    date:"Dec 3, 2026", read:"5 min read",
    seo:"Warren Buffett Dies at 96: What Happens to Berkshire Now?",
    faq:[["Who runs Berkshire Hathaway now that Warren Buffett has died?", "Greg Abel has been Berkshire Hathaway's president and CEO since January 1, 2026. Buffett's son Howard Buffett is chairman of the board, after Warren Buffett retired as chairman in September 2026."], ["What happens to Warren Buffett's money?", "In his 2010 Giving Pledge letter, Buffett wrote that more than 99% of his wealth would go to philanthropy during his lifetime or at death. In November 2026 he said all his Berkshire shares will be donated to four family foundations."], ["Did Warren Buffett beat the S&P 500?", "Yes. Berkshire's 2024 shareholder letter shows its market value per share grew 19.9% a year from 1965 through 2024, compared with 10.4% a year for the S&P 500 with dividends."], ["What was Warren Buffett's advice for regular investors?", "He told non-professional investors not to try to pick winners. For his wife's trust, he advised putting 10% in short-term government bonds and 90% in a very low-cost S&P 500 index fund."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Warren Buffett died on December 1 at age 96</strong>, Berkshire Hathaway announced. He had already handed over the company: Greg Abel became CEO on January 1, 2026, and Buffett's son Howard is now chairman.</li>
<li>Buffett has said all his remaining Berkshire shares will go to four family foundations. His 2010 Giving Pledge says more than 99% of his wealth will go to philanthropy.</li>
<li>His most useful legacy for everyday investors is his simplest advice: own a low-cost S&P 500 index fund, keep fees low and don't panic.</li>
</ul></div>

<p>Warren Buffett, the investor known as the "Oracle of Omaha," died on December 1, 2026. <a href="https://www.businesswire.com/news/home/20261201817704/en/Berkshire-Hathaway-Announces-the-Passing-of-Warren-E.-Buffett-its-Chairman-Emeritus" target="_blank" rel="noopener">Berkshire Hathaway announced</a> that he "passed away peacefully" at 96. If you're wondering what happens to his company and his fortune, and what his death means for your own money, here's a plain-English guide.</p>

<h2>Who runs Berkshire Hathaway now?</h2>
<p>Buffett planned his exit carefully. In May 2025, Berkshire's board <a href="https://www.sec.gov/Archives/edgar/data/1067983/000119312525115695/d28310dex991.htm" target="_blank" rel="noopener">voted unanimously</a> to make Greg Abel president and CEO effective January 1, 2026. Buffett stayed on as chairman until September 2026, when he retired from that role. His son Howard Buffett is now chairman of the board, according to <a href="https://www.businesswire.com/news/home/20261201817704/en/Berkshire-Hathaway-Announces-the-Passing-of-Warren-E.-Buffett-its-Chairman-Emeritus" target="_blank" rel="noopener">Berkshire's announcement</a>.</p>
<p>In other words, the company didn't change hands this week. The people running it have been in place for most of the year.</p>

<h2>What happens to Warren Buffett's money?</h2>
<p>Almost all of it goes to charity. In his <a href="https://givingpledge.org/pledge/warren-buffett/" target="_blank" rel="noopener">2010 Giving Pledge letter</a>, Buffett wrote: "More than 99% of my wealth will go to philanthropy during my lifetime or at death."</p>
<p>Most of that wealth is Berkshire stock. On November 16, two weeks before he died, Berkshire <a href="https://www.berkshirehathaway.com/news/nov1626.pdf" target="_blank" rel="noopener">reported</a> that Buffett converted 6,150 Class A shares into 9,225,000 Class B shares and gave them to four family foundations. That left him with 182,140 Class A shares. In the same release, he said, "All my Berkshire shares will be donated to the four foundations, with the goal of growing the grants each year." Abel's tribute says Buffett entrusted his Berkshire holdings to his children, Susie, Howard and Peter.</p>

<h2>What happens to Berkshire Hathaway stock now?</h2>
<p>Berkshire's Class B shares slipped in premarket trading the morning after the news, <a href="https://www.forbes.com/sites/siladityaray/2026/12/02/berkshire-hathaway-shares-fall-in-premarket-after-warren-buffetts-death/" target="_blank" rel="noopener">Forbes reported</a>. Short-term moves like that tell you little. What matters for the stock over time is how Berkshire's businesses perform under Abel, not one day's headlines.</p>
<p>If you own Berkshire shares, it's worth remembering that the leadership change was announced more than a year and a half ago. If you're thinking about buying because of the news, the usual rule applies: no single stock should make or break your plan.</p>

<h2>Did Buffett really beat the market?</h2>
<p>By a wide margin. According to Berkshire's <a href="https://www.berkshirehathaway.com/letters/2024ltr.pdf" target="_blank" rel="noopener">2024 shareholder letter</a>, Berkshire's market value per share grew at a compounded 19.9% a year from 1965 through 2024. The S&P 500, with dividends included, grew 10.4% a year over the same stretch. Over that whole period, that added up to an overall gain of 5,502,284% for Berkshire versus 39,054% for the S&P 500.</p>
<p>That record is the reason so many people listened to him. It's also why his advice for regular investors is so striking: he didn't tell them to try to copy it.</p>

<h2>Warren Buffett's best advice for everyday investors</h2>
<ul>
<li><strong>Buy the whole market, cheaply.</strong> In his <a href="https://www.berkshirehathaway.com/letters/2013ltr.pdf" target="_blank" rel="noopener">2013 letter</a>, Buffett said the goal of non-professionals "should not be to pick winners" but to own "a cross-section of businesses that in aggregate are bound to do well." His instructions for his wife's trust: "Put 10% of the cash in short-term government bonds and 90% in a very low-cost S&P 500 index fund." A simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> follows the same idea.</li>
<li><strong>Watch fees closely.</strong> In 2007, Buffett bet that an S&P 500 index fund would beat a group of hedge-fund portfolios over ten years. His <a href="https://www.berkshirehathaway.com/letters/2017ltr.pdf" target="_blank" rel="noopener">2017 letter</a> reports that the index fund gained 8.5% a year, while the five funds-of-funds' average annual gains ranged from 0.3% to 6.5%. His takeaway: "Performance comes, performance goes. Fees never falter." Here's <a href="/investing/what-is-an-expense-ratio-and-why-it-matters/">how to check a fund's expense ratio</a>.</li>
<li><strong>Stay calm when others don't.</strong> Back in his <a href="https://www.berkshirehathaway.com/letters/1986.html" target="_blank" rel="noopener">1986 letter</a>, Buffett wrote that Berkshire tries "to be fearful when others are greedy and to be greedy only when others are fearful." For most people, that simply means not selling in a panic.</li>
<li><strong>Keep it simple.</strong> In the 2017 letter, he advised investors to "stick with big, 'easy' decisions and eschew activity." Steady contributions, like <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a>, put that into practice.</li>
</ul>

<h2>The bottom line</h2>
<p>Warren Buffett beat the S&P 500 by a wide margin over six decades, then pledged nearly all of his fortune to charity. Berkshire's leadership was already in place before his death, so the company itself didn't change hands this week. For your own money, the best way to honor his legacy is the advice he gave regular investors for decades: buy broad, low-cost index funds, keep fees down and hold steady through the noise.</p>

<p class="art-note">Figures cited are from Berkshire Hathaway's announcements, SEC filing and shareholder letters, and news reports as of December 3, 2026. Past performance doesn't guarantee future results. Investing involves risk, including possible loss of principal. This post is for education only and is not investment advice.</p>
`},
  "what-does-post-quantum-cryptography-mean": {
    cat:"investing",
    title:"What does 'post-quantum cryptography' mean?",
    dek:"Bitcoin tumbled in December 2026 after the NSA told national security systems to speed up their move to 'post-quantum cryptography.' Here's what the term means, why quantum computers worry security experts, and what it means for your money.",
    metaDesc:"What is post-quantum cryptography? Bitcoin tumbled after the NSA pushed a faster move to it. Here's what it means and why quantum computers worry experts.",
    date:"Dec 4, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is Post-Quantum Cryptography? Why It Shook Bitcoin",
    faq:[["What is post-quantum cryptography?","Post-quantum cryptography is a set of encryption methods built on math problems that are meant to be hard for both regular computers and future quantum computers to solve. NIST finalized its first three post-quantum standards on August 13, 2024."],["When will quantum computers break encryption?","No one knows. NIST says experts' estimates range from a few years to a few decades, which is why it urges organizations to start switching to post-quantum standards now."],["What is 'harvest now, decrypt later'?","It's when attackers collect encrypted data today and store it, hoping to unlock it once quantum computers are powerful enough. The NSA said on December 2, 2026, that adversaries are already collecting encrypted information for this purpose."],["Can quantum computers break Bitcoin?","No practical attack on Bitcoin's cryptography has been publicly shown. But Bitcoin relies on elliptic curve digital signatures (ECDSA), which NIST lists as vulnerable to a large enough quantum computer, so it will eventually need an upgrade."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Post-quantum cryptography</strong> is encryption designed to stay secure even against powerful quantum computers that don't exist yet.</li>
<li>It's in the news because on December 2, the NSA advised national security systems to make an immediate transition to it, and bitcoin fell as much as 14% the next day.</li>
<li>Officials say there's no immediate, widespread threat to today's encryption. The fix is a long upgrade, mostly handled by banks, tech companies and governments.</li>
</ul></div>

<p>Encryption is what keeps your bank login, card payments and crypto wallet safe. This week, the people who guard that encryption sounded an alarm, and markets noticed. Here's what "post-quantum cryptography" means and why it matters for your money.</p>

<h2>What is post-quantum cryptography?</h2>
<p>Much of today's online security relies on "public-key" math that ordinary computers would need an impossibly long time to crack. A large enough quantum computer could solve some of those problems far faster. Post-quantum cryptography, or PQC, replaces that math with problems meant to be hard for both conventional and quantum computers, <a href="https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography" target="_blank" rel="noopener">NIST explains</a>.</p>
<p>Don't confuse it with "quantum cryptography." That uses the physics of quantum mechanics itself to protect data. Post-quantum cryptography is ordinary software math that runs on the devices you already have.</p>

<h2>How the threat and the fix work</h2>
<ul>
<li><strong>The weak spot.</strong> NIST's <a href="https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" target="_blank" rel="noopener">transition plan</a> lists widely used methods such as RSA and ECDSA as "quantum-vulnerable." Bitcoin's signatures use ECDSA, which researchers have shown <a href="https://arxiv.org/pdf/1711.04235" target="_blank" rel="noopener">could be broken by a big enough quantum computer</a>.</li>
<li><strong>The new standards.</strong> On August 13, 2024, NIST <a href="https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards" target="_blank" rel="noopener">finalized its first three post-quantum standards</a>: ML-KEM for general encryption and ML-DSA and SLH-DSA for digital signatures.</li>
<li><strong>The deadline.</strong> NIST plans to deprecate quantum-vulnerable algorithms after 2030 and disallow them under its standards after 2035.</li>
</ul>

<h2>What is "harvest now, decrypt later"?</h2>
<p>This is why experts want to move now, before quantum computers are ready. Attackers can copy encrypted data today and store it, betting they can unlock it later. In its <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener">December 2 release</a>, the NSA warned: "Adversaries are already collecting encrypted information to decrypt once the capabilities become available."</p>

<h2>Why it made news in December 2026</h2>
<p>On December 1, Anthropic published research showing an unreleased version of its Claude model found a new way to tackle some of the math behind two widely adopted lattice-based post-quantum standards, <a href="https://fortune.com/2026/12/02/days-after-anthropics-cryptography-breakthrough-the-nsa-urges-national-security-systems-to-speed-up-quantum-safe-upgrades" target="_blank" rel="noopener">Fortune reported</a>. A 21-member review panel called the attack's scale "galactic," requiring large-scale quantum computers, according to <a href="https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/" target="_blank" rel="noopener">MIT Technology Review</a>. The two standards are ML-KEM and ML-DSA, and both Anthropic and the panel said the move to post-quantum cryptography should continue.</p>
<p>The next day, the NSA said companies had disclosed recent discoveries that affect "the security of some cryptographic systems currently in use." It told owners, operators and vendors of national security systems to accelerate their transition. A <a href="https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf" target="_blank" rel="noopener">joint statement</a> from the NSA, CISA and the Office of the National Cyber Director added that recent advances "do not present an immediate and widespread threat" to today's cryptography.</p>
<p>Also on December 2, Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle released a <a href="https://www.anthropic.com/news/joint-statement-post-quantum-cryptography" target="_blank" rel="noopener">joint statement</a> saying they "strongly support" the government's guidance to adopt NIST's post-quantum algorithms.</p>
<p>Crypto markets reacted fast. Bitcoin fell as much as 14% on Thursday, December 3, and later traded near $52,919, according to <a href="https://whtc.com/2026/12/03/dollar-heads-for-sixth-weekly-gain-as-bets-on-fed-tightening-grow/" target="_blank" rel="noopener">Reuters</a>.</p>

<h2>When will quantum computers break encryption?</h2>
<p>"No one knows," <a href="https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography" target="_blank" rel="noopener">NIST says</a>. Experts' estimates "range from a few years to a few decades." The catch is that fully adopting a new algorithm can take 10 to 20 years, so the upgrade has to start well before the threat arrives.</p>
<p>Crypto leaders pushed back on the panic. "No practical AI or quantum attack on Bitcoin's cryptography has been publicly demonstrated," Strategy's Michael Saylor said, per <a href="https://www.theblock.co/news/ecosystems/2026-12-03-cz-saylor-crypto-leaders-push-back-post-quantum-fears-bitcoin-449700" target="_blank" rel="noopener">The Block</a>. CoinShares' James Butterfill said Bitcoin will eventually need quantum-resistant cryptography, likely with years to spare, and noted that some addresses are more exposed because their public keys are already visible on the blockchain.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Your bank account isn't suddenly unsafe.</strong> Officials say there's no immediate, widespread threat. Banks, browsers and tech companies are the ones doing the upgrading, so keep your apps and devices updated.</li>
<li><strong>Crypto carries extra risk here.</strong> No single company can patch Bitcoin, and Butterfill called governance and migration the hard part. That's one more reason to size any crypto holding so a big drop wouldn't derail your plans.</li>
<li><strong>Headlines move prices.</strong> Bitcoin dropped as much as 14% in one day in December 2026. Read up on <a href="/investing/what-does-vix-mean/">what the VIX says about market fear</a> and <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a correction is</a> before selling in a panic.</li>
<li><strong>Diversification still helps.</strong> A broad, low-cost mix like a <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a> keeps one scary story from dominating your results.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Q-Day:</strong> the hypothetical day a quantum computer can break today's widely used encryption.</li>
<li><strong>Lattice-based cryptography:</strong> a family of post-quantum methods built on hard problems about grids of points in many dimensions.</li>
<li><strong>Crypto agility:</strong> the ability of a system to swap out encryption methods quickly when one is weakened.</li>
</ul>

<h2>The bottom line</h2>
<p>Post-quantum cryptography is the upgrade that keeps encryption safe once quantum computers catch up. This week's warnings sped up the timeline, not the threat: officials say today's systems aren't under immediate, widespread attack. For your money, keep devices updated, treat crypto as a high-risk slice of a diversified plan, and don't let one headline drive your decisions.</p>

<p class="art-note">Figures cited are from NIST, the NSA, the joint government and industry statements, and news reports as of December 4, 2026, and will change. Crypto assets are highly volatile and can lose value quickly. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-does-circular-financing-mean": {
    cat:"investing",
    title:"What does 'circular financing' mean?",
    dek:"'Circular financing' is the phrase behind a lot of the worry about AI stocks. Here's what it means, how the money loops, what the Fed and IMF are saying, and what it means for your money.",
    metaDesc:"What is circular financing? It's behind much of the worry about AI stocks. Here's how the money loops, what the Fed and IMF say and what it means for you.",
    date:"Nov 21, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is Circular Financing? AI Deals Explained Simply",
    faq:[["What is circular financing?","Circular financing is when a company invests in or lends to a customer, and that customer uses the money to buy the investor's own products or services. The cash ends up looping back to where it started."],["Is circular financing illegal?","Not by itself. Investing in or lending to a customer is a common business practice. The concern raised by the IMF and the Federal Reserve is risk: the deals tie companies together, so trouble at one can spread to the others."],["Why are AI companies accused of circular financing?","Chipmakers and cloud providers have invested in AI labs that then buy their computing power. Fed Governor Michael Barr said in November 2026 that these firms have over $100 billion in cumulative equity investments in AI labs and cloud-computing start-ups, which he called a form of circular financing."],["How big are AI circular financing deals?","An IMF review of 14 such deals since 2023 found about $300 billion in equity investments and $650 billion in debt, in exchange for $1.4 trillion in future revenue commitments, according to an October 2026 IMF blog post."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Circular financing</strong> is when a company invests in or lends to a customer, and that customer spends the money on the investor's own products. The cash loops back.</li>
<li>It's in the news because Anthropic's record IPO came with a $26.0 billion private placement from seven companies, several of them its suppliers, and because a Federal Reserve governor called these kinds of AI deals "a form of 'circular financing'" on November 16.</li>
<li>The deals aren't automatically bad, but they can make demand look stronger than it is and tie companies' fortunes together.</li>
</ul></div>

<p>"Circular financing" jumped into the headlines in November 2026. AI stocks tumbled, and on Friday, November 20, the Dow and S&P 500 fell into correction territory while the Nasdaq had its worst week since March 2020, <a href="https://www.marketscreener.com/news/nasdaq-has-its-worst-week-since-2020-dow-s-p-500-in-correction-ce785ed3dc80f620" target="_blank" rel="noopener">Reuters reported</a>. Here's what the term means and why it matters to you.</p>

<h2>What is circular financing?</h2>
<p>Circular financing describes a loop. Company A invests in, lends to or guarantees debt for Company B. Company B then uses that money to buy products or services from Company A. Company A reports the sale as revenue, and its stake in Company B may rise in value too.</p>
<p>In AI, the loop usually runs between chipmakers and cloud providers and the AI labs that need their computing power.</p>

<h2>How the loop works, step by step</h2>
<ul>
<li><strong>The investment.</strong> A supplier buys shares in an AI lab or lends it money.</li>
<li><strong>The purchase.</strong> The lab signs long-term contracts to buy the supplier's chips, cloud computing or data center space.</li>
<li><strong>The revenue.</strong> The supplier reports those sales, which can lift its earnings and its stock price.</li>
<li><strong>The valuation.</strong> The lab grows and looks well funded, which raises its value, and with it the value of the supplier's stake.</li>
</ul>
<p>This works as long as the businesses and people actually paying for AI keep growing. The <a href="https://www.imf.org/en/blogs/articles/2026/10/12/global-financial-markets-face-rising-risks-from-ai-bond-yields-and-cyberattacks" target="_blank" rel="noopener">IMF warned in October</a> that with these arrangements, "stress at key companies receiving investment would lower revenue forecasts and investment valuations" for the companies on the other side of the deals.</p>

<h2>Why it's in the news</h2>
<p>Anthropic <a href="https://www.anthropic.com/news/anthropic-prices-initial-public-offering" target="_blank" rel="noopener">priced its IPO at $83 per share</a> on November 18. Its underwriters later bought extra shares through their greenshoe option, lifting total proceeds to about $93.5 billion, <a href="https://finance.yahoo.com/markets/stocks/articles/anthropic-ipo-haul-rises-93-125302553.html" target="_blank" rel="noopener">Reuters reported</a>.</p>
<p>Anthropic's <a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/anthropicpbc-sx1ax3.htm" target="_blank" rel="noopener">SEC filing</a> describes a $26.0 billion private placement at the IPO price from AMD, Broadcom, Google, Micron, Microsoft, Nvidia and TSMC Partners. It says the holders of those shares "are primarily strategic business partners." It also lists about $900.9 billion in committed spending, "substantially all of which is related to compute and infrastructure." <a href="https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/" target="_blank" rel="noopener">TechCrunch reported</a> that, apart from TSMC, Anthropic has announced partnerships to buy products from these investors.</p>
<p>Days before the IPO priced, Fed Governor Michael Barr said in a <a href="https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm" target="_blank" rel="noopener">speech on AI and financial stability</a> that big cloud companies and chipmakers "have over $100 billion in cumulative equity investments" in AI labs and cloud-computing start-ups, calling it "a form of 'circular financing.'"</p>

<h2>What the data and history say</h2>
<ul>
<li><strong>The sums are huge.</strong> An IMF review of 14 such deals since 2023 found about $300 billion in equity investments and $650 billion in debt, in exchange for $1.4 trillion in future revenue commitments, according to the <a href="https://www.imf.org/en/blogs/articles/2026/10/12/global-financial-markets-face-rising-risks-from-ai-bond-yields-and-cyberattacks" target="_blank" rel="noopener">IMF</a>.</li>
<li><strong>Debt is growing fast.</strong> In his <a href="https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm" target="_blank" rel="noopener">speech</a>, Barr said on-balance-sheet debt at the seven largest AI firms is expected to exceed $800 billion before year's end. He put the potential maximum value of off-balance-sheet obligations, such as data center leases and energy contracts, at more than $3 trillion.</li>
<li><strong>There's an echo of the 1990s.</strong> Barr said the debt buildup "brings to mind" the telecom investment cycle of the late 1990s and early 2000s, and said AI spending could rival or even exceed past investment booms in railroads, highways and fiber-optic cable.</li>
<li><strong>It isn't a crisis call.</strong> Barr said that, given "the still-limited amount of debt backing the current boom," he is "less concerned about direct losses." He warned instead that high leverage at hedge funds could turn a sharp reversal into rapid forced selling.</li>
</ul>
<p>Not everyone sees the loop as a red flag. One analyst quoted by <a href="https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/" target="_blank" rel="noopener">TechCrunch</a> called Anthropic's financing "additive to the ecosystem" rather than purely circular.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>You may already be in the loop.</strong> If you own a broad U.S. stock index fund, you likely own shares of several of the chip, cloud and software companies involved. That's a reason to stay diversified, for example with a simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a>, rather than piling more into one hot theme.</li>
<li><strong>Ask where the revenue comes from.</strong> Fast sales growth is less impressive when a big customer is spending money the seller gave it.</li>
<li><strong>Be careful chasing new listings.</strong> Here's <a href="/trending/how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price/">how an IPO works and who gets the IPO price</a>.</li>
<li><strong>Expect swings and plan for them.</strong> Keep money you'll need soon out of stocks, and read up on <a href="/trending/what-is-a-stock-market-correction-and-should-you-worry/">what a stock market correction is</a> before selling in a panic.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Vendor financing:</strong> when a seller lends money to a buyer so the buyer can purchase the seller's products.</li>
<li><strong>Hyperscaler:</strong> a giant cloud-computing company that runs huge networks of data centers.</li>
<li><strong>Off-balance-sheet obligation:</strong> a commitment, such as a long-term lease or a guarantee, that isn't counted as regular debt on a company's balance sheet.</li>
</ul>

<h2>The bottom line</h2>
<p>Circular financing is money that loops from a supplier to its customer and back again as sales. In AI, those loops now run into the hundreds of billions of dollars, and the Fed and the IMF are watching them closely. For everyday investors, the takeaway is simple: stay diversified, look past headline growth numbers, and don't bet your plan on one theme.</p>

<p class="art-note">Figures cited are from the Federal Reserve, the IMF, Anthropic's SEC filing and announcement, and news reports as of November 21, 2026, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-is-a-stock-market-correction-and-should-you-worry": {
    cat:"trending",
    title:"What is a stock market correction, and should you worry?",
    dek:"The S&P 500 and the Dow both fell into a correction in November 2026. Here's what a correction is, why markets have them, what history says, and what it means for your money.",
    metaDesc:"What is a stock market correction? The S&P 500 and the Dow entered one in November 2026. Here's what it means, why markets have them and what history says.",
    date:"Nov 20, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"What Is a Stock Market Correction? Meaning and What to Do",
    faq:[["What is a stock market correction?","A correction is a drop of roughly 10% to 20% from a recent high in a major index like the S&P 500 or the Dow. There's no official definition, and a decline of 20% or more is called a bear market."],["How long do stock market corrections usually last?","Corrections have lasted about 115 days on average, according to Yardeni Research data cited by Fidelity. A 2022 Forbes Advisor analysis published by Nasdaq counted 27 S&P 500 corrections since World War II, taking about four months on average to get back to the old high."],["How often do market corrections happen?","Often. Nearly half of calendar years since 1980 included a correction, yet the S&P 500's average annual return over that period was more than 13%, according to Fidelity."],["What should I do during a market correction?","Many experts suggest sticking with a long-term plan instead of selling in a panic, which can lock in losses. Keep an emergency fund in cash, stay diversified and keep investing on a regular schedule."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A <strong>correction</strong> is a drop of roughly 10% to 20% from a recent market high. A fall of 20% or more is called a bear market.</li>
<li>On November 20, 2026, as AI stocks tumbled and rate-hike fears grew, the S&P 500 and the Dow both closed more than 10% below their record closing highs, confirming a correction, <a href="https://finance.yahoo.com/markets/stocks/articles/wall-st-futures-slip-anthropic-104746137.html" target="_blank" rel="noopener">Reuters reported</a>.</li>
<li>Corrections are common and usually short. For long-term investors, the bigger risk is often selling in a panic.</li>
</ul></div>

<p>In November 2026, the S&P 500 fell seven days in a row, and on Friday, November 20, it and the Dow officially entered a correction. Here's what a correction is, why markets have them, what history says, and what it means for your money.</p>

<h2>What is a correction?</h2>
<p>There's no official rule, but <a href="https://www.fidelity.com/learning-center/smart-money/stock-market-correction" target="_blank" rel="noopener">Fidelity</a> describes a stock market correction as a drop of at least 10% from recent highs. <a href="https://www.schwab.com/learn/story/market-correction-what-does-it-mean" target="_blank" rel="noopener">Charles Schwab</a> puts it as a decline of more than 10% but less than 20% from a major index's most recent peak, such as the S&P 500 or the Dow. A drop of 20% or more is a bear market.</p>
<p>The word itself hints at the idea: after a long run-up, prices "correct" back toward levels investors feel better about. Smaller dips of around 5% are usually called pullbacks.</p>

<h2>How a correction happens</h2>
<p>Stock prices reflect what investors expect companies to earn in the future, and how much they're willing to pay for those earnings today. When those expectations change quickly, prices can fall fast. A few forces usually play a part:</p>
<ul>
<li><strong>High prices to start with.</strong> When stocks are expensive compared with their profits, it takes less bad news to knock them down.</li>
<li><strong>Higher interest rates.</strong> When safer investments like Treasury bonds pay more, stocks have to compete harder for investors' money.</li>
<li><strong>A shock or a change in the story.</strong> A disappointing forecast, a policy change or a scandal can make investors rethink what a company or a whole sector is worth.</li>
<li><strong>Selling feeds on itself.</strong> As prices drop, some investors sell to limit losses or to raise cash, which pushes prices down further.</li>
</ul>

<h2>What happened in November 2026</h2>
<p>All of those forces showed up at once in mid-November. The S&P 500 fell as much as 7.1% from its October 6 high and on November 17 closed at its lowest level since late July, after four straight losses, <a href="https://www.mitrade.com/insights/news/live-news/article-3-2262467-20261118" target="_blank" rel="noopener">according to figures from Creative Planning's Charlie Bilello</a>. A fifth straight drop on November 18 gave the index its longest losing streak since June, <a href="https://www.ajc.com/news/2026/11/wall-street-zigzags-as-nvidia-and-other-ai-stocks-keep-swinging/" target="_blank" rel="noopener">the AP reported</a>.</p>
<p>The <a href="https://www.wfsb.com/2026/11/17/another-wipeout-hits-wall-street-nvidia-other-jittery-ai-stocks-swing-lower/" target="_blank" rel="noopener">AP</a> pointed to worries that AI stocks had grown too expensive, high interest rates and the risk of tougher rules on data centers, with the 10-year Treasury yield near 5.10%. Inflation added pressure: producer prices rose 6.5% over the past year, the largest 12-month rise since November 2022, <a href="https://www.bls.gov/news.release/ppi.nr0.htm" target="_blank" rel="noopener">the Bureau of Labor Statistics reported</a>, and markets expected the Federal Reserve to raise rates in December, which it did, <a href="https://www.ajc.com/news/2026/11/wall-street-zigzags-as-nvidia-and-other-ai-stocks-keep-swinging/" target="_blank" rel="noopener">according to the AP</a>. Then on November 19, the Dow fell about 2.2% to roughly 49,097, and <a href="https://finance.yahoo.com/markets/live/stock-market-today-thursday-november-19-dow-sp-500-nasdaq-anthropic-ipo-live-141306032.html" target="_blank" rel="noopener">Yahoo Finance</a> noted it was nearing a correction.</p>
<p><strong>Update, November 22:</strong> On Friday, November 20, the S&P 500 and the Dow both closed more than 10% below their record closing highs, confirming that both were in a correction, <a href="https://finance.yahoo.com/markets/stocks/articles/wall-st-futures-slip-anthropic-104746137.html" target="_blank" rel="noopener">Reuters reported</a>. The S&P 500's seventh straight drop was its longest losing streak since February 2020.</p>
<p><strong>Update, January 1:</strong> The S&P 500 has recovered part of that drop. It closed 2026 at 7,265.61, <a href="https://www.cnbc.com/2026/12/30/stock-market-today-live-updates.html" target="_blank" rel="noopener">up about 6% for the year</a>. That's above its November 20 close of 6,910.39, but still about 7% below its October 6 record of 7,818.93.</p>

<h2>What history says</h2>
<p>Corrections feel scary, but they're a normal part of investing:</p>
<ul>
<li><strong>They happen often.</strong> Nearly half of calendar years since 1980 included a correction, yet the S&P 500's average annual return over that stretch was more than 13%, <a href="https://www.fidelity.com/learning-center/smart-money/stock-market-correction" target="_blank" rel="noopener">Fidelity notes</a>.</li>
<li><strong>They're usually short.</strong> Corrections have lasted about 115 days on average, according to Yardeni Research data cited by Fidelity. A <a href="https://www.nasdaq.com/articles/what-is-a-market-correction" target="_blank" rel="noopener">2022 Forbes Advisor analysis published by Nasdaq</a> counted 27 S&P 500 corrections since World War II, with an average decline of 13.7% and about four months to get back to the old high.</li>
<li><strong>Most don't become bear markets.</strong> Schwab counts 27 corrections since November 1974, and only a handful turned into bear markets.</li>
<li><strong>Smaller drops usually stop short of 10%.</strong> Bilello counts 34 pullbacks of more than 5% since March 2009. Only 10 went past 10%, and the median drop was 7.6%. As he put it, they "all seemed like the end of the world at the time."</li>
</ul>
<p>None of this predicts what happens next. Stocks could climb back to new highs or turn lower again. That uncertainty is exactly why a plan matters more than a prediction.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>Think in years, not days.</strong> The <a href="https://www.sec.gov/investor/pubs/assetallocation.htm" target="_blank" rel="noopener">SEC's guide for beginners</a> says a longer time horizon lets investors "wait out" the inevitable ups and downs of the market. Selling during a slump can lock in losses.</li>
<li><strong>Keep cash for emergencies.</strong> Money you'll need soon shouldn't be in stocks. Fidelity suggests building a cushion of 3 to 6 months of essential expenses. Here's <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">how much should be in your emergency fund</a>.</li>
<li><strong>Stay diversified.</strong> A mix of stocks, bonds and cash, like a simple <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a>, spreads your risk. The SEC notes that rebalancing back to your target mix "forces you to buy low and sell high."</li>
<li><strong>Keep investing on schedule.</strong> If you add money every paycheck, a correction means you buy more shares for the same dollars. That's the idea behind <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a>.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Pullback:</strong> a smaller drop, often around 5%, from a recent high.</li>
<li><strong>Bear market:</strong> a decline of 20% or more from a recent peak.</li>
<li><strong>VIX:</strong> Wall Street's "fear gauge," which tends to jump when stocks fall quickly.</li>
</ul>

<h2>The bottom line</h2>
<p>A correction is a 10% to 20% drop from a recent high, and on November 20 the S&P 500 and the Dow both fell into one as AI worries, high interest rates and hot inflation data piled up. Corrections are common, usually short and rarely the end of the story. The best defense is a plan you set before the headlines turn scary: an emergency fund, a diversified mix and steady investing over time.</p>

<p class="art-note">Figures cited are from Fidelity, Charles Schwab, the SEC, Nasdaq (a 2022 Forbes Advisor analysis), Charlie Bilello's data and news reports as of January 1, 2027, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price": {
    cat:"trending",
    title:"How does an IPO work, and can you buy at the IPO price?",
    dek:"IPO stands for initial public offering, a company's first sale of shares to the public. Here's how an IPO works and what history says about buying new stocks.",
    date:"Nov 19, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Is an IPO? How It Works and What It Means for You",
    faq:[["What does IPO stand for?","IPO stands for initial public offering. It's the first time a private company offers its shares for sale to the public."],["How can you find out when a company went public?","Check the investor relations section of the company's website, or search for the company in the SEC's EDGAR database. Its IPO prospectus and the date its shares started trading show when it went public."],["Can regular investors buy shares at the IPO price?","Usually not. The SEC notes that underwriters typically direct most IPO shares to institutional investors and wealthy clients, so most everyday investors buy after trading starts, when prices can swing hard in both directions."],["Do IPO stocks go up on the first day?","Often. From 1980 to 2025, U.S. IPOs closed their first day an average of about 19% above the IPO price, according to Professor Jay Ritter's data, but that gain mostly goes to investors who got shares at the IPO price."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>IPO stands for initial public offering.</strong> It's the first time a private company sells its shares to the public, so anyone can buy and sell them on a stock exchange.</li>
<li>Anthropic priced the largest IPO on record in November 2026: 980 million shares at $83 each, raising $81.3 billion. Its stock opened at $111.50 on November 19 and closed that first day at $97.17, 17% above the IPO price.</li>
<li>Most everyday investors can't buy at the IPO price. They buy after trading starts, when prices can swing hard in both directions.</li>
</ul></div>

<p>IPOs were one of the biggest money stories of 2026. In November, Anthropic, the AI company, set a record for the biggest stock market debut ever. Here's what an IPO is, how one actually works, what history says about buying new stocks, and what it means for your money.</p>

<h2>What is an IPO?</h2>
<p>An initial public offering is, in the words of the <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-17" target="_blank" rel="noopener">SEC's investor bulletin</a>, the first time a company offers its shares "to the general public." Before an IPO, a company is owned by its founders, employees and private investors such as venture capital funds. After it, its shares trade on an exchange like the Nasdaq or the New York Stock Exchange, and the company has to publish regular financial reports.</p>
<p>Companies go public mainly to raise money to grow, and to give early investors and employees a way to sell some of their shares.</p>

<h2>How an IPO works, step by step</h2>
<ul>
<li><strong>Filing:</strong> The company files a registration statement with the SEC, usually a Form S-1. It includes a prospectus describing the business, its finances and its risks. The SEC reviews the filing for disclosure problems, but it does not judge whether the stock is a good investment.</li>
<li><strong>Underwriters:</strong> Investment banks, called underwriters, manage the sale. For Anthropic, Goldman Sachs and Morgan Stanley led the deal, <a href="https://finance.yahoo.com/technology/live/anthropic-ipo-live-company-said-to-price-stock-at-83-begin-trading-thursday-212656452.html" target="_blank" rel="noopener">according to Yahoo Finance</a>.</li>
<li><strong>The roadshow and the price range:</strong> The company and its bankers pitch big investors and collect orders at a proposed price range. Strong demand can push the final price above that range.</li>
<li><strong>Pricing and allocation:</strong> The night before trading, the company sets the final IPO price and hands out shares. The SEC notes that underwriters typically direct most IPO shares to institutional investors, like mutual funds and pension funds, and to wealthy clients.</li>
<li><strong>First trade:</strong> The next morning, the stock opens on the exchange. From then on, the market sets the price, which can be far above or below the IPO price.</li>
</ul>

<h2>The Anthropic deal, by the numbers</h2>
<p>Anthropic first planned to sell 825 million shares at $70 to $78 each. Demand was strong enough that it priced at $83 and sold 980 million shares, raising $81.3 billion, <a href="https://www.forbes.com/sites/fionariley/2026/11/18/anthropic-ipo-live-updates-81-billion-raised-breaking-spacexs-record/" target="_blank" rel="noopener">Forbes reported</a>. That values the company at about $1.5 trillion and tops SpaceX's $75 billion IPO in June, the previous record. A separate private placement brought the total amount raised to $107.3 billion, <a href="https://www.aljazeera.com/economy/2026/11/19/anthropic-raises-81-3bn-in-biggest-ipo-of-all-time" target="_blank" rel="noopener">according to Al Jazeera</a>.</p>
<p>The first day showed the gap between the IPO price and the price most people could get. Shares sold at $83 opened at $111.50 and <a href="https://finance.yahoo.com/technology/live/anthropic-ipo-live-company-said-to-price-stock-at-83-begin-trading-thursday-212656452.html" target="_blank" rel="noopener">closed at $97.17</a>. Anyone who bought at the open was down about 13% by the closing bell, while buyers at the IPO price were up 17%.</p>
<p>Not everyone is convinced. One wealth manager told <a href="https://www.newsweek.com/anthropic-ipo-price-expectations-markets-ahead-debut-12738498" target="_blank" rel="noopener">Newsweek</a> the opening valuation was "too rich" for his firm, and investor Ken Fisher advised people to think twice before buying right after the debut.</p>

<h2>What history says about buying IPOs</h2>
<p>University of Florida finance professor Jay Ritter has tracked thousands of U.S. IPOs for decades. Two findings stand out in his <a href="https://site.warrington.ufl.edu/ritter/files/IPO-Statistics.pdf" target="_blank" rel="noopener">latest IPO statistics</a>:</p>
<ul>
<li><strong>The first-day pop:</strong> From 1980 to 2025, U.S. IPOs closed their first day an average of about 19% above the IPO price. That gain mostly goes to the investors who got shares at the IPO price.</li>
<li><strong>The long-run lag:</strong> For IPOs from 2012 to 2024, the average three-year return was 7.6%, which trailed the overall stock market by 25.5 percentage points.</li>
</ul>
<p>Big, hyped debuts are no exception. <a href="https://finance.yahoo.com/technology/live/anthropic-ipo-live-company-said-to-price-stock-at-83-begin-trading-thursday-212656452.html" target="_blank" rel="noopener">Yahoo Finance noted</a> that Meta and Rivian, both heavily oversubscribed IPOs, were down roughly 40% to 70% a year after their first-day open. The SEC warns that the offering price "may bear little relationship" to where a stock trades later.</p>

<h2>What it means for everyday investors</h2>
<ul>
<li><strong>You probably already own a slice.</strong> Once a big company is added to the major indexes, low-cost <a href="/investing/index-funds-vs-etfs-whats-the-difference/">index funds and ETFs</a> buy it for you. There's no need to chase the opening bell.</li>
<li><strong>Watch out for the first-day price.</strong> If you buy at the open, you're often paying after the pop. Using a limit order, which caps the price you'll pay, protects you from a wild opening swing.</li>
<li><strong>Know about the lock-up.</strong> Insiders usually agree not to sell for a period, typically 180 days, according to the SEC. When that ends, a wave of selling can push the price down.</li>
<li><strong>Keep it small.</strong> If you want to own a new stock, treat it as a small slice of a diversified portfolio, like the <a href="/investing/how-to-build-a-three-fund-portfolio/">three-fund portfolio</a>, and consider <a href="/investing/dollar-cost-averaging-explained/">dollar-cost averaging</a> into it over time.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>IPO pop:</strong> how much a new stock rises on its first day of trading versus its IPO price.</li>
<li><strong>Oversubscribed:</strong> when investors ask for more shares than the company is selling.</li>
<li><strong>Lock-up period:</strong> the stretch after an IPO, often 180 days, when insiders agree not to sell.</li>
</ul>

<h2>The bottom line</h2>
<p>An IPO is how a private company becomes a public one, and Anthropic's deal is the biggest IPO on record. The excitement is real, but so is the data: first-day gains mostly go to big investors who got in at the IPO price, and new stocks have often lagged the market over the next few years. For most people, a diversified, low-cost portfolio is still the simplest way to own the companies shaping the economy.</p>

<p class="art-note">Figures cited are from the SEC, Professor Jay Ritter's IPO data and news reports as of January 1, 2027, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-happens-when-the-fed-raises-interest-rates": {
    cat:"trending",
    title:"What happens when the Fed raises interest rates?",
    dek:"The Fed raised rates in December 2026 for the second time in four months. Here's what a 'rate hike' is, how it reaches your credit card and savings account, and what to do about it.",
    metaDesc:"What happens when the Fed raises interest rates? Learn what a rate hike is, how it reaches your credit card and savings account, and what to do about it.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"What Happens When the Fed Raises Interest Rates?",
    faq:[["What does a rate hike mean?", "The Federal Reserve raises its benchmark interest rate, the federal funds rate, to cool the economy and bring inflation down. Borrowing gets more expensive and saving pays more."], ["How does a Fed rate hike affect credit cards?", "Most cards have variable rates tied to the prime rate, so a quarter-point hike usually raises your card's APR by about a quarter point within a billing cycle or two."], ["Do rate hikes raise mortgage rates?", "Not directly. Fixed mortgage rates follow longer-term bond yields like the 10-year Treasury more than the Fed's overnight rate, though both often move in the same direction."], ["When is the next Fed meeting?", "The Fed holds eight scheduled policy meetings a year and posts the dates on its website. Its last one was December 8 and 9, 2026, when it raised rates to a range of 4% to 4.25%."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A <strong>rate hike</strong> is when the Federal Reserve raises its benchmark interest rate, the federal funds rate, to cool the economy and bring inflation down.</li>
<li>Higher rates make borrowing more expensive (credit cards, car loans, home equity lines) and saving more rewarding.</li>
<li>On December 9, 2026, the Fed raised its range by a quarter point to <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener"><strong>4% to 4.25%</strong></a>, its second hike of 2026, because inflation is still well above its 2% goal.</li>
</ul></div>

<p>For most of the last two years, money headlines were about rate <em>cuts</em>. That has flipped. The Fed raised rates in September and again in December 2026. Here's what it means, how it works and what it could mean for your budget.</p>

<h2>What is a rate hike?</h2>
<p>A rate hike is a decision by the Federal Reserve's policy committee, the Federal Open Market Committee (FOMC), to raise the target range for the <strong>federal funds rate</strong>. That's the interest rate banks charge each other for overnight loans. The Fed doesn't set your credit card rate or your mortgage rate directly, but the federal funds rate is the starting point that many other rates are built on.</p>
<p>Hikes are usually announced in "basis points." One basis point is one-hundredth of a percentage point, so a 25-basis-point hike is a quarter of a percentage point (0.25%).</p>

<h2>How the mechanism works</h2>
<p>The Fed steers the federal funds rate mostly through the interest it pays banks on the money they keep at the Fed. In its <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener">December 9 statement</a>, for example, the Fed set that "interest on reserve balances" rate at 4.15%, inside its 4% to 4.25% target range. Banks won't lend to each other for much less than they can earn risk-free at the Fed, so moving that rate moves the whole range.</p>
<p>From there, the change ripples outward:</p>
<ul>
<li><strong>The prime rate:</strong> By long-standing convention, banks set their prime rate about 3 percentage points above the federal funds rate, and they usually adjust it right after a Fed move.</li>
<li><strong>Credit cards:</strong> Most cards have variable rates set at prime plus a margin, so a quarter-point Fed hike typically pushes your card's APR up by about a quarter point within a billing cycle or two, as <a href="https://www.cnbc.com/select/how-credit-apr-is-affected-when-fed-raises-interest-rates" target="_blank" rel="noopener">CNBC Select explains</a>.</li>
<li><strong>Savings:</strong> Banks tend to raise yields on high-yield savings accounts and CDs when rates rise, though often more slowly than they raise loan rates.</li>
<li><strong>Mortgages:</strong> Fixed mortgage rates track longer-term bond yields, like the 10-year Treasury, more than the Fed's overnight rate. Those yields rose in the fall too: the 10-year yield touched about 5.17% on November 13, <a href="https://www.cnbc.com/2026/11/13/treasury-yields-fed-rates.html" target="_blank" rel="noopener">according to CNBC</a>.</li>
</ul>
<p>The goal is to make borrowing and spending less attractive, so demand cools and price increases slow. Rate changes take months to work through the economy, so the Fed often moves before inflation is fully under control.</p>

<h2>A quick history</h2>
<p>Rate hikes come in cycles. In 1994, the Fed surprised markets with a series of increases, including a 75-basis-point move that stayed the largest single hike until <a href="https://www.nbcnewyork.com/news/business/money-report/fed-hikes-its-benchmark-interest-rate-by-three-quarters-of-a-point-the-biggest-increase-since-1994/" target="_blank" rel="noopener">June 2022</a>. In 2022, facing the highest inflation in about 40 years, the Fed raised rates at the <a href="https://www.chicagofed.org/publications/chicago-fed-letter/2023/476" target="_blank" rel="noopener">fastest pace since the 1980s</a>, including several 75-basis-point hikes, and kept going into 2023.</p>
<p>After cutting rates in 2024 and 2025, the Fed reversed course in the fall of 2026. On September 16, 2026, it raised its target range by a quarter point to 3.75% to 4%, its first hike since 2023, <a href="https://www.npr.org/2026/09/16/nx-s1-5968724/federal-reserve-interest-rates-inflation-economy" target="_blank" rel="noopener">NPR reported</a>. At the October meeting it held steady, but two officials, Lisa Cook and Beth Hammack, voted for another increase right away. On December 9, the Fed raised the range again, to 4% to 4.25%, in a <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener">unanimous 12-0 vote</a>.</p>

<h2>Where rates stand now</h2>
<ul>
<li><strong>Inflation is still high:</strong> The <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener">Bureau of Labor Statistics</a> reported that consumer prices rose 3.7% over the year through November 2026. Prices dipped 0.1% in November as gas got cheaper, but core prices (excluding food and energy) still rose 0.2%.</li>
<li><strong>More hikes are possible:</strong> The median Fed projection for the end of 2027 rose to 4.6% from 4.1% in September, which suggests two more quarter-point hikes, <a href="https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points" target="_blank" rel="noopener">according to Chase</a>.</li>
</ul>
<p>Projections aren't promises, and officials change them as new data comes in. The <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" target="_blank" rel="noopener">Fed's calendar</a> lists the next meeting.</p>

<h2>What it means for your wallet</h2>
<ul>
<li><strong>Tackle variable-rate debt first.</strong> Credit cards and home equity lines reprice quickly. If you carry a balance, every hike makes it more expensive, so paying it down, or moving it to a 0% balance transfer card, is worth more now.</li>
<li><strong>Lock in fixed rates when you can.</strong> If you're shopping for a car loan or personal loan, a fixed rate protects you from future hikes.</li>
<li><strong>Make your cash earn more.</strong> Higher rates are good news for savers. If your emergency fund sits in an account paying close to zero, a high-yield savings account or short-term CD could earn far more.</li>
<li><strong>Don't overreact as an investor.</strong> Rate news can move markets sharply day to day. For goals years away, a steady plan usually beats trading on Fed headlines.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Basis point:</strong> one-hundredth of a percentage point. 25 basis points = 0.25%.</li>
<li><strong>Hawkish:</strong> leaning toward higher rates to fight inflation. "Dovish" is the opposite.</li>
<li><strong>Tightening cycle:</strong> a stretch of repeated hikes, like the one that began in September 2026.</li>
</ul>

<h2>The bottom line</h2>
<p>A rate hike is the Fed's way of tapping the brakes on inflation by making money more expensive to borrow. You can't control what the Fed does next, but you can control your exposure: shrink variable-rate debt, keep your savings in an account that pays a real yield, and stick to your long-term investing plan.</p>

<p class="art-note">Rates and economic data cited are from the Federal Reserve, the Bureau of Labor Statistics and news reports as of January 1, 2027, and will change. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This post is for education only and is not investment advice.</p>
`},
  "what-is-a-soft-landing-in-economics": {
    cat:"trending",
    title:"What is a soft landing in economics?",
    dek:"You'll hear it on the news whenever the Fed meets. Here's what a 'soft landing' is, why it's so hard to pull off, and where the U.S. economy stands at the start of 2027.",
    metaDesc:"What is a soft landing? You'll hear it whenever the Fed meets. Here's what it means, why it's hard to pull off and where the U.S. economy stands now.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"What Is a Soft Landing in Economics? Simply Explained",
    faq:[["What is a soft landing?", "When the Federal Reserve slows inflation without pushing the economy into a recession. A hard landing is when the fight against inflation causes a recession and big job losses."], ["Has the U.S. ever had a soft landing?", "Economists usually point to the mid-1990s, when the Fed raised rates and inflation stayed in check without a recession. True soft landings are historically rare."], ["What is a no-landing scenario?", "When the economy keeps growing strongly and inflation stays stubbornly high, so the Fed has to keep rates high for longer or raise them again."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>A <strong>soft landing</strong> is when the Federal Reserve slows inflation without pushing the economy into a recession.</li>
<li>A <strong>hard landing</strong> is when the fight against inflation tips the economy into a recession with big job losses.</li>
<li>At the start of 2027, unemployment is low but hiring has stalled and inflation is still high, so the Fed is trying to land the plane a second time.</li>
</ul></div>

<p>"Soft landing" is a pilot's metaphor. Imagine the economy is a plane flying too fast. That's inflation. The Federal Reserve is the pilot trying to slow it down. Slow down gently and you touch down smoothly. Slow down too hard and you crash into a recession. Slow down too little and prices keep climbing.</p>

<h2>How the Fed tries to land the plane</h2>
<p>The Fed's main tool is the <strong>federal funds rate</strong>, the interest rate banks charge each other for overnight loans. It ripples out to the rates on mortgages, car loans, credit cards and savings accounts.</p>
<ul>
<li><strong>Raising rates</strong> makes borrowing more expensive. People and businesses spend less, which cools demand and, eventually, inflation.</li>
<li><strong>Cutting rates</strong> makes borrowing cheaper and gives the economy a boost.</li>
</ul>
<p>The hard part is timing. Rate changes take months to work their way through the economy, so the Fed is always steering based on where it <em>thinks</em> the economy will be, not where it is today.</p>

<h2>Soft landing vs. hard landing vs. no landing</h2>
<table class="weights">
<thead><tr><th>Scenario</th><th>Inflation</th><th>Jobs</th></tr></thead>
<tbody>
<tr><td>Soft landing</td><td>Falls back toward the Fed's 2% goal</td><td>Unemployment stays fairly low</td></tr>
<tr><td>Hard landing</td><td>Falls</td><td>Recession and rising unemployment</td></tr>
<tr><td>"No landing"</td><td>Stays stubbornly high</td><td>Economy keeps running hot</td></tr>
</tbody></table>
<p>Historically, soft landings are rare. The mid-1990s is the classic example economists point to.</p>

<h2>Where things stand at the start of 2027</h2>
<ul>
<li><strong>Interest rates:</strong> After a series of cuts, the Fed raised rates in September 2026, its first hike since 2023, and raised them again on December 9 to <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener">4% to 4.25%</a>. All 12 voters backed the December move.</li>
<li><strong>Inflation:</strong> Consumer prices rose <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener">3.7% over the year through November</a>, well above the Fed's 2% goal, though they slipped 0.1% in November itself.</li>
<li><strong>Jobs:</strong> Payrolls were <a href="https://www.bls.gov/news.release/empsit.nr0.htm" target="_blank" rel="noopener">essentially flat in November</a> (down 6,000), after gains averaging 67,000 a month over the prior year. The unemployment rate was 4.0%.</li>
</ul>
<p>So the economy hasn't crashed, which is the "soft" part. But inflation is still high and hiring has slowed, so the landing isn't finished. Economists are debating whether the Fed can bring prices down again without causing a downturn.</p>

<h2>What it means for your wallet</h2>
<ul>
<li><strong>Borrowing costs:</strong> Credit card rates, car loans and mortgages tend to stay high while the Fed holds or raises rates. Paying down variable-rate debt is especially valuable now.</li>
<li><strong>Savings:</strong> The upside of higher rates is that high-yield savings accounts and CDs pay more than 4% at the top banks. Make sure your cash isn't sitting at 0.4%.</li>
<li><strong>Jobs:</strong> Low unemployment is good news, but hiring has cooled, so have an emergency fund in case the landing gets bumpier.</li>
<li><strong>Investing:</strong> Headlines about the Fed can move markets day to day. Long-term investors are usually best served by sticking to their plan.</li>
</ul>

<h2>Related buzzwords</h2>
<ul>
<li><strong>Recession:</strong> a significant, widespread decline in economic activity lasting more than a few months.</li>
<li><strong>Stagflation:</strong> high inflation combined with weak growth and rising unemployment, the worst of both worlds.</li>
<li><strong>Hawkish / dovish:</strong> "Hawks" favor higher rates to fight inflation; "doves" favor lower rates to support jobs.</li>
</ul>

<h2>The bottom line</h2>
<p>A soft landing means taming inflation without a recession. It's the outcome everyone wants and history says it's hard to achieve. You can't control the Fed, but you can prepare: keep an emergency fund, pay down high-interest debt and earn a real return on your cash.</p>

<p class="art-note">Economic data cited is from the Federal Reserve and Bureau of Labor Statistics as of January 1, 2027, and will change. This article is for education only and isn't financial advice.</p>
`},
  "the-3-account-system-that-makes-saving-automatic": {
    cat:"trending",
    title:"The 3-account system that makes saving automatic",
    dek:"Split your paycheck into spend, save and grow, and stop relying on willpower to build wealth. Here's how to set up the system in about 30 minutes.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"The 3-Account System: How to Make Saving Money Automatic",
    faq:[["What are the three bank accounts everyone should have?", "A checking account for bills and spending, a high-yield savings account for emergencies and short-term goals, and an investment account such as a 401(k) or IRA for long-term growth."], ["How much of my paycheck should go to savings?", "A common starting point is 10% to investing and 5% to 10% to savings. Start with whatever you can, even 1%, and raise it with every raise."], ["Should my savings account be at a different bank?", "It helps. Keeping savings at a separate bank adds a day or two of transfer time, which is just enough friction to stop impulse spending."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Use three accounts: <strong>Spend</strong> (checking), <strong>Save</strong> (high-yield savings) and <strong>Grow</strong> (investment accounts).</li>
<li>Automate transfers on payday so saving happens before you can spend.</li>
<li>Whatever is left in your Spend account is yours to use, guilt-free.</li>
</ul></div>

<p>Most people try to save whatever's left at the end of the month. The problem is that there's rarely anything left. The 3-account system flips the order: your future gets paid first, automatically, and you spend what remains.</p>

<h2>The three accounts</h2>
<table class="weights">
<thead><tr><th>Account</th><th>Type</th><th>Its job</th></tr></thead>
<tbody>
<tr><td>1. Spend</td><td>Checking account</td><td>Bills and everyday spending</td></tr>
<tr><td>2. Save</td><td>High-yield savings account</td><td>Emergency fund and short-term goals (sinking funds)</td></tr>
<tr><td>3. Grow</td><td>401(k), IRA or brokerage account</td><td>Long-term wealth and retirement</td></tr>
</tbody></table>

<h3>Account 1: Spend</h3>
<p>Your paycheck lands here. It covers rent, utilities, groceries, subscriptions and fun money. Choose a checking account with no monthly fee and no overdraft fees.</p>

<h3>Account 2: Save</h3>
<p>This is your safety net and short-term goal fund: emergencies, car repairs, travel and holidays. Keep it at a <strong>different bank</strong> from your checking account. That small bit of friction stops impulse transfers. Choose a high-yield account; top rates are above 4% as of January 2027, compared with a national average under 0.5%.</p>

<h3>Account 3: Grow</h3>
<p>This is where money goes to compound for decades. Start with your workplace 401(k), especially if there's a match, then add a Roth or traditional IRA and, eventually, a taxable brokerage account. Invest in broad, low-cost index funds.</p>

<h2>How to set it up</h2>
<ol>
<li><strong>Pick your percentages.</strong> A common starting point: 10% to Grow and 5% to 10% to Save. Use whatever you can, even 1%, and raise it over time.</li>
<li><strong>Set up Grow first.</strong> Retirement contributions through your employer come straight out of your paycheck before it reaches checking.</li>
<li><strong>Schedule the Save transfer</strong> for payday or the day after, so it moves before you spend.</li>
<li><strong>Set up IRA contributions</strong> as an automatic monthly transfer too.</li>
<li><strong>Spend the rest freely.</strong> If the bills are paid and savings are funded, there's no need to agonize over a dinner out.</li>
</ol>

<div class="callout"><strong>Example on a $4,000 monthly take-home:</strong><br>
• $400 (10%) → 401(k) or IRA (Grow)<br>
• $300 (7.5%) → high-yield savings (Save)<br>
• $3,300 stays in checking (Spend)<br>
That's $8,400 a year saved and invested without a single decision.</div>

<h2>Why it works</h2>
<ul>
<li><strong>It removes willpower.</strong> Automated transfers happen whether you're feeling disciplined or not.</li>
<li><strong>It makes spending guilt-free.</strong> Your goals are already funded, so the money in checking is truly available.</li>
<li><strong>It separates money by purpose.</strong> You're less likely to spend your emergency fund when it's not sitting in your checking account.</li>
<li><strong>It grows with you.</strong> Each raise is a chance to bump your percentages up.</li>
</ul>

<h2>Level up: add sub-accounts</h2>
<p>Many online banks let you split your Save account into named "buckets": Emergency, Car, Travel, Holidays. Some people also use two checking accounts, one for fixed bills and one for spending money, which makes it easy to see exactly what's left to spend.</p>

<h2>Common questions</h2>
<h3>What if I have high-interest debt?</h3>
<p>Keep a small amount going to Save (to build a starter emergency fund) and grab any 401(k) match, then put extra money toward the debt before increasing Grow.</p>
<h3>What if my income is irregular?</h3>
<p>Use percentages instead of fixed dollar amounts, and move money each time you're paid. Aim for a bigger Save balance to smooth out lean months.</p>
<h3>How often should I review it?</h3>
<p>Every few months, and any time your income changes. Try raising your Save or Grow percentage by 1% each time.</p>

<h2>The bottom line</h2>
<p>Three accounts, a couple of automatic transfers and one simple rule: pay your future self first. Set it up once and let it run.</p>

<p class="art-note">Rates are approximate as of November 2026. This article is for education only and isn't financial advice.</p>
`},
  "are-high-yield-savings-rates-still-worth-it": {
    cat:"trending",
    title:"Are high-yield savings rates still worth it?",
    dek:"Top savings accounts now pay more than 4%, while the average bank pays under 0.5%. But with inflation at 3.7%, is a savings account still worth it? Here's the honest math.",
    metaDesc:"Are high-yield savings accounts still worth it? Top accounts pay over 4% vs. under 0.5% at the average bank. Here's the honest math after inflation.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"Are High-Yield Savings Accounts Still Worth It in 2027?",
    faq:[["Are high-yield savings accounts worth it right now?", "Yes, for emergency funds and short-term goals. As of January 2027, top accounts pay about 4.25% to 4.6% APY, while the national average is under 0.5%."], ["Will high-yield savings rates go down?", "They're variable and tend to follow the Federal Reserve. If the Fed raises rates, savings rates could rise. If it cuts later, they'll fall."], ["Is a high-yield savings account better than a CD?", "A high-yield savings account lets you withdraw any time but its rate can change. A CD locks in a rate for a set term, which helps if you think rates will fall and you won't need the money."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>In January 2027, top high-yield savings accounts pay about 4.25% to 4.6% APY, compared with a national average of 0.43%.</li>
<li>With inflation recently running around 3.7%, the best accounts are roughly keeping pace. Average accounts are losing ground.</li>
<li>For emergency funds and short-term goals, a high-yield savings account is still the right home. For long-term growth, look elsewhere.</li>
</ul></div>

<p>High-yield savings accounts became popular when rates jumped in 2023. Rates eased during the Fed's cuts in 2024 and 2025, and in 2026 the Fed reversed course with rate hikes in September and December. So where do savings rates stand, and are they still worth it?</p>

<h2>The rate gap is still huge</h2>
<p>The difference between a high-yield account and a typical bank account is the main story:</p>
<table class="weights">
<thead><tr><th>Account</th><th>Approx. APY</th><th>Interest on $10,000 for a year</th></tr></thead>
<tbody>
<tr><td>National average savings</td><td class="pct">0.43%</td><td>~$43</td></tr>
<tr><td>Typical online high-yield account</td><td class="pct">~3.5%</td><td>~$350</td></tr>
<tr><td>Top high-yield accounts</td><td class="pct">~4.6%</td><td>~$460</td></tr>
</tbody></table>
<p>Moving $10,000 from a typical big-bank savings account to a top online account could earn you around $400 more a year for about 15 minutes of work.</p>

<h2>What about inflation?</h2>
<p>This is the honest catch. Consumer prices rose 3.7% over the year through November 2026, <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener">the Bureau of Labor Statistics reported</a>, even though they dipped 0.1% in November itself. That means:</p>
<ul>
<li>At ~4.6%, the best accounts are <strong>slightly ahead</strong> of inflation before taxes.</li>
<li>After taxes on the interest, they're roughly <strong>breaking even</strong> in real terms.</li>
<li>At 0.43%, average accounts are <strong>losing</strong> more than 3% of their buying power each year.</li>
</ul>
<p>So a high-yield account isn't a way to grow wealth right now. It's a way to <em>protect</em> your cash, which is exactly what an emergency fund needs.</p>

<h2>When a high-yield savings account is the right choice</h2>
<ul>
<li><strong>Emergency fund.</strong> You need safety and quick access more than growth.</li>
<li><strong>Short-term goals</strong> within the next one to three years: a car, a move, a wedding or a home down payment.</li>
<li><strong>Sinking funds</strong> for predictable costs like insurance premiums and holidays.</li>
<li><strong>Cash you can't afford to lose.</strong> FDIC or NCUA insurance covers up to $250,000 per depositor, per bank, per ownership category.</li>
</ul>

<h2>When to look elsewhere</h2>
<ul>
<li><strong>Long-term money (5+ years):</strong> Diversified stock and bond investments have historically beaten inflation by more over long periods, though with ups and downs.</li>
<li><strong>Locking in a rate:</strong> If you think rates could fall, a CD fixes your rate for a set term.</li>
<li><strong>State taxes:</strong> Treasury bills pay competitive rates and their interest is exempt from state and local income tax, which helps in high-tax states.</li>
<li><strong>Larger cash balances:</strong> Money market funds at brokerages can be competitive, but they're not FDIC-insured.</li>
</ul>

<h2>Will rates go up or down from here?</h2>
<p>Savings rates usually follow the Fed. The Fed raised its benchmark rate in September 2026 and again on December 9, to a range of <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener">4% to 4.25%</a>. Its December projections pointed to two more quarter-point hikes in 2027, <a href="https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points" target="_blank" rel="noopener">according to Chase</a>, though forecasts can change. If the Fed raises rates again, savings rates could tick up. If it later cuts, they'll fall. Since high-yield rates are variable, it's worth checking yours every few months and moving if your bank falls behind.</p>

<h2>Quick checklist</h2>
<ol>
<li>Check your current savings APY. If it's under 1%, move your money.</li>
<li>Compare a few top online banks and credit unions.</li>
<li>Read the fine print: promotional rates, balance limits and fees.</li>
<li>Confirm FDIC or NCUA insurance.</li>
<li>Set up automatic transfers to keep building your balance.</li>
</ol>

<h2>The bottom line</h2>
<p>Yes, high-yield savings accounts are still worth it, as long as you use them for the right job. They're the best home for your emergency fund and short-term goals, and they beat the average bank account by a mile. Just don't expect them to build long-term wealth.</p>

<p class="art-note">Top rates are approximate as of January 1, 2027, and may be promotional or come with conditions. The national average is <a href="https://www.fdic.gov/national-rates-and-rate-caps" target="_blank" rel="noopener">the FDIC's December 2026 figure</a>. Rates change often. This article is for education only and isn't financial advice.</p>
`},
  "what-the-latest-jobs-report-means-for-your-wallet": {
    cat:"trending",
    title:"What the latest jobs report means for your wallet",
    dek:"Hiring stalled in the November 2026 jobs report: payrolls slipped by 6,000, but unemployment was just 4.0%. Here's what the numbers mean for your paycheck, your job security and your money.",
    metaDesc:"The November 2026 jobs report showed payrolls down 6,000 and unemployment at 4.0%. Here's what it means for your paycheck, job security and money.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"5 min read",
    seo:"November 2026 Jobs Report: What It Means for Your Wallet",
    faq:[["When is the jobs report released?", "The Bureau of Labor Statistics usually releases it at 8:30 a.m. Eastern on a Friday early in the month. The next report, for December 2026, is scheduled for Friday, January 8, 2027."], ["What does nonfarm payrolls mean?", "The number of jobs added or lost by U.S. employers in a month, excluding farm workers, private household employees and a few other groups. It's the headline number in the jobs report."], ["Why do stocks sometimes fall on a strong jobs report?", "A strong report can mean the Fed is less likely to cut rates, or more likely to raise them, and higher rates can weigh on stock prices."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Payrolls were essentially flat in November 2026, <strong>down 6,000</strong>, and the unemployment rate was <strong>4.0%</strong>.</li>
<li>Average hourly pay rose 3.0% from a year earlier, less than recent inflation, so many workers are still losing buying power.</li>
<li>The Fed raised rates five days after the report anyway, because inflation is still high. That affects what you pay to borrow and earn on savings.</li>
</ul></div>

<p>Every month, the Bureau of Labor Statistics releases the "Employment Situation" report, better known as the jobs report. It moves markets and shapes Federal Reserve decisions. Here's a plain-English look at the <a href="https://www.bls.gov/news.release/empsit.nr0.htm" target="_blank" rel="noopener">latest one</a>, released December 4, 2026, and what it means for you.</p>

<h2>The headline numbers</h2>
<table class="weights">
<thead><tr><th>Measure</th><th>November 2026</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>Jobs added</td><td class="pct">-6,000</td><td>Hiring stalled; the prior 12-month average was a gain of 67,000</td></tr>
<tr><td>Unemployment rate</td><td class="pct">4.0%</td><td>Little changed from October, down from 4.5% a year earlier</td></tr>
<tr><td>Average hourly earnings</td><td class="pct">$38.10</td><td>Up 0.2% for the month and 3.0% over the year</td></tr>
<tr><td>Revisions</td><td class="pct">-78,000</td><td>September and October were weaker than first reported</td></tr>
</tbody></table>
<p>Health care added 17,000 jobs and manufacturing added 13,000, while couriers and messengers lost 22,000. Economists surveyed by FactSet had expected a gain of 90,000, <a href="https://www.stocktitan.net/articles/november-2026-jobs-report" target="_blank" rel="noopener">StockTitan reported</a>, so this was a clear miss. October's gain was also cut to 144,000 from the 165,000 first reported.</p>

<h2>What it means for your paycheck</h2>
<p>Pay is rising, but not as fast as prices. Wages grew 3.0% over the past year, while consumer prices rose <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener">3.7% over the year through November</a>. In other words, the typical worker's raise hasn't fully kept up with the cost of living.</p>
<p><strong>What to do:</strong> If you haven't had a raise that matches inflation, it's still worth asking, and worth checking what your skills would earn elsewhere. With hiring slow, have an offer in hand before you leave a job.</p>

<h2>What it means for job security</h2>
<p>The picture is mixed. Unemployment is low, and the number of people stuck in part-time work who want full-time hours fell by 384,000 to 4.5 million. But employers have nearly stopped adding jobs, so finding a new one could take longer.</p>
<p><strong>What to do:</strong> Keep building your emergency fund toward 3 to 6 months of essential expenses. If your income is uneven or your industry is cutting jobs, aim for the higher end.</p>

<h2>What it means for interest rates</h2>
<p>The Federal Reserve watches the jobs report closely. Weak hiring would normally argue for lower rates, but inflation is the bigger worry right now. On December 9, the Fed raised its benchmark range to <a href="https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" target="_blank" rel="noopener">4% to 4.25%</a>, its second hike of 2026.</p>
<ul>
<li><strong>Borrowers:</strong> Credit card, auto loan and mortgage rates are likely to stay elevated. Paying down variable-rate debt saves real money.</li>
<li><strong>Savers:</strong> The upside is that high-yield savings and CD rates should stay attractive for now.</li>
</ul>

<h2>What it means for investors</h2>
<p>Markets often react sharply to jobs reports, sometimes in ways that seem backwards. Strong job numbers can push stocks down if investors expect higher interest rates. For long-term investors, one month's report shouldn't change your plan. Keep contributing on schedule.</p>

<h2>How to read future jobs reports</h2>
<ul>
<li><strong>Look at the trend,</strong> not one month. Numbers are revised, sometimes significantly.</li>
<li><strong>Compare wages to inflation</strong> to see whether workers are getting ahead.</li>
<li><strong>Check which industries are hiring.</strong> It can hint at where opportunities are growing.</li>
<li><strong>Watch the unemployment rate</strong> alongside broader measures of underemployment.</li>
</ul>

<h2>Your action plan this month</h2>
<ol>
<li>Compare your pay increase over the last year with inflation of about 3.7%.</li>
<li>If you're behind, research market pay and prepare to negotiate.</li>
<li>Check your emergency fund and keep adding to it.</li>
<li>Put extra money toward high-interest, variable-rate debt.</li>
<li>Make sure your savings are earning a competitive rate.</li>
</ol>

<h2>The bottom line</h2>
<p>The November jobs report shows low unemployment but very little hiring. With wages trailing inflation and rates still rising, it's a good moment to build your emergency fund, pay down expensive debt and keep your cash working.</p>

<p class="art-note">Figures are from the Bureau of Labor Statistics' November 2026 Employment Situation report and the Federal Reserve. The next jobs report, due January 8, 2027, will update these numbers. This article is for education only and isn't financial advice.</p>
`},
  "loud-budgeting-explained": {
    cat:"trending",
    title:"'Loud budgeting' explained",
    dek:"It started as a TikTok joke and became a real money movement: saying your financial goals out loud instead of quietly overspending. Here's what loud budgeting is and how to try it.",
    metaDesc:"What is loud budgeting? The TikTok-born habit of saying your money goals out loud instead of quietly overspending. Here's how it works and how to try it.",
    date:"Nov 17, 2026", read:"5 min read",
    seo:"What Is Loud Budgeting? The Money Trend Explained",
    faq:[["What does loud budgeting mean?", "Being open about your money goals and saying no to spending that doesn't fit them, without embarrassment. It's the opposite of quietly going along with plans you can't afford."], ["Who started loud budgeting?", "Comedian and writer Lukas Battle coined it in a TikTok video at the end of 2023, calling it the opposite of quiet luxury."], ["How do you say no to plans without seeming cheap?", "Name your goal and suggest an alternative, like: 'I'm saving for a trip this spring, so I'll skip the concert, but want to do a picnic instead?'"]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li>Loud budgeting means being open about your money goals and saying "no" to spending that doesn't fit them, without embarrassment.</li>
<li>It was coined on TikTok in late 2023 by comedian Lukas Battle as "the opposite of quiet luxury."</li>
<li>The key idea: it's not "I can't afford it," it's "I'd rather spend my money on something else."</li>
</ul></div>

<p>For years, social media pushed us to show off: designer bags, lavish trips and "quiet luxury" outfits that whisper wealth. Loud budgeting flips that script. Instead of quietly going along with expensive plans you can't really afford, you say out loud what you're saving for, and you make it something to be proud of.</p>

<h2>Where it came from</h2>
<p>At the end of 2023, writer and comedian Lukas Battle posted his list of what was "in" and "out" for 2024 on TikTok. "Loud budgeting" was in. He framed it as the opposite of quiet luxury. It started as a joke, but it struck a nerve with people tired of social pressure to spend, and the term spread quickly.</p>

<h2>What loud budgeting sounds like</h2>
<ul>
<li>"I'm saving for a trip in the spring, so I'll skip the concert, but let's do a picnic instead."</li>
<li>"That restaurant's out of my budget this month. Want to cook at my place?"</li>
<li>"I'm trying to pay off my credit card by summer, so I'm doing a no-spend weekend."</li>
<li>"I'm putting that money toward my emergency fund instead."</li>
</ul>
<div class="callout"><strong>The mindset shift:</strong> Loud budgeting isn't about scarcity. It's about priorities. "I don't have enough" becomes "I'm choosing something more important to me."</div>

<h2>Why it works</h2>
<ul>
<li><strong>It reduces social pressure.</strong> Much overspending happens because saying no feels awkward. Naming a goal makes it easier.</li>
<li><strong>It creates accountability.</strong> Saying your goal out loud makes you more likely to stick with it.</li>
<li><strong>It normalizes money talk.</strong> Friends often feel the same pressure and are relieved when someone speaks up.</li>
<li><strong>It suggests alternatives.</strong> Saying no to a pricey dinner often leads to cheaper plans that are just as fun.</li>
</ul>

<h2>How to try loud budgeting</h2>
<ol>
<li><strong>Pick one or two clear goals,</strong> such as "save $1,500 for an emergency fund by March" or "pay off my $2,000 card balance this year."</li>
<li><strong>Make a simple budget</strong> so you know what you can spend on fun each month. The 50/30/20 approach is a good start.</li>
<li><strong>Practice your line.</strong> Have a friendly, ready phrase for when plans don't fit: "I'm loud budgeting this month!"</li>
<li><strong>Offer an alternative</strong> instead of just saying no.</li>
<li><strong>Share your wins.</strong> Celebrate milestones with friends, or online if you want to inspire others.</li>
<li><strong>Find your people.</strong> Friends or online communities with similar goals make it much easier.</li>
</ol>

<h2>Loud budgeting dos and don'ts</h2>
<p><strong>Do:</strong></p>
<ul>
<li>Speak for yourself and your own goals.</li>
<li>Stay flexible. A budget can include fun.</li>
<li>Suggest low-cost ways to stay connected.</li>
</ul>
<p><strong>Don't:</strong></p>
<ul>
<li>Lecture friends about their spending.</li>
<li>Overshare details you're not comfortable sharing, like your exact salary or debts.</li>
<li>Turn it into deprivation. If it makes you miserable, adjust the plan.</li>
</ul>

<h2>Related trends</h2>
<ul>
<li><strong>No-spend challenges:</strong> going a day, week or month without non-essential purchases.</li>
<li><strong>De-influencing:</strong> creators telling followers what <em>not</em> to buy.</li>
<li><strong>Cash stuffing:</strong> using labeled envelopes of cash for spending categories.</li>
</ul>

<h2>The bottom line</h2>
<p>Loud budgeting turns saving from something private and a little embarrassing into something confident and shared. You don't need to announce every decision. But next time a plan doesn't fit your budget, try saying so out loud. Your friends might be relieved, and your goals will thank you.</p>

<p class="art-note">This article is for education only and isn't financial advice.</p>
`},
  "reader-q-should-i-pay-off-debt-or-invest-first": {
    cat:"trending",
    title:"Reader Q: Should I pay off debt or invest first?",
    dek:"It's one of the most common money questions we get. The answer depends mostly on one number, your interest rate, plus a few rules that come first. Here's the framework.",
    metaDesc:"Should you pay off debt or invest first? It depends mostly on one number, your interest rate, plus a few rules that come first. Here's a simple framework.",
    date:"Nov 17, 2026", updated:"Jan 1, 2027", read:"6 min read",
    seo:"Should I Pay Off Debt or Invest First? A Simple Framework",
    faq:[["Should I pay off debt or invest?", "Grab any employer 401(k) match first, then pay off high-interest debt, roughly 8% and up. For low-interest debt under about 5%, investing usually makes more sense."], ["Should I pay off my car loan early or invest?", "It depends on the rate. At 6% to 8%, splitting extra money between the loan and investing is reasonable. Under about 5%, investing usually wins over time."], ["Should I pay off student loans or invest?", "For low-rate student loans, paying the minimum and investing often comes out ahead. Federal loans may also offer income-driven repayment or forgiveness options worth checking first."]],
    body:`
<div class="tldr"><b>The short version</b>
<ul>
<li><strong>Always get your employer 401(k) match first.</strong> It's an instant return you can't get anywhere else.</li>
<li><strong>Pay off high-interest debt</strong> (roughly 8% and up, like credit cards) before investing beyond the match.</li>
<li><strong>For low-interest debt</strong> (roughly under 5%), investing usually makes more sense. In between, splitting your money is reasonable.</li>
</ul></div>

<p><em>"I have about $500 extra each month. I've got $6,000 on a credit card, a car loan at 6% and student loans at 4.5%. Should I pay those off first or start investing?"</em></p>
<p>Great question, and a common one. There's no single answer, but there is a clear framework. It comes down to comparing the <strong>guaranteed return</strong> of paying off debt with the <strong>expected (but not guaranteed) return</strong> of investing.</p>

<h2>Paying off debt is a guaranteed return</h2>
<p>Every dollar you put toward a credit card charging 24% is like earning 24% risk-free, because that's interest you'll never pay. No investment reliably offers that. Stocks have historically averaged somewhere around 7% to 10% a year over long periods, but with big ups and downs and no guarantees.</p>

<h2>The priority order</h2>
<ol>
<li><strong>Build a starter emergency fund</strong> ($1,000 to $2,000). Without it, the next surprise goes right back on the credit card.</li>
<li><strong>Get your full employer 401(k) match.</strong> A 50% or 100% match on your contributions is an immediate return that beats paying off almost any debt.</li>
<li><strong>Pay off high-interest debt</strong>: credit cards, payday loans and most personal loans above roughly 8%.</li>
<li><strong>Build your full emergency fund</strong> of 3 to 6 months of essential expenses.</li>
<li><strong>Medium-interest debt (about 5% to 8%):</strong> split extra money between paying it down and investing, or pick based on your comfort level.</li>
<li><strong>Low-interest debt (under about 5%):</strong> pay the minimum and invest the rest, especially in tax-advantaged accounts.</li>
</ol>

<h2>Applying it to our reader</h2>
<table class="weights">
<thead><tr><th>Debt</th><th>Rate</th><th>Priority</th></tr></thead>
<tbody>
<tr><td>Credit card ($6,000)</td><td class="pct">~24%</td><td>Pay off aggressively</td></tr>
<tr><td>Car loan</td><td class="pct">6%</td><td>Gray zone: steady payments, maybe a little extra</td></tr>
<tr><td>Student loans</td><td class="pct">4.5%</td><td>Minimum payments; invest instead</td></tr>
</tbody></table>
<p><strong>Our suggested plan:</strong></p>
<ul>
<li>Make sure there's a starter emergency fund and that the full 401(k) match is captured.</li>
<li>Send the full $500 extra to the credit card. At 24%, it would be paid off in a little over a year, or faster with a 0% balance transfer.</li>
<li>Once the card is gone, send most of that $500 into a Roth IRA or extra 401(k) contributions, while paying the minimums on the car and student loans.</li>
</ul>

<h2>Factors that can change the answer</h2>
<ul>
<li><strong>Taxes:</strong> Investing through a 401(k), IRA or HSA adds tax benefits. On the other side, student loan interest may be partly tax-deductible.</li>
<li><strong>Variable vs. fixed rates:</strong> Debt with a rate that can rise, like credit cards and some private loans, deserves extra priority.</li>
<li><strong>Your timeline:</strong> Investing is for money you won't need for at least five years.</li>
<li><strong>Peace of mind:</strong> Some people sleep better debt-free even when the math slightly favors investing. That's a valid choice, especially for medium-rate debt.</li>
<li><strong>Federal student loans:</strong> They may offer income-driven repayment or forgiveness options worth considering before you pay them off early.</li>
<li><strong>Today's rates:</strong> With top savings accounts paying more than 4% as of January 2027, paying off debt below about 4% to 5% is less compelling than it would be if rates were near zero.</li>
</ul>

<div class="callout"><strong>Quick rule of thumb:</strong> If the interest rate on a debt is higher than the return you could reasonably expect from investing after taxes, pay the debt. If it's lower, invest. If it's close, do some of both.</div>

<h2>Don't forget the time factor</h2>
<p>Investing early is powerful because of compounding. A 25-year-old who waits five years to start investing may give up a large amount of future growth. That's why getting the employer match, and at least starting small, matters even while you pay down debt.</p>

<h2>The bottom line</h2>
<p>Get the match, kill high-interest debt, build your safety net, and then invest while paying off low-rate debt on schedule. It's not all-or-nothing. Most people do best with a clear order of priorities and automatic payments for each one.</p>

<p><em>Have a money question? Join The Weekly Reason and reply to any issue. We answer reader questions every week.</em></p>

<p class="art-note">Reader questions are edited for length and clarity, and identifying details may be changed or combined to protect privacy. Investing involves risk, including possible loss of principal. Past performance doesn't guarantee future results. This article is for education only and isn't financial advice. Your situation may differ, so consider speaking with a licensed professional.</p>
`},
};

/* ============ RELATED GUIDES ============
   Three hand-picked related articles for each post (ARTICLES keys), plus an optional calculator.
   Add an entry for every new article. */
const RELATED = {
  "what-does-savers-match-mean": ["roth-ira-vs-traditional-ira-simply-explained","tax-refunds-vs-adjusting-your-withholding","why-your-savings-rate-matters-more-than-returns","compound"],
  "what-does-santa-claus-rally-mean": ["what-does-vix-mean","dollar-cost-averaging-explained","how-to-build-a-three-fund-portfolio","compound"],
  "how-i-broke-into-private-equity-an-untraditional-path-into-an-industry-i-knew-little-about": ["how-a-banker-would-read-your-household-finances-8-company-terms-explained","what-does-merger-mean","how-to-start-investing-with-100","compound"],
  "5-questions-i-ask-before-buying-a-stock-for-the-long-term": ["index-funds-vs-etfs-whats-the-difference","how-to-build-a-three-fund-portfolio","how-to-start-investing-with-100","compound"],
  "how-a-banker-would-read-your-household-finances-8-company-terms-explained": ["what-does-merger-mean","what-happens-when-the-fed-raises-interest-rates","how-much-should-be-in-your-emergency-fund","compound"],
  "what-does-merger-mean": ["how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price","how-to-build-a-three-fund-portfolio","what-is-a-stock-market-correction-and-should-you-worry","compound"],
  "what-does-crypto-winter-mean": ["what-does-post-quantum-cryptography-mean","what-is-a-stock-market-correction-and-should-you-worry","dollar-cost-averaging-explained","emergency"],
  "what-does-post-quantum-cryptography-mean": ["what-does-vix-mean","what-is-a-stock-market-correction-and-should-you-worry","how-to-build-a-three-fund-portfolio","emergency"],
  "what-does-ai-bubble-mean": ["what-does-circular-financing-mean","what-is-a-stock-market-correction-and-should-you-worry","how-to-build-a-three-fund-portfolio","compound"],
  "how-much-does-thanksgiving-cost-in-2026": ["what-does-buy-now-pay-later-mean","sinking-funds-the-stress-free-way-to-save","the-50-30-20-budget-explained-with-examples","emergency"],
  "nvidia-brings-back-jensen-huang-what-it-means-for-investors": ["what-does-circular-financing-mean","how-to-build-a-three-fund-portfolio","dollar-cost-averaging-explained","compound"],
  "what-does-vix-mean": ["what-is-a-stock-market-correction-and-should-you-worry","dollar-cost-averaging-explained","how-much-should-be-in-your-emergency-fund","emergency"],
  "warren-buffett-dies-at-96-what-it-means-for-investors": ["how-to-build-a-three-fund-portfolio","what-is-an-expense-ratio-and-why-it-matters","dollar-cost-averaging-explained","compound"],
  "what-does-circular-financing-mean": ["how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price","what-is-a-stock-market-correction-and-should-you-worry","how-to-build-a-three-fund-portfolio","emergency"],
  "what-is-a-stock-market-correction-and-should-you-worry": ["what-happens-when-the-fed-raises-interest-rates","how-to-build-a-three-fund-portfolio","dollar-cost-averaging-explained","emergency"],
  "how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price": ["index-funds-vs-etfs-whats-the-difference","how-to-build-a-three-fund-portfolio","dollar-cost-averaging-explained","compound"],
  "what-happens-when-the-fed-raises-interest-rates": ["balance-transfer-cards-when-theyre-worth-it","are-high-yield-savings-rates-still-worth-it","what-is-a-soft-landing-in-economics","debt"],
  "what-is-a-soft-landing-in-economics": ["what-happens-when-the-fed-raises-interest-rates","how-much-should-be-in-your-emergency-fund","what-the-latest-jobs-report-means-for-your-wallet","emergency"],
  "the-3-account-system-that-makes-saving-automatic": ["high-yield-savings-vs-money-market-accounts","sinking-funds-the-stress-free-way-to-save","why-your-savings-rate-matters-more-than-returns","compound"],
  "are-high-yield-savings-rates-still-worth-it": ["high-yield-savings-vs-money-market-accounts","how-much-should-be-in-your-emergency-fund","what-happens-when-the-fed-raises-interest-rates","emergency"],
  "what-the-latest-jobs-report-means-for-your-wallet": ["how-much-should-be-in-your-emergency-fund","12-side-hustles-you-can-start-this-weekend","what-is-a-soft-landing-in-economics","emergency"],
  "loud-budgeting-explained": ["the-50-30-20-budget-explained-with-examples","20-painless-ways-to-cut-monthly-bills","how-to-talk-about-money-with-your-partner"],
  "reader-q-should-i-pay-off-debt-or-invest-first": ["debt-snowball-vs-avalanche-which-wins","roth-ira-vs-traditional-ira-simply-explained","how-much-should-be-in-your-emergency-fund","debt"],
  "the-50-30-20-budget-explained-with-examples": ["sinking-funds-the-stress-free-way-to-save","20-painless-ways-to-cut-monthly-bills","the-3-account-system-that-makes-saving-automatic"],
  "how-much-should-be-in-your-emergency-fund": ["high-yield-savings-vs-money-market-accounts","sinking-funds-the-stress-free-way-to-save","the-3-account-system-that-makes-saving-automatic","emergency"],
  "sinking-funds-the-stress-free-way-to-save": ["how-much-should-be-in-your-emergency-fund","the-50-30-20-budget-explained-with-examples","high-yield-savings-vs-money-market-accounts","emergency"],
  "tax-refunds-vs-adjusting-your-withholding": ["the-50-30-20-budget-explained-with-examples","hsa-vs-fsa-explained","roth-ira-vs-traditional-ira-simply-explained"],
  "20-painless-ways-to-cut-monthly-bills": ["how-to-lower-your-car-insurance-premium","overdraft-fees-how-to-avoid-them-for-good","the-50-30-20-budget-explained-with-examples"],
  "how-to-talk-about-money-with-your-partner": ["the-50-30-20-budget-explained-with-examples","how-much-life-insurance-is-enough","loud-budgeting-explained"],
  "what-is-fire-lean-fat-and-coast-explained": ["how-to-calculate-your-financial-independence-number","the-4-rule-in-plain-english","why-your-savings-rate-matters-more-than-returns","millionaire"],
  "the-4-rule-in-plain-english": ["how-to-calculate-your-financial-independence-number","what-is-fire-lean-fat-and-coast-explained","how-to-build-a-three-fund-portfolio","millionaire"],
  "12-side-hustles-you-can-start-this-weekend": ["passive-income-ideas-that-actually-work","tax-refunds-vs-adjusting-your-withholding","why-your-savings-rate-matters-more-than-returns","compound"],
  "how-to-calculate-your-financial-independence-number": ["the-4-rule-in-plain-english","what-is-fire-lean-fat-and-coast-explained","why-your-savings-rate-matters-more-than-returns","millionaire"],
  "passive-income-ideas-that-actually-work": ["12-side-hustles-you-can-start-this-weekend","index-funds-vs-etfs-whats-the-difference","high-yield-savings-vs-money-market-accounts","compound"],
  "why-your-savings-rate-matters-more-than-returns": ["how-to-calculate-your-financial-independence-number","the-3-account-system-that-makes-saving-automatic","what-is-an-expense-ratio-and-why-it-matters","millionaire"],
  "how-credit-scores-are-actually-calculated": ["how-to-build-credit-with-no-credit-history","balance-transfer-cards-when-theyre-worth-it","debt-snowball-vs-avalanche-which-wins"],
  "high-yield-savings-vs-money-market-accounts": ["are-high-yield-savings-rates-still-worth-it","how-much-should-be-in-your-emergency-fund","the-3-account-system-that-makes-saving-automatic","emergency"],
  "balance-transfer-cards-when-theyre-worth-it": ["debt-snowball-vs-avalanche-which-wins","how-credit-scores-are-actually-calculated","reader-q-should-i-pay-off-debt-or-invest-first","debt"],
  "debt-snowball-vs-avalanche-which-wins": ["balance-transfer-cards-when-theyre-worth-it","reader-q-should-i-pay-off-debt-or-invest-first","the-50-30-20-budget-explained-with-examples","debt"],
  "how-to-build-credit-with-no-credit-history": ["how-credit-scores-are-actually-calculated","overdraft-fees-how-to-avoid-them-for-good","balance-transfer-cards-when-theyre-worth-it"],
  "what-does-buy-now-pay-later-mean": ["overdraft-fees-how-to-avoid-them-for-good","how-credit-scores-are-actually-calculated","sinking-funds-the-stress-free-way-to-save","debt"],
  "overdraft-fees-how-to-avoid-them-for-good": ["the-3-account-system-that-makes-saving-automatic","how-much-should-be-in-your-emergency-fund","20-painless-ways-to-cut-monthly-bills","emergency"],
  "index-funds-vs-etfs-whats-the-difference": ["how-to-build-a-three-fund-portfolio","what-is-an-expense-ratio-and-why-it-matters","how-to-start-investing-with-100","compound"],
  "roth-ira-vs-traditional-ira-simply-explained": ["how-to-start-investing-with-100","hsa-vs-fsa-explained","reader-q-should-i-pay-off-debt-or-invest-first","millionaire"],
  "how-to-start-investing-with-100": ["index-funds-vs-etfs-whats-the-difference","dollar-cost-averaging-explained","roth-ira-vs-traditional-ira-simply-explained","compound"],
  "what-is-an-expense-ratio-and-why-it-matters": ["index-funds-vs-etfs-whats-the-difference","how-to-build-a-three-fund-portfolio","why-your-savings-rate-matters-more-than-returns","compound"],
  "dollar-cost-averaging-explained": ["how-to-start-investing-with-100","index-funds-vs-etfs-whats-the-difference","why-your-savings-rate-matters-more-than-returns","compound"],
  "how-to-build-a-three-fund-portfolio": ["index-funds-vs-etfs-whats-the-difference","what-is-an-expense-ratio-and-why-it-matters","the-4-rule-in-plain-english","millionaire"],
  "term-vs-whole-life-insurance-which-do-you-need": ["how-much-life-insurance-is-enough","disability-insurance-the-coverage-most-people-skip","how-to-build-a-three-fund-portfolio"],
  "how-much-life-insurance-is-enough": ["term-vs-whole-life-insurance-which-do-you-need","disability-insurance-the-coverage-most-people-skip","how-to-talk-about-money-with-your-partner"],
  "why-renters-insurance-is-the-best-deal-in-finance": ["how-to-lower-your-car-insurance-premium","20-painless-ways-to-cut-monthly-bills","how-much-should-be-in-your-emergency-fund"],
  "how-to-lower-your-car-insurance-premium": ["why-renters-insurance-is-the-best-deal-in-finance","20-painless-ways-to-cut-monthly-bills","how-credit-scores-are-actually-calculated"],
  "hsa-vs-fsa-explained": ["roth-ira-vs-traditional-ira-simply-explained","tax-refunds-vs-adjusting-your-withholding","disability-insurance-the-coverage-most-people-skip"],
  "disability-insurance-the-coverage-most-people-skip": ["how-much-life-insurance-is-enough","how-much-should-be-in-your-emergency-fund","term-vs-whole-life-insurance-which-do-you-need","emergency"],
};

/* ============ MONEY TOOLS (calculators) ============
   Every calculator uses the same widget: inputs (slider + typed number) on the left, results on the right.
   Pure functions only here (no page access), so tools/build-pages.mjs can read them. */
const money = v=>"$"+Math.round(v).toLocaleString("en-US");
const FMT = {
  usd:  {f:v=>"$"+(+v).toLocaleString("en-US"), pre:"$", suf:""},
  years:{f:v=>v+(+v===1?" year":" years"), pre:"", suf:"yrs"},
  pct:  {f:v=>(+v)+"%", pre:"", suf:"%"},
  age:  {f:v=>"Age "+v, pre:"", suf:"yrs"},
  months:{f:v=>v+(+v===1?" month":" months"), pre:"", suf:"mo"},
  freq: {f:v=>({1:"Annually",2:"Semiannually",4:"Quarterly",12:"Monthly",365:"Daily"})[+v]||"Monthly", opts:[[365,"Daily"],[12,"Monthly"],[4,"Quarterly"],[2,"Semiannually"],[1,"Annually"]]},
};
const fld = (label,kind,min,max,step,val) => ({label,kind,min,max,step,val});
const spanText = n => { const y=Math.floor(n/12), m=n%12; return [y?`${y} year${y===1?"":"s"}`:"", m?`${m} month${m===1?"":"s"}`:""].filter(Boolean).join(" ") || "0 months"; };
const monthFrom = n => { const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+n); return d.toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"}); };
const barsHTML = vals => { const max=Math.max(...vals,0); return `<div class="bars">${vals.map((v,i)=>`<div style="height:${max>0?Math.max(4,v/max*100):4}%" class="${i===vals.length-1?"c":""}"></div>`).join("")}</div>`; };
const resHead = (label,big,sub) => `<div style="font-size:.85rem;color:var(--ink-soft)">${label}</div><div class="big">${big}</div><div class="res-sub">${sub}</div>`;

const TOOLS = {
  compound: {
    slug:"compound-calculator", name:"Compound interest calculator", icon:"compound",
    blurb:"See what steady monthly investing could grow into, and how much comes from growth.",
    // Fields marked adv only show on the full calculator page (not the home page widget); elsewhere they use their default.
    fields:{ s:{...fld("Starting balance","usd",0,250000,500,0),adv:1}, m:fld("Monthly contribution","usd",0,2500,25,300), y:fld("Years invested","years",1,50,1,20), r:fld("Interest rate or average annual return","pct",0,15,0.25,7),
      n:{...fld("Compounding","freq",1,365,1,12),adv:1},
      g:{...fld("Raise contributions each year","pct",0,10,0.5,0),adv:1,sec:"Fine-tune (optional)"}, fee:{...fld("Annual fees (expense ratio)","pct",0,2,0.05,0),adv:1}, inf:{...fld("Inflation, for today's dollars","pct",0,6,0.25,0),adv:1} },
    note:"Illustration only. Assumes a deposit at the end of each month and a steady rate, compounded monthly unless you pick another option. When interest compounds less often than monthly, it's spread evenly across the months in between. Always before taxes, and before fees and inflation unless you add them. Real markets go up and down, returns aren't guaranteed, and past performance doesn't guarantee future results.",
    // Month-by-month growth. Returns the balance and total put in at the end of each year (index 0 = today).
    grow(v, fee){
      // n = times interest compounds per year (12 = monthly). Monthly growth factor is (1 + rate/n)^(n/12).
      const n=v.n||12, gm=Math.pow(1+(v.r-(fee||0))/100/n, n/12); let b=v.s||0, c=b; const yrs=[{b,c}];
      for(let mo=1; mo<=v.y*12; mo++){ const dep=v.m*Math.pow(1+(v.g||0)/100, Math.floor((mo-1)/12)); b=b*gm+dep; c+=dep; if(mo%12===0) yrs.push({b,c}); }
      return yrs;
    },
    compute(v, full){
      const yrs=this.grow(v, v.fee), end=yrs[v.y], fv=end.b, c=end.c, inf=v.inf||0, defl=Math.pow(1+inf/100, v.y);
      // Stacked bars: your money (bottom) and growth (top) at up to 10 points in time.
      const n=Math.min(10,v.y), pts=Array.from({length:n},(_,i)=>yrs[Math.round((i+1)/n*v.y)]), max=Math.max(...pts.map(p=>p.b),1);
      const bars=`<div class="sbars" role="img" aria-label="Balance growth over ${v.y} years">${pts.map((p,i)=>{ const g=Math.max(0,p.b-p.c), tot=Math.max(p.c,0)+g;
        return `<div style="height:${Math.max(4,tot/max*100)}%"${i===n-1?' class="c"':""}><i class="sb-g" style="height:${tot?g/tot*100:0}%"></i><i class="sb-c" style="height:${tot?Math.max(p.c,0)/tot*100:100}%"></i></div>`; }).join("")}</div>
        <div class="sbars-x"><span>Year ${Math.round(v.y/n)}</span><span>Year ${v.y}</span></div>
        <div class="sbars-key"><span><i class="sb-c"></i>Your money</span><span><i class="sb-g"></i>Growth</span></div>`;
      let out = resHead(inf ? "Estimated value in today's dollars" : "Estimated future value", money(inf ? fv/defl : fv),
        `You contribute <b>${money(c)}</b> · growth adds <b style="color:var(--green)">${money(fv-c)}</b>`
        + (inf ? `<br>That's <b>${money(fv)}</b> in future dollars, adjusted for ${inf}% yearly inflation.` : "")) + bars;
      if(!full) return out;
      if(v.r>0){ const n=v.n||12, apy=(Math.pow(1+v.r/100/n, n)-1)*100;
        out += `<div class="res-tip">${v.r}% compounded ${FMT.freq.f(n).toLowerCase()} works out to <b>${apy.toFixed(2)}%</b> a year once interest earns interest (the APY).</div>`; }
      if(v.fee>0){ const noFee=this.grow(v,0)[v.y].b;
        out += `<div class="res-tip">A ${v.fee}% yearly fee costs you about <b style="color:#b3401f">${money(noFee-fv)}</b> over ${v.y} years. <a href="/investing/what-is-an-expense-ratio-and-why-it-matters/">Why fees matter so much →</a></div>`; }
      out += `<details class="yby"><summary>See it year by year</summary><div class="yby-scroll"><table><thead><tr><th>Year</th><th>You put in</th><th>Balance</th></tr></thead><tbody>${yrs.slice(1).map((p,i)=>`<tr><td>${i+1}</td><td>${money(p.c)}</td><td>${money(p.b)}</td></tr>`).join("")}</tbody></table></div>${inf?`<p>Figures in this table are in future dollars.</p>`:""}</details>`;
      // Next step: links picked from what the reader entered.
      const L=[];
      if(v.r>10) L.push(["/trending/what-is-a-stock-market-correction-and-should-you-worry/",`Is ${v.r}% a year realistic? What happens when markets drop`]);
      if(v.m<=100) L.push(["/investing/how-to-start-investing-with-100/","Starting small? How to start investing with $100"]);
      if(!(v.fee>0)) L.push(["/investing/what-is-an-expense-ratio-and-why-it-matters/","Fees can quietly eat your growth. See how expense ratios work"]);
      if(v.y>=10) L.push(["/investing/roth-ira-vs-traditional-ira-simply-explained/","Where should this money grow? Roth vs. traditional IRA"]);
      L.push(["/investing/how-to-build-a-three-fund-portfolio/","What to invest in: the simple three-fund portfolio"]);
      out += `<div class="next-steps"><b>Your next step</b>${L.slice(0,2).map(([h,t])=>`<a href="${h}">${t} →</a>`).join("")}<a href="/millionaire-calculator/" data-handoff="millionaire">See when these numbers make you a millionaire →</a></div>`
        + `<div class="res-nl">Get one simple money move like this every Sunday. <a href="#newsletter" data-scroll>Join The Weekly Reason →</a></div>`;
      return out;
    }
  },
  debt: {
    slug:"debt-payoff-calculator", name:"Debt payoff calculator", icon:"debt",
    blurb:"Find out when you'll be debt-free, what it will cost in interest and how much paying extra saves.",
    fields:{ b:fld("Balance owed","usd",100,100000,100,6000), a:fld("Interest rate (APR)","pct",0,36,0.25,24), p:fld("Monthly payment","usd",25,5000,25,300) },
    note:"Estimate only. Assumes a fixed APR, the same payment every month and no new charges. Your lender's math may differ slightly.",
    payoff(b,a,p){ const r=a/1200; let n=0,ti=0; const path=[b]; while(b>0.005 && n<600){ const i=b*r; if(p<=i) return null; ti+=i; b=b+i-p; n++; path.push(Math.max(b,0)); } return n>=600?null:{n,ti,path}; },
    compute(v){
      const res=this.payoff(v.b,v.a,v.p);
      if(!res){ const minPay=Math.ceil((v.b*v.a/1200+1)/25)*25; return resHead("Time to pay it off", "Never", `At ${money(v.p)} a month, interest grows faster than you pay it down. You'd need more than <b>${money(v.b*v.a/1200)}</b> a month just to cover interest. Try at least <b>${money(minPay)}</b>.`); }
      const extra=this.payoff(v.b,v.a,v.p+100);
      const step=Math.max(1,Math.ceil(res.n/10)), pts=[]; for(let i=0;i<res.path.length;i+=step) pts.push(res.path[i]); if(pts.length>10) pts.length=10;
      return resHead("Debt-free in", spanText(res.n), `Around <b>${monthFrom(res.n)}</b> · total interest <b style="color:#b3401f">${money(res.ti)}</b> · total paid <b>${money(v.b+res.ti)}</b>`)
        + (extra ? `<div class="res-tip">Pay <b>${money(v.p+100)}</b> a month instead and you'd be debt-free <b>${spanText(res.n-extra.n)}</b> sooner and save <b>${money(res.ti-extra.ti)}</b> in interest.</div>` : "")
        + barsHTML(pts).replace('class="bars"','class="bars down"');
    }
  },
  emergency: {
    slug:"emergency-fund-calculator", name:"Emergency fund calculator", icon:"emergency",
    blurb:"Work out how big your safety net should be and how long it will take to build it.",
    fields:{ e:fld("Essential monthly expenses","usd",500,20000,50,3200), mo:fld("Months of coverage","months",1,12,1,6), s:fld("Saved so far","usd",0,100000,100,2000), c:fld("Monthly savings","usd",0,5000,25,300) },
    note:"Count only must-pay costs: housing, utilities, groceries, transportation, insurance, minimum debt payments and childcare. Doesn't include interest, so a high-yield savings account gets you there a little faster.",
    compute(v){
      const target=v.e*v.mo, gap=Math.max(0,target-v.s), pct=target?Math.min(100,v.s/target*100):0;
      const n=gap>0 && v.c>0 ? Math.ceil(gap/v.c) : 0;
      const when = gap<=0 ? `You're fully funded. Anything extra can go toward other goals.` : v.c>0 ? `At ${money(v.c)} a month you'll get there in <b>${spanText(n)}</b>, around <b>${monthFrom(n)}</b>.` : `Add a monthly savings amount to see when you'll get there.`;
      return resHead("Your emergency fund target", money(target), `${v.mo} months × ${money(v.e)} of essentials`)
        + `<div class="meter"><i style="width:${pct.toFixed(1)}%"></i></div><div class="meter-l"><span>${money(v.s)} saved (${Math.round(pct)}%)</span><span>${gap>0?money(gap)+" to go":"Goal reached"}</span></div>`
        + `<div class="res-tip">${when}</div>`;
    }
  },
  millionaire: {
    slug:"millionaire-calculator", name:"How long until I'm a millionaire?", icon:"millionaire",
    blurb:"See the age you'd hit $1 million with your current savings and monthly investing.",
    fields:{ age:fld("Your age","age",16,80,1,25), s:fld("Invested so far","usd",0,1000000,1000,5000), m:fld("Monthly investing","usd",0,10000,25,500), r:fld("Average annual return","pct",0,15,0.25,7) },
    note:"Illustration only. Assumes monthly investing and compounding at a steady return, before taxes and fees. Because of inflation, $1 million in the future will buy less than $1 million today. Real returns vary and aren't guaranteed.",
    compute(v){
      const r=v.r/1200; let b=v.s,n=0; const path=[b];
      while(b<1e6 && n<1200){ b=b*(1+r)+v.m; n++; path.push(b); }
      if(b<1e6) return resHead("Age you'd reach $1 million", "Not yet", `At these numbers you won't reach $1 million within 100 years. Try investing a little more each month.`);
      if(n===0) return resHead("Age you'd reach $1 million", "Already there", `You've already invested <b>${money(v.s)}</b>. Congratulations.`);
      const age=v.age+Math.floor(n/12), put=v.s+v.m*n;
      const pts=Array.from({length:10},(_,i)=>path[Math.round((i+1)/10*n)]);
      return resHead("You'd reach $1 million at", "Age "+age, `That's <b>${spanText(n)}</b> from now · you put in <b>${money(put)}</b> · growth adds <b style="color:var(--green)">${money(1e6-put)}</b>`)
        + barsHTML(pts);
    }
  },
};

function toolWidget(key, full){
  const t=TOOLS[key], vals={}; for(const [k,f] of Object.entries(t.fields)) vals[k]=f.val;
  const row=(k,f)=>{ const F=FMT[f.kind]; if(F.opts) return `${f.sec?`<div class="calc-sub">${f.sec}</div>`:""}<div class="calc-row">
      <label for="calc-${key}-${k}">${f.label} <span class="val" data-v="${k}">${F.f(f.val)}</span></label>
      <div class="calc-in"><select class="calc-sel" id="calc-${key}-${k}" data-k="${k}">${F.opts.map(([v,t])=>`<option value="${v}"${+v===+f.val?" selected":""}>${t}</option>`).join("")}</select></div></div>`;
    return `${f.sec?`<div class="calc-sub">${f.sec}</div>`:""}<div class="calc-row">
      <label for="calc-${key}-${k}">${f.label} <span class="val" data-v="${k}">${F.f(f.val)}</span></label>
      <div class="calc-in"><input type="range" data-k="${k}" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.val}" aria-label="${f.label}">
      <span class="calc-num">${F.pre?`<i>${F.pre}</i>`:""}<input type="number" id="calc-${key}-${k}" data-k="${k}" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.val}" inputmode="decimal">${F.suf?`<i>${F.suf}</i>`:""}</span></div>
      <div class="calc-range"><span>${F.f(f.min)}</span><span>${F.f(f.max)}</span></div></div>`; };
  return `<div class="tool calc" data-tool="${key}"${full?' data-full="1"':""}>
    <div>${Object.entries(t.fields).filter(([k,f])=>full||!f.adv).map(([k,f])=>row(k,f)).join("")}
      <p class="calc-note">${t.note}</p>
    </div>
    <div class="result" data-o="res">${t.compute(vals, full)}</div>
  </div>`;
}

const TOOL_KEYS = Object.keys(TOOLS);
/* Static (non-topic) pages. tools/build-pages.mjs builds one page for each. */
const STATIC_PAGES = [
  {path:"about", page:"about", title:"About — Rich With Reason", desc:"Rich With Reason is a free personal finance site started by a Temple University finance grad working in private equity accounting to make finance digestible."},
  {path:"contact", page:"contact", title:"Contact — Rich With Reason", desc:"Contact Rich With Reason with questions about a post, topic ideas, corrections, partnerships or press requests at richwreason@gmail.com. Every email is read."},
  {path:"privacy", page:"legal", title:"Privacy Policy — Rich With Reason", desc:"How Rich With Reason collects, uses and protects your information, including newsletter signups, site analytics and ads, who we share it with and your choices."},
  {path:"terms", page:"legal", title:"Terms of Use — Rich With Reason", desc:"Terms of use for Rich With Reason's guides, calculators and The Weekly Reason newsletter, including why everything here is education, not financial advice."},
  {path:"disclaimer", page:"legal", title:"Disclaimer and Disclosures — Rich With Reason", desc:"Rich With Reason is for education only and is not financial advice. Read our full disclaimer and advertising disclosures."},
  {path:"calculators", page:"tools", title:"Free Money Calculators and Tools — Rich With Reason", desc:"Free money calculators and a free Excel wealth tracker, no sign-up: see compound growth, your debt payoff date, your emergency fund size and your net worth."},
  {path:"wealth-builder", page:"download", title:"Free Net Worth Tracker Spreadsheet for Excel (2027)", desc:"Free Excel download: track your income, spending, savings rate, net worth, debt payoff, dividends and financial independence in one simple monthly check-in.", image:"/assets/img/wealth-builder-share.png", imageAlt:"The free Rich With Reason Wealth Builder spreadsheet, shown with example numbers"},
  {path:"compound-calculator", page:"tool", tool:"compound", title:"Free Compound Interest Calculator With Monthly Contributions", desc:"Free compound interest calculator with monthly deposits and daily, monthly or yearly compounding. See your future balance and how much of it is interest."},
  {path:"debt-payoff-calculator", page:"tool", tool:"debt", title:"Debt Payoff Calculator: When Will I Be Debt-Free? — Rich With Reason", desc:"Free debt payoff calculator: enter your balance, APR and monthly payment to see your debt-free date, total interest and how much paying extra saves."},
  {path:"emergency-fund-calculator", page:"tool", tool:"emergency", title:"Emergency Fund Calculator: How Much Do I Need? — Rich With Reason", desc:"Free emergency fund calculator: find out how much you need for 3 to 12 months of expenses and how long it will take to save it."},
  {path:"millionaire-calculator", page:"tool", tool:"millionaire", title:"How Long Until I'm a Millionaire? Calculator — Rich With Reason", desc:"Free millionaire calculator: see the age you'd reach $1 million based on your savings, monthly investing and expected return."},
];

/* The free Wealth Builder spreadsheet (/wealth-builder/). The workbook is in /downloads/. */
const WEALTH_BUILDER = {
  slug:"wealth-builder", file:"/downloads/Rich-With-Reason-Wealth-Builder.xlsx", name:"Wealth Builder spreadsheet", icon:"sheet",
  blurb:"A free Excel workbook that tracks your savings rate, net worth, debt payoff and path to financial independence.",
  tabs:[
    ["Monthly Tracker","Start here. Enter your income, spending, account balances and debt once a month. It works out what you kept, your savings rate and your net worth, and charts your net worth across the year."],
    ["Investments and Dividends","Optional. See the gain or loss on up to 10 investments or accounts, and log the dividends you reinvest or take as cash."],
    ["Debt Payoff","Optional. List up to 10 debts to see roughly how long each will take to pay off, the interest left to pay and which one has the highest rate."],
    ["Financial Independence","Optional. Turn your yearly spending into an investment target, then see how far along you are and about how many years are left."],
    ["Business","Optional. Keep side hustle or business money separate from your personal money, month by month."],
  ],
  faq:[
    ["Is the Wealth Builder really free?","Yes. There is no cost and no sign-up. Click the download button and the Excel file saves to your device."],
    ["Does it work in Google Sheets?","It was built for Microsoft Excel. It uses standard formulas and no macros, so you can also upload it to Google Drive and open it with Google Sheets, though some formatting may look a little different."],
    ["Can Rich With Reason see the numbers I enter?","No. The spreadsheet is a file on your own device, and nothing you type into it is sent to us. Keep it somewhere safe, and leave out account numbers and passwords."],
    ["How is the savings rate calculated?","It is your total income minus living expenses and debt payments, divided by your total income. If $5,200 comes in and $3,500 goes out, you kept $1,700, which is a savings rate of about 33%."],
    ["Can I use it again next year?","Yes. Save a blank copy before you start. Next year, open the blank copy and change the year at the top of the Monthly Tracker, and the month labels on every tab update."],
  ],
};

/* Explainer text and common questions for each calculator page. */
const TOOL_PAGES = {
  compound: {
    h1:"Compound interest calculator",
    dek:"See what your savings or investments could grow to with monthly deposits, compounded daily, monthly or yearly, and how much of it comes from interest rather than your own deposits.",
    body:`
    <h2>How to use this calculator</h2>
    <p>Start with the money you already have saved or invested (if any), what you can add each month, how many years you'll keep at it and your rate. For a savings account or CD, use its interest rate and pick how often the bank compounds (it's in the account terms, and daily or monthly is common). For investments, use the average yearly return you expect and leave compounding on monthly. The fine-tune section lets you get closer to real life: raise your contribution a little each year as your pay grows, subtract your fund's fees, and show the result in today's dollars so inflation doesn't make it look bigger than it is.</p>
    <h2>What is compounding?</h2>
    <p>Compounding is what happens when your money earns a return, and then that return starts earning a return too. Instead of growing by the same amount every year, your balance grows on a bigger and bigger base. Given enough time, growth on top of growth does most of the heavy lifting.</p>
    <h2>A simple example</h2>
    <p>Say you invest $1,000 and it earns 7% a year. After one year you have $1,070. In year two you earn 7% on $1,070, not just on your original $1,000, so you end with about $1,145. That extra $4.90 looks tiny, but it keeps snowballing. Leave the money alone for 30 years and that single $1,000 grows to about $7,600, with nothing added.</p>
    <h2>Why monthly investing is so powerful</h2>
    <p>Most people don't invest one lump sum. They add a little every month. That's what the calculator above shows. Here's $300 a month at a 7% average annual return:</p>
    <table class="weights">
      <thead><tr><th>Years</th><th>You put in</th><th>Could grow to</th><th>From growth</th></tr></thead>
      <tbody>
        <tr><td>10</td><td>$36,000</td><td>~$51,900</td><td>~$15,900</td></tr>
        <tr><td>20</td><td>$72,000</td><td>~$156,300</td><td>~$84,300</td></tr>
        <tr><td>30</td><td>$108,000</td><td>~$366,000</td><td>~$258,000</td></tr>
        <tr><td>40</td><td>$144,000</td><td>~$787,400</td><td>~$643,400</td></tr>
      </tbody>
    </table>
    <p>In the first 10 years, most of the balance is money you put in. By year 40, more than four out of every five dollars came from growth.</p>
    <h2>Time matters more than you think</h2>
    <p>Compare two savers, both earning 7% a year:</p>
    <ul>
      <li><strong>Saver A</strong> invests $200 a month from age 25 to 35, then stops completely. Total put in: $24,000.</li>
      <li><strong>Saver B</strong> waits, then invests $200 a month from age 35 to 65. Total put in: $72,000.</li>
    </ul>
    <p>At 65, Saver A has about <strong>$281,000</strong> and Saver B has about <strong>$244,000</strong>. Saver A put in a third as much money and still ends up ahead, because those early dollars had 30 extra years to compound.</p>
    <div class="callout"><strong>The takeaway:</strong> you don't need a lot of money to benefit from compounding. You need time and consistency. Starting small today usually beats starting big later.</div>
    <h2>The compound interest formula</h2>
    <p>For a single deposit, compound interest works out like this:</p>
    <p class="formula"><strong>A = P × (1 + r/n)<sup>n × t</sup></strong></p>
    <ul>
      <li><strong>A</strong> is what you end up with.</li>
      <li><strong>P</strong> is the amount you start with (the principal).</li>
      <li><strong>r</strong> is the yearly interest rate as a decimal (5% = 0.05).</li>
      <li><strong>n</strong> is how many times a year interest compounds (12 for monthly, 365 for daily).</li>
      <li><strong>t</strong> is the number of years.</li>
    </ul>
    <p>Example: $10,000 at 5% compounded monthly for 10 years is 10,000 × (1 + 0.05/12)<sup>120</sup>, or about <strong>$16,470</strong>.</p>
    <p>Monthly deposits add a second piece. With a deposit of <strong>D</strong> at the end of every month and monthly compounding, the deposits grow to D × [(1 + r/12)<sup>12 × t</sup> − 1] ÷ (r/12). Add $200 a month to the example above and the deposits add about $31,060, for a total of about <strong>$47,530</strong>, of which $34,000 is money you put in. The calculator does this math month by month, so it can also handle a yearly raise, fees and inflation.</p>
    <h2>Daily vs. monthly vs. yearly compounding</h2>
    <p>The more often interest compounds, the sooner it starts earning interest of its own. Here's $10,000 at a 5% rate for 10 years, with nothing added:</p>
    <table class="weights">
      <thead><tr><th>Compounded</th><th>After 10 years</th><th>APY</th></tr></thead>
      <tbody>
        <tr><td>Annually</td><td>~$16,289</td><td>5.00%</td></tr>
        <tr><td>Quarterly</td><td>~$16,436</td><td>5.09%</td></tr>
        <tr><td>Monthly</td><td>~$16,470</td><td>5.12%</td></tr>
        <tr><td>Daily</td><td>~$16,487</td><td>5.13%</td></tr>
      </tbody>
    </table>
    <p>Going from yearly to daily compounding adds about $200 here. It helps, but your rate, your deposits and how long you stay matter far more.</p>
    <h2>Interest rate vs. APY</h2>
    <p>A bank's stated interest rate doesn't include compounding. The annual percentage yield (APY) does: it's what you actually earn in a year once interest earns interest. 6% compounded monthly is an APY of about 6.17%, so $1,000 earns about $61.68 in a year instead of $60. 12% compounded monthly is about 12.68%. U.S. banks have to show the APY on savings accounts and CDs, using a formula set by the <a href="https://www.consumerfinance.gov/rules-policy/regulations/1030/a/" target="_blank" rel="noopener">Truth in Savings rules</a>. If your bank gives you an APY, you can enter it with compounding set to annually.</p>
    <h2>The Rule of 72</h2>
    <p>A quick way to estimate how long it takes money to double: divide 72 by your annual return. At 7%, money doubles roughly every 10 years (72 ÷ 7 ≈ 10.3). At 4%, it takes about 18 years. At 10%, about 7.</p>
    <h2>The three levers you control</h2>
    <ol>
      <li><strong>How much you add.</strong> Raising your monthly contribution, even by $25, adds up over decades.</li>
      <li><strong>How long you stay invested.</strong> The biggest gains come at the end, so staying the course through ups and downs matters.</li>
      <li><strong>What you keep.</strong> High fees and taxes eat into your return every single year. Low-cost index funds and tax-advantaged accounts like a 401(k), IRA or HSA let more of your money compound.</li>
    </ol>
    <p>Ready to start? Read <a href="/investing/how-to-start-investing-with-100/">How to start investing with $100</a> or <a href="/investing/what-is-an-expense-ratio-and-why-it-matters/">why expense ratios matter</a>.</p>`,
    faq:[
      ["What is compound interest in simple terms?","It's interest on your interest. Each period, your return is added to your balance, so the next return is calculated on a bigger amount. Over long periods that makes your money grow faster and faster."],
      ["What is the difference between simple and compound interest?","Simple interest is paid only on your original amount. Compound interest is paid on your original amount plus the interest you've already earned. $1,000 at 7% simple interest for 30 years becomes $3,100; compounded once a year, it becomes about $7,600."],
      ["What return should I use in a compound interest calculator?","The U.S. stock market has historically averaged around 10% a year before inflation, with big swings. Many people plan with 5% to 7% to stay conservative and to roughly account for inflation. For a savings account, use its current APY."],
      ["How often is interest compounded?","Savings accounts usually compound daily or monthly; your account terms say which. With investments like index funds, compounding happens when gains and dividends stay invested and grow. This calculator compounds monthly unless you choose daily, quarterly, semiannually or annually."],
      ["What is 6% compounded monthly?","It works out to an annual percentage yield (APY) of about 6.17%. Each month you earn 0.5%, and that interest earns interest too, so $1,000 grows to about $1,061.68 in a year instead of $1,060."],
      ["What does \"today's dollars\" mean?","Prices rise over time, so $100,000 in 30 years will buy less than $100,000 does now. Add an inflation rate and the calculator shrinks the result back to what it would buy today. The Federal Reserve aims to keep inflation at 2% a year over the long run, though actual inflation is sometimes higher or lower."],
      ["How do fees change the result?","A fund's expense ratio is taken out of your return every year, so a 1% fee turns a 7% return into roughly 6%. Over decades that gap compounds too. Add your fund's expense ratio in the fine-tune section to see what it costs you."],
    ]
  },
  debt: {
    h1:"Debt payoff calculator",
    dek:"Enter your balance, interest rate and monthly payment to see your debt-free date, the total interest you'll pay and how much paying a little extra saves.",
    body:`
    <h2>How to use this calculator</h2>
    <p>Enter what you owe, the card or loan's APR (you'll find it on your statement) and what you plan to pay each month. The calculator works out how many months it takes to reach zero and how much of your money goes to interest along the way. If you have several debts, run each one separately or use the combined balance and an average rate for a rough picture.</p>
    <h2>A real example</h2>
    <p>Say you owe <strong>$6,000 on a credit card at 24% APR</strong>:</p>
    <table class="weights">
      <thead><tr><th>Monthly payment</th><th>Debt-free in</th><th>Total interest</th></tr></thead>
      <tbody>
        <tr><td>$200</td><td>3 years 11 months</td><td>~$3,250</td></tr>
        <tr><td>$300</td><td>2 years 2 months</td><td>~$1,740</td></tr>
        <tr><td>$400</td><td>1 year 7 months</td><td>~$1,200</td></tr>
      </tbody>
    </table>
    <p>Going from $200 to $400 a month cuts more than two years off and saves about $2,000. Extra payments are powerful because every dollar above the interest goes straight to the balance.</p>
    <h2>Why minimum payments take so long</h2>
    <p>Each month, interest is charged first. On a $6,000 balance at 24%, that's about $120 a month before you've paid down a cent. If your payment is close to the interest charge, the balance barely moves. That's why a minimum payment can stretch a card balance over many years.</p>
    <h2>Four ways to get out of debt faster</h2>
    <ol>
      <li><strong>Pay more than the minimum.</strong> Even $25 to $50 extra a month makes a noticeable difference. Set it up on autopay.</li>
      <li><strong>Choose a payoff order.</strong> With several debts, target either the highest rate first (avalanche) or the smallest balance first (snowball). See <a href="/banking-credit/debt-snowball-vs-avalanche-which-wins/">snowball vs. avalanche</a>.</li>
      <li><strong>Cut the interest rate.</strong> A <a href="/banking-credit/balance-transfer-cards-when-theyre-worth-it/">0% balance transfer card</a> or a lower-rate loan can save hundreds or thousands. You can also call your card issuer and ask for a lower APR.</li>
      <li><strong>Stop adding new charges.</strong> Pay with debit or cash while you're paying a card down, and keep a small <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">emergency fund</a> so surprises don't land back on the card.</li>
    </ol>`,
    faq:[
      ["How long will it take to pay off $10,000 in credit card debt?","It depends on your rate and payment. At 24% APR, paying $400 a month takes about 3 years and roughly $4,000 in interest. Paying $500 a month cuts that to about 2 years 2 months and roughly $2,900 in interest."],
      ["How is credit card interest calculated?","Most cards divide your APR by 365 to get a daily rate and charge it on your average daily balance. As a rough monthly estimate, multiply your balance by your APR and divide by 12. At 24% APR, a $6,000 balance costs about $120 a month in interest."],
      ["Should I pay off debt or save money first?","Most people do best by keeping a small starter emergency fund of $1,000 to $2,000, getting any employer 401(k) match, and then attacking high-interest debt like credit cards before saving or investing more."],
      ["Does paying off debt raise your credit score?","Usually, yes. Paying down credit card balances lowers your credit utilization, one of the biggest factors in your score. Keep old no-fee cards open after paying them off so your available credit stays high."],
    ]
  },
  emergency: {
    h1:"Emergency fund calculator",
    dek:"Find out how much you should have set aside for emergencies, how close you are, and how long it will take to get there.",
    body:`
    <h2>How much should you save?</h2>
    <p>The usual target is <strong>3 to 6 months of essential expenses</strong>, not your full income. Where you land in that range depends on how steady your income is and who depends on you:</p>
    <table class="weights">
      <thead><tr><th>Your situation</th><th>Months to aim for</th></tr></thead>
      <tbody>
        <tr><td>Stable job, two incomes, no kids</td><td class="pct">3</td></tr>
        <tr><td>Stable job, one income or kids</td><td class="pct">4–6</td></tr>
        <tr><td>Commission, freelance, gig or seasonal income</td><td class="pct">6–12</td></tr>
        <tr><td>Self-employed or business owner</td><td class="pct">6–12</td></tr>
      </tbody>
    </table>
    <h2>What counts as an essential expense?</h2>
    <p>Only the bills you'd still have to pay if your income stopped: rent or mortgage, utilities, phone and internet, groceries, transportation, insurance, minimum debt payments and childcare. Leave out dining out, travel and shopping, because those are the first things you'd cut in a real emergency.</p>
    <div class="callout"><strong>Example:</strong> If your essentials add up to $3,200 a month and you want 6 months of cover, your target is $19,200. With $2,000 saved and $300 going in each month, you'd reach it in about 4 years 10 months. Bump that to $500 a month and it's under 3 years.</div>
    <h2>Build it in stages</h2>
    <ol>
      <li><strong>Starter fund: $1,000 to $2,000.</strong> Enough for most car repairs and surprise bills.</li>
      <li><strong>One month of essentials.</strong> A short gap in pay won't sink you.</li>
      <li><strong>Three months.</strong> You're covered for most job changes and medical surprises.</li>
      <li><strong>Your full target.</strong> Then send that monthly savings toward investing and other goals.</li>
    </ol>
    <h2>Where to keep it</h2>
    <p>Keep your emergency fund somewhere safe and easy to reach, but not too easy. A <a href="/banking-credit/high-yield-savings-vs-money-market-accounts/">high-yield savings account</a> at an FDIC-insured bank, separate from your checking account, is the usual choice. Don't keep it in stocks: emergencies and market crashes often arrive together. For the full guide, read <a href="/personal-finance/how-much-should-be-in-your-emergency-fund/">How much should be in your emergency fund?</a></p>`,
    faq:[
      ["How much should I have in my emergency fund?","Aim for 3 to 6 months of essential expenses. Go toward 6 to 12 months if your income is irregular, you're self-employed or you're the only earner in your household. Start with a $1,000 to $2,000 starter fund."],
      ["Is $10,000 enough for an emergency fund?","It depends on your expenses. If your essentials cost about $3,300 a month, $10,000 covers roughly 3 months, which is a solid base for someone with a stable job. If your essentials are $5,000 a month, it covers about 2 months."],
      ["Where should I keep my emergency fund?","In a high-yield savings account or money market account at an FDIC- or NCUA-insured bank or credit union. It keeps your money safe, earns interest and lets you reach it within a day or two."],
      ["Should I build an emergency fund or pay off debt first?","Build a small starter fund of $1,000 to $2,000 first, so a surprise bill doesn't go on a credit card. Then focus on high-interest debt, and finish your full emergency fund after that."],
    ]
  },
  millionaire: {
    h1:"How long until I'm a millionaire?",
    dek:"Enter your age, what you've invested so far and what you invest each month to see the age you'd reach $1 million.",
    body:`
    <h2>How this calculator works</h2>
    <p>It starts with what you've already invested, adds your monthly investment, and grows the total each month at the average return you choose. Then it tells you when the balance would first pass $1 million, and how much of that came from your own money versus growth.</p>
    <h2>Some examples</h2>
    <p>All of these start from $0 and assume a 7% average annual return:</p>
    <table class="weights">
      <thead><tr><th>Start at</th><th>Invest monthly</th><th>Reach $1 million at</th></tr></thead>
      <tbody>
        <tr><td>25</td><td>$500</td><td>Age 61</td></tr>
        <tr><td>35</td><td>$500</td><td>Age 71</td></tr>
        <tr><td>35</td><td>$1,000</td><td>Age 62</td></tr>
        <tr><td>45</td><td>$1,000</td><td>Age 72</td></tr>
      </tbody>
    </table>
    <p>Starting 10 years earlier with $500 a month gets you there at about the same age as starting later with $1,000 a month. Time does a lot of the work.</p>
    <h2>A reality check on inflation</h2>
    <p>$1 million in 30 years won't buy what $1 million buys today. With 3% yearly inflation, it would feel more like about $412,000 in today's money. That's still a lot, but it's why many people set their target from their expected spending instead. Our guide to <a href="/financial-freedom/how-to-calculate-your-financial-independence-number/">your financial independence number</a> shows how.</p>
    <h2>How to get there sooner</h2>
    <ol>
      <li><strong>Invest more each month.</strong> Grab your full employer 401(k) match first, it's free money.</li>
      <li><strong>Raise your contribution with every raise.</strong> You won't miss money you never got used to spending.</li>
      <li><strong>Keep costs low.</strong> Broad, low-cost index funds keep more of your return working for you. See <a href="/investing/what-is-an-expense-ratio-and-why-it-matters/">why expense ratios matter</a>.</li>
      <li><strong>Stay invested.</strong> Selling during downturns is one of the most common ways people fall behind.</li>
    </ol>`,
    faq:[
      ["How much do I need to invest a month to become a millionaire?","It depends on how long you have. Starting from $0 at a 7% average return, you'd need about $380 a month for 40 years, about $820 a month for 30 years or about $1,920 a month for 20 years."],
      ["How long does it take to become a millionaire investing $1,000 a month?","Starting from $0 at a 7% average annual return, about 27 and a half years. At 10%, it takes about 22 and a half years. Real returns vary year to year."],
      ["Is $1 million enough to retire?","Using the 4% rule as a rough guide, $1 million could support about $40,000 a year of withdrawals, adjusted for inflation, plus any Social Security or pension income. Whether that's enough depends on your spending."],
      ["Does this calculator account for inflation?","No. It shows dollar amounts in the future. Because prices rise over time, $1 million then will buy less than $1 million today. To get a rough feel in today's money, lower the return you enter by about 2 to 3 points."],
    ]
  },
};

/* ============ PHOTOS ============
   One photo per article, keyed by article slug. Every photo is from Unsplash and was checked
   to be under the free Unsplash License (free for commercial use, no permission needed).
   Exception: a guest author's own graphic, when the owner asks for it, uses { src, credit, alt } instead of an id
   (a 1200x630 image in assets/posts/, shown uncropped).
   Never use Unsplash+ (plus.unsplash.com) or premium photos. Images load from Unsplash's CDN. */
const PHOTOS = {
  "what-does-savers-match-mean": { id: "photo-1634906344426-2ba0e7c91b09", alt: "Man sitting at a table with a jar of coins" },
  "what-does-santa-claus-rally-mean": { id: "photo-1765886663894-c4ad88738a6c", alt: "Giant red Christmas ornaments stacked in front of city buildings" },
  "how-i-broke-into-private-equity-an-untraditional-path-into-an-industry-i-knew-little-about": { id: "photo-1705507367127-c90cc471517d", alt: "Looking up at tall office buildings in New York's Financial District" },
  "5-questions-i-ask-before-buying-a-stock-for-the-long-term": { src: "/assets/posts/earnings-doubled-stock-still-100.jpg", credit: "Graphic by Daily Wealth Mindset", alt: "Buildings growing taller beside a $100 price tag, with the headline: Earnings doubled. Why is the stock still $100?" },
  "how-a-banker-would-read-your-household-finances-8-company-terms-explained": { id: "photo-1762427354051-a9bdb181ae3b", alt: "Desk with a calculator, charts and binders" },
  "what-does-merger-mean": { id: "photo-1637094408647-0d81d08f81b5", alt: "Hands holding two puzzle pieces outdoors" },
  "what-does-crypto-winter-mean": { id: "photo-1642628324020-77c67083806b", alt: "Gold-colored coin lying on snow-covered ground" },
  "what-does-post-quantum-cryptography-mean": { id: "photo-1654588836793-c6babf14d254", alt: "Padlock resting on a computer circuit board" },
  "what-does-ai-bubble-mean": { id: "photo-1541261376025-872d4f4dd733", alt: "Soap bubbles floating against a dark background" },
  "how-much-does-thanksgiving-cost-in-2026": { id: "photo-1605926637412-b0cd5a3e3543", alt: "Plate of cooked Thanksgiving food" },
  "nvidia-brings-back-jensen-huang-what-it-means-for-investors": { id: "photo-1431540015161-0bf868a2d407", alt: "Empty boardroom with an oval wooden table and chairs" },
  "what-does-vix-mean": { id: "photo-1634097538301-5d5f8b09eb84", alt: "Phone showing a stock chart on a red background" },
  "warren-buffett-dies-at-96-what-it-means-for-investors": { id: "photo-1690902931404-161eab201d95", alt: "Omaha, Nebraska city skyline seen across a park lake" },
  "what-does-circular-financing-mean": { id: "photo-1758549885423-819fd86e04f0", alt: "Close-up of a computer processor chip on a circuit board" },
  "what-is-a-stock-market-correction-and-should-you-worry": { id: "photo-1744782211816-c5224434614f", alt: "Stock charts displayed on multiple screens" },
  "what-does-buy-now-pay-later-mean": { id: "photo-1758524943857-de2839355a93", alt: "Man shopping online with a phone and a credit card" },
  "how-credit-scores-are-actually-calculated": { id: "photo-1653330963134-329a61aedc68", alt: "Person holding a credit card and a phone" },
  "high-yield-savings-vs-money-market-accounts": { id: "photo-1633158829585-23ba8f7c8caf", alt: "Hand stacking coins on a table" },
  "balance-transfer-cards-when-theyre-worth-it": { id: "photo-1673837552444-7a90431588fe", alt: "Person holding a credit card next to a calculator" },
  "debt-snowball-vs-avalanche-which-wins": { id: "photo-1768207450151-30c0bf8e8091", alt: "Stacks of coins growing taller from left to right" },
  "how-to-build-credit-with-no-credit-history": { id: "photo-1624811532681-e58a7e25f273", alt: "Person holding a brown leather wallet" },
  "overdraft-fees-how-to-avoid-them-for-good": { id: "photo-1764231467896-73f0ef4438aa", alt: "Hand using a phone calculator over cash" },
  "what-is-fire-lean-fat-and-coast-explained": { id: "photo-1508963493744-76fce69379c0", alt: "Couple sitting on a bench facing the sea" },
  "the-4-rule-in-plain-english": { id: "photo-1562557082-7f2785d741e7", alt: "Two people sitting on the grass facing a lake" },
  "12-side-hustles-you-can-start-this-weekend": { id: "photo-1573183205228-df337e65dab0", alt: "Man working on a laptop at a table" },
  "how-to-calculate-your-financial-independence-number": { id: "photo-1554224155-6726b3ff858f", alt: "Person holding a paper next to a pen and calculator" },
  "passive-income-ideas-that-actually-work": { id: "photo-1579621970563-ebec7560ff3e", alt: "Small plant growing from a pile of coins" },
  "why-your-savings-rate-matters-more-than-returns": { id: "photo-1634474588707-de99f09285c0", alt: "Woman holding a jar labeled savings" },
  "the-50-30-20-budget-explained-with-examples": { id: "photo-1763730512449-f1a505f432a9", alt: "Hand writing in a notebook next to a calculator and cash" },
  "how-much-should-be-in-your-emergency-fund": { id: "photo-1607863680198-23d4b2565df0", alt: "Pink piggy bank on a wooden table" },
  "sinking-funds-the-stress-free-way-to-save": { id: "photo-1633158829556-6ea20ad39b4f", alt: "Man holding a jar with a savings label" },
  "tax-refunds-vs-adjusting-your-withholding": { id: "photo-1772588627342-5ec373e236d8", alt: "Hands holding tax forms next to a calculator and laptop" },
  "20-painless-ways-to-cut-monthly-bills": { id: "photo-1698587173600-7c393b980627", alt: "Scissors cutting a strip of hundred dollar bills" },
  "how-to-talk-about-money-with-your-partner": { id: "photo-1758523418820-a492bf647c63", alt: "Couple going over bills at a kitchen table" },
  "index-funds-vs-etfs-whats-the-difference": { id: "photo-1611974789855-9c2a0a7236a3", alt: "Stock market chart on a dark screen" },
  "roth-ira-vs-traditional-ira-simply-explained": { id: "photo-1758612898691-afe3e1d08a0a", alt: "Smiling older man using a laptop" },
  "how-to-start-investing-with-100": { id: "photo-1518458028785-8fbcd101ebb9", alt: "Person counting dollar bills" },
  "what-is-an-expense-ratio-and-why-it-matters": { id: "photo-1709534486708-fb8f94150d0a", alt: "Phone calculator on top of financial reports" },
  "dollar-cost-averaging-explained": { id: "photo-1745270917449-c2e2c5806586", alt: "Stock chart trending upward" },
  "how-to-build-a-three-fund-portfolio": { id: "photo-1614028674026-a65e31bfd27c", alt: "Laptop showing a stock chart on a desk" },
  "term-vs-whole-life-insurance-which-do-you-need": { id: "photo-1543342384-1f1350e27861", alt: "Parents smiling while holding their baby" },
  "how-much-life-insurance-is-enough": { id: "photo-1609220136736-443140cffec6", alt: "Father carrying his young daughter" },
  "why-renters-insurance-is-the-best-deal-in-finance": { id: "photo-1554995207-c18c203602cb", alt: "Bright apartment living room" },
  "how-to-lower-your-car-insurance-premium": { id: "photo-1449965408869-eaa3f722e40d", alt: "Person driving a car" },
  "hsa-vs-fsa-explained": { id: "photo-1576091160550-2173dba999ef", alt: "Laptop on a desk next to a stethoscope" },
  "disability-insurance-the-coverage-most-people-skip": { id: "photo-1758691462863-9e1b8a863140", alt: "Doctor talking with a patient in an office" },
  "how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price": { id: "photo-1579532537598-459ecdaf39cc", alt: "Newspaper business section with stock market charts" },
  "what-happens-when-the-fed-raises-interest-rates": { id: "photo-1730875492072-f385713efae9", alt: "Small model house on top of a pile of money" },
  "what-is-a-soft-landing-in-economics": { id: "photo-1556388158-158ea5ccacbd", alt: "Airplane landing on a runway" },
  "the-3-account-system-that-makes-saving-automatic": { id: "photo-1773702787707-d7a790aa9f5e", alt: "Piggy bank with three colorful sticky notes" },
  "are-high-yield-savings-rates-still-worth-it": { id: "photo-1768839721719-c5ed97c1fd58", alt: "Coins falling into a white piggy bank" },
  "what-the-latest-jobs-report-means-for-your-wallet": { id: "photo-1635350736475-c8cef4b21906", alt: "Sign reading we are hiring, apply today" },
  "loud-budgeting-explained": { id: "photo-1634733988138-bf2c3a2a13fa", alt: "Payment terminal printing a long receipt" },
  "reader-q-should-i-pay-off-debt-or-invest-first": { id: "photo-1725258080098-727051947997", alt: "Calculator sitting on a pile of money" }
};
const photoUrl = (k, w, h) => PHOTOS[k].src || `https://images.unsplash.com/${PHOTOS[k].id}?auto=format&fit=crop&w=${w}${h?`&h=${h}`:""}&q=70`;

/* ============ REDIRECTS ============
   Old article addresses that moved. tools/build-pages.mjs writes a small redirect page at each old
   address so existing links keep working. Add an entry whenever an article's title (and so its URL) changes. */
const REDIRECTS = {
  "/investing/buzzword-brief-what-does-circular-financing-mean/": "/investing/what-does-circular-financing-mean/",
  "/trending/buzzword-brief-what-does-correction-mean/": "/trending/what-is-a-stock-market-correction-and-should-you-worry/",
  "/trending/buzzword-brief-what-does-ipo-mean/": "/trending/how-does-an-ipo-work-and-can-you-buy-at-the-ipo-price/",
  "/trending/buzzword-brief-what-does-rate-hike-mean/": "/trending/what-happens-when-the-fed-raises-interest-rates/",
  "/trending/buzzword-brief-what-does-soft-landing-mean/": "/trending/what-is-a-soft-landing-in-economics/"
};

const bySlug = Object.fromEntries(CATS.map(c=>[c.slug,c]));
const $ = s=>document.querySelector(s);
const readTime = i => (4 + (i*3)%7) + " min read";
const dates = ["Nov 15","Nov 13","Nov 11","Nov 8","Nov 5","Nov 2"];
const slugify = t => t.toLowerCase().replace(/&/g," and ").replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const artUrl = (c,t) => `/${c.slug}/${slugify(t)}/`;
const artMeta = (t,i,off=0) => { const a = ARTICLES[slugify(t)]; return a ? [a.date, a.read] : [dates[(i+off)%6]+", 2026", readTime(i+off)]; };

// Photo inside a card thumbnail. If it ever fails to load, it hides itself and the topic icon shows instead.
function photoImg(k,w,h){
  if(!PHOTOS[k]) return "";
  return `<img class="ph" src="${photoUrl(k,w,h)}" alt="${PHOTOS[k].alt.replace(/"/g,"&quot;")}" loading="lazy" decoding="async" width="${w}" height="${h}"${PHOTOS[k].src?` style="object-fit:contain;background:#e6e6e6"`:""} onerror="this.remove()">`;
}

function card(c,title,i){
  const a = ARTICLES[slugify(title)], [d,r] = artMeta(title,i);
  return `<a class="card" href="${artUrl(c,title)}"><div class="thumb" style="background:${c.tint};color:${c.color}">${c.ico}${photoImg(slugify(title),640,340)}<span class="pill" style="color:${c.color}">${c.name}</span></div>
  <div class="card-body"><h3>${title}</h3><p>${a ? a.dek : "A clear, step-by-step guide that explains what it is, why it matters and what to do next."}</p>
  <div class="meta"><span>${d}</span><span>${r}</span></div></div></a>`;
}

// Nav, tiles, footer, chips
// "Trending" is a feed of the latest posts, not a subject, so it's styled apart from the topics in the menu.
$("#menu").innerHTML = CATS.map(c=>c.slug==="trending"
  ? `<li class="menu-feed-li"><a class="menu-feed" href="/${c.slug}/" data-slug="${c.slug}">Trending</a></li>`
  : `<li><a href="/${c.slug}/" data-slug="${c.slug}">${c.name}</a></li>`).join("")
  + `<li class="menu-tools-li"><a href="/calculators/" data-slug="calculators">Tools</a></li>`;
if($("#topicCount")) $("#topicCount").innerHTML = String(CATS.filter(c=>c.slug!=="trending").length);
if($("#catTiles")) $("#catTiles").innerHTML = CATS.map(c=>`<a class="cat" href="/${c.slug}/"><div class="ico" style="background:${c.tint};color:${c.color}">${c.ico}</div><h3>${c.name}</h3><p>${c.blurb}</p><span class="go">Explore ${c.name} →</span></a>`).join("");
$("#footCats").innerHTML = CATS.map(c=>`<li><a href="/${c.slug}/">${c.name}</a></li>`).join("");
$("#chips").innerHTML = CATS.filter(c=>c.slug!=="trending").map(c=>`<label><input type="checkbox" value="${c.slug}"><span>${c.name}</span></label>`).join("");
if($("#trendList")) $("#trendList").innerHTML = bySlug.trending.posts.slice(0,5).map((t,i)=>`<li><a href="${artUrl(bySlug.trending,t)}"><small>${["Buzzword Brief","Financial Freedom","Banking & Credit","Money News","Personal Finance"][i]}</small><strong>${t}</strong></a></li>`).join("");
if($("#latestGrid")) $("#latestGrid").innerHTML = ["investing","banking-credit","insurance","trending","personal-finance","financial-freedom"].map((s,i)=>card(bySlug[s],bySlug[s].posts[i%6],i)).join("");

// Buzzword of the Day card (home page and Trending page)
function buzzHtml(){
  const b=BUZZWORD, esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
  const d=new Date(b.date+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
  return `<span class="tag">BUZZWORD OF THE DAY · ${d.toUpperCase()}</span>
          <h3>${esc(b.term)}</h3>
          <p>The money word everyone's using, explained in 30 seconds.</p>
          <div class="def"><strong>What it means:</strong> ${esc(b.def)}</div>
          <p class="buzz-why"><strong>Why it's buzzing:</strong> ${esc(b.why)}${b.source&&b.source.url?` <a href="${esc(b.source.url)}" target="_blank" rel="noopener">(${esc(b.source.name)})</a>`:""}</p>
          <a href="${esc(b.link||"/trending/")}" class="link-more" style="display:inline-block;margin-top:14px">${esc(b.linkText||"More trending money news")} →</a>`;
}
function renderBuzz(){ const el=$("#buzzCard"); if(el) el.innerHTML = buzzHtml(); }
renderBuzz();

// Category pages
// Sticky topic sidebar: if it's taller than the screen, pin it by its bottom edge so nothing gets cut off.
function fitSticky(){
  const a=document.querySelector(".layout > aside"); if(!a) return;
  a.style.top = Math.min(96, window.innerHeight - a.offsetHeight - 24) + "px";
}
window.addEventListener("resize", fitSticky);
window.addEventListener("load", fitSticky);

function renderCat(c){
  const top = (c.top||[]).filter(t=>c.posts.includes(t)).slice(0,3);
  for(const p of c.posts){ if(top.length>=3) break; if(!top.includes(p)) top.push(p); }
  const rest = c.posts.filter(p=>!top.includes(p));
  const others = CATS.filter(o=>o.slug!==c.slug);
  $("#page-cat").innerHTML = `
  <div class="cat-hero" style="background:linear-gradient(135deg,${c.color},${c.color}dd)">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › ${c.name}</div>
      <div class="big-ico">${c.ico}</div>
      <h1>${c.name}</h1>
      <p>${c.intro}</p>
      <div class="subnav">${c.sub.map(s=>`<a href="/${c.slug}/">${s}</a>`).join("")}</div>
    </div>
  </div>
  <section>
    <div class="wrap layout">
      <div>
        ${c.steps ? `<div class="eyebrow" style="color:${c.color}">New here? Start with these</div>
        <h2 style="margin:6px 0 20px">${c.name} in four steps</h2>
        <div class="start">${c.steps.map((s,i)=>`<a class="step" href="${s[2]}"><div class="n" style="color:${c.color}">0${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p><span class="step-go" style="color:${c.color}">Read the guide →</span></a>`).join("")}</div>` : `<div class="eyebrow" style="color:${c.color}">Today's money word</div>
        <h2 style="margin:6px 0 20px">Buzzword of the Day</h2>
        <div class="hero-card cat-buzz">${buzzHtml()}</div>`}

        <div class="eyebrow" style="color:${c.color}">Featured</div>
        <h2 style="margin:6px 0 20px">Popular ${c.name.toLowerCase()} guides</h2>
        <div class="grid-3" style="margin-bottom:44px">${top.map((p,i)=>card(c,p,i)).join("")}</div>

        <div class="eyebrow" style="color:${c.color}">Latest</div>
        <h2 style="margin:6px 0 20px">Recently published</h2>
        <div class="rows">${rest.map((p,i)=>{const [d,r]=artMeta(p,i,3); return `<a class="row card" href="${artUrl(c,p)}"><div class="thumb" style="background:${c.tint};color:${c.color}">${c.ico}${photoImg(slugify(p),300,240)}</div><div class="card-body"><h3>${p}</h3><p>Everything you need to know, with real examples and a simple next step.</p><div class="meta"><span>${d}</span><span>${r}</span></div></div></a>`}).join("")}</div>
      </div>
      <aside>
        <div class="box side-nl">
          <h3>Get ${c.name} tips weekly</h3>
          <p style="font-size:.86rem;color:var(--ink-soft)">Join The Weekly Reason and we'll include the best new ${c.name.toLowerCase()} guides every Sunday.</p>
          <form class="side-form" data-topic="${c.slug}" novalidate><input type="email" placeholder="Email address" aria-label="Email address"><button class="btn btn-primary" type="submit">Subscribe free</button></form>
          <div class="fine">Free. Unsubscribe anytime. See our <a href="/privacy/">Privacy Policy</a>.</div>
        </div>
        <div class="box">
          <h3>Key terms</h3>
          <dl class="terms">${c.terms.map(t=>`<dt>${t[0]}</dt><dd>${t[1]}</dd>`).join("")}</dl>
        </div>
        <div class="box other-cats">
          <h3>More topics</h3>
          ${others.map(o=>`<a href="/${o.slug}/"><span>${o.name}</span><span>→</span></a>`).join("")}
        </div>
      </aside>
    </div>
  </section>`;
  document.querySelectorAll(".side-form").forEach(f=>f.addEventListener("submit",sideSubmit));
}

// Article pages
function renderArticle(c, aslug){
  const a = ARTICLES[aslug];
  const title = a ? a.title : (c.posts.find(p=>slugify(p)===aslug) || CATS.flatMap(x=>x.posts).find(p=>slugify(p)===aslug) || "Article not found");
  const more = c.posts.filter(p=>slugify(p)!==aslug).slice(0,3);
  const moreHtml = `<div class="art-more"><div class="eyebrow" style="color:${c.color}">Keep reading</div><h2 style="margin:6px 0 20px">More ${c.name.toLowerCase()} guides</h2><div class="grid-3">${more.map((p,i)=>card(c,p,i)).join("")}</div></div>`;
  if(!a){
    $("#page-art").innerHTML = `<div class="soon"><div class="big-ico" style="color:${c.color}">${c.ico}</div><div class="eyebrow" style="color:${c.color}">${c.name} · Coming soon</div><h1 style="font-size:clamp(1.7rem,3.5vw,2.4rem);margin-top:10px">${title}</h1><p>We're putting the finishing touches on this guide. Join The Weekly Reason and we'll send it to you the Sunday it goes live.</p><a href="#newsletter" data-scroll class="btn btn-primary">Notify me →</a></div>${moreHtml}`;
    return title;
  }
  // Related guides: hand-picked in RELATED, falling back to the same topic.
  const rel = (RELATED[aslug]||[]);
  const relArts = rel.filter(k=>ARTICLES[k]).slice(0,3);
  for(const p of c.posts){ if(relArts.length>=3) break; const k=slugify(p); if(k!==aslug && ARTICLES[k] && !relArts.includes(k)) relArts.push(k); }
  const relTool = rel.find(k=>TOOLS[k]);
  const relCard = k => { const rc=bySlug[ARTICLES[k].cat]; const t=rc.posts.find(p=>slugify(p)===k)||ARTICLES[k].title; return card(rc,t,0); };
  const relatedHtml = `<div class="art-more"><div class="eyebrow" style="color:${c.color}">Keep learning</div><h2 style="margin:6px 0 20px">Related guides</h2><div class="grid-3">${relArts.map(relCard).join("")}</div>${relTool?`<a class="tool-cta" href="/${TOOLS[relTool].slug}/"><span class="ico" style="color:var(--green)">${ICON[TOOLS[relTool].icon]}</span><span><b>Free tool: ${TOOLS[relTool].name}</b><small>${TOOLS[relTool].blurb}</small></span><span class="go">Open →</span></a>`:""}</div>`;
  // Common questions go just above the closing note.
  const noteAt = a.body.lastIndexOf('<p class="art-note"');
  const body = noteAt>-1 ? a.body.slice(0,noteAt)+faqHTML(a.faq)+a.body.slice(noteAt) : a.body+faqHTML(a.faq);
  $("#page-art").innerHTML = `
  <div class="art-hero" style="background:linear-gradient(135deg,${c.color},${c.color}dd)">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › <a href="/${c.slug}/">${c.name}</a></div>
      <span class="pill" style="display:inline-block;background:rgba(255,255,255,.18);padding:4px 12px;border-radius:999px;font-size:.75rem;font-weight:700">${c.name}</span>
      <h1>${a.title}</h1>
      <p class="dek">${a.dek}</p>
      <div class="art-meta"><span>By ${a.by || '<a href="/about/" rel="author" style="text-decoration:underline">Rich With Reason</a>'}</span><span>${a.date}</span>${a.updated ? `<span>Updated ${a.updated}</span>` : ""}<span>${a.read}</span></div>
    </div>
  </div>
  ${PHOTOS[aslug]?`<figure class="art-photo"><img src="${photoUrl(aslug,1400,600)}" alt="${PHOTOS[aslug].alt.replace(/"/g,"&quot;")}" ${PHOTOS[aslug].src?`width="1200" height="630" style="aspect-ratio:1200/630"`:`width="1400" height="600"`} decoding="async" fetchpriority="high" onerror="this.parentNode.remove()"><figcaption>${PHOTOS[aslug].credit || `Photo via <a href="https://unsplash.com/?utm_source=rich_with_reason&amp;utm_medium=referral" target="_blank" rel="noopener">Unsplash</a>`}</figcaption></figure>`:""}
  <article class="article">${body}</article>
  ${relatedHtml}`;
  return a.title;
}

// About page
const ABOUT_DESC = "About Rich With Reason: a free personal finance site founded by a Temple University finance grad working in private equity accounting, making finance digestible for anyone.";
function renderAbout(){
  $("#page-about").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › About</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">About Rich With Reason</div>
      <h1>Finance, made digestible for everyone.</h1>
      <p class="dek">No jargon, no hype, no assumption that you already know the lingo. Just clear explanations of how money works, so you can make your next decision with confidence.</p>
    </div>
  </div>
  <section class="about">
    <div class="about-grid">
      <div class="article about-text">
        <h2>Why I started Rich With Reason</h2>
        <p>I studied finance at <strong>Temple University</strong>, and today I work in <strong>private equity accounting</strong>, keeping track of where investment dollars go and how they grow.</p>
        <p>Outside the office, I run Rich With Reason, where I turn the finance-speak I hear every day into plain English you can actually use.</p>
        <p>Working in finance taught me something that surprised me: most money topics aren't actually hard. They just tend to be explained in jargon, by people who forget what it was like not to know the terms. That gap keeps a lot of smart people from making confident decisions about their own money.</p>
        <p>Rich With Reason is my attempt to close it. My goal is simple: <strong>make finance digestible to anyone.</strong> Whether you're opening your first savings account, trying to figure out what a "rate hike" means for you, or finally getting serious about investing, you should be able to read a guide here and walk away understanding it.</p>
        <h2>What you'll find here</h2>
        <ul>
          <li><strong>Plain-English guides</strong> on banking and credit, personal finance, investing, insurance and financial freedom.</li>
          <li><strong>The Buzzword Brief</strong>: the finance terms everyone's using, decoded in a couple of minutes.</li>
          <li><strong>The Weekly Reason</strong>: one short email every Sunday with a money term, a take on the week's news and one small action.</li>
        </ul>
      </div>
    </div>
    <div class="about-values">
      <div class="step"><div class="n">01</div><h3>Plain English first</h3><p>If a term needs explaining, we explain it. You shouldn't need a finance degree to follow along.</p></div>
      <div class="step"><div class="n">02</div><h3>The why, not just the what</h3><p>Rules of thumb are useful, but understanding the reason behind them is what lets you apply them to your life.</p></div>
      <div class="step"><div class="n">03</div><h3>Honest, never hype</h3><p>No get-rich-quick promises. Just the trade-offs, laid out clearly, so you can make the call.</p></div>
    </div>
    <div class="about-cta">
      <a href="/personal-finance/" class="btn btn-primary">Start with the basics →</a>
      <a href="#newsletter" data-scroll class="btn btn-ghost" style="color:var(--green)">Join The Weekly Reason</a>
    </div>
    <p class="art-note about-note">Rich With Reason is for education only. Nothing here is personal financial, investment, tax or legal advice, and the views shared are my own, not those of my employer.</p>
  </section>`;
}

// Contact page
const CONTACT_EMAIL = "richwreason@gmail.com";
const CONTACT_DESC = "Get in touch with Rich With Reason. Questions, topic ideas, partnerships and press: email richwreason@gmail.com.";
function renderContact(){
  const reasons = [
    ["Questions about a post","Something not clicking? Ask, and it may become a future guide or Reader Q. Your name is never published unless you say it's okay."],
    ["Topic suggestions","A buzzword you keep hearing or a money topic you want explained."],
    ["Partnerships and advertising","Brands and creators interested in working with Rich With Reason."],
    ["Press and media","Interviews, quotes and speaking requests."],
    ["Corrections","Spotted a mistake or an outdated number? Let me know so I can fix it."],
  ];
  $("#page-contact").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › Contact</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">Contact</div>
      <h1>Let's talk money.</h1>
      <p class="dek">Questions, ideas, partnerships or just a hello. Every message comes straight to me.</p>
    </div>
  </div>
  <section class="contact">
    <div class="contact-card">
      <div class="contact-ico">${ICON.mail}</div>
      <div>
        <div class="eyebrow">Email</div>
        <a class="contact-email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
        <p>I read every email that comes in.</p>
      </div>
      <a class="btn btn-primary" href="mailto:${CONTACT_EMAIL}">Send an email →</a>
    </div>
    <h2 class="contact-h">What to reach out about</h2>
    <div class="contact-grid">${reasons.map(r=>`<div class="step"><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join("")}</div>
    <p class="art-note about-note">Please don't send account numbers or other sensitive financial details by email. I can't give personal financial advice, but I'm always happy to point you to a guide that helps.</p>
  </section>`;
}

// Legal pages: Privacy Policy, Terms of Use, Disclaimer and Disclosures
const LEGAL_UPDATED = "January 1, 2027";
const LEGAL = {
  privacy: { h1:"Privacy Policy", dek:"What information Rich With Reason collects, why, and the choices you have.", body:`
<p>Rich With Reason (richwithreason.com) is owned and operated by its founder ("Rich With Reason," "we," "us"). This policy explains what information we collect when you visit the site, subscribe to The Weekly Reason or email us, and how we use it. We keep it short and plain on purpose.</p>

<h2>Information we collect</h2>
<ul>
<li><strong>Newsletter signups.</strong> When you subscribe, we collect your email address and, if you choose to give them, your first name and the topics you're interested in.</li>
<li><strong>Emails you send us.</strong> If you write to us, we receive your email address, your message and anything else you choose to include.</li>
<li><strong>Usage data.</strong> We use Google Analytics (loaded through Google Tag Manager) to understand how the site is used. It uses cookies and similar technology to collect information such as the pages you view, which calculators you use, which files you download, how you arrived at the site, your device and browser type, and your approximate location (city or region level). Google processes your IP address to provide this service.</li>
<li><strong>Advertising.</strong> Ads on Rich With Reason are served by Google through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet. When an ad loads, Google receives your IP address, details about your device and browser and the page you're viewing.</li>
<li><strong>Newsletter activity.</strong> Like most email newsletters, The Weekly Reason is sent through Wix, which can record whether an email was opened and which links were clicked. We use this only to see which topics are useful.</li>
<li><strong>Photos.</strong> Most article photos load from Unsplash (images.unsplash.com), which receives your IP address and basic browser details when an image loads, like any website you visit. A few graphics, such as those supplied by guest authors, are hosted with the site itself.</li>
<li><strong>Server logs.</strong> Our hosting provider, GitHub Pages, may log your IP address and basic request details for security and to keep the site running.</li>
<li><strong>Browser storage.</strong> To send your newsletter signup, the site stores a short-lived visitor token from our email provider, Wix, in your browser's local storage. The calculators also keep the numbers you entered in your browser's session storage for a moment when you move from one calculator to another, so they can be filled in for you; that data stays in your browser and is cleared when you close the tab. Neither is used to track you across other sites.</li>
</ul>
<p>We don't ask for, and you shouldn't send us, account numbers, Social Security numbers or other sensitive financial details.</p>

<h2>How we use it</h2>
<ul>
<li>To send The Weekly Reason and tailor the topics it covers.</li>
<li>To reply to your messages and, with your permission, answer your question in a guide.</li>
<li>To see which guides are useful, fix problems and improve the site.</li>
<li>To keep the site secure and comply with the law.</li>
</ul>

<h2>Who we share it with</h2>
<p><strong>We don't sell your personal information for money.</strong> When ads appear on the site, Google and its partners collect information through cookies, as described above, to choose and measure ads, including personalized ads. Some state privacy laws treat that kind of advertising as a "sale" or "sharing" of personal information or as "targeted advertising"; see Your choices below to opt out. We use a small number of service providers who process information for us:</p>
<ul>
<li><strong>Wix</strong>, which stores newsletter subscribers and sends The Weekly Reason.</li>
<li><strong>Google</strong>, for Google AdSense, which serves the ads on the site, Google Analytics and Google Tag Manager, the fonts used on the site (Google Fonts, which receives your IP address when the fonts load) and our Gmail inbox.</li>
<li><strong>GitHub</strong>, which hosts the site.</li>
<li><strong>Unsplash</strong>, which serves the photos on our articles.</li>
</ul>
<p>Each provider handles data under its own privacy policy. We may also disclose information if required by law or to protect our rights or the safety of others.</p>

<h2>Your choices</h2>
<ul>
<li><strong>Unsubscribe</strong> from The Weekly Reason at any time using the link at the bottom of every email.</li>
<li><strong>Access, correct or delete</strong> your information by emailing <a href="mailto:richwreason@gmail.com">richwreason@gmail.com</a>. We'll respond within a reasonable time, and within any deadline the law in your state sets.</li>
<li><strong>Analytics.</strong> You can block or delete cookies in your browser settings, or install Google's <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics Opt-out Browser Add-on</a>.</li>
<li><strong>Personalized ads.</strong> You can opt out of personalized advertising from Google by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google's Ads Settings</a>. You can also opt out of some other third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a>. If you opt out, you'll still see ads, but they won't be based on your interests.</li>
<li><strong>Do Not Track.</strong> Browsers handle Do Not Track signals inconsistently, so the site doesn't currently respond to them. The choices above still apply.</li>
</ul>

<h2>State privacy rights</h2>
<p>Depending on where you live, including California, you may have the right to know what personal information we hold about you, to get a copy, to correct it, to delete it and to opt out of its sale or sharing. We don't sell personal information for money. To opt out of personalized ads, use the ad choices under Your choices above. You can use any of these rights by emailing us, and we won't treat you differently for doing so.</p>

<h2>How long we keep it</h2>
<p>We keep subscriber information until you unsubscribe or ask us to delete it. We keep emails as long as needed to respond and keep a record of the conversation. Google Analytics data is kept according to the retention setting in our account, after which Google deletes it. Google keeps advertising data under its own privacy policy.</p>

<h2>Children</h2>
<p>Rich With Reason is written for adults and isn't directed to children under 13. We don't knowingly collect personal information from children under 13. If you believe a child has given us information, email us and we'll delete it.</p>

<h2>Security</h2>
<p>We use reputable providers and reasonable safeguards to protect information, but no website or email service is completely secure.</p>

<h2>Visitors outside the United States</h2>
<p>Rich With Reason is run from the United States, and information is processed there by us and our providers. If you visit from the European Economic Area, the United Kingdom or Switzerland, a consent message from Google asks for your choice before ad cookies are used for personalized ads.</p>

<h2>Changes and contact</h2>
<p>If we change this policy, we'll update the date at the top of this page. Questions? Email <a href="mailto:richwreason@gmail.com">richwreason@gmail.com</a>.</p>
`},

  terms: { h1:"Terms of Use", dek:"The ground rules for using Rich With Reason, its guides, calculators and newsletter.", body:`
<p>Rich With Reason (richwithreason.com) is owned and operated by its founder ("Rich With Reason," "we," "us"). By using the site or subscribing to The Weekly Reason, you agree to these terms. If you don't agree, please don't use the site.</p>

<h2>Education, not advice</h2>
<p>Everything on Rich With Reason, including articles, the Buzzword of the Day, calculators and the newsletter, is general information for educational purposes only. It is not financial, investment, tax, insurance, accounting or legal advice, and it isn't a recommendation to buy or sell any security, product or service. Rich With Reason is not a registered investment adviser, broker-dealer, insurance agency or tax preparer. Using the site doesn't create an adviser-client or any other professional relationship. Before making a financial decision, consider your own situation and speak with a qualified professional. See our <a href="/disclaimer/">Disclaimer and Disclosures</a> for more.</p>

<h2>Accuracy</h2>
<p>We work hard to keep guides accurate and to note the date of figures like rates, limits and fees. Financial rules and numbers change often, though, and we can't promise that everything is complete, current or error-free. Always confirm important details with the provider or an official source. If you spot a mistake, please <a href="/contact/">let us know</a>.</p>

<h2>Calculators and spreadsheets</h2>
<p>Our calculators and downloadable spreadsheets give estimates based on the numbers you enter and simplified assumptions, such as steady returns. Results are hypothetical, aren't guaranteed and may differ from what a bank, lender or investment actually produces.</p>

<h2>Our content</h2>
<p>The text, graphics, logo, calculators and design of Rich With Reason are owned by Rich With Reason and protected by copyright and other laws. Most article photos come from Unsplash, are used under the free Unsplash License and belong to their photographers; they aren't covered by the permissions below. Guest posts, including any graphics the guest author supplied, are by the outside author named on the post, who may own the rights to them, so the permissions below don't cover them either. You're welcome to read, print and share links to our guides for your own personal, non-commercial use, and to quote a short excerpt with credit and a link back. Please don't copy, republish, sell or create derivative works from substantial parts of the site, or scrape or harvest its content, including to train AI models, without our written permission.</p>
<p>"Rich With Reason," "The Weekly Reason" and "Buzzword Brief" are names we use for this site and its features. Other company, product and fund names mentioned on the site belong to their owners and are used only to identify them. A mention doesn't mean that company endorses us or that we endorse it.</p>

<h2>Links to other sites</h2>
<p>We link to news reports, government sites and other resources so you can check our sources and learn more. We don't control those sites and aren't responsible for their content, accuracy or privacy practices. The same goes for the ads on the site, which Google chooses and serves: we don't control the advertisers or their sites, and an ad isn't an endorsement or recommendation from us.</p>

<h2>Questions and messages you send</h2>
<p>If you send us a question, idea or other message, you allow us to use it, edited for length and clarity, to create guides or newsletter content. We won't publish your name or identifying details without your permission.</p>

<h2>The Weekly Reason</h2>
<p>The newsletter is free. You can unsubscribe at any time using the link in every email. Our <a href="/privacy/">Privacy Policy</a> explains how we handle subscriber information.</p>

<h2>Acceptable use</h2>
<p>Please don't use the site in a way that breaks the law, interferes with its operation or security, or tries to access systems or data you're not authorized to use.</p>

<h2>No warranties</h2>
<p>The site and its content are provided "as is" and "as available," without warranties of any kind, express or implied, to the fullest extent the law allows.</p>

<h2>Limitation of liability</h2>
<p>To the fullest extent the law allows, Rich With Reason and its owner aren't liable for any loss or damage, including financial losses, arising from your use of the site or reliance on its content. You're responsible for your own financial decisions.</p>

<h2>Changes and contact</h2>
<p>We may update these terms from time to time; the date at the top shows the latest version, and continuing to use the site means you accept the changes. Questions? Email <a href="mailto:richwreason@gmail.com">richwreason@gmail.com</a>.</p>
`},

  disclaimer: { h1:"Disclaimer and Disclosures", dek:"What Rich With Reason is, what it isn't, and how it's paid for.", body:`
<h2>For education only</h2>
<p>Rich With Reason explains how money works in plain English. Everything on the site and in The Weekly Reason is general information for educational purposes. It is not personalized financial, investment, tax, insurance, accounting or legal advice, and nothing here is an offer or recommendation to buy or sell any security, insurance policy or other product. Rich With Reason is not a registered investment adviser, broker-dealer, insurance agency or tax preparer. Your situation is unique, so consider speaking with a qualified, licensed professional before making decisions.</p>

<h2>Investing involves risk</h2>
<p>All investing involves risk, including the possible loss of the money you invest. Past performance doesn't guarantee future results. Examples that use an average return, such as 7% a year, are hypothetical illustrations, not predictions or promises. Mentions of a specific company, stock or fund are for explanation only and aren't a recommendation to buy, sell or hold it.</p>

<h2>Figures, rates and calculators</h2>
<p>Rates, contribution limits, fees and other figures are accurate to the best of our knowledge as of the date shown on each guide, and they change often. Calculator results are estimates based on simplified assumptions. Always confirm current terms with the bank, lender, insurer or official source.</p>

<h2>How Rich With Reason makes money</h2>
<p>Rich With Reason is free to read and shows display ads served by Google AdSense, which help support the site. Google chooses which ads appear, sometimes based on the page you're reading or your interests. We don't pick individual advertisers, advertisers have no say in what we write, and an ad isn't an endorsement or recommendation from us. You can learn about your ad choices in our <a href="/privacy/">Privacy Policy</a>.</p>
<p>Rich With Reason doesn't earn money from affiliate links, sponsored posts or paid placements, and no company pays us to mention or rank its products. When we name a bank, fund, card or app, it's to give a real-world example, not an endorsement.</p>
<p>If we ever add affiliate links or sponsored content, we'll follow the Federal Trade Commission's endorsement guidelines: they will be clearly labeled on the page where they appear, and compensation will never change what we say about a product.</p>

<h2>Views are the author's own</h2>
<p>Rich With Reason is written by its founder, except guest posts. Opinions on the site are the author's own and don't represent the views of any employer or other organization.</p>

<h2>Guest posts</h2>
<p>Now and then we publish a guest post by an outside writer or organization. Guest posts are labeled "guest post" next to the author's name at the top of the page, and the author may link to their own website. A guest post reflects its author's views, not necessarily ours, and the author's description of their own background is theirs; we don't independently verify it. Guest posts get the same education-only and risk notes as the rest of the site. We don't pay for guest posts and guest authors don't pay us. A guest post may be part of an article exchange, where we also write an article for the guest author's site; when it is, the post says so.</p>

<h2>News and sources</h2>
<p>The Buzzword of the Day, Buzzword Briefs and trending posts explain money news in our own words and link to the original reporting or official source so you can read more. Headlines, articles and trademarks of news organizations and companies belong to their owners. We don't republish their articles.</p>

<h2>Reader questions</h2>
<p>Reader questions are edited for length and clarity, and identifying details may be changed or combined to protect privacy.</p>

<h2>Corrections</h2>
<p>We fix errors as soon as we find them. If you spot something wrong or out of date, please <a href="/contact/">tell us</a>.</p>

<p>See also our <a href="/terms/">Terms of Use</a> and <a href="/privacy/">Privacy Policy</a>. Questions? Email <a href="mailto:richwreason@gmail.com">richwreason@gmail.com</a>.</p>
`},
};
function renderLegal(p){
  const L = LEGAL[p.path];
  $("#page-legal").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › ${L.h1}</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">Legal</div>
      <h1>${L.h1}</h1>
      <p class="dek">${L.dek}</p>
    </div>
  </div>
  <section class="legal">
    <div class="article">
      <p class="legal-date"><strong>Last updated:</strong> ${LEGAL_UPDATED}</p>
      ${L.body}
    </div>
  </section>`;
}

// Calculators on the page: keep slider and typed box in sync, recompute on every change.
function bindTool(el){
  const t=TOOLS[el.dataset.tool]; if(!t) return;
  const get=k=>el.querySelector(`input[type=range][data-k="${k}"],select[data-k="${k}"]`), full=el.dataset.full==="1";
  // Numbers handed over from another calculator (e.g. compound -> millionaire), kept in sessionStorage so URLs stay clean.
  let pre=null; try { pre=JSON.parse(sessionStorage.getItem("rwr-prefill")); if(pre && pre.tool===el.dataset.tool) sessionStorage.removeItem("rwr-prefill"); else pre=null; } catch(_){ pre=null; }
  if(pre) for(const [k,f] of Object.entries(t.fields)) if(get(k) && typeof pre.v[k]==="number"){ const x=Math.min(f.max,Math.max(f.min,pre.v[k])); el.querySelectorAll(`input[data-k="${k}"]`).forEach(i=>i.value=x); }
  let cur={};
  const update=()=>{
    const v={}; for(const [k,f] of Object.entries(t.fields)){ const g=get(k); v[k]=g?+g.value:f.val; if(g) el.querySelector(`[data-v="${k}"]`).textContent=FMT[f.kind].f(v[k]); }
    cur=v;
    const res=el.querySelector('[data-o="res"]'), open=!!(res.querySelector("details.yby")||{}).open;
    res.innerHTML=t.compute(v, full);
    if(open) res.querySelector("details.yby").open=true;
  };
  let used=false;
  const track=()=>{ if(used) return; used=true; try { (window.dataLayer=window.dataLayer||[]).push({event:"calculator_use", calculator:el.dataset.tool}); } catch(_){} };
  el.addEventListener("click",e=>{
    const h=e.target.closest("[data-handoff]"); if(!h) return;
    try { sessionStorage.setItem("rwr-prefill", JSON.stringify({tool:h.dataset.handoff, v:{s:cur.s, m:cur.m, r:cur.r}})); } catch(_){}
  });
  el.querySelectorAll("input[data-k],select[data-k]").forEach(inp=>{
    const k=inp.dataset.k, f=t.fields[k];
    inp.addEventListener(inp.tagName==="SELECT"?"change":"input",()=>{
      track();
      let v=parseFloat(inp.value); if(isNaN(v)) return;
      v=Math.min(f.max,Math.max(f.min,v));
      el.querySelectorAll(`input[data-k="${k}"]`).forEach(x=>{ if(x!==inp) x.value=v; });
      if(inp.type==="range") inp.value=v;
      update();
    });
    if(inp.type==="number") inp.addEventListener("blur",()=>{ let v=parseFloat(inp.value); if(isNaN(v)) v=+get(k).value; inp.value=Math.min(f.max,Math.max(f.min,v)); });
  });
  update();
}
function mountCalcs(){ document.querySelectorAll(".calc").forEach(el=>{ if(!el.dataset.bound){ el.dataset.bound="1"; bindTool(el); } }); }
if($("#calcHome")) $("#calcHome").innerHTML = toolWidget("compound");

// Common questions block (articles and calculator pages)
const faqHTML = faq => !faq || !faq.length ? "" : `<section class="faq"><h2>Common questions</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>`;

// Tools hub page (/calculators/)
function renderToolsHub(){
  $("#page-tools").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › Tools</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">Free money tools</div>
      <h1>Money calculators and tools</h1>
      <p class="dek">Simple, free calculators that answer the money questions people ask most. No sign-up. There's also a free spreadsheet if you'd rather keep track in Excel.</p>
    </div>
  </div>
  <section>
    <div class="wrap"><a class="tool-cta wb-cta" href="/${WEALTH_BUILDER.slug}/"><span class="ico" style="color:var(--green)">${ICON[WEALTH_BUILDER.icon]}</span><span><b>Free download: ${WEALTH_BUILDER.name}</b><small>${WEALTH_BUILDER.blurb}</small></span><span class="go">Get it free →</span></a>
    <div class="cats tools-grid">${TOOL_KEYS.map(k=>{const t=TOOLS[k]; return `<a class="cat" href="/${t.slug}/"><div class="ico" style="background:var(--green-tint);color:var(--green)">${ICON[t.icon]}</div><h3>${t.name}</h3><p>${t.blurb}</p><span class="go">Open the calculator →</span></a>`;}).join("")}</div></div>
  </section>`;
}

// Free spreadsheet page (/wealth-builder/)
function renderDownload(){
  const w=WEALTH_BUILDER, btn=`<a class="btn btn-gold" href="${w.file}" download data-download="wealth-builder">Download the free Excel file</a>`;
  $("#page-download").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › <a href="/calculators/">Tools</a> › ${w.name}</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">Free download</div>
      <h1>The Wealth Builder: a free net worth and savings rate tracker</h1>
      <p class="dek">One simple Excel workbook for your whole financial picture. Check in once a month and see what you kept, what you own, what you owe and how far you've come.</p>
      <div class="wb-actions">${btn}<span>Excel (.xlsx), 24 KB. No sign-up, no macros.</span></div>
    </div>
  </div>
  <figure class="wb-shot"><img src="/assets/img/wealth-builder-preview.webp" width="1400" height="1180" alt="The Monthly Tracker tab with example numbers: income, spending, savings rate, net worth and a chart of net worth by month"><figcaption>The Monthly Tracker tab, filled in with made-up example numbers. Your download starts blank.</figcaption></figure>
  <article class="article">
    <h2>What it tracks</h2>
    <p>Only the first tab matters each month. The other four are there if you want them.</p>
    <table class="weights wb-tabs"><thead><tr><th>Tab</th><th>What it does</th></tr></thead><tbody>${w.tabs.map(([n,d])=>`<tr><td><strong>${n}</strong></td><td>${d}</td></tr>`).join("")}</tbody></table>
    <h2>How to use it</h2>
    <ol>
      <li><strong>Download it and save a blank copy.</strong> You'll want a clean one for next year.</li>
      <li><strong>Fill in the yellow cells only.</strong> Gray and green cells do the math for you.</li>
      <li><strong>Enter your income and spending for the month.</strong> Use take-home pay, and leave out transfers between your own accounts.</li>
      <li><strong>Enter your month-end balances.</strong> Add up your cash, investments, other assets and debts.</li>
      <li><strong>Come back next month.</strong> One month is a snapshot. A few in a row show you the trend.</li>
    </ol>
    <h2>The two numbers to watch</h2>
    <p><strong>Your savings rate</strong> is the share of your income you keep. If $5,200 comes in and $3,500 goes out, you kept $1,700, or about 33%. Here's <a href="/financial-freedom/why-your-savings-rate-matters-more-than-returns/">why your savings rate matters more than returns</a> when you're starting out.</p>
    <p><strong>Your net worth</strong> is what you own minus what you owe. It can be negative, especially with student loans or credit card debt. What counts is the direction it moves over time.</p>
    <div class="callout"><strong>Example:</strong> On the Financial Independence tab, $40,000 a year of spending and a 4% withdrawal rate gives a target of $1,000,000. Starting with $50,000 and investing $1,000 a month at an assumed 5% return after inflation, you'd get there in about 29 and a half years. Both percentages are examples you can change, and real returns won't be steady. Read more about <a href="/financial-freedom/the-4-rule-in-plain-english/">the 4% rule</a> and <a href="/financial-freedom/how-to-calculate-your-financial-independence-number/">how to find your number</a>.</div>
    <div class="wb-again">${btn}<a href="#newsletter" data-scroll>Get The Weekly Reason, our free Sunday email →</a></div>
    ${faqHTML(w.faq)}
    <div class="more-tools"><b>More free tools</b>${TOOL_KEYS.map(k=>`<a href="/${TOOLS[k].slug}/">${TOOLS[k].name} →</a>`).join("")}</div>
    <p class="art-note">The Wealth Builder is for education and personal, non-commercial use only. Its results are estimates based on the numbers and assumptions you enter; real results vary and aren't guaranteed. It doesn't calculate taxes. Investing involves risk, including possible loss of principal. This page and the spreadsheet aren't financial, investment or tax advice.</p>
  </article>`;
}

// One calculator page
function renderToolPage(key){
  const t=TOOLS[key], c=TOOL_PAGES[key];
  const others=TOOL_KEYS.filter(k=>k!==key).map(k=>`<a href="/${TOOLS[k].slug}/">${TOOLS[k].name} →</a>`).join("");
  $("#page-tool").innerHTML = `
  <div class="art-hero about-hero">
    <div class="wrap">
      <div class="crumbs"><a href="/">Home</a> › <a href="/calculators/">Tools</a> › ${t.name}</div>
      <div class="eyebrow" style="color:var(--gold);margin-top:14px">Free tool</div>
      <h1>${c.h1}</h1>
      <p class="dek">${c.dek}</p>
    </div>
  </div>
  <section class="calc-page"><div class="wrap">${toolWidget(key, true)}</div></section>
  <article class="article">${c.body}
    ${faqHTML(c.faq)}
    <div class="more-tools"><b>More free tools</b>${others}<a href="/${WEALTH_BUILDER.slug}/">${WEALTH_BUILDER.name} (Excel) →</a></div>
    <p class="art-note">Results are hypothetical estimates for education only and assume steady rates; real results vary and aren't guaranteed. Investing involves risk, including possible loss of principal, and past performance doesn't guarantee future results. This page isn't financial advice.</p>
  </article>`;
}

// Router
function route(){
  const [slug, aslug] = location.pathname.split("/").filter(Boolean);
  const navSlug = (slug==="calculators" || slug===WEALTH_BUILDER.slug || TOOL_KEYS.some(k=>TOOLS[k].slug===slug)) ? "calculators" : slug;
  document.querySelectorAll(".menu a").forEach(a=>a.classList.toggle("active",a.dataset.slug===navSlug));
  $("#menu").classList.remove("open");
  const sp = !aslug && STATIC_PAGES.find(p=>p.path===slug);
  if(sp){ ({about:renderAbout, contact:renderContact, legal:renderLegal, tools:renderToolsHub, download:renderDownload, tool:p=>renderToolPage(p.tool)})[sp.page](sp); show(sp.page); setMeta(sp.title, sp.desc); }
  else if(bySlug[slug] && aslug){ const t = renderArticle(bySlug[slug], aslug), A = ARTICLES[aslug]||{}; show("art"); setMeta(withBrand(A.seo||t), A.metaDesc||A.dek); }
  else if(bySlug[slug]){ renderCat(bySlug[slug]); show("cat"); fitSticky(); setMeta(bySlug[slug].name+" — Rich With Reason", bySlug[slug].metaDesc||bySlug[slug].blurb); }
  else {
    // Topic/article pages are built without the home sections; load the real home page.
    const ph = $("#page-home"); if(ph && ph.children && !ph.children.length){ location.reload(); return; }
    show("home"); setMeta("Rich With Reason — Money, Explained With Reason", "Clear, honest guides on banking, credit, investing and insurance."); }
  mountCalcs();
  window.scrollTo({top:0,behavior:"instant"});
}
// Search results cut titles off at about 60 characters, so add the site name only when it fits.
function withBrand(t){ const full = t+" — Rich With Reason"; return full.length <= 60 ? full : t; }
function setMeta(title,desc){
  document.title = title;
  const url = "https://richwithreason.com"+location.pathname;
  const set=(sel,attr,v)=>{const m=document.querySelector(sel); if(m) m.setAttribute(attr,v);};
  set('link[rel="canonical"]',"href",url); set('meta[property="og:url"]',"content",url);
  set('meta[property="og:title"]',"content",title); set('meta[name="twitter:title"]',"content",title);
  if(desc){ set('meta[name="description"]',"content",desc); set('meta[property="og:description"]',"content",desc); set('meta[name="twitter:description"]',"content",desc); }
}
function show(p){ document.querySelectorAll(".page").forEach(x=>x.classList.remove("on")); $("#page-"+p).classList.add("on"); }
// Clean URLs: turn old "#/..." links into real paths and drop stray "?..." / "#" bits
function cleanUrl(){
  let p = location.pathname, h = location.hash;
  if(h.startsWith("#/")){ p = "/" + h.slice(2).split("/").filter(Boolean).join("/") + "/"; h = ""; if(p==="//") p="/"; }
  if(h==="#") h = "";
  if(location.search || p!==location.pathname || h!==location.hash) history.replaceState(null,"",p+h);
}
cleanUrl();
window.addEventListener("popstate",route);
window.addEventListener("hashchange",()=>{ if(location.hash.startsWith("#/")){ cleanUrl(); route(); } });
document.addEventListener("click",e=>{
  const a = e.target.closest("[data-scroll]");
  if(a){ e.preventDefault(); $("#newsletter").scrollIntoView({behavior:"smooth"}); $("#menu").classList.remove("open"); }
  const l = e.target.closest("a[href^='/']");
  // File downloads are left to the browser.
  if(l && l.hasAttribute("download")){ try { (window.dataLayer=window.dataLayer||[]).push({event:"tool_download", tool:l.dataset.download}); } catch(_){} return; }
  if(l && !a && !l.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button===0){
    e.preventDefault();
    if(l.getAttribute("href")!==location.pathname) history.pushState(null,"",l.getAttribute("href"));
    route();
  }
});
$("#burger").onclick = ()=>$("#menu").classList.toggle("open");

// Newsletter: signups go to the "The Weekly Reason signup" form on the Rich With Reason Wix site,
// which creates/updates the contact and subscribes their email (Wix Email Marketing audience).
// WIX_CLIENT_ID is the site's public headless client id (not a secret; it only mints visitor tokens).
const WIX = {
  clientId: "14ce54ce-2d30-4ea9-ab86-3ebd78d8974c",
  formId: "70111ef7-a163-414f-a250-c5767d5886b7",
  f: { first: "first_name_9abc", email: "email_3fe8", topics: "topics_4fd6", subscribe: "subscribe_bda9" },
  topicNames: { "banking-credit":"Banking & Credit", "financial-freedom":"Financial Freedom", "personal-finance":"Personal Finance", "investing":"Investing", "insurance":"Insurance" }
};
async function wixToken(){
  const key = "rwr-wix-visitor", now = Date.now();
  let t = null; try { t = JSON.parse(localStorage.getItem(key)); } catch(_){}
  if(t && t.expiresAt - 60000 > now) return t.accessToken;
  const mint = async body => {
    const r = await fetch("https://www.wixapis.com/oauth2/token", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(Object.assign({ clientId: WIX.clientId }, body)) });
    if(!r.ok) throw new Error("auth " + r.status);
    const d = await r.json();
    return { accessToken: d.access_token, refreshToken: d.refresh_token, expiresAt: now + d.expires_in*1000 };
  };
  let fresh = null;
  if(t && t.refreshToken){ try { fresh = await mint({ grantType:"refresh_token", refreshToken: t.refreshToken }); } catch(_){} }
  if(!fresh) fresh = await mint({ grantType:"anonymous" });
  try { localStorage.setItem(key, JSON.stringify(fresh)); } catch(_){}
  return fresh.accessToken;
}
async function subscribe({ email, name, topics }){
  const values = { [WIX.f.email]: email, [WIX.f.subscribe]: true };
  if(name) values[WIX.f.first] = name;
  const t = (topics||[]).map(s=>WIX.topicNames[s]).filter(Boolean);
  if(t.length) values[WIX.f.topics] = t;
  const r = await fetch("https://www.wixapis.com/form-submission-service/v4/submissions", {
    method:"POST", headers:{ "Content-Type":"application/json", Authorization: await wixToken() },
    body: JSON.stringify({ submission: { formId: WIX.formId, submissions: values } })
  });
  if(!r.ok) throw new Error("submit " + r.status);
  return r.json();
}
const okEmail = v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const SUBMIT_ERR = "Something went wrong. Please try again in a moment.";
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),3200); }
$("#nlForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget, btn=form.querySelector("button[type=submit]"), err=$("#nlErr");
  const email=$("#nlEmail").value.trim(), name=$("#nlName").value.trim();
  if(!okEmail(email)){ err.textContent="Please enter a valid email address."; err.style.display="block"; $("#nlEmail").focus(); return; }
  err.style.display="none"; btn.disabled=true; btn.textContent="Subscribing…";
  try {
    const topics=[...form.querySelectorAll('#chips input:checked')].map(i=>i.value);
    await subscribe({ email, name, topics });
    $("#okName").textContent = name ? ", "+name : "";
    $("#nlFields").style.display="none"; $("#nlOk").style.display="block";
  } catch(_){
    err.textContent=SUBMIT_ERR; err.style.display="block";
  } finally { btn.disabled=false; btn.textContent="Subscribe to The Weekly Reason"; }
});
async function sideSubmit(e){
  e.preventDefault();
  const f=e.currentTarget, inp=f.querySelector("input"), btn=f.querySelector("button");
  if(!okEmail(inp.value.trim())){ inp.style.borderColor="#b3261e"; inp.focus(); return; }
  btn.disabled=true; btn.textContent="Subscribing…";
  try {
    await subscribe({ email: inp.value.trim(), topics: f.dataset.topic ? [f.dataset.topic] : [] });
    f.innerHTML = `<p style="font-weight:600;color:var(--green);margin-top:10px">✓ You're subscribed! First issue arrives Sunday.</p>`;
    toast("Welcome to The Weekly Reason");
  } catch(_){
    btn.disabled=false; btn.textContent="Subscribe free"; toast(SUBMIT_ERR);
  }
}

route();
