# The Weekly Reason — newsletter rules

The Rich With Reason weekly email. These rules are the source of truth for every issue. Claude
drafts each issue from them; the owner reviews, edits if needed, and sends it from Wix.

## 1. Content format

**Promise to the reader:** one email every Sunday, a five-minute read, smarter money. No hype,
no spam.

**Subject line:** under 50 characters. Lead with the Buzzword of the week or the week's most
useful idea. No clickbait, no ALL CAPS, no emoji-only subjects.
Examples: "What a 'sinking fund' is (and why you want one)", "Your savings rate, explained".

**Preheader:** one sentence, under 90 characters, that adds to the subject rather than repeating it.

**Sections, always in this order:**

| # | Section | What goes in it | Length |
|---|---------|-----------------|--------|
| 1 | Greeting | "Your money, this week ☕" plus one or two warm, plain sentences. Use the reader's first name if Wix has it. | 1–2 sentences |
| 2 | 💡 Buzzword Brief | One finance term people are searching or hearing. What it means, why it matters to the reader, one real-life example. Link to the related Rich With Reason guide when one exists. | 80–130 words |
| 3 | 📈 One market thing | The week's biggest money headline in plain English, and what (if anything) it means for an ordinary household. Name the source and link to it. | 80–130 words |
| 4 | ✅ One action | One task the reader can finish in five minutes this week, written as a numbered mini-checklist. | 3–5 short steps |
| 5 | 📚 Best of the blog | Three Rich With Reason articles, each with its title, a one-line reason to read it and a link. Mix topics; favour new or seasonal articles. | 3 items |
| 6 | Sign-off | "Talk soon, The Rich With Reason team" and an invite to reply with a money question (reader questions may be answered in a future issue). | 1–2 sentences |
| 7 | Footer | The disclaimer and disclosure in section 3, plus Wix's unsubscribe link and mailing address. | — |

**Total length:** 450–700 words (a five-minute read).

**Voice:** the same as the site: clear, honest, friendly, no jargon without explaining it, no
shaming. Short sentences and short paragraphs. Talk to one person ("you").

**Links:** use clean site URLs only, such as `https://richwithreason.com/investing/` or
`https://richwithreason.com/<topic>/<article-slug>/`. Never `#/` links. Only link to articles
that are published (not "coming soon" pages).

**Facts and numbers:** every rate, statistic, date or news claim comes from a source checked that
week, and the email names the source. Say "about" or give a range when figures move daily. Never
invent quotes, numbers or reader stories. Prefer primary sources (the Fed, BLS, IRS, SEC, FDIC,
company announcements) over aggregators.

**Don't repeat:** a buzzword or action used in the last 8 issues isn't reused. Keep the running
list in the "Issue log" at the bottom of this file.

## 2. Schedule and workflow

| When (US Eastern) | What happens | Who |
|---|---|---|
| Saturday, about 8:35 am | Claude researches the full Monday–Friday week (including Friday's market close) and creates the issue as a **draft campaign** in Wix Email Marketing (Rich With Reason site), sends one test email of the draft to the owner at Richwreason@gmail.com, then adds it to the Issue log below. | Claude (scheduled task) |
| Saturday | Owner reads the test email, opens the draft in Wix, and edits anything. | Owner |
| Sunday, 7 am | The issue goes out to all subscribers. Owner schedules this in Wix (Schedule → Sunday 7:00 am) or sends it manually. | Owner |
| Monday | Optional: owner checks opens and clicks in Wix and tells Claude what worked, so future drafts improve. | Owner |

**Claude never sends, schedules or publishes a campaign, and never sends any email on the
owner's behalf.** Claude only creates drafts. The one exception (approved by the owner on
2026-11-29): after creating each weekly draft, Claude sends exactly one test email of that draft
(Send Test, `POST .../campaigns/{campaignId}/test`) to the owner's address **Richwreason@gmail.com**,
and to no other address. If a draft can't be created, Claude reports the problem instead of
working around it.

A skipped week is better than a rushed or inaccurate issue. If there isn't enough checked
material, the draft says so at the top in a note to the owner.

## 3. Compliance and disclaimers

Every issue includes, in the footer:

> **Not financial advice.** The Weekly Reason is for education and information only. It isn't
> financial, investment, tax, insurance or legal advice. Consider talking with a licensed
> professional about your situation. Investing involves risk, including loss
> of principal.

When an issue contains any affiliate or sponsored link, it also includes, near the top and in the
footer:

> Some links in this email are affiliate links. If you sign up through them, Rich With Reason may
> earn a commission at no extra cost to you. It never affects what we recommend.

Sponsored sections are labelled "Sponsored" where they appear.

**Content rules:**
- Never tell readers to buy, sell or hold a specific stock, fund, coin or other security, and
  never predict prices. Explain concepts and trade-offs; let the reader decide.
- No guaranteed-return or get-rich-quick language ("guaranteed", "risk-free", "can't lose").
- Product mentions (cards, accounts, apps) state that terms change and should be checked, and
  give the date the figures were checked.
- No subject lines that mislead about what's inside.

**CAN-SPAM basics (Wix handles most of this, but check):**
- The sender name is "Rich With Reason" and the reply-to address is one the owner reads.
- Every email has a working unsubscribe link (Wix adds it automatically; never remove it).
- Every email shows a physical mailing address. It comes from the sender details in Wix Email
  Marketing; the owner must set it (a PO box or registered virtual mailbox is fine).
- Unsubscribes are honoured right away. Wix does this automatically.

## 4. Subscriber handling

- **Where signups come from:** the newsletter forms on richwithreason.com (home page and every
  topic page). Each signup goes to the Wix form **"The Weekly Reason signup"** on the Rich With
  Reason Wix site, which creates or updates the contact and marks their email as **Subscribed**.
