# Victor Studios open source

Documentation for Victor Studios open-source packages: **https://victor-studios.github.io/open-source/**

The site has full guides for the three focus packages, [safe-redirect-check](https://github.com/victor-studios/safe-redirect-check), [parse-price](https://github.com/victor-studios/parse-price) and [next-indexing-kit](https://github.com/victor-studios/next-indexing-kit), short pages for the other projects, and the Contributing, Code of Conduct and Security pages that apply to all of them.

Every page is written from the package's own README and source. If a page and its repository disagree, the repository is right; please open an issue here.

## Work on the site

```sh
npm ci
npm run dev      # local server with hot reload
npm run build    # static site in docs/.vitepress/dist
npm run preview  # serve the built site
```

| Path | What it is |
| --- | --- |
| `docs/index.md` | Home page |
| `docs/packages/` | One page per project |
| `docs/project/` | Contributing, Code of Conduct and Security (included from the files at the repository root) |
| `docs/.vitepress/projects.ts` | The project list used by the cards |
| `docs/.vitepress/config.mts` | Navigation, sidebar and search |
| `.github/workflows/deploy.yml` | Builds and deploys to GitHub Pages on every push to `main` |

## Hosting

The site is a static build, hosted on GitHub Pages. Hosting can move to Netlify, for example under Netlify's open-source plan:

- Build command `npm run build`, publish directory `docs/.vitepress/dist`.
- The site is built for the `/open-source/` path. On a domain of its own, change `base` in `docs/.vitepress/config.mts` to `/`.
- Netlify's open-source plan asks for a link back to Netlify on the site. The footer component `docs/.vitepress/theme/components/NetlifyBadge.vue` shows a "Powered by Netlify" badge automatically when the site is built on Netlify (Netlify sets `NETLIFY=true` during builds). On GitHub Pages it stays hidden, so the site never names a host it is not on. To show it anyway, build with `SHOW_NETLIFY_BADGE=true`.

## Search

Search uses VitePress's built-in local search. `docs/.vitepress/config.mts` has a commented block for Algolia DocSearch, ready for when the site is accepted into the DocSearch programme.

## Licence

The site's code and text are under the [MIT licence](LICENSE). Each package has its own licence, stated in its repository.

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md).
