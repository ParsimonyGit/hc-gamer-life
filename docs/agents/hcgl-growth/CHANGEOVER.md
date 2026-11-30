# Handover

**Date of this picture:** November 30, 2026.  
**Role:** HCGL Growth, marketing and sales for HC GamerLife.  
**Owner:** Dennis Simonson. He approves sends and merges pull requests.  
**Successor:** a person or another bot. Read [README.md](README.md), [RESPONSIBILITIES.md](RESPONSIBILITIES.md), and [SOPS.md](SOPS.md) before you touch a channel.

Do not put secrets, passwords, bank or account numbers, Social Security numbers, or customer names, addresses, or phone numbers in git or in chat. Vendor mailboxes below are the ones you are meant to use.

## Current state

| Item | As of November 30, 2026 |
|---|---|
| Product | HCG1 Pro wired gaming headset. UPC 600165097022. SKU HCG1. Case pack of 10. |
| Stock | About 1,311 units at IWS Fulfillment, Pocatello, Idaho. Confirm the live Shopify number before you use it. Do not publish a count. |
| Public price | $129.99. Free shipping to the continental United States. |
| Black Friday | BF60 about $52. BF70 about $39 each on 5 or more. Both end November 30, 2026, at 11:59 PM Central. Do not recreate them. |
| Store | Shopify at `hcgamerlife.com`. Product path `/products/gaming-headset-xbox-one-ps4-pc-mobile-compatible`. |
| Redirects | `hcgamerlife.org` is a Cloudflare Worker. `/go/<channel>` returns 302 to the Shopify product page with UTM tags. Campaign tag for this sale: `utm_campaign=gob-bf-2026`. The .org site has no cart. |
| Checkout | Shopify. The old Stripe $40 path is cancelled. |
| Fulfillment | Manual in Shopify. A label marks the order fulfilled and does **not** notify IWS. Procedure: [SOPS.md](SOPS.md). |
| 2026 sales through November 27 | Net merchandise $1,429.93. Total sales $1,582.44. 15 orders. 45 units. Expenses are only partly estimated. See `finance/2026-sales-vs-expenses.md` on the bot box. |
| Shipping weight | Shopify unit weight 2.0 lb. Packed weight in the notes is about 2.5–3.5 lb. No one has measured a single-unit box. The estimate is about 9.5 × 8.5 × 4.5 in. |
| Master carton | 26.5 × 18.5 × 11 in, 28.5 lb, 10 units. |
| IWS pick fee | Kevin confirmed on November 16: $4.55 all-in per single-headset order, not including the label. Each added unit on a multi-unit order is $3.00 (a 5-unit order was about $16.55 plus the label). |
| Business end | When the inventory is sold, donated, or otherwise gone. Then pause the routines and close the channels. |

Older notes that still say the headset is $40, that it has a 2-year warranty, or that the cable is detachable are wrong. The copy rules in [SOPS.md](SOPS.md) are the ones to ship.

## Channels

