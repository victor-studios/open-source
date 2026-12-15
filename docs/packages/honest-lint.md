# honest-lint

A linter for markdown articles that checks evidence and substance, not just wording.

[GitHub](https://github.com/victor-studios/honest-lint) · TypeScript · CLI, GitHub Action and library · Node 20.12 or newer · no dependencies · MIT · not yet on npm

## What it does

Style linters say a sentence is passive. honest-lint reports that an article has too few real sources, quotes prices nobody has re-checked within your limit, claims "we tested" with no test on the page, names a coupon code that is not on your allowed list, or is mostly the same as another article. It runs before you publish, with no network calls and no AI.

Rule groups cover sources (minimum count, https only, no forums as sources, a primary source for news), depth, wording (stock phrases, unsupported first-hand and review claims), freshness of prices, near-duplicates, coupon codes, structure and front matter. Thresholds are configurable, and an exception is written as a comment next to the sentence it applies to, where a reviewer can see it.

## Use it today

As a GitHub Action, from the `v0` tag:

```yaml
- uses: victor-studios/honest-lint@v0
```

The npm package `@victor-studios/honest-lint` is not published yet. Once it is, the command is `npx honest-lint content/`. Until then, build it from a clone; the [README](https://github.com/victor-studios/honest-lint#readme) has the steps and the full rule list.

## Limits

- It does not open your sources. It checks that evidence is listed and plausible; a person checks that it is true.
- Thresholds such as word counts and source counts are one publisher's bar, not a search-engine rule. Change them to suit your site.
- Wording rules are English-only and pattern-based, so they miss paraphrases and can flag an innocent sentence.
- Near-duplicate detection only sees the files in one run.
