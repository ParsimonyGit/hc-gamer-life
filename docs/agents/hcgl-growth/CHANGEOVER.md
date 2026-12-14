# Change-over

**Date of this picture:** December 14, 2026.  
**Role:** HCGL Growth, marketing and sales for HC GamerLife.  
**Owner:** Dennis Simonson. He approves sends and merges pull requests.  
**Successor:** a person or another bot. Start with [HANDOFF.md](HANDOFF.md).

Do not put passwords, bank or account numbers, Social Security numbers, or customer names, addresses, or phone numbers in git or in chat.

## Current state

| Item | As of December 14, 2026 |
|---|---|
| Business | Liquidating remaining inventory, then closing. |
| Product | HCG1 Pro Gaming Headset. UPC 600165097022. SKU HCG1. |
| Stock | About 1,311 units at IWS Fulfillment, Pocatello, Idaho. Confirm the live Shopify count before relying on it. Never publish a count. |
| Price | List $129.99. Free continental US shipping. |
| Promos | BF60 about $52. BF70 about $39 each on 5 or more. Both through Dec 31, 2026, 11:59 PM CT, Christmas theme. |
| Google Merchant Center | Account 130383627. Promo "60% off HCG1 Pro Gaming Headset", ID HCG1-PRO-BF60-2026, code BF60. Approved and live Nov 16 to Dec 31, 2026, 11:00 PM. |
| Store | Shopify at hcgamerlife.com, store handle hc-gamerlife. |
| Fulfillment | Manual in Shopify. Buying a label never notifies IWS. See [SOPS.md](SOPS.md) section 3. |
| Last order | #21756, placed Dec 8, 2:54 AM CT. Shipped FedEx, in transit. Emailed to IWS Dec 8. No new orders since. |
| IWS log | `fulfillment/iws-notified.csv` lists 21751, 21753, 21754, 21755, 21756. |

## Ad campaigns

| Campaign | Settings | Status Dec 14 | Rule |
|---|---|---|---|
| Shopify Shop Campaign "New campaign 01" | $52/day, Dec 3–31, US only, channels "Shop · Other platforms" | Active, $0.00 spend, 0 orders. Banner says Product Network retired Nov 23, 2026, which may explain why it is not serving. | Never pause or cap it unless Dennis says so. |
| Shopify Autopilot | About $3,187/mo | Rejected by Dennis | Never approve it. |

## Routines

| Routine | State | Schedule (CT) | What it does |
|---|---|---|---|
| HCGL reply check | Live | Weekdays about 10 AM and 3 PM | Asks the HC Mail bot for a read-only scan of dennis@hcgamerlife.com. Reports only new items. |
| IWS new-order ship check | Live | Weekdays every 2 hours, 8 AM–6 PM | Changed Dec 14 from hourly every day. Finds new orders and prepares the IWS packet. Never sends. |
| Shop Campaign daily spend report | Live | Daily about 9 AM | Report only. Delete after the Dec 31 final totals. |
| Retailer pitch replies | Paused | | Leave paused. |
| Whatnot host replies | Paused | | Leave paused. |
| IWS carton reply | Paused | | Leave paused. |
| CheapAssGamer staff reply | Paused | | Leave paused. |

## Open items

These are watched by HC Mail. None had a reply as of December 14, 2026.

1. IWS Los Angeles 25-unit shipping quote.
2. IWS SPARE PACKAGE versus headset carton count. Spare cartons are packaging, not stock.
3. Whatnot host replies. techpirate1 declined.
4. Retailer pitches to Game Over, Pink Gorilla, DreamQuest, and Legacy Gaming, and Micro Center. If one replies, use the terms already sent. Never publish wholesale pricing.
5. CheapAssGamer staff reply and posting rights. Do not post the deal until posting rights are granted.
6. Liquidator replies and replies to the Dec 4 bulk offer. Dennis decides any deal.
7. Shop Campaign not serving ($0 spend). On Dec 14 Growth offered to dig in. Waiting on Dennis.
8. Pull requests waiting on Dennis: [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27) (Whatnot show #1) and [PR #29](https://github.com/ParsimonyGit/hc-gamer-life/pull/29) (this folder).

Earlier items judged not worth acting on, and left alone: the Faire "Maple House" message and the Dec 9 Spam wholesale inquiry.

## Channels, carried from November 30

| Channel | Status | Next step |
|---|---|---|
| Shopify store | Live, Christmas-themed BF60/BF70 through Dec 31. | After Dec 31, ask Dennis what happens to the codes. |
| hcgamerlife.org `/go/` links | Redirect to the Shopify product page. | Do not edit the Worker from a Growth pull request. |
| Google Merchant Center | BF60 promo live through Dec 31. | Do not resubmit the Misrepresentation review. |
| Whatnot `hcgamerlife` | Show #1 ran Nov 25. | Keep website links and BF codes off the stream. |
| eBay | Skipped. | Leave it. |
| Deal sites | Several tips sent in October. | Do not resend. |
| Faire and Newegg | Sign-ups stopped. | Do not finish without a yes. |
| Twitch Tezlin and family YouTube | Not used for HC GamerLife promos. | Never use them. |

## Bots and contacts

| Role | Who | How to reach them |
|---|---|---|
| Owner and approver | Dennis Simonson | His chat. He merges pull requests. |
| Marketing and sales | HCGL Growth | This role. |
| Inbox and sending | HC Mail | dennis@hcgamerlife.com, sends only after his yes. |
| Paid ads | HCGL Ads | Not this role. |
| SEO | SEO Doc | Not this role. |
| Customer support | The brand | support@hcgamerlife.com |
| Warehouse, primary | Robert, IWS Fulfillment | robert@iwsfulfillment.com on To. |
| Warehouse, copy | Kevin Albertson, IWS Fulfillment | kevin@iwsfulfillment.com on Cc. |
| Warehouse, do not use | IWS info mailbox | Bounces. |
| Do not contact | Tyler / Skyline Dealz | Send nothing. |

## Where the files live

**This repo, `ParsimonyGit/hc-gamer-life`:** only `docs/agents/hcgl-growth/` may change in a Growth pull request. A docs-only merge still redeploys the Worker. Keep `src/` out of the diff.

**Grok Bot box, not in git:** `/workspace/hcgl-marketing/`.

| Path | Why it matters |
|---|---|
| `fulfillment/iws-notified.csv` | Duplicate check before any IWS email. |
| `fulfillment/<order#>/` | Label, packing slip, and draft for one order. |
| `finance/2026-sales-vs-expenses.md` | 2026 sales versus expenses. |
| `PRICING.md` | October price sheet. Internal only, and stale where it disagrees with [SOPS.md](SOPS.md). |
| `retail/reply-answer-bank.md` | Answers if a retailer writes back. Check against the copy rules. |
| `operations/iws-cost-facts-2026-11-16.md` | IWS pick fees. |

## After December 31

1. BF60, BF70, the Merchant Center promo, and the Shop Campaign end Dec 31, 2026.
2. Take the Shop Campaign final totals, then delete the daily spend report routine.
3. When inventory is gone, follow the wind-down steps in [SOPS.md](SOPS.md) section 12.
