// CICAN Discounts public offer catalogue.
// Add only merchant/network-authorised promotions after editorial verification.
// Required: id, merchant, category, title, description, region, url, status.
// For status "verified", also require sourceUrl (HTTPS), checkedAt (YYYY-MM-DD),
// and expires (YYYY-MM-DD) when the promotion has a stated expiry.
// Optional: code, conditions, affiliate. Allowed categories: fashion, technology,
// home, travel, software, beauty, sports. Never add private or guessed codes.
window.CICAN_OFFERS = [];
