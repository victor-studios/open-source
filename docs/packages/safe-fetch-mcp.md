# safe-fetch-mcp

An MCP fetch server for AI agents that will not fetch your internal network.

[GitHub](https://github.com/victor-studios/safe-fetch-mcp) · TypeScript · stdio and streamable HTTP · Apache-2.0 · 0.1.0, coming to npm as `@victor-studios/safe-fetch-mcp`

## What it does

- The same `fetch` tool as the reference MCP fetch server: the arguments `url`, `max_length`, `start_index` and `raw`, the same defaults, the same output and the same paging note. Prompts and tool approvals written for the reference server still fit.
- Every request and every redirect hop goes through `createSafeFetch` from [safe-redirect-check](/packages/safe-redirect-check). Private, loopback, link-local, cloud metadata and reserved addresses are refused in any spelling (decimal, octal, hex, IPv4-mapped IPv6, NAT64), and the DNS answer is checked at the moment of connection, so DNS rebinding has nothing to exploit.
- Refusals are written for the model, with a code and a reason, for example `Refused [NON_PUBLIC_ADDRESS]: ... Retrying will not help.`
- Limits on body size, per-hop and total time, and redirects. Optional host allow and block lists.
- `--compat-tools` adds `fetch_html`, `fetch_markdown`, `fetch_text` and `fetch_json`, the tool names of the popular npm fetch servers.
- Checks robots.txt before fetches the model starts, as the reference server does.

## Why

A fetch tool lets text the model has read choose which URLs your machine requests. MCP fetch servers have had SSRF problems, for example CVE-2025-65513 in `mcp-fetch-server` 1.0.2 and earlier, and the reference Python server added a private-address guard in October 2026. safe-fetch-mcp brings the reference tool, with that kind of guard, to setups that run Node through `npx`.

## Install

Once it is on npm, add it to your MCP client. For Claude Desktop, in `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "fetch": {
      "command": "npx",
      "args": ["-y", "@victor-studios/safe-fetch-mcp"]
    }
  }
}
```

The [README](https://github.com/victor-studios/safe-fetch-mcp#setup) has the Cursor and VS Code versions, the HTTP transport and every option. Until the first npm release, clone the repository, run `npm install && npm run build`, and point the client at `node /path/to/safe-fetch-mcp/dist/cli.js`.

## What it does not do

- "Public" is not "harmless": your own internet-facing admin panel is public. Use `--block-hosts` and `--block-addresses` for those.
- No proxy support, and it does not run JavaScript or follow `<meta refresh>`.
- It protects your network, not the model: fetched pages can still carry prompt injection.
