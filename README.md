# CICAN Discounts

An independent international offer-discovery and shopping-intelligence project, designed for free GitHub Pages hosting. CICAN Discounts is international from launch: offers are organised by the countries and markets in which each advertiser authorises them. Ireland is one market, not the only market.

## Destination guides

Use the [destination page standard](DESTINATION-PAGE-STANDARD.md) and its [noindex drafting template](destination-page-template.html) before publishing a new city guide. Replace all template tokens and verify every factual source; the template is not a public destination page.

## Website
https://cicangeorgealin.github.io/cican-discounts/

## Publish an offer
1. Confirm the promotion comes from the merchant or an authorised affiliate source and that the promotional channel is permitted.
2. Record the source URL, date checked, eligible country/region, material conditions and expiry when supplied.
3. Add a unique ID and the required fields documented in [OFFER-DATA-STANDARD.md](OFFER-DATA-STANDARD.md).
4. Use `status: "verified"` only after all checks are complete. Expired, paused or draft offers are not displayed.
5. Run `node scripts/validate-site.mjs` and review the GitHub Actions result.

Never invent codes, prices, expiry dates, partnerships or savings claims. A joined affiliate programme is not itself a verified consumer offer.

## Affiliate partnerships
- [Consolidated partner readiness matrix](PARTNER-READINESS-MATRIX.md)
- [Partner approval request templates](PARTNER-APPROVAL-REQUESTS.md)
- [Affiliate partner register](AFFILIATE-PARTNER-REGISTER.md)
- [Viator partner review](VIATOR-PARTNER-REVIEW.md)
- [Trip.com integration readiness](TRIPCOM-INTEGRATION-READINESS.md)
- [Awin offer review worksheet](AWIN-OFFER-REVIEW-TEMPLATE.md)
- [Awin first-offer partner audit](AWIN-FIRST-OFFER-AUDIT.md)
- [Omio tracking setup clarification](OMIO-TRACKING-SETUP-CLARIFICATION.md)
- [Trip.com campaign review worksheet](TRIPCOM-CAMPAIGN-REVIEW-TEMPLATE.md)
- [Launch handover and owner action register](LAUNCH-HANDOVER.md)
- [Public launch-readiness audit](PUBLIC-LAUNCH-READINESS-AUDIT.md)
- [Operator identity and contact setup](OPERATOR-IDENTITY-AND-CONTACT-SETUP.md)
- [Travel partner readiness page](travel-partners.html)
- [Travel partner link controls](travel-partners.js)
- [Private browser-only partner link checker](partner-link-check.html)
- [Offer publication gate](scripts/offer-publication-gate.mjs)
- [Offer publication gate tests](scripts/test-offer-publication-gate.mjs)
- [Omio integration readiness](OMIO-INTEGRATION-READINESS.md)
- [International travel affiliate prospects](TRAVEL-AFFILIATE-PROSPECTS.md)
- [Travel partner pipeline](TRAVEL-PARTNER-PIPELINE.md)
- [Affiliate and merchant outreach pipeline](PARTNER-OUTREACH-PIPELINE.md)
- [First-offer readiness review — SlayGo Hair](FIRST-OFFER-READINESS.md)
- [Offer review checklist](OFFER-REVIEW-CHECKLIST.md)
- [Offer submission template](offer-submission-template.json)
- [Partner offer import review](PARTNER-OFFER-IMPORT.md)
- Run `node scripts/prepare-offer-import.mjs partner-export.json` to prepare a draft-only review file; nothing is published automatically.

CICAN Discounts has joined Elah Ring, SlayGo Hair and World Businesses for Sale. Programme-specific market limits, commissions and promotional rules apply; see the partner register for confirmed details and outstanding checks. Do not put private publisher IDs, credentials or private tracking tokens in this public repository.

## Development and marketing
- [Marketing and growth playbook](MARKETING-PLAYBOOK.md)
- [Legal and trust launch checklist](LEGAL-AND-TRUST-LAUNCH-CHECKLIST.md)
- [Newsletter integration readiness](NEWSLETTER-INTEGRATION.md)
- [Offer data standard](OFFER-DATA-STANDARD.md)
- [Social media content kit](SOCIAL-CONTENT-KIT.md)
- [Savings calculator](savings-calculator.html)
- [Ireland shopping guide](IRELAND-SHOPPING-GUIDE.html)

## Analytics and email
The optional GA4 integration is inactive until a real measurement ID is configured and the privacy setup is reviewed. Newsletter collection is not enabled; do not add email addresses to the static repository. A provider with appropriate consent and unsubscribe handling is required.

## Hosting
GitHub Pages is the hosting target. The current workflow validates source files and JavaScript; it does not claim that affiliate links, newsletter delivery or conversion reporting are active without their external integrations.
