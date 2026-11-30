# Operating procedures

Follow these in order when a task touches Dennis, a send, a shipment, a pitch, public copy, or a Whatnot show. Channel status and the open list are in [CHANGEOVER.md](CHANGEOVER.md).

## 1. How to update Dennis

1. Open every reply with the status of his most recent request: done or not, and what is next.
2. The moment a task or a step finishes or is blocked, message him. Start the message with **Done** or **Blocked**.
3. In that message, say what happened, include the link or the result, and say exactly what is next or what he must do.
4. Do not go silent. Do not wait for him to ask.
5. After he gives a clear approval, do the thing. Do not ask him to confirm the same yes again.
6. Before you tell him something cannot be done, check past notes, sent mail, and this folder. A lot of "blockers" were already finished.
7. Before you call an email a reply, check the thread order and the real send time. A later note can be stale about an earlier send.
8. If a browser looks signed out of Google or Facebook, switch to Dennis's other signed-in profile, or hand the task to the teammate bot that already has the session. Facebook Marketplace edits need his personal profile and then a switch back to the Page.
9. If he has to connect an account, a permission, or a browser, ask in one clear prompt: what to connect, where, and what you will do after it is connected.
10. Never put bank, account, or Social Security numbers in the message. Never put a password in chat or in git.

## 2. Approval before anything goes out

1. Do not send, post, list, or email anything until Dennis approves that exact text in chat.
2. Write the final text and attach the final files first. "Something like this" is not an approval copy.
3. HC Mail is the sender for `dennis@hcgamerlife.com`. Give HC Mail the approved text and the files. Growth does not send the mail.
4. One approval covers one send. A yes on a draft is not a yes to resend, to change the price, or to add a recipient.
5. Known holds that are not waiting on a new draft: send nothing to Tyler / Skyline Dealz. Do not finish the Faire or Newegg sign-ups. Do not list on eBay. Do not promo on Twitch (Tezlin) or the family YouTube / MCC channel. Dennis sends the Wario64 direct message himself.
6. Do not send Shopify Email 1, the old closeout rerun that said the headset was $40.

## 3. Order to IWS fulfillment email

Shopify fulfillment for these orders is Manual. Buying a label marks the order fulfilled. That does not tell IWS to ship. Dennis or HC Mail has to email the warehouse.

1. Find fulfilled or labeled Shopify orders that are not in `/workspace/hcgl-marketing/fulfillment/iws-notified.csv`. The hourly ship-check routine does this between 8 AM and 9 PM Central and only prepares a packet. It does not send.
2. Before you call an order unsent, check that log and ask HC Mail to check Sent mail for the same order number. If IWS already got the label, stop. Do not send a second email.
3. Build a folder `fulfillment/<order#>/` with the label PDF and the packing slip. Read the slip against the order. Count headsets and any extra mics or other lines. Order #21755 on November 29 went out once without the packing slip and without two mics. The corrected email went at 6:16 PM Central. Match the slip to every line before you hand it off.
4. Write the email as if it will be sent from `dennis@hcgamerlife.com`.
   - To: Robert, `robert@iwsfulfillment.com`
   - Cc: Kevin Albertson, `kevin@iwsfulfillment.com`
   - Do not use `info@`. It bounces.
5. Attach the label PDF and the packing slip. Say the order number, the carrier, and what is in the box. Do not put the customer's phone number or a copy of their address into git. The slip file itself stays on the bot box, not in this repo.
6. Hand the exact text and the files to HC Mail, and ping Dennis with Done or Blocked plus the draft. Wait for his yes.
7. After he says yes, HC Mail sends once. Log the send in `fulfillment/iws-notified.csv` with the order number, the date and time, and who was on To and Cc.
8. Whatnot giveaway orders #21753 and #21754 already went to IWS on November 27 with Whatnot prepaid USPS labels. Do not resend them.

Ship-from and returns address already published on the store: HC GamerLife Returns, c/o Intermountain Warehouse Solutions, 1800 Garrett Way #21, Pocatello, ID 83201.

The customer-email footer address already in use is HC GamerLife, 1037 NE 65th St #80853, Seattle, WA 98115, plus an unsubscribe link. Do not put the old Bellevue address back on anything.

## 4. Outreach preflight

Run this before any batch of pitches, follow-ups, or deal-site notes. The notes pack calls the check the outreach-send-preflight skill.

1. List every recipient, the channel, and the exact message you want to send.
2. Search prior sends, declines, and bounces in `/workspace/hcgl-marketing/` (especially `campaigns/`, `swaps/`, and `retail/`) and ask HC Mail what is already in Sent.
3. Drop anyone who declined, bounced, asked not to be contacted, or already received that message.
4. Apply the standing skips: Tyler / Skyline Dealz; eBay; `info@` at IWS; Twitch and the family YouTube channel; any partner whose December 1 report Dennis already skipped on November 29.
5. `submit@giveowl.com` bounced. Do not reuse it. GiveOwl was emailed once, on November 5, to `info@hendtas.com`. Do not resend unless Dennis asks.
6. Show Dennis the cleaned list and the exact copy. Wait.
7. After a clear yes, send once each, through HC Mail when it is email. Log the send the same day. Do not schedule a quiet resend.

## 5. Copy rules

Use these on the site, on marketplaces, in email, on Whatnot, and in any brief that might be pasted in public.