| Channel | Status on November 30, 2026 | Next step |
|---|---|---|
| Shopify store | Live. Black Friday copy is up. Codes end tonight. | After 11:59 PM Central, Dennis decides the post-BF price. Then update copy that still shouts BF60/BF70. |
| hcgamerlife.org `/go/` | Live. Sends buyers to Shopify. | Do not edit the Worker from a Growth pull request. |
| Facebook Marketplace | Live. Listing `29174986132185821` is $52 with a Black Friday title. The box browser acts as the Page "HCGamerLife.com". Editing it means switching to Dennis's personal profile and back. | Update price and title after the codes end, with his yes. |
| Craigslist | Live. | Same price update. |
| Google Merchant Center free listings | On. Notes mention a $12 flat-shipping config from the original setup. The live offer is free continental US shipping, and a BF60 free-listing promotion was approved in November. | Confirm shipping and the promotion match the post-BF offer before the next edit. Do not resubmit the Misrepresentation review requested November 17 (max 3). |
| Shopify Shop channel | Published. | Leave it. |
| Whatnot `hcgamerlife` | Seller approved. Show #1 ran November 25: 0 bids at a $45 start, audio lag. Recommended next settings: $25 start, quantity 3. Not confirmed applied. | [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27) and the Whatnot procedure in [SOPS.md](SOPS.md). Change the password. |
| OfferUp | Brief done. App only. The website is blocked. | Do not keep retrying the website. |
| Mercari | Brief only. | Do not list unless Dennis asks. |
| eBay | Brief exists. Skipped. Another customer sells there. | Leave it skipped. |
| Deal-site tips | Ben's Bargains form, October 31. Sent: 9to5Toys, The Inventory, TechBargains, The Verge, Meh. | Do not resend those. |
| Woot | Skipped. No Amazon vendor account. | Leave it. |
| Slickdeals | Paid placement. No decision. | Wait for Dennis. Do not buy it. |
| Reddit | Modmail to r/GameDeals and r/buildapcsales on October 31. | Do not post as the merchant until a mod says yes, and rewrite any draft that says detachable or $40. |
| CheapAssGamer | Staff contacted October 31. Reply routine is paused. | Do not unpause the routine, and do not send a new note, without a yes. |
| Wario64 on X | Direct message is prepped in the notes pack. | Dennis sends it himself. |
| Discord | Lord of Savings direct message was part of the October 31 push. | Check the notes before sending anything new. |
| Facebook groups | A deals-group ask went out. On November 17 a Buda/Kyle post was published once. Gamer/Geek Moms was pending an announcements post. | Do not repost. |
| Liquidators | About 10 email batches, October and November, at about $140 per case of 10, FOB Pocatello. Dynamic Distributors offered 1,327 units at $14 per unit or best offer on October 6, and sent replies plus carton photos on October 31. One intro reply was sent once on November 16. Do not resend it. | Dennis decides liquidator versus donation by December 10. |
| Retailers | Pitched: Game Over, Pink Gorilla, DreamQuest, Legacy Gaming, Micro Center. Reply routine is paused. | Use the terms already sent if one of them replies. Do not invent a new wholesale price. |
| Faire and Newegg | Vendor applications started and stopped at sign-up. | Do not finish sign-up without a yes. |
| Gleam | Four-prize campaign, live November 5, closed with one entrant and no eligible winners. | Winner emails and the non-winner last call are moot. Do not draw winners. |
| Giveaway directories | GiveawayListing form submitted November 5, not found live on later checks. GiveOwl emailed once. | Do not resubmit without a yes. |
| Swaps | The Yetee pitch went November 5. Follow-ups went November 6 (and a second wave November 10). December 1 partner reports were skipped by Dennis on November 29. | Do not send those reports. |
| DojoMojo | Free account approved November 17. Setup not done. | Ask Dennis before you create anything inside it. |
| Email nurture | E2, E3, and E4 were built in HighLevel / ERP. Optional December 11 E4 still needs a rewrite to current pricing. A HighLevel quiz email was drafted. | Do not send E4 until it is rewritten and approved. |
| Shopify Email 1 | Old $40 closeout rerun. | Do not send. |
| Shopify Email 3 | Assigned to Growth on November 18. Paste lives on [PR #21](https://github.com/ParsimonyGit/hc-gamer-life/pull/21) and in the org copy kit. The offer in it dies with the codes tonight, and other blocks in that kit say "detachable." The November 30 handover does not list this send as still open. | Do not send it unless Dennis says so. Fix the cable line first. |
| Twitch and family YouTube | Not used for HC GamerLife promos. | Do not draft scripts for them. |

Catalog note from November 16: nine dropship accessories were set to draft. Active products were the HCG1 Pro and a replacement mic. Do not reactivate the accessories without Dennis.

Site note: a closing-sale theme and homepage meta went out November 7 with no warranty claim. Org pull requests #13 and #15 are merged. Later, the orchestrator recorded the Trust+Hero theme as the live Shopify theme. Do not publish a second live theme.

## Routines

| Routine | State | What it does |
|---|---|---|
| IWS new-order ship check | Live. Hourly, 8 AM–9 PM Central, daily. | Prepares label, packing slip, and draft. Pings Dennis. Never sends. |
| HCGL reply check | Live. Weekdays about 10 AM and 3 PM Central. | Reads for replies. Saved terms still say $40. Refresh them. |
| Retailer pitch replies | Paused. | Leave paused. |
| Whatnot host replies | Paused. | Leave paused. |
| IWS carton reply | Paused. | Leave paused. The spare-carton count is still unanswered. |
| CheapAssGamer staff reply | Paused. | Leave paused. |
| HCGL launch task runner | Deleted November 29. | Dennis retired the daily task check. Do not recreate it. |

## Contacts by role

| Role | Who | How to reach them |
|---|---|---|
| Owner and approver | Dennis Simonson | His chat with this bot. He merges GitHub pull requests. Whatnot session: DuckDuckGo on his Windows PC. |
| Sending mailbox | HC Mail | Sends only from `dennis@hcgamerlife.com`, and only after his yes. |
| Customer support on listings | The brand | `support@hcgamerlife.com` |
| Warehouse, primary | Robert, IWS Fulfillment | `robert@iwsfulfillment.com` on To. |
| Warehouse, copy | Kevin Albertson, IWS Fulfillment | `kevin@iwsfulfillment.com` on Cc. |
| Warehouse, do not use | IWS info mailbox | Bounces. |
| Retailers already pitched | Game Over, Pink Gorilla, DreamQuest, Legacy Gaming, Micro Center | Reply only inside the existing thread, and only after a yes. |
| Liquidators | The October–November batches, including Dynamic Distributors | Do not resend. The November 16 intro reply was sent once. |
| Do not contact | Tyler / Skyline Dealz | Send nothing. |
| Paid ads | HCGL Ads | Not this role. |
| SEO | SEO Doc | Not this role. |
| Routing | Chief of Staff | Not this role. |
| Storefront | hcgamerlife.org agent | Worker and org docs. Not this folder. |

Mailing address already printed on customer email: HC GamerLife, 1037 NE 65th St #80853, Seattle, WA 98115. Returns: HC GamerLife Returns, c/o Intermountain Warehouse Solutions, 1800 Garrett Way #21, Pocatello, ID 83201.

## Where the files live

**This repo, `ParsimonyGit/hc-gamer-life`**

- `docs/agents/hcgl-growth/` is the only path a Growth pull request may change. Dennis merges.
- [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27) adds `whatnot-show-2026-11-25.md` when he merges it. Leave the file alone if it is already there. Link to it from the show procedure.
- `docs/agents/ORCHESTRATOR.md` is the publish order. Read it. Do not edit it from here.
- `docs/agents/hcgamerlife-org/2026-11-18-copy-kit.md` is the Black Friday paste kit. Cable wording in it is stale.

A docs-only merge still deploys the Worker. Keep `src/` out of the diff.

**Grok Bot box, not in git:** `/workspace/hcgl-marketing/` (about 79 MB).

Start with these:

| Path | Why it matters |
|---|---|
| `fulfillment/iws-notified.csv` | Duplicate check before any IWS email. |
| `fulfillment/<order#>/` | Label, packing slip, and draft for one order. |
| `finance/2026-sales-vs-expenses.md` | 2026 sales versus expenses. Gaps listed below. |
| `PRICING.md` | October 8–12 price sheet. Stale on the Whatnot start price, the warranty, and anything that disagrees with [SOPS.md](SOPS.md). Still the record of retailer tiers and the $14 lot floor. |
| `README.md` | October 1 pack index. The product one-liner (detachable mic, 2-year guarantee) is stale. |
| `post-launch-tasks.md` | November task log. Many rows are done, moot, or skipped. Do not restart the list. |
| `agents.md` | How a shopping agent can buy from the Shopify store. Not this role's job description. |
| `listings/whatnot-2026-11-25.md` and `whatnot/first-broadcast-prep-2026-11-25.md` | Show prep on the box. The repo copy is PR #27. |
| `retail/reply-answer-bank.md` | Answers if a retailer writes back. Check them against the copy rules before you send. |
| `campaigns/gob-sale-2026/` | October 31 outreach, including the Wario64 draft Dennis sends himself. |
| `operations/iws-cost-facts-2026-11-16.md` | The $4.55 / $3.00 pick fees. |

`notes-pack-index.txt` in the handover sources is only a file list of that box. It is not a procedure.

## Open items, in order

1. **Tonight, November 30, 2026, 11:59 PM Central.** BF60 and BF70 end. Decide the post-Black Friday price with Dennis, then update Facebook Marketplace, Craigslist, Google Merchant Center, and Whatnot. Do not leave the Black Friday title on the $52 Marketplace listing.
2. **By December 10.** Liquidator versus donation for the remaining ~1,300 units. Whole-lot floor is $14 per unit. Dennis approves any deal. Do not email a new batch while he is deciding.
3. **December 11–17.** Holiday shipping-cutoff copy. The plan on file: nationwide December 14, Midwest and East December 15, South December 16, Mountain and West December 17. Update the copy as each date passes. Do not promise a delivery date while you do it. The optional December 11 E4 email gets a rewrite to current pricing first, then his yes, then one send.
4. **IWS, no fixed send date.** An IWS heads-up draft is still unsent. The Los Angeles 25-unit quote and the spare-carton versus product-carton count are still outstanding. Spare cartons are empty packaging. Do not count them as stock.
5. **PR #27.** Whatnot show doc. Waiting on Dennis to merge. Do not merge it yourself.
6. **Whatnot listing and password.** Confirm whether the $25 start and quantity 3 were applied. Change the password that was typed into a cloud agent's browser. Use his DuckDuckGo session. Do not store the password.
7. **Decisions sitting with Dennis.** Slickdeals paid placement. DojoMojo setup (approved November 17, not done). The Wario64 direct message (he sends it).
8. **Reply-check routine.** Refresh the saved terms off $40 to the current price. Do not turn the routine into a sender.
9. **Finance gaps.** IWS invoices, Shopify plan and app charges, Whatnot sales and fees, and domain costs. The sales figures through November 27 are not a full profit number.
10. **Wind-down.** When stock is gone, pause both live routines and close the channels. Say so to Dennis before you do it.

December 1 partner reports: skipped by Dennis on November 29. They are not an open task.

## First week

Do these in this order. Stop and ask when a step needs a yes. The approval rule still applies to every send.

1. Read this folder and [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27). Skim the orchestrator so you do not publish the Worker by accident. Do not merge anything.
2. On the morning of December 1, tell Dennis the codes have ended and ask for the post-Black Friday price in the same message. List the four places that still show Black Friday or $52: Facebook Marketplace listing `29174986132185821`, Craigslist, Google Merchant Center, and Whatnot. Change them only after he picks the price and approves the words.
3. Open `fulfillment/iws-notified.csv` and compare it with Shopify orders that are fulfilled or have a label. Prepare any missing packet. Do not email IWS until he says yes. Confirm #21753, #21754, and #21755 are already logged.
4. Refresh the HCGL reply-check terms so they are not searching for $40. Run one read-only pass and report who replied: IWS, Whatnot, the five retailers, CheapAssGamer, liquidators.
5. Open Whatnot only in his DuckDuckGo window. Check the listing start and quantity. Ask him to change the password. Do not type it into a cloud browser.
6. Leave a short note on the December 10 decision: units left, the $14 floor, the Dynamic Distributors offer, and that donation is the other option. Do not contact liquidators until he chooses.
7. Draft, and do not send, the December 11 E4 rewrite and the December 11–17 cutoff lines. Use 30-day returns, 90-day defect replacement, and the attached cable. No warranty, no delivery promise, no wholesale price, no unit count.
8. Ask him, in one message, for the three sitting decisions: Slickdeals, DojoMojo setup, and whether he still wants to send the Wario64 message himself.
9. Ask HC Mail whether the IWS heads-up, the Los Angeles 25-unit quote, and the spare-carton count are still unanswered. Draft the chase. Wait for a yes.
10. Start the finance gaps as a list with blanks, not guesses: IWS invoices, Shopify plan and app charges, Whatnot fees, domains. Point at `finance/2026-sales-vs-expenses.md`.
11. Through the week, message him Done or Blocked as soon as each step finishes. If stock hits zero, pause the routines only after he agrees, and close the channels the same way.

## Privacy

Allowed in working notes and in mail to the warehouse: order numbers, `dennis@hcgamerlife.com`, `support@hcgamerlife.com`, `robert@iwsfulfillment.com`, `kevin@iwsfulfillment.com`.

Not allowed in this repo or in a chat log: passwords, API tokens, bank or account numbers, Social Security numbers, and any customer's name, street address, or phone number. The packing slip stays on the bot box.
