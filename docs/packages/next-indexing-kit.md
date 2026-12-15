---
title: next-indexing-kit
description: One switch for whether a Next.js App Router site may be indexed, and a test that fails if anything disagrees with it.
---

# next-indexing-kit

One switch for whether a Next.js App Router site may be indexed, and a test that fails if anything disagrees with it.

[GitHub](https://github.com/victor-studios/next-indexing-kit) · TypeScript · Next.js 14, 15 and 16 (App Router) · Node 20.12 or newer · no runtime dependencies · MIT · version 0.1.0

<NotOnNpm name="next-indexing-kit" repo="next-indexing-kit" />

A site tells search engines what to index in at least five places: the robots meta tag on every page, the `X-Robots-Tag` header, `robots.txt`, the sitemap, and `llms.txt`. Before launch they must all say "no". After launch they must all say "yes", except for the pages that are not ready. next-indexing-kit puts all five behind one boolean:

| | `indexable: false` | `indexable: true` |
| --- | --- | --- |
| Page robots meta | `noindex, nofollow` on every page | `index, follow`; `noindex, follow` for pages you mark as not ready |
| `X-Robots-Tag` header | `noindex, nofollow` on every response | not sent |
| `robots.txt` | crawling allowed, no sitemap line | crawling allowed, sitemap named |
| Sitemap | index and shard are valid and empty | sharded by page type, `<lastmod>` only where real |
| `llms.txt` | name and summary, no links | key pages and sections |

A test helper walks every `page.tsx`, resolves each page's robots value the way Next.js does (page first, then the nearest layout), expands dynamic routes with `generateStaticParams`, and fails the run with a list of any page that would be indexable. `next` is a peer dependency, used for its types; `vitest` is an optional peer dependency for the test helper.

## Install

The package is not on npm yet. Until it is, build it from the repository and install the folder:

```sh
git clone https://github.com/victor-studios/next-indexing-kit.git
cd next-indexing-kit
npm ci
npm run build

# then, in your own project
npm install /path/to/next-indexing-kit
```

If you would rather install a file, run `npm pack` in the clone after building and install the `.tgz` it produces.

::: tip Import name
Installed this way, the package keeps the name in its `package.json`, `@victor-studios/next-indexing-kit`, so the examples below import from that. The planned npm name is `next-indexing-kit`; when it is published under that name, the import path changes to match.
:::

`npm install github:victor-studios/next-indexing-kit` does not work yet: the built files are not committed, so the install has nothing to import.

### Next.js versions

The package's own test suite runs on Next.js 16. The repository's CI also builds an example app and runs its indexing lock and HTTP checks on Next.js 14.0.0, the newest 14.x, the newest 15.x and 16, on Node 24. What the older versions need:

- **Next.js 15 and earlier:** the www redirect lives in `middleware.ts` with `export function middleware`, not `proxy.ts`.
- **Next.js 14:** `next.config.ts` is not supported; use `next.config.mjs` (or `.js`). Pass `paramsAsPromise: false` to `describeIndexingLock`, because 14 passes `params` as a plain object.
- **Next.js 15:** run `next build` from the app's own directory.

## Quick start

A complete app with every file below is in [`examples/basic`](https://github.com/victor-studios/next-indexing-kit/tree/main/examples/basic).

### 1. The switch

```ts
// lib/indexing.ts
import { createIndexing } from "@victor-studios/next-indexing-kit";

export const SITE_INDEXABLE = false; // flip on launch day

export const indexing = createIndexing({
  indexable: SITE_INDEXABLE,
  origin: "https://example.com",
  ai: "block-training",   // "allow" (default), "block-training" or "block-all"
  disallow: ["/api/"],
});
```

Make the switch a constant in your code, not an environment variable. Then opening the site is a reviewed pull request, and a stray setting on one deployment cannot do it.

### 2. Pages

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: "Example Guides",
  robots: indexing.siteRobots(), // pages without their own robots value inherit this
};
```

```tsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return indexing.pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,   // becomes an absolute canonical URL
    pass: post.ready,             // false keeps this page noindex after launch too
  });
}
```

### 3. The header

```ts
// next.config.ts
const config: NextConfig = {
  headers: async () => [...indexing.headers()],
};
```

A second lock behind the meta tag. It also covers responses that have no HTML head: images, PDFs, route handlers.

### 4. robots.txt

```ts
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return indexing.robots();
}
```

### 5. Sitemap

```ts
// app/sitemap.xml/route.ts
export const dynamic = "force-static";

export function GET() {
  return indexing.sitemapIndex(listablePages());
}
```

```ts
// app/sitemaps/[shard]/route.ts
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return indexing.sitemapParams(listablePages());
}

