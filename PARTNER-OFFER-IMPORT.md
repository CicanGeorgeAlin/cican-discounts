# Partner offer import review

This tool prepares structured JSON supplied by an affiliate partner or manually transcribed from an authorised partner dashboard. It does **not** scrape Awin, log in to partner accounts, create tracking links, verify programme permission or publish offers.

## Prepare a review file

1. Export or prepare a JSON array using the field names in `offer-submission-template.json`. The input may also be an object with an `offers` array.
2. Run:

```bash
node scripts/prepare-offer-import.mjs partner-export.json
```

3. Review the generated `offers-import-review.json`. All records are forcibly marked `draft`.
4. Check each record against `OFFER-REVIEW-CHECKLIST.md`, the current programme terms and the merchant's official promotion page.
5. Only manually transfer fully verified records into `offers.js`, set `status` to `verified`, and retain the correct market list, source URL and checked date.
6. Run `node scripts/validate-site.mjs` and inspect the deployment.

The tool rejects missing core fields, non-HTTPS URLs, unsupported categories, missing or malformed country codes, invalid dates, expired records and duplicate IDs. It never turns an imported record into a public offer.
