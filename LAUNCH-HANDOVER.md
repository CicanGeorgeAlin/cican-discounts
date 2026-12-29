# CICAN Discounts — Launch handover

**Updated:** 29 December 2026  
**Repository:** https://github.com/CicanGeorgeAlin/cican-discounts  
**Website:** https://cicangeorgealin.github.io/cican-discounts/

## 1. Release status

The latest verified release commit at this update is `149b694`.

- GitHub Actions validation: **success**.
- GitHub Pages deployment: **success**.
- Automated JavaScript syntax checks: passed.
- Offer publication gate tests: passed.
- Private partner-link checker tests: passed.
- Partner offer importer tests: passed.
- Partner readiness evidence tests: passed.
- Website and offer-data validation: passed.
- Responsive navigation and keyboard-focus checks: passed.

This confirms the repository build and deployment. It does not certify every live page visually on every device or establish commercial/legal readiness.

## 2. What is technically ready

- Static international offer and travel discovery site on GitHub Pages.
- Destination guides and directory.
- Country-aware offer data model and empty-state behaviour.
- Draft-only partner offer importer.
- Partner workspace with evidence and country checks.
- Publication gate requiring documented permission, website placement approval, explicit countries, HTTPS evidence, check date, customer benefit, terms and nearby affiliate disclosure where relevant.
- Private browser-only partner-link address checker. It is not a tracking-attribution test.
- Automated validation and GitHub Actions deployment.

## 3. What is not ready for commercial publication

- The public offer catalogue remains intentionally empty.
- No unverified partner link or discount should be added to public offer cards.
- Affiliate programme membership does not itself authorise every publisher type, placement, market or customer promotion.
- A successful destination load does not prove tracking attribution.
- Legal and privacy pages are operational drafts/checklists, not legal certification.

## 4. Partner queue

| Partner | Evidence currently available | Next action |
|---|---|---|
| Elah Ring | Joined Awin programme; supplied programme page lists US publisher market; health claims and promotion restrictions apply | Confirm website placement, country eligibility and a specific authorised customer promotion |
| SlayGo Hair | Joined Awin; discount-code promotion allowed under programme terms; public listing says up to 20% commission, not the user's confirmed rate | Confirm CICAN website placement, actual commission, eligible markets and a specific current customer offer |
| World Businesses for Sale | Joined Awin; programme invitation/terms indicate commission up to 20% and variable bonus terms | Confirm placement, commission calculation, market eligibility and actual customer benefit |
| Viator | Direct partner dashboard accessible; one Dublin product link was generated and destination opened | Obtain written CICAN website/deals placement and market approval; verify attribution and campaign terms |
| Trip.com | Affiliate dashboard accessible; link tool available; official FAQ describes unmodified platform-generated links, reporting tools and Promo Campaigns | Inspect Promotion Center and Promo Campaign for a specific time-limited customer saving; generate a native Share link privately, test destination and click reporting, confirm coupon-site placement and markets; public programme advertises up to 7% max, 30-day web/7-day app cookies (not account guarantees) |
| Omio | Affiliate tools accessible; official link/widget generator explicitly requires an Impact Radius Partner ID; existing account mapping unknown | Send follow-up in existing support thread; confirm Alliance-to-Impact mapping or approved direct link route, site/coupon permission, markets and account terms. See OMIO-TRACKING-SETUP-CLARIFICATION.md |
| impact.com Marketplace | Application shown as In Review; finance setup incomplete | Complete account steps privately and wait for marketplace decision; no advertiser partnership confirmed |

Do not publish publisher IDs, credentials, bank details or private tracking URLs in the repository.

## 5. Owner actions required

1. Choose a monitored public email for business and privacy enquiries.
2. Confirm the accurate operator/business identity and required public details.
3. Obtain appropriate legal/privacy review for Ireland/EU and each intended additional market.
4. Confirm each affiliate partner's written website placement and market permissions.
5. Complete private partner-link tests and confirm actual attribution.
6. Perform manual deployed-site testing on a physical phone and desktop: navigation, search, country selector, empty states, destination links, footer/legal pages, keyboard navigation, contrast and 404 behaviour.
7. Only then add genuinely authorised customer offers through the draft review process.

## 6. Release rule

Do not treat the project as commercially launch-ready until the owner actions and partner-specific approvals are completed. Keep the public catalogue empty until real offers pass the evidence gate. A high technical completion percentage must not be used to imply legal, partner or customer-offer readiness.

## 7. Recommended next development stage

Continue with a private founder checklist and partner evidence collection. The next Awin action is to inspect My Offers for SlayGo Hair (US, active) and, if no suitable current promotion is listed, send the prepared advertiser request in SLAYGO-PROMOTION-REQUEST.md. No current customer code or coupon-site placement approval has been evidenced. Continue the Omio support follow-up and Trip.com campaign inspection in parallel. Keep all private tracking data outside public Git.


### SlayGo update — 29 December 2026

SlayGo's official affiliate page now confirms advertiser ID 132466, an 8% starting tier and conditional tiers up to 20% based on approved monthly orders, plus a one-time $100 bonus after 50 approved orders. Its public page suggests blog/review/tutorial promotion, but does not expressly approve coupon/deals sites. The brand's public website also displays a dynamic 20%–50% product flash sale and a separate email-gated $30-off-plus-two-gifts offer. Neither is confirmed as an Awin campaign or authorised for CICAN. Ask the advertiser via Awin to approve the exact campaign, country eligibility, tracking and coupon/deals placement. See AWIN-FIRST-OFFER-AUDIT.md.


### Awin SlayGo contact execution

Awin's official publisher instructions specify **Advertisers → Join Program → SlayGo → Account Users → Send Email**. For advertiser-specific programme terms and promotional rules, contact the advertiser/account manager directly. If no answer arrives after five working days, send a follow-up in the same thread. See https://success.awin.com/articles/en_US/Knowledge/How-can-I-contact-an-advertiser. The SlayGo request is still a draft and has not been sent; keep offers on HOLD.


## 8. Consolidated partner readiness review — 29 December 2026

The full seven-partner evidence matrix is now maintained in [PARTNER-READINESS-MATRIX.md](PARTNER-READINESS-MATRIX.md). It distinguishes relationship, website approval, placement permission, country eligibility, customer offer, tracking and publication gates. No partner currently has all evidence required for a public customer offer; the public catalogue must remain empty. SlayGo remains the first outreach priority, followed by Elah Ring, Trip.com and Viator.


## 9. Public trust and UX audit — 29 December 2026

Updated source-level review is recorded in [PUBLIC-LAUNCH-READINESS-AUDIT.md](PUBLIC-LAUNCH-READINESS-AUDIT.md). Homepage empty state, country filtering, affiliate disclosure, privacy notice, inactive newsletter, draft terms, responsive navigation and keyboard focus styles were inspected. The analytics measurement ID remains blank; newsletter does not collect email addresses. Automated validation now guards these safety boundaries.

**Decision:** informational preview may be shared; commercial launch remains on HOLD until a monitored public contact and operator details are supplied, terms/privacy review is completed, affiliate website/placement/market permissions and tracking are evidenced, a genuine customer offer is verified, and manual deployed mobile/desktop QA is completed. This is not a legal compliance certification.


## 10. Multi-page source QA — 29 December 2026

A 19-page source smoke test found one main landmark and a non-empty title per page; no missing image alt attributes or unsafe new-tab link patterns were found in the inspected pages. The validator now enforces these checks for the same page set. Actual live-browser, device and assistive-technology testing remains outstanding.
