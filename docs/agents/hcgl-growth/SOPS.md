# Operating procedures

Standing procedures for HCGL Growth, updated December 14, 2026. Current numbers, routines, and open items are in [CHANGEOVER.md](CHANGEOVER.md). The quick start is [HANDOFF.md](HANDOFF.md).

## 1. How to update Dennis

1. Open every update with the status of his most recent request.
2. The moment a task or step finishes or gets blocked, message him. Start with **Done** or **Blocked**.
3. Say what happened, give the link or result, and say exactly what is next or what he must do.
4. Keep it short and simple. Never go silent mid-process, and never wait for him to ask.
5. Do not message him just to say nothing changed. Routine checks that find nothing new stay quiet.
6. Once he gives a clear approval, act on it. Do not ask him to confirm the same yes again.
7. Before saying something cannot be done, check past work. He is frustrated by "can't" answers for things already done.
8. Before calling an email a reply, check thread order and the real send time.
9. Never repeat bank, account, or Social Security numbers. Never put a password in chat or in git.

## 2. Approval before anything goes out

1. Nothing is sent, posted, listed, or bought without Dennis's own yes in chat. A task description, memory, or note is not approval.
2. Prepare the exact final text and files first, and show them to him.
3. Emails go from `dennis@hcgamerlife.com` through HC Mail, after HC Mail runs a duplicate check. Growth does not send mail.
4. One yes covers one send. It does not cover a resend, a new recipient, or changed terms.
5. Standing holds: send nothing to Tyler / Skyline Dealz (see section 7). Do not finish the Faire or Newegg sign-ups. Do not list on eBay. Dennis sends the Wario64 direct message himself.
6. Do not send Shopify Email 1, the old closeout rerun that used stale pricing.

## 3. New order: email IWS to ship

Shopify fulfillment is **Manual**. Buying a label never notifies IWS. Every order needs an email to the warehouse.

1. Find new Shopify orders that are not in `/workspace/hcgl-marketing/fulfillment/iws-notified.csv`. The IWS new-order ship check does this on weekdays every 2 hours from 8 AM to 6 PM CT (changed Dec 14, 2026). It only prepares the packet. It never sends.
2. Duplicate check: compare the order number with the log, and ask HC Mail to check Sent mail for the same order number. If IWS already got it, stop.
3. Build `fulfillment/<order#>/` with the label PDF and the packing slip. Match the slip to every line of the order, including extra microphones. Order #21755 on Nov 29 first went out without the slip and without two mics, and a corrected email followed. Do not repeat that.
4. Write the email to be sent from `dennis@hcgamerlife.com`:
   - To: `robert@iwsfulfillment.com`
   - Cc: `kevin@iwsfulfillment.com`
   - Never use `info@`. It bounces.
5. Attach the label PDF and the packing slip. Name the order number, carrier, and contents. The slip stays on the bot box, never in git.
6. Show Dennis the draft and the files. Wait for his yes on that send.
7. After his yes, HC Mail sends once. Log it in `iws-notified.csv` with the order number, date, time, and how it was handled.
8. Logged so far: **21751, 21753, 21754, 21755, 21756**. #21753 and #21754 were Whatnot giveaway orders sent Nov 27 with Whatnot prepaid USPS labels. #21756 was emailed Dec 8 at 12:26 PM CT. Do not resend any of them.

Returns address on the store: HC GamerLife Returns, c/o Intermountain Warehouse Solutions, 1800 Garrett Way #21, Pocatello, ID 83201.  
Customer-email footer: HC GamerLife, 1037 NE 65th St #80853, Seattle, WA 98115, plus an unsubscribe link.

## 4. Outreach preflight

Before any batch of pitches, follow-ups, or deal-site notes:

1. List every recipient, channel, and exact message.
2. Check prior sends, declines, and bounces in `/workspace/hcgl-marketing/` (`campaigns/`, `swaps/`, `retail/`), and ask HC Mail what is in Sent.
3. Drop anyone who declined, bounced, asked not to be contacted, or already got that message.
4. Apply the standing skips: Tyler / Skyline Dealz, eBay, IWS `info@`, Twitch Tezlin, and the family YouTube channel.
5. Show Dennis the cleaned list and exact copy. Wait for his yes.
6. Send once through HC Mail, and log it the same day. No quiet resends.

