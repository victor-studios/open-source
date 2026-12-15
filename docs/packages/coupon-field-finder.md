# coupon-field-finder

Find the coupon box, the Apply button and the order total on a checkout page without per-store selectors, in twelve languages.

[GitHub](https://github.com/victor-studios/coupon-field-finder) · TypeScript · ESM · zero runtime dependencies · MIT · private preview

::: warning Private preview
This repository is not published to npm and its `package.json` is marked `"private": true`. Read the [rules of use](https://github.com/victor-studios/coupon-field-finder#rules-of-use) before building on it.
:::

## What it does

- `findCouponInput` finds the coupon field and skips email, postcode, card, CVV, phone, search, name and address fields, and anything hidden, disabled or read-only.
- `findCouponToggle` finds the collapsed "Have a promo code?" control.
- `findApplyButton` finds the button next to the field and never returns "Place order", "Pay now", "Add to cart" or similar.
- `readTotal` reads the grand total and ignores "Subtotal" and "Total savings".
- `tryCodes` types each code the shopper asked to try into the page's own field, reads the total, and keeps the best.

Keyword coverage: English, German, French, Spanish, Portuguese, Italian, Dutch, Swedish, Danish, Norwegian, Polish and Turkish.

## Rules of use, in short

- Run `tryCodes` only when the shopper has explicitly asked for it on the page they are looking at. The API throws unless you pass `{ userInitiated: true }`, and it caps the number of codes and spaces out the attempts.
- Some shops' terms forbid automated code testing. Whether you may use it on a given shop is your responsibility to check.
- Only try codes you are allowed to offer. Never generate or guess codes.
- It never completes a purchase.

## Use it today

```sh
git clone https://github.com/victor-studios/coupon-field-finder.git
cd coupon-field-finder
npm install
npm run build
npm pack   # produces a tarball you can install into your extension project
```

## Limits

- Heuristics miss things: unusual wording, image-only buttons and unlisted languages will not be found. `null` is a normal answer.
- No iframes and no shadow DOM; fields inside a cross-origin payment iframe cannot be reached.
- One document at a time; multi-step checkouts need the finders called again on each step.

The full API and the fixture suite are described in the [README](https://github.com/victor-studios/coupon-field-finder#readme).
