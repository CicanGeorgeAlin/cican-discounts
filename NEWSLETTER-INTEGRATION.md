# Newsletter integration readiness

The public page intentionally does not collect email addresses yet. Before activating subscriptions:

1. Select an email service and verify its terms, data-processing terms and sender domain.
2. Create a double-opt-in form with an unchecked consent control and a clear purpose statement.
3. Record consent timestamp, source/form version and status in the provider; do not collect sensitive data.
4. Configure unsubscribe and suppression handling, privacy notice, retention period and contact route.
5. Add the provider's approved embed or endpoint through its documented integration. Do not put secret API keys in GitHub Pages JavaScript.
6. Test sign-up, confirmation, unsubscribe, re-subscribe, mobile layout and provider tracking/cookie settings.
7. Publish only after a privacy review. Keep a plain-text alternative and avoid pre-ticked boxes.

Editorial promise: one weekly email when there are worthwhile, current offers; otherwise skip the edition rather than pad it with weak promotions.
