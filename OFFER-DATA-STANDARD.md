# CICAN Discounts — offer data standard

Every public offer must have a unique stable `id`, merchant, category, title, concise description, human-readable region, explicit ISO 3166-1 alpha-2 `markets` array, HTTPS destination, HTTPS source URL, ISO `checkedAt` date and `status: "verified"`. Optional fields: code, ISO expiry date, conditions, affiliate flag and merchant host.

## Market eligibility

- `markets` is a required array of country codes where the specific promotion is authorised and usable (for example `["US"]` or `["IE","GB"]`).
- Never use `["*"]`, `["WORLD"]` or assume worldwide eligibility.
- Create separate offer records when code validity, pricing, shipping, eligibility or conditions differ by market.
- The homepage market selector filters offers by exact country code. It does not convert prices or guarantee shipping.
- The currency shown beside a selected market is a reference currency only. Merchant checkout remains authoritative.
- Do not list an offer for a country based solely on a brand's general website copy.

Verification means an editor has checked a legitimate source and permission for the promotional channel, reviewed destination and material conditions, confirmed the specific market and recorded the check date. It does not guarantee that every basket qualifies. Re-check before expiry and remove or downgrade expired, revoked or reported-invalid offers.

Do not store affiliate network credentials or private tracking tokens in this public repository beyond the authorised public tracking URL supplied for publication. Never invent codes or reference prices. Merchant checkout is authoritative for final eligibility, price, shipping, taxes, duties and returns.
