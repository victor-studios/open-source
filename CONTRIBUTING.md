# Contributing

Thank you for helping. This page covers every Victor Studios open-source repository. Each repository also has its own `CONTRIBUTING.md` with its setup commands and the kinds of contribution it needs most; where the two differ, follow the repository's own file.

## Before you start

- **Bugs:** open an issue in the repository concerned. Include the version or commit you used, a minimal reproduction (input, code, or a failing test), what you expected and what happened. Please leave out personal data, keys and tokens.
- **Security problems:** do not open a public issue. See [Security](https://victor-studios.github.io/open-source/project/security).
- **New features:** open an issue first and describe the problem you want to solve. Most of these packages are deliberately small, and a short discussion saves you writing code that will not be merged.
- **Documentation fixes:** a pull request is welcome straight away. On this site, the "Suggest a change to this page" link at the bottom of each page opens the right file.

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Make a focused change: one fix or one feature per pull request.
3. Add or update tests for any change in behaviour.
4. Run the checks the repository's CI runs. For the TypeScript packages that is usually:

   ```sh
   npm ci
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

   `npm run format` fixes formatting where the repository uses Biome.
5. Update the README or `CHANGELOG.md` if users will notice the change.
6. Open the pull request and describe what changed and why.

A maintainer will review it. We may ask for changes, and we may decline a change that does not fit a package's scope; when we do, we will say why.

## Facts and data

Several packages ship data: network lists, currency tables, crawler names, directory rows. When you add or change a fact, link to the source it came from, such as the operator's or network's own documentation. Please do not add estimates or guesses.

## Licence

By contributing, you agree that your contribution is licensed under the licence of the repository you contribute to (MIT or Apache-2.0, and CC BY 4.0 for the data in `launch-directories`).

## Conduct

Everyone taking part is expected to follow the [Code of Conduct](https://victor-studios.github.io/open-source/project/code-of-conduct).

## This documentation site

The site is built with [VitePress](https://vitepress.dev). To work on it:

```sh
git clone https://github.com/victor-studios/open-source.git
cd open-source
npm ci
npm run dev
```

Pages live in `docs/`. Package guides are written from each package's README and source; if you change one, check it against the repository it describes.
