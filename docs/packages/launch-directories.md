# launch-directories

A list of places where you can submit a startup, an app or an AI tool, kept as data. Each row says how you submit, what it costs, whether a CAPTCHA was seen, and when the link was last checked.

[GitHub](https://github.com/victor-studios/launch-directories) · CSV and typed JSON · code MIT, data CC BY 4.0 · npm package not yet published

## What it does

- One row per place, with fields you can filter: `method`, `cost`, `captcha`, `status`, `checked_at`.
- Unknown stays unknown. Where a fact could not be read from the page, the row says `unknown` instead of guessing.
- A dead list keeps places that were found dead, parked or repurposed, with the reason, so they are not added again.
- A scheduled GitHub Action re-checks the links and opens a pull request with what changed.
- Every row names its source, and `SOURCES.md` gives the licence of each one.

The current counts, by category, are at the top of the [README](https://github.com/victor-studios/launch-directories#readme).

## Use it today

Open a list in the repository's `lists/` folder, or open `data/directories.csv` in any spreadsheet. A typed JSON package, `@victor-studios/launch-directories`, is planned but not published yet.

When you republish the data, credit it as the [licence section](https://github.com/victor-studios/launch-directories#licence) asks.

## How far to trust it

- `status` comes from an automated request, not a visit. `alive` means the page answered with content.
- `method`, `cost` and `captcha` were read by a script and can change the day after.
- A listing can be accepted, ignored or rejected. The list says where the door is, not that it opens.
