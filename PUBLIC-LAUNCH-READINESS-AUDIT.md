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
