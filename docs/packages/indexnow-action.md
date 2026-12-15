# indexnow-action

A GitHub Action and CLI that submits your sitemap to [IndexNow](https://www.indexnow.org/) after each deploy, and fails the build if a canonical or `og:url` tag points at localhost or a staging host.

[GitHub](https://github.com/victor-studios/indexnow-action) · TypeScript · GitHub Action and CLI · Node 20.12 or newer for the CLI · no dependencies · MIT

## What it does

- Follows sitemap index files, however many shards, and sends URLs in batches of 10,000 (the protocol limit).
- Sends only what IndexNow will accept: duplicates are dropped, and URLs on another host are skipped and listed.
- Checks your key file first, so a missing or wrong `<key>.txt` is reported as that, not as a bare 403.
- Scans the built site for canonical, `og:url`, JSON-LD, sitemap, `llms.txt` and `robots.txt` URLs on localhost, private addresses or hosts you name. When it finds one, nothing is submitted.

::: info Google does not use IndexNow
Submitting here does nothing for Google Search. IndexNow is read by Microsoft Bing, Yandex, Naver, Seznam.cz and Yep. IndexNow tells an engine that a URL changed; it does not promise the URL will be crawled or indexed.
:::

## Use it today

```yaml
jobs:
  submit:
    runs-on: ubuntu-latest
    steps:
      - uses: victor-studios/indexnow-action@v0
        with:
          host: example.com
          key: ${{ vars.INDEXNOW_KEY }}
```

Try it first with `dry-run: "true"`. The npm package `@victor-studios/indexnow-action` (CLI command `indexnow-submit`) is not published yet; the [README](https://github.com/victor-studios/indexnow-action#readme) explains how to build the CLI from a clone, and lists every input.
