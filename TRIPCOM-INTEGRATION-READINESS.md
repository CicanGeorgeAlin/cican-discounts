# CICAN Discounts — Trip.com integration readiness

**Status:** Welcome/onboarding email received; affiliate platform access reported by founder. Actual link generation and tracking test not yet evidenced. CICAN Discounts site and placement approval remain unconfirmed.  
**Website:** https://cicangeorgealin.github.io/cican-discounts/  
**Rule:** This document prepares the integration. It does not imply acceptance, tracking access, a special rate, or permission to publish any promotion.

## 1. Approval gate

Do not publish Trip.com affiliate links or offers until all of these are true. A private test link may be generated for technical testing only after the account's own tool permits it; do not treat that test as site approval or commission attribution:

- The affiliate account is active and the current agreement is accepted.
- CICAN Discounts is accepted/verified in **Manage My Sites**.
- The current affiliate agreement and programme rules have been reviewed.
- The account exposes authorised tracking-link or deep-link tools, and CICAN's website is registered/approved as required.
- The proposed placement and traffic source are permitted.
- The specific product, destination, market and booking conditions have been checked.

Keep the approval email and relevant programme terms as evidence in the private operational record. Never commit account credentials, private publisher identifiers or confidential dashboard screenshots to this public repository.

## 2. Website registration checklist

After approval, open **Manage My Sites** and add:

- Site name: CICAN Discounts
- Website URL: https://cicangeorgealin.github.io/cican-discounts/
- Site type/category: cashback/coupon or content site, whichever accurately matches the platform's available options and rules
- Description: independent international deals and travel discovery website
- Traffic sources: disclose only channels actually used

Do not select cashback, coupon distribution, paid search, email, social or sub-network methods unless CICAN Discounts actually uses them and Trip.com expressly permits them. If Trip.com does not accept coupon publishers or the site's model, ask its support team for written clarification before proceeding.

## 3. Commercial terms to capture

Record the current dashboard/agreement values; do not copy old promotional rates from third-party pages:

| Field | Value to record |
|---|---|
| Account approval date | Pending |
| Website approval status | Pending |
| Commission by product | Pending |
| Qualifying action | Pending |
| Attribution/cookie window | Pending |
| App vs website attribution | Pending |
| Eligible booking countries | Pending |
| Eligible traveller/residence countries | Pending |
| Payout threshold and currency | Pending |
| Payment schedule and method | Pending |
| Cancellation/refund/reversal rules | Pending |
| Coupon/deal-site permission | Pending |
| Paid search/trademark restrictions | Pending |
| Social/email/content restrictions | Pending |
| Link and creative approval rules | Pending |

Commission may vary by product and transaction. A displayed maximum is not a guaranteed rate or a customer discount.

## 4. Offer-level travel verification

Every future public Trip.com offer must be a separate verified record for its actual eligible market. Check:

- Product type: hotel, flight, train, attraction, tour or other booking.
- Exact destination and travel dates, if relevant.
- Traveller eligibility and booking country.
- Currency and total price at checkout.
- Taxes, fees, baggage, cancellation and refund conditions.
- Whether a public discount/code is genuinely available and authorised for this publisher placement.
- Whether the tracking URL leads to the correct product and retains the required affiliate attribution.
- Source URL and date checked.
- Expiry date only when explicitly stated by the source.

Do not turn an ordinary booking link into a “discount” claim. A listing or destination page can be useful travel content, but it is not a promotion unless a real consumer saving or special offer is substantiated.

## 5. Safe integration design

When authorised tracking links are available:

1. Keep the existing offer catalogue and exact-market filtering.
2. Add only Trip.com offers with an explicit ISO country-code `markets` array.
3. Use a market-specific title and conditions where price, inventory or eligibility differs.
4. Preserve the affiliate disclosure near the offer and in the site-wide disclosure page.
5. Test the final link on mobile and desktop, including redirect and destination.
6. Confirm the merchant checkout remains authoritative for availability and final price.
7. Run the site's validator and inspect the deployed GitHub Pages website.

Do not store account passwords, API keys, private publisher IDs or confidential data in the repository. Do not scrape the affiliate dashboard or automate account actions.

## 6. Draft offer record — do not publish

Use this structure only after an actual promotion is approved and verified. Replace every placeholder with evidence; keep `status` as `draft` during review.

