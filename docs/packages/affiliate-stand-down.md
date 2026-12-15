# affiliate-stand-down

Detect whether a shopper already arrived through another affiliate, cashback or coupon site, so your browser extension stands down instead of overwriting their click.

[GitHub](https://github.com/victor-studios/affiliate-stand-down) · TypeScript · ESM · zero runtime dependencies · MIT · not yet on npm

## What it does

- Recognises click-ID parameters and redirect domains from large affiliate networks (Impact, CJ, Rakuten, Awin, ShareASale, Partnerize and more) and from well-known cashback and coupon services.
- Keeps that data in one JSON file, `data/networks.json`, that anyone can extend with a pull request.
- Provides a configurable stand-down window (24 hours by default) with a small tracker you can back with `chrome.storage`.
- Works in service workers, content scripts and Node 20+.

## Why

Affiliate networks pay the last click. If a shopper follows a creator's link to a store and an extension then fires its own affiliate link at checkout, the extension takes the commission the creator earned. Most network agreements require extensions to stand down in that case. This package is that detection logic, with the network data in the open.

## A first look

```ts
import { detectAffiliateReferral, shouldStandDown } from "@victor-studios/affiliate-stand-down";

const signals = detectAffiliateReferral(
  "https://shop.example/product?irclickid=abc123",
  "https://click.linksynergy.com/deeplink?id=1",
);
// [
//   { kind: "param", network: "impact", name: "irclickid", value: "abc123" },
//   { kind: "referrer", network: "rakuten", host: "click.linksynergy.com" }
// ]

shouldStandDown(lastForeignReferralAt, Date.now()); // true for 24 hours after the referral
```

## Limits

- It does not read cookies, so cookie-only and server-to-server tracking leave nothing for it to detect.
- It cannot see a referrer the browser did not send.
- Generic parameters such as `clickid` can produce false positives, which means standing down when it was not needed: the safe direction.
- It is not a compliance certificate. It is the detection half; your extension still has to act on the answer.

The full API, a Manifest V3 example and the network list are in the [README](https://github.com/victor-studios/affiliate-stand-down#readme).
