# CICAN Discounts

An independent offer-discovery and shopping-intelligence project, designed for free GitHub Pages hosting. Ireland is the initial market; any expansion must be supported by country-specific offer availability and eligibility.

## Website
https://cicangeorgealin.github.io/cican-discounts/

## Publish an offer
1. Confirm the promotion comes from the merchant or an authorised affiliate source and that the promotional channel is permitted.
2. Record the source URL, date checked, eligible region, material conditions and expiry when supplied.
3. Add a unique ID and the required fields documented in [OFFER-DATA-STANDARD.md](OFFER-DATA-STANDARD.md).
4. Use `status: "verified"` only after all checks are complete. Expired, paused or draft offers are not displayed.
5. Run `node scripts/validate-site.mjs` and review the GitHub Actions result.

Never invent codes, prices, expiry dates, partnerships or savings claims.

## Development and marketing
- [Marketing and growth playbook](MARKETING-PLAYBOOK.md)
- [Newsletter integration readiness](NEWSLETTER-INTEGRATION.md)
- [Offer data standard](OFFER-DATA-STANDARD.md)
- [Offer review checklist](OFFER-REVIEW-CHECKLIST.md)
- [Offer submission template](offer-submission-template.json)
- [Affiliate and merchant outreach pipeline](PARTNER-OUTREACH-PIPELINE.md)
- [Social media content kit](SOCIAL-CONTENT-KIT.md)
- [Savings calculator](savings-calculator.html)
- [Ireland shopping guide](IRELAND-SHOPPING-GUIDE.html)

## Commercial launch workflow
The affiliate prospect list is research, not a record of acceptance. Apply directly and retain programme-specific rules privately. Do not publish an offer until it passes the review checklist and validation. Public offer cards show the check date and link to their source.

## Analytics and email
The optional GA4 integration is inactive until a real measurement ID is configured and the privacy setup is reviewed. Newsletter collection is not enabled; do not add email addresses to the static repository. A provider with appropriate consent and unsubscribe handling is required.

## Hosting
GitHub Pages is the hosting target. The current workflow validates source files and JavaScript; it does not claim that affiliate links, newsletter delivery or conversion reporting are active without their external integrations.