- **Who receives the newsletter:** contacts whose email status is Subscribed. Never add people
  who didn't sign up themselves (no imported, bought or scraped lists).
- **Topic preferences:** the topics a subscriber picks are saved on their form submission (Wix
  dashboard → Forms → The Weekly Reason signup → Submissions). For now every subscriber gets the
  same issue, and the "Best of the blog" section mixes topics. When the list is big enough, the
  owner can segment by topic.
- **Welcome email:** Wix automation "Welcome email for new Weekly Reason subscribers"
  (trigger: "The Weekly Reason signup" form submitted → send the welcome email to that contact).
  It's a promotional email, so it respects unsubscribes. The owner turns it on or off in
  Wix → Automations; Claude never switches it on without being asked.
- **Welcome email guides:** 2027-01-01 — https://richwithreason.com/personal-finance/what-does-savers-match-mean/ · https://richwithreason.com/investing/5-questions-i-ask-before-buying-a-stock-for-the-long-term/ · https://richwithreason.com/banking-credit/what-does-buy-now-pay-later-mean/ (refreshed automatically on the 1st of each month to the newest published guides)
- **Unsubscribes and bounces:** handled by Wix. Never re-subscribe someone who unsubscribed,
  even if they appear in another list.
- **Privacy:** subscriber emails are never sold, shared, pasted into chats, or stored anywhere
  outside Wix. Claude doesn't read or list subscribers' personal details when drafting.
- **Replies:** reader replies go to the owner's inbox. Questions worth answering can become a
  future "Reader Q" article or Buzzword Brief, with no personal details included.

## Technical notes (for Claude)

- Wix site: "Rich With Reason" (Wix Headless; also hosts the Wix copy of the website), site ID
  `fea00c88-5cb8-40a0-8fc2-7737fde49e94`. Subscribers, the signup form and the welcome email
  moved here from the old editor site (27c4bbd3-…) on 2026-11-18; never use the old site.
- Signup form: "The Weekly Reason signup", form ID `70111ef7-a163-414f-a250-c5767d5886b7`.
- Welcome email automation ID `f002384d-2146-4d42-95c7-34fc3c22bd89`, email action ID
  `8b1f3c52-6d0e-4a7b-9c21-5e4d7f2a9b10`.
- Website headless client ID (public): `14ce54ce-2d30-4ea9-ab86-3ebd78d8974c`.
- Drafts: Wix Email Marketing `POST https://www.wixapis.com/email-marketing/v1/campaigns` with
  MJML content (creates a draft). Never call Publish or any send/schedule endpoint. The only
  allowed send is one Send Test of the new draft to Richwreason@gmail.com.
- Draft title format: `The Weekly Reason — <Sunday date, e.g. Nov 22, 2026> — <Buzzword>`.
- Blog articles to feature come from `ARTICLES` in `assets/site.js` (published ones only).

## Issue log

Newest first. One line per issue: Sunday date · Buzzword · Market topic · Action.

| Sunday | Buzzword | Market thing | Action |
|---|---|---|---|
| 2027-01-03 | Saver's Match | Stocks end 2026 with the smallest yearly gain since 2022: S&P 500 down 2.2% for the holiday-shortened week to 7,265.61 (Thu close), up 6.1% for 2026 (Dow +3%, Nasdaq +5.4%); four straight monthly losses (AP, Reuters) | Set your 2027 retirement savings: check current contribution, get the full employer match, raise by 1 point, or set an automatic IRA transfer (2027 limits $25,500 / $7,500, IRS) |
| 2026-12-27 | Santa Claus rally | Second straight winning week in a holiday-shortened week: S&P 500 up 0.7% Thu to 7,430.93, up 1.8% for the week (Dow +1.9%, Nasdaq +1.2%); US-China trade truce extended six months; 30-year mortgage rate 7.21% (AP, Yahoo Finance, Freddie Mac) | Check your FSA before the money runs out: balance, plan deadline/grace period/carryover, submit receipts, list eligible buys |
| 2026-12-20 | Triple witching | Stocks win back the prior week's losses: S&P 500 up 1.5% Fri to 7,301.33, up 3.3% for the week; Nasdaq +5.5%, Dow +1.2%; record $7.6 trillion options expiry (AP, Bloomberg Law) | See what your funds charge you: open holdings, find each expense ratio, list them, circle the costliest, check for a lower-cost fund in your plan |
| 2026-12-13 | Dot plot | Fed raised rates a quarter point to 4%-4.25% (12-0, second hike of 2026); S&P 500 down 3.2% for the week to 7,066.17, Dow -3.5%, Nasdaq -2.5% (Fed, AP) | Check what your credit cards cost: find each APR, list balances, circle the highest, autopay if paying in full, call to ask for a lower rate |
| 2026-12-06 | Long-term unemployment | Hiring stalled: November payrolls -6,000, Sep-Oct revised down 78,000, unemployment 4.0% (BLS, Indeed Hiring Lab). Stock-market section dropped after Wix declined the first send under its terms | Find your job-loss runway: monthly must-pay bills, emergency savings, divide, write it down, automatic transfer |
| 2026-11-29 | Relief rally | Wall Street's best week in more than a year: S&P 500 up 1.6% Fri to 7,297.49, up 5.6% for the week, biggest weekly gain since April 2025 (AP) | Set a Cyber Monday spending cap: budget, subtract spent, short list, spending alert, BNPL dates in calendar |
| 2026-11-22 | Correction | AI-stock sell-off: S&P 500 and Dow close in correction; S&P 500 down 3.7% Fri to 6,910.39, down 8.6% for the week (AP, Reuters) | Five-minute calm check of retirement contributions, investment mix and emergency fund |
