---
layout: home

hero:
  name: Victor Studios
  text: Open source
  tagline: Victor Studios is a small design and engineering studio that builds websites, apps and AI products. These are the libraries and tools we have published from that work, with the limits written down.
  actions:
    - theme: brand
      text: Browse the packages
      link: /packages/
    - theme: alt
      text: All repositories on GitHub
      link: https://github.com/victor-studios?tab=repositories&type=source

features:
  - title: safe-redirect-check
    details: An SSRF-safe fetch that refuses private addresses at every redirect hop, and a redirect-chain auditor that labels each hop. TypeScript, Apache-2.0.
    link: /packages/safe-redirect-check
    linkText: Read the guide
  - title: parse-price
    details: Turns "1.234,56 €", "CHF 1'234.50" or "₹1,23,456" into a number and a currency code, working out the decimal separator from context. TypeScript, MIT.
    link: /packages/parse-price
    linkText: Read the guide
  - title: next-indexing-kit
    details: One switch for whether a Next.js App Router site may be indexed, and a test that fails if any page disagrees with it. TypeScript, MIT.
    link: /packages/next-indexing-kit
    linkText: Read the guide
---

## All projects

Ten repositories, each with its own README and licence. The three marked **Focus** have full guides on this site; the others have a short page and a link to their repository.

<ProjectCards filter="all" />

::: info Release status
safe-redirect-check (`@victor-studios/safe-redirect-check`), parse-price (`@victor-studios/parse-price`) and next-indexing-kit (`next-indexing-kit`) are on npm. The other packages are not on npm or another registry yet; each of their pages says how to use the code from GitHub.
:::