```json
{
  "id": "tripcom-example-market-offer",
  "merchant": "Trip.com",
  "category": "travel",
  "title": "Exact authorised promotion title",
  "description": "Accurate description of the verified promotion and its material conditions.",
  "region": "Replace with verified market",
  "markets": ["GB"],
  "url": "https://replace-with-authorised-tracking-url.example/",
  "sourceUrl": "https://replace-with-official-offer-source.example/",
  "status": "draft",
  "checkedAt": "YYYY-MM-DD",
  "expires": "YYYY-MM-DD",
  "code": "",
  "conditions": "State eligibility, dates, exclusions, cancellation and other material terms.",
  "affiliate": true
}
```

The example market and URLs are placeholders, not evidence that an offer exists in that market.

## 7. Support questions if terms are unclear

Ask Trip.com affiliate support:

1. Is a coupon/deals directory such as CICAN Discounts eligible under this programme?
2. Must each website or social channel be separately approved?
3. Which countries may CICAN Discounts target, and are there restrictions on visitors' residence or booking currency?
4. Are public discount codes allowed, and how are approved codes supplied?
5. What are the current commission rates by product and qualifying action?
6. What attribution window applies to website bookings versus app bookings?
7. What are the payout threshold, schedule, method and cancellation/reversal rules?
8. Are deep links, widgets, feeds or APIs available, and what are their usage requirements?

## 8. Go-live checklist

- [ ] Account approved
- [ ] CICAN Discounts website approved
- [ ] Current terms reviewed and archived privately
- [ ] Coupon/deals publisher model explicitly allowed
- [ ] Market and booking eligibility confirmed
- [ ] Commission and attribution captured
- [ ] Payout details understood
- [ ] Authorised tracking link generated
- [ ] Destination and tracking tested
- [ ] Specific consumer offer verified
- [ ] Affiliate disclosure checked
- [ ] Offer passes `node scripts/validate-site.mjs`
- [ ] GitHub Pages deployment checked

**Until every relevant gate is satisfied, keep the Trip.com public offer catalogue empty.**


## 9. Trip.com public programme facts — checked 2026-12-28

The following are public programme-level statements from Trip.com's own affiliate pages. They are planning references only; the signed agreement, account dashboard and any direct programme communication control the publisher's actual terms.

- Trip.com advertises a **maximum basic commission of up to 7%**. This is not a guaranteed rate for every product or for this account.
- Trip.com advertises a **30-day website cookie window** and a **7-day app cookie window**.
- Trip.com states a minimum payout threshold of **US$200 or HK$1,500**, by bank transfer. Its public FAQ says settlement typically takes **40–60 business days** after initiation, subject to settlement requirements.
- Trip.com instructs publishers to create affiliate links through the Affiliate Platform and **not modify generated tracking links**.
- Trip.com help says sites can be added under **Account → Manage My Sites → Create New Sites**. This menu may only be available after account activation.
- Trip.com says joining is free and that individual publishers and small sites may apply.

### Official references

- Programme overview, commission ceiling, cookie windows and payout FAQ: https://www.trip.com/partners/index
- Account and site-management FAQ: https://www.trip.com/partners/help/faq/account
- Affiliate link tracking and tools FAQ: https://www.trip.com/partners/help/faq/tools


## 10. Private founder test — next action

**Current state:** dashboard access is reported, but no founder-generated link or click-attribution test has been evidenced. This is the next manual action; do not mark it complete from public documentation.

### Generate and test one link

1. Sign in to the official Trip.com Affiliate Platform using the private account session.
2. Open Affiliate Tools → Affiliate Link → Custom link.
3. Choose a neutral destination page for a first test (for example, an official Trip.com Dublin destination or hotel search page). Do not use a customer discount claim.
4. Generate the link inside the dashboard. Copy it exactly; do not edit, shorten, rebuild, or strip any parameters. Trip.com explicitly warns that modifying generated links can affect commission tracking.
5. Paste it into the CICAN private link checker only to check HTTPS and the recognised domain. This local checker cannot prove tracking.
6. Open the link in a private/incognito browser tab and confirm that it reaches the intended Trip.com destination. Record the test date and result without recording the private tracking URL in this public file.
7. Return to the affiliate dashboard reporting area and check whether the test click appears. Allow for the dashboard's stated reporting delay; do not claim attribution if no click is shown.
8. Record only a safe evidence note such as “destination opened; click report observed on YYYY-MM-DD” in the private partner workspace. Keep screenshots and the complete URL private.
9. Before publishing, confirm that CICAN Discounts is registered/approved under Manage My Sites and that the actual coupon/deals placement and intended customer markets are allowed in the account terms or in writing from Trip.com.

### Pass criteria

