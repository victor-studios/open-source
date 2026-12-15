# site-door

Let AI agents use your existing backend, safely, from one file.

[GitHub](https://github.com/victor-studios/site-door) · Node, Python, PHP and Ruby · one dependency-free file per language · Apache-2.0 · 0.1.0, not yet on any registry

## What it does

1. **A door.** Your own functions, served as [MCP](https://modelcontextprotocol.io) tools over plain HTTP `POST`. No SDK, no session store, no long-lived connection.
2. **A signed user on each call.** When the agent acts for one of your signed-in users, the call says who, with an HMAC your server checks. Your tool gets `ctx.user.id` and decides what that user may touch.
3. **Signed change events with an outbox.** When a record changes, your server pushes a signed event. If the other side is down, the event waits and goes later, in order.

All four languages speak the same wire format, written down in `SPEC.md` and pinned by shared test vectors. The wire format is version 1; the package APIs may still change before 1.0.

## Use it today

For Node: `cd packages/node && npm install && npm run build` in a clone, then `npm install /path/to/site-door/packages/node` in your project. The [README](https://github.com/victor-studios/site-door#readme) covers the other languages.

## What it does not do

- It is a subset of MCP, not an MCP SDK: tools only, with no resources, prompts, sampling or sessions.
- No OAuth. Access is a static bearer key that suits a server-to-server link you set up once.
- The signed user is asserted by the caller. Your tool code must scope every query by `ctx.user.id`.
- No rate limiting, no audit log and no HTTPS; those belong to your framework and proxy.
