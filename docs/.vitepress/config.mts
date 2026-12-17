import { defineConfig } from "vitepress";

const repo = "https://github.com/victor-studios";

export default defineConfig({
  title: "Victor Studios Open Source",
  description: "Documentation for Victor Studios open-source packages",
  lang: "en",
  base: "/open-source/",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", href: "/open-source/favicon.svg", type: "image/svg+xml" }],
    ["meta", { name: "theme-color", content: "#ff6a00" }],
  ],

  vite: {
    define: {
      // Netlify sets NETLIFY=true during its builds. The "Powered by Netlify" badge is shown only
      // when the site is actually built and hosted there; see README.md.
      __HOSTED_ON_NETLIFY__: JSON.stringify(process.env.NETLIFY === "true" || process.env.SHOW_NETLIFY_BADGE === "true"),
    },
  },

  themeConfig: {
    siteTitle: "Victor Studios · Open source",
    logo: "/favicon.svg",

    nav: [
      {
        text: "Packages",
        items: [
          { text: "safe-redirect-check", link: "/packages/safe-redirect-check" },
          { text: "parse-price", link: "/packages/parse-price" },
          { text: "next-indexing-kit", link: "/packages/next-indexing-kit" },
          { text: "All projects", link: "/packages/" },
        ],
      },
      {
        text: "Project",
        items: [
          { text: "Contributing", link: "/project/contributing" },
          { text: "Code of Conduct", link: "/project/code-of-conduct" },
          { text: "Security", link: "/project/security" },
        ],
      },
    ],

    sidebar: [
      {
        text: "Focus packages",
        items: [
          { text: "safe-redirect-check", link: "/packages/safe-redirect-check" },
          { text: "parse-price", link: "/packages/parse-price" },
          { text: "next-indexing-kit", link: "/packages/next-indexing-kit" },
        ],
      },
      {
        text: "More projects",
        items: [
          { text: "affiliate-stand-down", link: "/packages/affiliate-stand-down" },
          { text: "coupon-field-finder", link: "/packages/coupon-field-finder" },
          { text: "honest-lint", link: "/packages/honest-lint" },
          { text: "indexnow-action", link: "/packages/indexnow-action" },
          { text: "launch-directories", link: "/packages/launch-directories" },
          { text: "safe-fetch-mcp", link: "/packages/safe-fetch-mcp" },
          { text: "safe-ui-blocks", link: "/packages/safe-ui-blocks" },
          { text: "site-door", link: "/packages/site-door" },
        ],
      },
      {
        text: "Project",
        items: [
          { text: "All packages", link: "/packages/" },
          { text: "Contributing", link: "/project/contributing" },
          { text: "Code of Conduct", link: "/project/code-of-conduct" },
          { text: "Security", link: "/project/security" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: repo }],

    editLink: {
      pattern: `${repo}/open-source/edit/main/docs/:path`,
      text: "Suggest a change to this page",
    },

    outline: { level: [2, 3] },

    // Local search for now. To switch to Algolia DocSearch once the site is accepted
    // (https://docsearch.algolia.com/apply/), replace this block with:
    //
    // search: {
    //   provider: "algolia",
    //   options: {
    //     appId: "YOUR_APP_ID",
    //     apiKey: "YOUR_SEARCH_ONLY_API_KEY", // the public, search-only key
    //     indexName: "victor-studios-open-source",
    //   },
    // },
    search: { provider: "local" },

    footer: {
      message: "Code released under the MIT or Apache-2.0 licence, as stated in each repository.",
      copyright: "© Victor Studios",
    },
  },
});
