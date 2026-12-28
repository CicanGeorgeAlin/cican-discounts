# CICAN Discounts — partner onboarding and offer verification workflow

**Owner:** CICAN GEORGE ALIN  
**Scope:** International affiliate networks, direct advertisers and merchant partnerships.

This workflow separates five things that must never be treated as interchangeable:

1. **Network account** — CICAN has an account with an affiliate network.
2. **Advertiser relationship** — the advertiser has accepted CICAN into its programme.
3. **Placement permission** — the advertiser/network permits the specific CICAN website, social channel, email or voucher placement.
4. **Market eligibility** — the advertiser confirms the publisher and the specific promotion may target the named customer market.
5. **Customer offer** — a real, current promotion is usable by eligible customers under documented conditions.

A joined programme does not automatically provide a discount, code, tracking URL, or permission for every promotional channel.

## Stage A — record the programme

Create one private working record per advertiser using `partner-onboarding-template.json`.

Record:
- Advertiser, network and programme identifier (private identifiers stay out of public Git).
- Application and relationship state: prospect, applied, invited, joined, declined, paused or terminated.
- Evidence URL or private evidence-file reference, date checked and reviewer.
- Advertiser support contact and any written clarification.
- Commission rate and calculation basis, qualifying event, reversals, attribution window, payout threshold and currency, each marked confirmed or unconfirmed.

Do not publish private publisher IDs, personal account details, bank information, credentials, or non-public tracking URLs in this repository.

## Stage B — verify placement permission

Obtain explicit evidence that CICAN Discounts is accepted as the relevant publisher type. Confirm each intended placement separately:
- Website editorial/deal directory.
- Voucher or coupon placement.
- Cashback or incentive placement, if relevant.
- Email/newsletter.
- Social media and creator content.
- Paid search or other paid promotion.

Record restrictions, required ad disclosures, creative approval, trademark bidding rules, coupon rules, use of browser extensions, traffic incentives and prohibited claims. If a placement is not confirmed, mark it `unknown` and do not use it.

## Stage C — verify markets

For every market, record the exact ISO 3166-1 alpha-2 country code and evidence:
- Publisher eligibility for CICAN.
- Customer residence/checkout eligibility.
- Product/service availability and delivery or booking destination.
- Currency and any taxes, duties, shipping or booking fees.\n- Placement permission for that market.\n\nThe local partner workspace accepts one country-check row per line: `ISO|publisher|customer|availability|placement|HTTPS evidence URL|YYYY-MM-DD`. Each status is `confirmed`, `denied` or `unknown`. A country is not eligible unless all four statuses are confirmed and the evidence URL/date are recorded. These checks are operational notes, not an automatic legal or advertiser approval.
- Market-specific exclusions and customer eligibility.

A programme's publisher-region list is not proof of customer delivery. A brand shipping page is not proof that CICAN is authorised to promote there. Keep these as separate evidence fields.

## Stage D — verify each offer

Create a separate offer review for each materially different country, code, product, price or set of conditions. Require:
- Official public offer source or authorised network feed.
- Permission for CICAN's placement and the exact code/creative.
- Approved HTTPS destination and authorised tracking URL.
- Exact promotion wording and all material conditions.
- Explicit customer markets, expiry if stated, and date checked.
- Final checkout verification where feasible.

Do not invent a code, reference price, saving percentage, expiry date, market, or shipping promise. An affiliate link without a consumer promotion must not be labelled a discount.

The local workspace accepts one offer-evidence row per line: `ID|actual customer benefit|permission|tracking destination status|ISO countries comma-separated|material terms|expiry YYYY-MM-DD|HTTPS evidence URL|checked YYYY-MM-DD`. Permission and tracking status must be `confirmed`; countries must each pass the programme country gate. Never put private tracking URLs or tokens in the workspace. “Evidence complete” is only a hand-off for manual review and does not publish or verify an offer automatically.\n\n## Stage E — publish and monitor

Only a reviewer may manually promote a record to `verified` after every required check passes. The importer always creates drafts and cannot publish offers. Public offer records must include source, checked date and exact market list.

After publication:
- Recheck before expiry and when a customer reports a problem.
- Pause immediately if permission, destination, tracking, code or eligibility becomes uncertain.
- Mark expired promotions expired; never silently renew an old code.
- Record evidence and reason for every status change.
- Recheck programme terms at least quarterly and before launching a new placement or market.

## Required status vocabulary

| Field | Allowed values |
|---|---|
| Relationship | prospect, applied, invited, joined, declined, paused, terminated |
| Placement permission | approved, denied, unknown |
| Market eligibility | confirmed, denied, unknown |
| Offer review | draft, verified, paused, expired, rejected |
| Evidence confidence | official, advertiser-written, dashboard, checkout-tested, unverified |

Use the narrowest status supported by evidence. Do not turn a pending application into a partnership or an unconfirmed market into a live market.

## Current operational queue

- Elah Ring — joined; supplied Awin page lists the United States publisher market. Placement and any specific promotion remain unconfirmed; health-related claims are restricted.
- SlayGo Hair — joined; supplied Awin page lists the United States publisher market and supplied terms allow discount-code promotion. Obtain an authorised, currently valid customer code or official promotion; confirm CICAN website placement, code terms, checkout eligibility, commission and cookie details. This is the first conditional candidate for a customer-offer evidence review, not a live offer.
- World Businesses for Sale — joined; publisher market and commission basis need clarification. Do not publish AWN10 until expressly authorised.
- Trip.com — welcome/onboarding email received and affiliate platform access reported. Confirm site approval, placement type, eligible markets, commission and tracking rules.
- Viator — welcome/onboarding email and partner dashboard tools access reported. A tracked Big Bus Tours Dublin link was generated and its destination page opened successfully; this does not prove commission attribution, website/coupon placement permission, customer discount or market eligibility.
- Omio — welcome/onboarding email received. Impact Partner ID issue was referred to Omio support; tracking integration remains pending their response.
- impact.com — marketplace application was in review in the latest recorded dashboard evidence; finance setup and individual advertiser approvals are separate.

Recheck live account state before changing any of these statuses. The public partner directory should include only relationships with supported public facts and must not imply a customer discount.

## Release gate

Before a partner or offer page is updated, run:
```sh
node scripts/validate-site.mjs
node scripts/test-offer-import.mjs
```
Then inspect the deployed page and links. A green automated validation proves structural checks passed; it does not prove advertiser permission, offer validity or checkout eligibility.
