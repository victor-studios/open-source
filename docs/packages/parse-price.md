---
title: parse-price
description: Turn "1.234,56 €", "CHF 1'234.50" or "₹1,23,456" into a number and a currency code, working out the decimal separator from context.
---

# parse-price

Turn `"1.234,56 €"`, `"CHF 1'234.50"` or `"₹1,23,456"` into a number and a currency code. The decimal separator is worked out from the text itself, so you do not need to know the page's locale.

[GitHub](https://github.com/victor-studios/parse-price) · TypeScript · ESM and CommonJS · Node 18 or newer · zero dependencies · MIT · version 0.1.0

<NotOnNpm name="@victor-studios/parse-price" repo="parse-price" />

- Understands comma and dot decimals, dot, comma, space and apostrophe grouping, Indian lakh grouping, non-Latin digits (Arabic, Persian, Devanagari, Bengali, Thai, fullwidth and more) and the invisible characters `Intl.NumberFormat` puts in its output.
- Returns the ISO 4217 code where it can be told, the symbol as written, and whether the symbol was ambiguous (`$`, `¥`, `kr`).
- Handles negative amounts: `-$5`, `$-5`, `−5,00 €`, `–$5`, `5.00-`, `($5.00)`. A hyphen or en dash with a space on each side after a word (`Total - $25`, `10 - 20`) is a separator, not a minus.
- Picks the number next to the currency: `"2 x $5.00"` is 5, `"Save 20% — now $15"` is 15.

## Install

The package is not on npm yet. Until it is, build it from the repository and install the folder:

```sh
git clone https://github.com/victor-studios/parse-price.git
cd parse-price
npm ci
npm run build

# then, in your own project
npm install /path/to/parse-price
```

If you would rather install a file, run `npm pack` in the clone after building and install the `.tgz` it produces. The package name, `@victor-studios/parse-price`, is the same before and after it is published, so your imports will not change.

`npm install github:victor-studios/parse-price` does not work yet: the built files are not committed, so the install has nothing to import.

## Quick start

```ts
import { parseAmount, parsePrice } from "@victor-studios/parse-price";

parsePrice("Total: 1.234,56 €");
// {
//   amount: 1234.56,
//   currency: "EUR",
//   symbol: "€",
//   candidates: ["EUR"],
//   currencyAmbiguous: false,
//   raw: "1.234,56"
// }

parseAmount("CHF 1'234.50"); // 1234.5
parseAmount("₹1,23,456.00"); // 123456
parseAmount("1 234,56 zł");  // 1234.56
parseAmount("($5.00)");      // -5
parseAmount("Free");         // null
```

CommonJS works too:

```js
const { parsePrice } = require("@victor-studios/parse-price");
```

### Example: reading an order total in a content script

```ts
import { parsePrice, savings } from "@victor-studios/parse-price";

function readTotal(): number | null {
  const el = document.querySelector("[data-testid='order-total'], .order-total, #total");
  return el?.textContent ? (parsePrice(el.textContent)?.amount ?? null) : null;
}

const before = readTotal(); // "Order total: 1.299,00 €"  → 1299
// ...the shopper applies a code...
const after = readTotal();  // "Order total: 1.169,10 €"  → 1169.1

if (before !== null && after !== null) {
  console.log(`saved ${savings(before, after)}`); // saved 129.9
}
```

## Tricky formats

| Text | `amount` | `currency` | Why |
| --- | --- | --- | --- |
| `$1,234.56` | 1234.56 | USD (ambiguous) | Both separators present: the last one is the decimal. |
| `1.234,56 €` | 1234.56 | EUR | Same rule, other way round. |
| `1 234,56 €` | 1234.56 | EUR | A space (plain, no-break, narrow or thin) groups when exactly three digits follow. |
| `CHF 1'234.50` | 1234.5 | CHF | Swiss apostrophe grouping, straight or typographic. |
| `₹1,23,456.00` | 123456 | INR | Indian lakh grouping. |
| `¥12,800` | 12800 | JPY (ambiguous) | One separator, three digits after it: grouping. |
| `12,50 zł` | 12.5 | PLN | One separator, two digits after it: decimal. |
| `0,125` | 0.125 | none | A leading zero cannot be a thousands group. |
| `€ 5,-` | 5 | EUR | Dutch and German "no cents" dash. |
| `١٬٢٣٤٫٥٦ ر.س` | 1234.56 | SAR | Arabic-Indic digits and separators. |
| `2 x $5.00` | 5 | USD (ambiguous) | The number touching the currency wins. |
| `Pack of 3 R 20` | 20 | ZAR | Both numbers touch a symbol equally; the one after a leading symbol wins. |
| `$5.00 CAD` | 5 | CAD | An ISO code in the text settles an ambiguous symbol. |
| `(5,00 €)` | -5 | EUR | Accounting brackets. |

## API reference

### `parsePrice(text, options?) → ParsedPrice | null`

Returns `null` when the text contains no usable number.

```ts
interface ParsedPrice {
  amount: number;                 // major units; negative for "-$5" or "($5)"
  currency: string | null;        // ISO 4217 code, or null if the text names none
  symbol: string | null;          // the symbol or code as written: "€", "US$", "kr", "CHF"
  candidates: readonly string[];  // every code the symbol can mean
  currencyAmbiguous: boolean;     // true when `currency` is the default pick among several
  raw: string;                    // the number as written: "1.234,56"
}
```

Options (`ParsePriceOptions`):

| Option | Meaning |
| --- | --- |
| `decimalSeparator: "." \| ","` | Skip the guess when you know the locale. |
| `preferredCurrencies: string[]` | ISO codes that win when a symbol is ambiguous, in order. `["CAD"]` makes `"$5"` Canadian. |

### `parseAmount(text, options?) → number | null`

Just the amount. Takes the same options as `parsePrice`.

### `savings(before, after) → number`

`before - after`, rounded to two decimals, never negative. Throws a `TypeError` unless both arguments are finite numbers, so a `NaN` from a failed parse cannot pass through as a result.

## Currency detection

- **ISO codes** (`USD`, `CHF`, `AED`, ...) must be uppercase whole words. `"all 5 items"` is not Albanian lek.
- **Unambiguous symbols**: `€ ₹ ₽ ₺ ₴ ₪ ₫ ฿ ₱ ₦ zł Kč Ft RM Rp R$ US$ CA$ A$ NZ$ HK$ S$ NT$ MX$ CN¥ JP¥` and others. The full table is in [`src/currencies.ts`](https://github.com/victor-studios/parse-price/blob/main/src/currencies.ts).
- **Ambiguous symbols** return the conventional default and set `currencyAmbiguous`: `$` → USD, `¥` → JPY, `£` → GBP, `kr` → SEK, `Rs` → INR. Use `preferredCurrencies`, or the page's own currency metadata, when it matters.
- A dollar or yen sign decorated with letters the library does not know (`RD$`, `BR$`) is reported as `symbol` with `currency: null` rather than guessed as USD.

## Limits

- **`1.234` and `1,234` are read as 1234.** A single separator followed by exactly three digits is treated as grouping, because on shop pages that is far more common than a three-decimal price. For three-decimal currencies (KWD, BHD, OMR, TND, JOD) pass `decimalSeparator`.
- **Amounts are JavaScript numbers.** That is fine for display and comparison; for accounting, convert to integer minor units yourself. `raw` gives you the original digits.
- **One price per call.** With several prices in the text you get the first one that sits next to a currency. Pass the smallest element you can.
- It does not read spelled-out amounts ("twenty dollars"), ranges as ranges, or cryptocurrencies.
- It does not convert between currencies.

## Testing

`npm test` runs the example tables and a seeded property test that formats random amounts with `Intl.NumberFormat` in 54 locales (symbol, narrow symbol, code; standard and accounting sign) and checks that every one parses back to the same amount. Reproduce a failure with `FUZZ_SEED=<seed> npm test`; run longer with `FUZZ_RUNS=5000`.

## Alternatives

- [price-parser](https://github.com/scrapinghub/price-parser) (Python, from Zyte) is the closest equivalent and the more battle-tested of the two. It returns a `Decimal` instead of a float and handles oddities this library does not, such as a euro sign used as the decimal separator. If you scrape in Python, use it.
- [currency.js](https://github.com/scurker/currency.js) is for money arithmetic and formatting without float errors. You tell it the separator and decimal; it does not work them out. Parse here, calculate there.
- [accounting.js](https://github.com/openexchangerates/accounting.js) has `unformat()`, which takes the decimal separator as an argument rather than detecting it, and does not report a currency.
- `Intl.NumberFormat` formats numbers for any locale but has no parse method.

## Contributing and security

Real-world strings that parse wrong, new currency symbols and locale fixes are welcome; see the repository's [CONTRIBUTING.md](https://github.com/victor-studios/parse-price/blob/main/CONTRIBUTING.md). Report vulnerabilities privately, as described on the [Security](/project/security) page.
