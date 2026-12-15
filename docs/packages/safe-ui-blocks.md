# safe-ui-blocks

A small, closed set of UI blocks that a language model may send as JSON, and that your app may draw without trusting the model.

[GitHub](https://github.com/victor-studios/safe-ui-blocks) · TypeScript (Zod schema) and Dart (Flutter renderer) · MIT · not yet on npm or pub.dev

## What it does

- 18 blocks, data only: headings, text, images, facts, prices, ratings, tables, charts, actions and more. Every string and list is size-limited, and only https addresses are allowed.
- `packages/schema` checks a view on the server with `parseView`, which never throws.
- `packages/flutter` draws a view with plain Material widgets and runs the same checks again before it draws. A view that fails is not drawn at all.
- A shared fixture file of accepted and refused views tests both packages, so they cannot drift apart.

```ts
import { parseView } from "@victor-studios/safe-ui-blocks";

const result = parseView(modelOutput);
if (result.ok) send(result.view);
else console.warn(result.errors);
```

## Limits

- It checks shape and safety, not facts. A valid view can still contain a wrong price.
- It does not check where an https address leads. Allow only hosts you trust if that matters.
- An `action` label can differ from the words it sends; treat those words as untrusted input.
- No input fields, no state and no streaming.

Both packages are not published yet; the [README](https://github.com/victor-studios/safe-ui-blocks#readme) describes every block and its limits.