export async function GET(_request: Request, { params }: { params: Promise<{ shard: string }> }) {
  return indexing.sitemapShard(listablePages(), (await params).shard);
}
```

`listablePages()` is yours. It returns the pages that may be listed once the site is open:

```ts
[
  { path: "/", type: "pages" },
  { path: "/blog/first-post", type: "blog", lastModified: "2026-03-09" },
]
```

### 6. llms.txt

```ts
// app/llms.txt/route.ts
export const dynamic = "force-static";

export function GET() {
  return indexing.llmsTxt({
    name: "Example Guides",
    description: "Short guides, each written from named sources.",
    hubs: [{ path: "/", title: "Home", note: "Where to start" }],
    headings: { blog: "Guides" },
    pages: listablePages(), // each with a title, and a description if you have one
  });
}
```

### 7. The test

```ts
// tests/indexing.test.ts
import path from "node:path";
import { describeIndexingLock } from "@victor-studios/next-indexing-kit/vitest";
import { GET as llmsTxt } from "../app/llms.txt/route";
import robots from "../app/robots";
import { GET as sitemapIndex } from "../app/sitemap.xml/route";
import { indexing } from "../lib/indexing";
import nextConfig from "../next.config";

describeIndexingLock({
  indexing,
  expectIndexable: false,
  appDir: path.join(import.meta.dirname, "..", "app"),
  importModule: (file) => import(/* @vite-ignore */ file),
  expectUrls: ["/", "/blog/first-post"],
  robots,
  sitemapIndex,
  llmsTxt,
  headers: () => nextConfig.headers?.(),
});
```

`importModule` has to be written in your test file. That way vitest, not Node, imports your pages, so TypeScript, JSX and your path aliases work.

### Launch day

One pull request, two lines:

```diff
- export const SITE_INDEXABLE = false;
+ export const SITE_INDEXABLE = true;
```

```diff
-   expectIndexable: false,
+   expectIndexable: true,
```

If only one of them changes, the test fails. The site cannot open by accident, and it cannot open without the change showing up in review.

## API reference

The package has three entry points: the root, `/vitest` and `/testing`.

### `createIndexing(options) → Indexing`

| Option | Default | Meaning |
| --- | --- | --- |
| `indexable` | required | The switch. Must be `true` or `false`. |
| `origin` | required | The public origin: `https://example.com`. |
| `ai` | `"allow"` | AI crawler policy: `"allow"`, `"block-training"` or `"block-all"`. |
| `disallow` | `[]` | Path prefixes no crawler should fetch: `["/api/"]`. `["/"]` throws; use `indexable: false` to hide a site. |
| `alsoAllow` | `[]` | More crawler names to welcome by name in robots.txt. |
| `alsoBlock` | `[]` | More crawler names to refuse in robots.txt. |
| `shardSize` | `5000` | URLs per sitemap shard (the protocol limit is 50,000). |
| `sitemapsPath` | `"/sitemaps"` | Where shard files are served. |
| `now` | current time | A fixed clock, for tests. |

The returned `Indexing` object:

| Member | What it gives you |
| --- | --- |
| `indexable`, `origin` | The switch as given, and the origin without a trailing slash. |
| `url(path)` | Absolute URL for a path. |
| `siteRobots()` | Robots value for the root layout's metadata. |
| `pageRobots(pass?)` | Robots value for one page. Hidden site: `noindex, nofollow` whatever `pass` says. Open site: `index, follow` when it passes, `noindex, follow` when it does not. |
| `pageMetadata({ title, description, path, pass? })` | Title, description, absolute canonical, robots and Open Graph basics for one page. |
| `headers()` | Spread into `headers()` in `next.config`: the `X-Robots-Tag` lock while hidden, nothing once open. |
| `robots()` | The value for `app/robots.ts`. |
| `listed(pages)` | All pages once open, none while hidden. |
| `sitemapIndex(pages)` | `Response` for `app/sitemap.xml/route.ts`. |
| `sitemapParams(pages)` | `generateStaticParams` for `app/sitemaps/[shard]/route.ts`. |
| `sitemapShard(pages, shard)` | `Response` for one shard; 404 for a shard that does not exist. |
| `llmsTxt(input)` | `Response` for `app/llms.txt/route.ts`. Lists no pages while hidden. |
| `wwwRedirect(request)` | Redirect target for a request on the site's `www.` host, or `null`. For `proxy.ts` or `middleware.ts`. |

A `SitemapPage` is `{ path, type?, lastModified?, alternates? }`. `type` groups pages into shards (default `pages`); `alternates` maps language codes to paths for hreflang.

### Building blocks

Every piece is also exported on its own, and the XML and text builders do not import `next`, so they work in any framework: `buildShards`, `planShards`, `parseShardId`, `sitemapIndexXml`, `shardXml`, `sitemapPath`, `pagesForSitemap`, `realLastmod`, `latestLastmod`, `buildRobots`, `llmsTxt`, `wwwRedirectUrl`, `normalizeOrigin`, `NOINDEX_HEADER`, and the crawler lists `SEARCH_CRAWLERS`, `AI_SEARCH_CRAWLERS`, `AI_USER_AGENTS`, `AI_TRAINING_CRAWLERS`, `AI_CRAWLERS`.