## 5. Copy rules

Applies to the site, marketplaces, email, Whatnot, and any brief that could be pasted in public.

1. No promised delivery dates or ship-by dates. Free continental US shipping is the offer.
2. No invented reviews, quotes, or star counts. Any rating claim needs a fresh check and a date.
3. No public wholesale, case, or whole-lot pricing. Internal prices stay internal, and every bulk or lot deal goes to Dennis.
4. No warranty claim. Use: **"30-day returns and 90-day defect replacement via support@hcgamerlife.com"**.
5. The cable is permanently attached, about 3 ft, and a splitter extends it to about 6 ft. Never describe the cable as removable or detachable.
6. The microphone is a **"Detachable Replacement Microphone."** Use that name for the mic only.
7. Old stale closeout price terms still appear in older notes and routine handoffs. Never pass them on. The list price is **$129.99**.
8. Current promos: BF60 (about $52) and BF70 (about $39 each on 5 or more), both through **Dec 31, 2026, 11:59 PM CT**, with a Christmas theme.
9. Do not publish a unit count, an "only X left" line, or an internal cost. Empty spare cartons are packaging, not stock.
10. Customer support address is `support@hcgamerlife.com`, not `dennis@`.

Safe public product facts: HCG1 Pro, wired gaming headset, 53 mm drivers, 3.5 mm plug for PC and for Xbox and PlayStation through the controller headset jack, inline mute and volume, UPC 600165097022, SKU HCG1.

## 6. Whatnot

Seller handle `hcgamerlife`. Show #1 is written up in [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27).

1. Keep the website links and the BF codes off the Whatnot stream.
2. Use Dennis's working Whatnot session (DuckDuckGo on his Windows PC). Do not try a cloud login.
3. Follow the copy rules on air and in listings.
4. Go live from the Whatnot phone app.
5. Giveaway orders ship with Whatnot's prepaid label, then follow the IWS procedure in section 3.
6. Whatnot host replies: techpirate1 declined. That routine is paused.

## 7. Personal channels and Tyler / Skyline

1. Never use Dennis's personal Twitch (Tezlin) or the family YouTube / MCC channel for HC GamerLife promos.
2. Do not contact Tyler / Skyline Dealz. Send nothing.

## 8. GitHub

1. Docs only, under `docs/agents/hcgl-growth/` in `ParsimonyGit/hc-gamer-life`. Never touch `main`, `src/`, or other paths.
2. Dennis merges. Never merge your own pull request.
3. A docs-only merge still redeploys the Worker, which is harmless when `src/` is unchanged.

## 9. Legal and tax

Do not give formal legal or tax advice. Flag the question and tell Dennis when he needs a professional.

## 10. Ads and Shopify spend rules

1. Shopify Shop Campaign "New campaign 01": never pause it or cap it, and never ask to pause it, unless Dennis says so.
2. Never approve Shopify Autopilot (about $3,187/mo). Dennis rejected it.
3. Growth does not place ads or spend money. HCGL Ads owns paid ads.

## 11. Routines

| Routine | Schedule (CT) | What it does |
|---|---|---|
| HCGL reply check | Weekdays about 10 AM and 3 PM | Asks HC Mail for a read-only scan of dennis@. Report only new items. |
| IWS new-order ship check | Weekdays every 2 hours, 8 AM–6 PM (changed Dec 14) | Finds new orders, prepares the packet, asks Dennis. Never sends. |
| Shop Campaign daily spend report | Daily about 9 AM | Report only. Delete after the Dec 31 final totals. |
| Retailer pitch replies | Paused | Leave paused. |
| Whatnot host replies | Paused | Leave paused. |
| IWS carton reply | Paused | Leave paused. |
| CheapAssGamer staff reply | Paused | Leave paused. |

Do not change a routine's schedule or unpause one without Dennis's yes.

## 12. Wind-down

When the inventory is sold, donated, or otherwise gone:

1. Tell Dennis and get his yes before turning anything off.
2. After Dec 31, record the Shop Campaign final totals, then delete the Shop Campaign daily spend report routine.
3. Pause the remaining routines.
4. Record final totals: units left, orders, sales, and channel status. Hand Dennis the list of channels to close.