- [ ] Dashboard-generated link copied without modification
- [ ] HTTPS and Trip.com domain check passed
- [ ] Intended destination opened
- [ ] Click visible in the affiliate reporting dashboard (or documented support clarification if reporting delay applies)
- [ ] CICAN Discounts website registered/approved
- [ ] Coupon/deals placement permission confirmed
- [ ] Eligible publisher and customer markets confirmed
- [ ] Account-specific commission, attribution and payout terms recorded privately

A successful URL open alone is only a destination test. A click report is stronger evidence of click tracking but is still not proof of a qualifying booking or commission payment.

## 11. Public programme facts checked 2026-12-28

Trip.com's official public affiliate overview currently advertises up to **7% maximum basic commission**, a **30-day website cookie window** and a **7-day app cookie window**. These are programme-level headline terms, not this account's guaranteed rate. Its public FAQ lists a minimum payout threshold of **US$200 / HK$1,500** and says bank-transfer settlement typically takes **40–60 business days** after initiation. Check the current agreement and dashboard for the user's actual terms.

Trip.com's official tools FAQ says affiliate links must be generated in its platform and must not be modified, and describes its reporting, link tools and time-limited Promo Campaign tools. Promo Campaigns are the more promising place to investigate genuine customer-facing offers; their presence does not automatically grant CICAN website/coupon placement permission or mean every campaign is available in every market.

Official references:
- https://www.trip.com/partners/index
- https://www.trip.com/partners/help/faq/tools
- https://www.trip.com/partners/help/faq/account


## 12. Promotion Center and Promo Campaign review

Trip.com's official affiliate homepage describes two distinct tools:

- **Promotion Center:** an official list of top deals and popular sellers, intended to help affiliates select products.
- **Promo Campaign:** monthly updated promotions that may include discounted products and promo-code deals.

The official tools FAQ says Promo Campaign items are time-limited and affiliates can use **Share** to generate a campaign link or **Book** to go directly to booking. It also says the affiliate dashboard generates links and they must not be modified.

### Recommended dashboard inspection

1. Open Affiliate Tools → Promotion Center. Review whether the selected item has a real current customer price/benefit, exact product, booking/travel dates, market, conditions and expiry.
2. Open Affiliate Tools → Promo Campaign. Inspect each campaign's audience, country eligibility, code restrictions, campaign dates, product exclusions and whether sharing on a coupon/deals website is allowed.
3. Prefer a campaign with explicit customer saving and a native **Share** link. Do not copy a consumer coupon from Trip.com's public consumer site and assume it is an affiliate campaign.
4. Capture evidence privately: campaign title, checked date, market, benefit, conditions, expiry and dashboard-generated link. Do not store publisher identifiers or complete private tracking URLs in this public repository.
5. If the campaign does not state whether coupon/deals websites are allowed, ask the affiliate manager for written confirmation before adding it to CICAN Discounts.

### Important commission consideration

Trip.com's official programme materials advertise commission on eligible bookings, not a guaranteed percentage of the total customer basket. The current public programme page describes commission plans and cookie windows; the account's Commission Plan and eligible-booking report are authoritative for actual rates and calculation. A discount code or voucher may affect the commissionable amount. Check the precise current account terms before selecting campaigns on the assumption that a customer discount and publisher commission stack normally.

**Current state:** Promotion Center and Promo Campaign are documented as available programme tools, but no founder-inspected campaign, current customer code, market, customer saving or coupon-site permission has been evidenced. The public CICAN catalogue must remain empty for Trip.com until that evidence is obtained.

Official references:
- https://www.trip.com/partners/index
- https://www.trip.com/partners/help/faq/tools
- https://www.trip.com/partners/help/commissionPlan/

**Account-specific state (founder evidence):** A welcome email was received and the Affiliate Platform is accessible. The user has not yet generated and tested a Trip.com link in the account. CICAN Discounts site registration/approval, actual link attribution, coupon/deals placement permission and any customer discount remain unverified.

**Verification note:** These public pages do not establish that a specific account rate, CICAN Discounts site approval, customer discount or placement permission exists. Recheck all values in the activated account before implementation.


## 13. Campaign evidence worksheet

A structured founder worksheet is available in [TRIPCOM-CAMPAIGN-REVIEW-TEMPLATE.md](TRIPCOM-CAMPAIGN-REVIEW-TEMPLATE.md). It captures customer benefit, dates, markets, restrictions, coupon-site permission, account-specific commission, click attribution and publication decision. Missing information must remain “Not confirmed”; do not publish on assumptions.

The official tools FAQ confirms that Promo Campaigns are time-limited, can include deals for the audience, and have a native **Share** action to generate a campaign link. It also explicitly says only platform-generated affiliate links should be used and they must not be modified. [Official tools FAQ](https://www.trip.com/partners/help/faq/tools).