For large sites, `planShards({ stores: count, posts: count })` plans shards from counts and `parseShardId("stores-2.xml")` returns `{ type, part, offset, limit }`, so each shard request reads one slice from your database. Order that query by something stable (an id or a slug), or URLs will move between shards.

### `/vitest`: `describeIndexingLock(options)`

| Option | |
| --- | --- |
| `indexing` | The object from `createIndexing`. |
| `expectIndexable` | What the switch should be. The suite fails if the two differ. |
| `appDir` | Absolute path of your `app` directory. |
| `importModule` | `(file) => import(file)`, written in your test file. |
| `expectUrls` | URLs that must be among those checked, so a loader that returns nothing cannot pass silently. |
| `minRoutes` | Fail unless at least this many URLs were checked. |
| `params` | Params for dynamic routes without `generateStaticParams`: `{ "/shop/[id]": [{ id: "1" }] }`. |
| `skip` | Route patterns to leave out. |
| `robots`, `sitemapIndex`, `llmsTxt`, `headers` | Your real handlers, so the test checks what you serve. `robots` may return the `app/robots.ts` object, the robots.txt text, or a `Response`. |
| `paramsAsPromise` | `false` for Next.js 14, where `params` is a plain object. |

While hidden it checks that no route is indexable, robots.txt allows crawling and names no sitemap, `X-Robots-Tag: noindex` is sent on every path, the sitemap index lists nothing and llms.txt links to nothing. Once open it checks that robots.txt names the sitemap and the site-wide noindex header is gone. A route that cannot be checked is a failure, not a pass.

### `/testing`

The same checks as plain functions that throw, for other test runners: `assertNoIndexableRoutes`, `assertRobotsWhileHidden`, `assertSitemapEmpty`, `assertLlmsTxtEmpty`, `assertNoindexHeader`, plus `checkRoutes`, `isIndexable` and `parseRobotsTxt` (reads a robots.txt file as RFC 9309 defines its groups).

## Behaviour worth knowing

- **Hidden does not mean blocked.** While the site is hidden, `robots.txt` still allows crawling. A crawler that is blocked in robots.txt never fetches the page, so it never sees `noindex`, and a search engine can still list a blocked URL it found through a link.
- **`<lastmod>` is written only for a real date.** An empty value, a day that does not exist, zero, a number that looks like Unix seconds, or a moment more than a day in the future is left out. There is no fallback to the build time.
- **Sitemaps are stable and clean.** Pages are sorted by path inside a type; paginated URLs, paths with `//` and duplicates are dropped; only `<loc>`, `<lastmod>` and hreflang alternates are written.
- **AI crawler groups are the authors' reading of what each operator has published, and will go out of date.** Check a name against the operator's own documentation before you rely on it. For a comprehensive list, see [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) and pass names through `alsoBlock`. robots.txt is a request; it does not stop a crawler that ignores it.
- **llms.txt is a proposal, not a standard,** and there is no evidence that any particular assistant reads it. It is cheap to serve; do not expect it to change anything measurable.
- **The www redirect** only redirects the site's own `www.` host and builds the target from your configured origin, so a forged `Host` header cannot appear in a `Location` header.

## Limits

- **App Router only.** Pages Router routes are not seen.
- **Tested on Next.js 14, 15 and 16.** CI covers 14.0.0, the newest 14.x and 15.x, and 16; minor versions in between are not tested one by one.
- **You supply the page list.** The kit does not discover routes for the sitemap.
- **No image, video or news sitemap extensions.** hreflang alternates are supported.
- **The route check reads metadata; it does not render.** It does not see a `<meta name="robots">` tag written by hand in JSX, or robots values that depend on the request. The `X-Robots-Tag` header is the backstop for both.
- **`noindex` is not access control.** A hidden site is still public to anyone with the URL. Put a staging site behind authentication if its content is private.

## Alternatives

- [next-sitemap](https://github.com/iamvishnusankar/next-sitemap) needs far less wiring: it reads your build output and writes the sitemap and robots.txt for you, supports the Pages Router, and handles news, image and video sitemaps. If your site is already public and you only need a sitemap, it is the simpler choice.
- The Next.js built-ins (`app/sitemap.ts`, `app/robots.ts`) need no package at all and are enough for a small site that was never meant to be hidden.

What this kit adds is a single place that decides whether the site is indexable, every surface reading from it, and a test that proves they agree.

## Contributing and security

Bug reports and focused pull requests are welcome; see the repository's [CONTRIBUTING.md](https://github.com/victor-studios/next-indexing-kit/blob/main/CONTRIBUTING.md). Report vulnerabilities privately, as described on the [Security](/project/security) page.
