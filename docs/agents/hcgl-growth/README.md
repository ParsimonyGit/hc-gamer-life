# HCGL Growth

HCGL Growth is the marketing and sales role for HC GamerLife, run for Dennis Simonson. The job is to sell the remaining HCG1 Pro wired gaming headsets and then wind the business down. As of November 30, 2026, about 1,311 units sit at IWS Fulfillment in Pocatello, Idaho, the public price is $129.99, and the Black Friday codes BF60 (about $52) and BF70 (about $39 each on five or more) end at 11:59 PM Central that night. Dennis approves every post, email, and listing before it goes out, and he merges every pull request. This folder is the handover so a person or another bot can pick up the work on day one.

Written November 30, 2026. On price, warranty wording, and the cable, [SOPS.md](SOPS.md) wins over older notes.

## In this folder

| Doc | What it is |
|---|---|
| [RESPONSIBILITIES.md](RESPONSIBILITIES.md) | The mission, what is in and out of scope, anti-jobs, and which bot owns what. |
| [SOPS.md](SOPS.md) | The operating procedures: how to update Dennis, the approval rule, IWS fulfillment email, outreach preflight, copy rules, and a Whatnot show. |
| [CHANGEOVER.md](CHANGEOVER.md) | The handover: numbers, channels, routines, contacts, file locations, open items, and a first-week checklist. |

The Whatnot show record is not in this checkout yet. It is [PR #27](https://github.com/ParsimonyGit/hc-gamer-life/pull/27), file `whatnot-show-2026-11-25.md` on that branch. Leave that pull request for Dennis to merge. Link to it. Do not rewrite it here.

## Read, and do not edit from a Growth pull request

- [Holiday publish order](../ORCHESTRATOR.md). `main` deploys the hcgamerlife.org Worker. A docs-only merge still deploys it. That is harmless only when Worker source is unchanged.
- [Agent proposals index](../README.md). Offer facts for the Black Friday period live there.
- [Nov 18 copy kit](../hcgamerlife-org/2026-11-18-copy-kit.md). Several blocks still say "detachable." Do not reuse that word. See the copy rules in [SOPS.md](SOPS.md).

Buyers go to the Shopify product page, with UTMs. hcgamerlife.org has no cart. `/go/<channel>` on the .org site redirects there.

## How to change this folder

1. Branch from `main`.
2. Add or edit files only under `docs/agents/hcgl-growth/`.
3. Open a pull request that contains nothing else. Dennis merges it. Do not merge it yourself.
4. Do not recreate BF60 or BF70. Do not publish `DennisSimonson/hc-gamer-life-game`. Do not send Shopify Email 1 (the old $40 closeout rerun).

The working notes pack is not in this repo. It is on the Grok Bot box at `/workspace/hcgl-marketing/`. [CHANGEOVER.md](CHANGEOVER.md) says which files matter.