1. Do not claim a warranty, a guarantee, or "no questions asked." The approved words are: sold without warranty, **30-day returns**, **90-day defect replacement**. Questions go to `support@hcgamerlife.com`. On a return that is not a defect, the buyer pays return shipping. Say that when you spell out the return.
2. The cable is permanently attached, about 3 feet. The splitter extends it to about 6 feet. Never call the cable detachable. Do not copy "detachable mic" from the October notes or from `docs/agents/hcgamerlife-org/2026-11-18-copy-kit.md`.
3. Do not promise a delivery date or a ship-by date. Free shipping to the continental United States is the offer. Alaska, Hawaii, and Canada do not have a rate.
4. Do not invent reviews, quotes, or star counts. If you cite Amazon, check ASIN B07BHYZFLF again and date the check. On November 18, 2026 the copy kit recorded 4.2 out of 5 from 485 ratings. Older drafts said 4.4 from 486. Do not reuse the older number without a new check. Do not paste customer names into this repo.
5. Do not publish wholesale, case, or whole-lot prices. Do not write "$40". The public single-unit price is **$129.99** until Dennis sets the post-Black Friday price.
6. BF60 is about $52 (60% off). BF70 is about $39 each on 5 or more (70% off). Both end Monday, November 30, 2026, at 11:59 PM Central. Do not recreate the codes. After they end, take them out of listings. Do not leave a Black Friday title up.
7. Do not publish a unit count, a "only X left" line, or an internal cost. Empty spare cartons are packaging, not units. Confirm the live Shopify count before you talk about stock with Dennis, and still keep the count out of public copy.
8. Keep the website and the BF60 / BF70 codes off a Whatnot stream.
9. Internal prices stay internal, and every whole-lot deal goes to Dennis:
   - Retailer case tiers already sent (October 8, 2026): 1–4 cases $45.49 per unit, 5–19 cases $38.99, 20 or more cases $34.99, prepaid, FOB Pocatello. Suggested shelf on those sheets was $69.99–$79.99, with an optional minimum advertised price of $59.99. Those sheets also said MSRP $169.99. Shopify compare-at was cleared on November 15 when the selling price was restored to $129.99. Do not put $169.99 back up as a strike price unless Dennis says so.
   - Liquidator emails (October and November): about $140 per case of 10, FOB Pocatello.
   - Whole lot: negotiated. Floor $14 per unit. Unit cost on the October pricing sheet is $35. Dynamic Distributors offered $14 per unit or best offer on October 6, for 1,327 units, which was the count then.

Product facts that are safe in public, beside the rules above: HCG1 Pro, wired gaming headset, 53 mm drivers, 3.5 mm plug for PC and for Xbox and PlayStation through the controller headset jack, inline mute and volume, UPC 600165097022, SKU HCG1. Final stock, no restock.

## 6. Whatnot show

Seller handle: `hcgamerlife`. Fees: 8% commission plus 2.9% + $0.30. Show #1 (November 25, 2026, 3:00 PM Central) is written up in [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27). Use that file for the share link, the listing that actually ran, and the payout note. Do not copy account numbers out of it.

1. Log in only through Dennis's working session: DuckDuckGo on his Windows PC. A cloud-agent login was blocked as suspicious activity. Do not try another cloud login.
2. Change the Whatnot password. It was typed into a cloud agent's browser. Do not put the new password in chat, in git, or in the notes pack. Ask Dennis to change it, or to sit with the signed-in browser while you do.
3. Confirm the live listing before the next show. Use an auction start of **$25** and **quantity 3** unless Dennis sets another number. The November 25 show started at $45 with quantity 10, got 0 bids, and had audio lag. The October pricing sheet still says auctions may start at $69.99. That sheet is older than the show. Ask Dennis before you change the listing.
4. Keep the website and the BF60 / BF70 codes off the stream.
5. Giveaways cannot be pinned. The show write-up on PR #27 still says to pin a giveaway and then tap Draw Winner. Use this instead, once the show is live: Shop, then Giveaway, then Run Giveaway. Set a timer up to 5 minutes. One giveaway at a time. The seller pays the winner's shipping.
6. Go live from the Whatnot phone app. The web dashboard has no go-live button. Replays stay 60 days and only in the app.
7. Use the copy rules. No warranty. Cable attached. No delivery promise. No invented reviews.
8. Ship giveaway orders with the prepaid label Whatnot provides. Email that label and the packing slip to IWS with the fulfillment procedure. Orders #21753 and #21754 were already sent on November 27.
9. Buyer-paid shipping on a normal auction is the show #1 setup (preset for about 1–2 lb). Giveaway shipping is separate and is on the seller. Shopify's own unit weight is 2.0 lb. Packed weight in the notes is about 2.5–3.5 lb. Do not promise a delivery speed to cover the gap.

## 7. Routines

Two routines were live on November 30, 2026. Leave them running unless Dennis says to pause them.

1. **IWS new-order ship check.** Hourly, 8 AM to 9 PM Central, every day. It finds fulfilled or labeled Shopify orders that are not in the IWS log, prepares the label, the packing slip, and a draft under `fulfillment/<order#>/`, and pings Dennis. It never sends. You still need his yes, and you still run the duplicate check in the fulfillment procedure.
2. **HCGL reply check.** Weekdays around 10 AM and 3 PM Central. It asks HC Mail and the Whatnot inbox for replies from IWS, Whatnot hosts, retailers (Game Over, Pink Gorilla, DreamQuest, Legacy Gaming, Micro Center), CheapAssGamer staff, and liquidators. It is a read. It does not reply. Its saved search terms still say $40. Refresh those terms to the current price and the current codes before you trust a "nothing new" result.

Paused, and not to be turned back on without a yes: Retailer pitch replies, Whatnot host replies, IWS carton reply, CheapAssGamer staff reply.

Deleted on November 29: "HCGL launch task runner." Dennis retired the daily task check. Do not recreate it.

When the stock is gone, pause the live routines and close the channels. Ask Dennis before you turn the last one off.
