# David and Goliath: Finding my way into a lopsided market

[한국어](2026-11-30-david-goliath-and-market-entry.md)

November 30, 2026

## Why I thought of David and Goliath

Lucentblock and Tada made me think of David and Goliath. A Goliath can be a bigger company, a regulator that sets or applies the rules, or established businesses and unions that can organize to protect jobs. I think of people who already have a stake and a voice in the market, regardless of age.

It feels unfair to start with that kind of gap in influence. If it decides who even gets a chance to win customers, I question how fair the competition is. The teams I want to study are the ones that found another way in and eventually gained influence of their own.

## Principle 3: separate the size of a story from verified change

Some of the conditions we start with are beyond our control. Other people can create unfair conditions. I try to distinguish the two and look for another route when the obvious one is closed.

Before I start, I ask, "If this route closes, what can I try next?" After a rejection, I ask, "What actually got in the way this time?" If the evidence doesn't tell me why, I leave the question open.

## Principle 5: separate direction from means and choose the learning I need

I want to help practitioners make better return-to-play decisions. They make the call. DLY helps them find and compare the information they need. My plan is to speak directly with practitioners in the US, start with examples that use synthetic data, and offer a paid pilot if they want to try it with the tools they already use. Partners can help me keep providing that value to more teams and give those teams a reason to keep using DLY as AI tools improve.

### Why start close to the practitioner?

A big B2B deal can bring in more money, but if the first step is to persuade a buyer and negotiate a contract in English, it may take much longer for anyone to try the product. English isn't my first language, and negotiating large contracts isn't a strength of mine right now. I'd rather listen to practitioners and show them an example that fits their work. A larger purchase can come later if a team pays to try it and sees enough value.

### Where could this get stuck from a David-and-Goliath perspective?

| What could go wrong | What I'd do |
| --- | --- |
| **1. An authorization problem.** The team has no athlete record it can send to DLY, and DLY has no authority to read the source system directly. | **Team.** Choose one return-to-play review to test with the practitioner and confirm the record scope the team permits. Test within that scope if possible. If needed records cannot be used, record why and contact the next team. <br><br> **Partner, meaning the source-system vendor.** If direct integration is blocked, check with the responsible people whether the vendor agreement and team policy allow the team to send records it already uses to DLY. Do not use real records until approval is clear. If one review can be tested with permitted fields, continue. If it cannot, record why and look at another team. If the vendor agreement blocks it, look for another tool or a team with different terms. |
| **2. A budget-approval problem.** A practitioner wants to try it, but a first purchase needs approval higher in the organization and blocks a field trial. | **Repeated use.** Consider a small monthly subscription first. Ask whether the practitioner has a specific job for calling the DLY API again in the next return-to-play review. <br><br> **Budget approval.** Ask which budget and approver covered the team's most recently adopted data tool. Check whether the practitioner can spend the subscription fee directly or decide with a nearby approver through the same path. |
| The tools a team already uses, or AI built into them, cover the work. | Ask the practitioner to walk me through a review. If they're still comparing records by hand, test that step. If the existing tools cover it, drop the feature. |
| Losing the first partner cuts off access to teams I met through them. | Show a synthetic example to a practitioner I can contact directly. See whether it helps with a review without the first partner's data or integration. |

For reference, on November 30, 2026, Terra Quick Start listed monthly billing from $499, including a basic usage allowance. [Terra pricing](https://tryterra.co/pricing)

### Reference: two ways to connect team records to DLY

I'd agree with the practitioner on the inputs and response for one review, then ask the person who approves data use which fields the team can send to DLY. Based on what is allowed, I would consider the following two routes.

- **The team's tool calls DLY.** It reads records through its existing setup and sends only approved fields to DLY. The team keeps the credentials for the source system.
- **DLY reads the source directly.** DLY uses the vendor's API within the scope the team has approved. The credentials are for the source system. The public DLY examples use fictional athlete records and can be tried without a key. [DLY API examples](https://docs.dly.bd360.co/)

| Vendor | Access requirements in its documentation |
| --- | --- |
| Catapult | OpenField accounts with token management enabled can set a scope and expiry for each integration. The Vector Core API requires a Pro Video license or membership in an organization that has Vector Pro. [OpenField tokens](https://support.catapultsports.com/hc/en-us/articles/360002186896-API-Tokens) · [Vector Core requirements](https://core.catapultsports.com/hc/en-us/articles/9038783446799-API-Tokens) |
| PlayerData | A signed-in user can access clubs where they're on staff. If DLY needs to read records without a user signing in, PlayerData must grant a service account access to the organization. [PlayerData authentication](https://playerdata.github.io/playerdatapy/auth/) |
| VALD | A third party applying on a team's behalf needs approval from a team representative and an API license agreement. VALD issues credentials after approval. [VALD API guide](https://support.vald.com/hc/en-au/articles/23415335574553-How-to-integrate-with-VALD-APIs) |

These were the documented access requirements I checked on November 30, 2026. I haven't confirmed any case in which these vendors refused an integration request from DLY.

## What I want to look at next

I want to understand what teams kept doing before they got big, and what they changed after a rejection so they could keep doing business. Next I'd like to compare Lucentblock and Toss Bank. I'd start by looking at what routes each had to try again, given the rules each was working under.
