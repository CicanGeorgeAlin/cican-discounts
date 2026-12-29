# CICAN Discounts — Public launch-readiness audit

**Audit date:** 28 December 2026  
**Repository:** https://github.com/CicanGeorgeAlin/cican-discounts  
**Public site:** https://cicangeorgealin.github.io/cican-discounts/

## Executive result

The repository has a substantial static-site foundation, destination guides, partner-status pages, market-aware offer rules and automated validation. The offer catalogue remains intentionally empty. No public customer discount is currently evidenced by the partner records reviewed.

**Decision: not yet fully launch-ready as a commercial affiliate/discount directory.** The site can be shared as an informational project preview, but commercial launch claims and affiliate placements should wait for the blockers below.

## Verified technical state

- GitHub Actions validation for commit `895decb` completed successfully, including JavaScript syntax, offer publication gate tests, private partner-link checker tests, offer importer tests, partner readiness evidence tests and website/offer-data validation.
- GitHub Pages deployment for commit `895decb` completed successfully.
- Responsive navigation and keyboard-focus CSS checks are included in the passing validation run.
- The private partner-link checker is marked `noindex,nofollow`.
- Its URL was removed from the public sitemap because noindex utility pages should not be submitted as indexable content.
- Offer publication requires explicit promotion permission, website placement approval, country eligibility, HTTPS evidence, check date, customer benefit, material conditions and nearby affiliate disclosure where relevant.
- The public offer catalogue is intentionally empty; no dummy codes or unverified savings are presented.
- Omio tracking is blocked pending its Partner ID / Alliance ID support response.
- Trip.com link generation has not yet been confirmed by a founder-tested link.
- Viator destination link opening was tested, but site placement and promotional permission are not yet confirmed.

## Launch blockers

### 1. Operator contact and identity
The privacy notice explicitly says a monitored contact email and any required operator details still need to be added. Terms also say operator contact and governing-law provisions are incomplete. Add a monitored public contact method and accurate operator/business identity before commercial launch. Do not put private account details in the repository.

### 2. Legal and privacy review
The legal checklist remains open. Review privacy, terms, affiliate disclosure, cookie/analytics behaviour and consumer information for the jurisdictions actually served, including Ireland/EU where relevant. The current pages expressly state that they are not a compliance certification. Keep analytics disabled until the real configuration and consent process have been reviewed.

### 3. Partner placement approval and markets
Do not enable Viator, Trip.com, Omio or other affiliate links publicly until the actual account terms confirm the CICAN website, placement type and publisher/customer market eligibility. A working destination URL alone is insufficient.

### 4. Customer offers
Do not describe affiliate links or publisher commission as customer discounts. Any future code or offer needs current evidence of customer benefit, permission, market eligibility, conditions and expiry.

### 5. Final manual QA
Before public promotion, test the deployed site on a phone and desktop: navigation, search and empty state, country selector, all destination links, footer/legal links, external destinations, keyboard use, text contrast and 404 behaviour. Automated repository checks do not replace this browser QA.

## Recommended sequence

1. Supply a monitored public contact email and the correct operator identity wording.
2. Complete a jurisdiction-aware review of privacy and terms; update the public pages accurately.
3. Obtain written website-placement and country approval from each affiliate partner.
4. Generate and privately test a Trip.com link; resolve Omio's ID blocker.
5. Add only genuinely authorised customer promotions through the draft review process.
6. Run deployed mobile/desktop QA and retain a dated release record.

## Honest status

The technical foundation and automated checks are in good shape. The remaining work is primarily commercial permission, real tracking evidence, operator transparency and legal/manual launch checks. These are not cosmetic tasks and should not be hidden by a high completion percentage.


## 29 December 2026 — public trust and UX follow-up audit

### Pages and controls inspected in source

- **Homepage:** clear empty-state messaging, market selector defaults to Ireland, offers are filtered by explicit ISO market, affiliate disclosure is visible, and the footer links to privacy, terms, disclosure, standards and newsletter information.
- **Affiliate disclosure:** distinguishes publisher commission from customer savings; explains that a programme relationship or working link does not approve every placement, product, code or market.
- **Privacy notice:** describes static GitHub Pages hosting, browser-side offer search, currently disabled analytics, inactive newsletter and third-party affiliate destinations. It explicitly identifies missing monitored contact email and operator details.
- **Newsletter page:** states that sign-up is not open and no email address is collected.
- **Terms:** explicitly described as draft; operator contact and governing-law provisions are incomplete. This is a commercial launch blocker.
- **Responsive and keyboard styling:** stylesheet contains responsive navigation rules at 900px and 420px and a visible focus outline. These are source-level checks, not hands-on screen-reader, keyboard or device testing.
- **Analytics:** analytics-config.js has an empty measurement ID. Google Analytics is therefore not configured by default. Keep it empty until the actual configuration, consent behaviour, privacy notice and withdrawal process have been reviewed.

### New high-priority findings

1. **No monitored public contact method:** add an appropriate monitored business contact only when the owner supplies the exact public details and confirms monitoring.
2. **Terms remain draft:** add accurate operator identity, contact, complaint route and appropriate jurisdiction wording after review.
3. **Newsletter is safely inactive:** do not collect addresses until provider, lawful basis, consent capture, retention, privacy notice and unsubscribe handling are configured and tested.
4. **No live offer means no checkout claim:** retain the honest empty state.
5. **Manual deployed QA remains outstanding:** test on actual phone and desktop browsers, including keyboard navigation, screen-reader labels, zoom/reflow, text contrast, link targets, search and country selection. Automated validation is not a substitute.

### Ireland/EU reference point

The Irish Data Protection Commission states that electronic direct marketing generally requires affirmative consent and that marketing content can trigger unsubscribe requirements; informational correspondence without marketing content is treated differently. See https://www.dataprotection.ie/en/dpc-guidance/case-studies/electronic-direct-marketing/direct-marketing. The DPC cookie guidance says a consent banner must provide a way to reject non-essential cookies or obtain further information; a banner with only an accept option is not sufficient. See https://www.dataprotection.ie/sites/default/files/uploads/2020-04/Guidance%20note%20on%20cookies%20and%20other%20tracking%20technologies.pdf. These are reference points for review, not a legal determination that this site complies.

### Release decision

**Informational preview: suitable to share with its current empty catalogue and clear limitations.**
**Commercial affiliate/discount launch: HOLD.** Operator contact/identity, completed terms and privacy review, partner site/placement/market permissions, real tracking evidence, a verified customer offer and manual deployed QA remain open.


## 29 December 2026 — keyboard and mobile navigation improvement

The homepage now includes a keyboard-visible **Skip to main content** link targeting the main landmark. The navigation disclosure control and mobile navigation links have minimum 44px touch targets. Automated validation checks the skip-link target, labelled navigation landmark, search label/live result region and touch-target CSS. This improves source-level accessibility but does not replace testing with keyboard-only navigation, screen readers, browser zoom or physical devices.


## 29 December 2026 — multi-page source smoke test

A source-level smoke test covered 19 public HTML pages: 404, About, nine destination guides, destination directory, partner directory, travel hub, travel partners, privacy, terms, disclosure and newsletter. Each inspected page had one main landmark and a document title; the inspected pages had no images missing alt attributes and no new-tab links missing rel protection. This was source inspection, not a live-browser or assistive-technology test. The automated validator now repeats these checks on every run.
