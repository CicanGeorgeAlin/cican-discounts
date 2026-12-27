# CICAN Discounts — offer data standard

Every public offer must have a unique stable `id`, merchant, category, title, concise description, region, HTTPS destination, source URL, ISO `checkedAt` date and `status: "verified"`. Optional fields: code, ISO expiry date, conditions, affiliate flag and merchant host.

Verification means an editor has checked a legitimate source and permission for the promotional channel, reviewed destination and material conditions, and recorded the check date. It does not guarantee that every basket qualifies. Re-check before expiry and remove or downgrade expired, revoked or reported-invalid offers.

Do not store affiliate network credentials or private tracking tokens in this public repository beyond the authorised public tracking URL supplied for publication. Never invent codes or reference prices. Merchant checkout is authoritative for final eligibility and price.
