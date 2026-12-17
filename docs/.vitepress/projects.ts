export interface Project {
  name: string;
  summary: string;
  languages: string;
  licence: string;
  focus?: boolean;
}

// One sentence per project, taken from each repository's own description and README.
export const projects: Project[] = [
  {
    name: "safe-redirect-check",
    summary:
      "An SSRF-safe fetch that refuses private addresses at every redirect hop, and a redirect-chain auditor that labels each hop.",
    languages: "TypeScript",
    licence: "Apache-2.0",
    focus: true,
  },
  {
    name: "parse-price",
    summary:
      "Turns “1.234,56 €”, “CHF 1'234.50” or “₹1,23,456” into a number and a currency code, working out the decimal separator from context.",
    languages: "TypeScript",
    licence: "MIT",
    focus: true,
  },
  {
    name: "next-indexing-kit",
    summary:
      "One switch for whether a Next.js App Router site may be indexed, and a test that fails if any page disagrees with it.",
    languages: "TypeScript",
    licence: "MIT",
    focus: true,
  },
  {
    name: "affiliate-stand-down",
    summary:
      "Detects whether a shopper already arrived through another affiliate, cashback or coupon site, so a browser extension stands down instead of overwriting their click.",
    languages: "TypeScript",
    licence: "MIT",
  },
  {
    name: "coupon-field-finder",
    summary:
      "Finds the coupon box, the Apply button and the order total on a checkout page without per-store selectors. Private preview.",
    languages: "TypeScript",
    licence: "MIT",
  },
  {
    name: "honest-lint",
    summary:
      "Lints markdown articles for evidence and substance: real sources, depth, stock phrasing, stale prices, near-duplicate pages and made-up coupon codes.",
    languages: "TypeScript",
    licence: "MIT",
  },
  {
    name: "indexnow-action",
    summary:
      "A GitHub Action and CLI that submits your sitemap to IndexNow in batches, and fails the build if a canonical or og:url points at localhost or staging.",
    languages: "TypeScript",
    licence: "MIT",
  },
  {
    name: "launch-directories",
    summary:
      "A link-checked list of places to submit a startup, app or AI tool, as CSV and typed JSON, with how to submit, cost, CAPTCHA and when each link was last checked.",
    languages: "TypeScript, data",
    licence: "MIT code, CC BY 4.0 data",
  },
  {
    name: "safe-fetch-mcp",
    summary:
      "An MCP fetch server that refuses private, loopback and cloud metadata addresses at every redirect hop, with the same fetch tool as the reference server.",
    languages: "TypeScript",
    licence: "Apache-2.0",
  },
  {
    name: "safe-ui-blocks",
    summary:
      "A closed, size-limited set of UI blocks that a language model may send as JSON and an app may draw without trusting it.",
    languages: "TypeScript, Dart",
    licence: "MIT",
  },
  {
    name: "site-door",
    summary:
      "Lets AI agents use an existing backend safely: MCP tool calls over HTTP, HMAC-signed users on each call, and signed change events with an outbox.",
    languages: "TypeScript, Python, PHP, Ruby",
    licence: "Apache-2.0",
  },
];
