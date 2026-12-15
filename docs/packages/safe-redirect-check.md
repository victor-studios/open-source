---
title: safe-redirect-check
description: An SSRF-safe fetch that refuses private addresses at every redirect hop, and a redirect-chain auditor that labels each hop.
---

# safe-redirect-check

An SSRF-safe `fetch` that refuses private addresses at every redirect hop, and a redirect-chain auditor that labels each hop.

[GitHub](https://github.com/victor-studios/safe-redirect-check) · TypeScript · Node 20.18.1 or newer · Apache-2.0 · version 0.1.0

<NotOnNpm name="safe-redirect-check" repo="safe-redirect-check" />

It contains two tools for servers that fetch URLs they did not write:

1. **An SSRF-safe `fetch`** that refuses to reach private, loopback, link-local or otherwise non-public addresses, at the first request and at every redirect hop. The check runs on the DNS answers the socket actually connects to, so a hostname cannot resolve to something else between the check and the connection.
2. **A redirect-chain auditor** that follows a link hop by hop and reports where it ended, how many redirects there were, which hops were affiliate networks, which carried tracking parameters, and whether it failed by timeout, DNS, SSRF block, rate limit or HTTP error.

It is built on [undici](https://github.com/nodejs/undici), its only runtime dependency, and ships TypeScript types.

## Install

The package is not on npm yet. Until it is, build it from the repository and install the folder:

```sh
git clone https://github.com/victor-studios/safe-redirect-check.git
cd safe-redirect-check
npm ci
npm run build

# then, in your own project
npm install /path/to/safe-redirect-check
```

If you would rather install a file, run `npm pack` in the clone after building and install the `.tgz` it produces.

::: tip Import name
Installed this way, the package keeps the name in its `package.json`, `@victor-studios/safe-redirect-check`, so the examples below import from that. The planned npm name is `safe-redirect-check`; when it is published under that name, the import path changes to match.
:::

`npm install github:victor-studios/safe-redirect-check` does not work yet: the built files are not committed, so the install has nothing to import.

## Quick start: fetch a user-supplied URL

```ts
import { safeFetch, SsrfError } from "@victor-studios/safe-redirect-check/fetch";

try {
  const response = await safeFetch(userSuppliedUrl);
  console.log(response.status, await response.text());
} catch (error) {
  if (error instanceof SsrfError) {
    // error.code: "NON_PUBLIC_ADDRESS", "PROTOCOL_NOT_ALLOWED", "PORT_NOT_ALLOWED", ...
    console.warn(`refused: ${error.code} ${error.url}`);
  } else {
    throw error; // ordinary network error
  }
}
```

With the defaults, all of these are refused:

```ts
await safeFetch("http://169.254.169.254/latest/meta-data/"); // cloud metadata
await safeFetch("http://localhost/admin");                   // resolves to loopback
await safeFetch("http://2130706433/");                       // 127.0.0.1 written as a decimal
await safeFetch("http://[::ffff:10.0.0.1]/");                // IPv4-mapped IPv6
await safeFetch("https://example.com:8443/");                // port not 80 or 443
await safeFetch("file:///etc/passwd");                       // not http(s)
await safeFetch("https://public.example/r");                 // ...if it redirects to any of the above
```

## Quick start: audit a redirect chain

```ts
import { auditRedirects } from "@victor-studios/safe-redirect-check/audit";

const audit = await auditRedirects("https://go.network.example/click?id=123", {
  expectedDomains: ["shop.example"],
  affiliateHosts: ["network.example"],
});

console.log(audit.result);    // "ok"
console.log(audit.redirects); // 2
for (const hop of audit.hops) {
  console.log(hop.status, hop.url, hop.affiliateHost ?? "", hop.trackingParams.join(","));
}

if (audit.landing?.lostDeepLink) {
  console.warn("went through an affiliate network but landed on the bare homepage with no tracking");
}
```

`auditRedirects` never throws for network or HTTP problems; they are results:

| `result` | Meaning |
| --- | --- |
| `ok` | Final response was 2xx (or a 3xx without `Location`), on `expectedDomains` if you gave any. |
| `off_target` | The chain ended fine, but not on one of `expectedDomains`. |
| `blocked` | A hop was refused by the SSRF policy: private address, port, scheme, credentials. |
| `dns_error` | A host did not resolve. |
| `timeout` | A hop did not answer within `timeoutMs`. |
| `rate_limited` | HTTP 429, or a 403 carrying a known bot-protection header. |
| `http_error` | Connection failure, unparseable redirect, or a final status outside 200–399. |
| `redirect_loop`, `too_many_redirects` | As named. |
| `invalid_url` | The starting URL could not be parsed. |

Each `Hop` has `url`, `host`, `status`, `location`, `affiliateHost`, `trackingParams` and `downgrade` (https → http).

### Example: a nightly link check

```ts
import { auditRedirects } from "@victor-studios/safe-redirect-check";

const links = [
  { id: 1, url: "https://go.network.example/click?id=123", domains: ["shop.example"] },
  { id: 2, url: "https://other-shop.example/spring-sale", domains: ["other-shop.example"] },
];

for (const link of links) {
  const audit = await auditRedirects(link.url, { expectedDomains: link.domains, timeoutMs: 6000 });
  if (audit.result === "rate_limited" || audit.result === "timeout") continue; // try again tomorrow
  if (audit.result !== "ok" || audit.landing?.lostDeepLink) {
    console.log(`link ${link.id}: ${audit.result} ${audit.detail ?? "lost deep link"} (${audit.finalUrl})`);
  }
}
```

## API reference

The package has three entry points: the root (everything), `/fetch` and `/audit`.

### `/fetch`

| Export | What it does |
| --- | --- |
| `safeFetch(url, init?)` | Fetch with the default policy and a shared connection pool. |
| `createSafeFetch(options?)` | Your own instance: `{ fetch, fetchHop, validateUrl, agent, close }`. |
| `createSafeAgent(policy?)` | Just the guarded undici `Agent`, to pass as `dispatcher` to undici's `fetch` or `request`. |
| `isPublicAddress(ip, rules?)` | `true` if an IP literal is on the public internet. |
| `addressList(entries)` | Build a `BlockList` from addresses and CIDR ranges. |
| `SsrfError` | Thrown on refusal. Has `code` and a credential-free `url`. |

Options for `createSafeFetch`. The policy part also applies to `createSafeAgent` and `auditRedirects`.

| Option | Default | Meaning |
| --- | --- | --- |
| `protocols` | `["http:", "https:"]` | Allowed URL schemes. |
| `allowedPorts` | `[80, 443]` | Allowed ports, or `"any"`. |
| `allowCredentials` | `false` | Allow `user:pass@host` URLs. |
| `allowAddresses` | `[]` | Addresses or CIDRs to treat as public, for example one internal service. |
| `blockAddresses` | `[]` | Extra addresses or CIDRs to refuse. Wins over `allowAddresses`. |
| `blockHosts` | `[]` | Hostnames to refuse before any lookup (subdomains too). |
| `lookup` | `dns.lookup` | Custom resolver. Its answers are still checked. |
| `maxRedirects` | `5` | Redirects followed by `fetch`. |
| `timeoutMs` | `10000` | Per-hop time limit until response headers. `0` disables. |

`init` is undici's `RequestInit` without `dispatcher`. `redirect: "manual"` and `"error"` work as in the standard.

When following redirects, `fetch` behaves like the fetch standard: a 303 (and a 301 or 302 after `POST`) becomes a `GET` without a body, and `Authorization`, `Cookie` and `Proxy-Authorization` are dropped when the redirect goes to another origin.

### `/audit`

`auditRedirects(url, options?) → Promise<RedirectAudit>`

| Option | Default | Meaning |
| --- | --- | --- |
| `expectedDomains` | none | Domains the chain should end on (subdomains match). |
| `affiliateHosts` | `DEFAULT_AFFILIATE_HOSTS` | Domains to label as affiliate hops. |
| `trackingParams` | `DEFAULT_TRACKING_PARAM_PATTERN` | A `RegExp` or a list of parameter names. |
| `maxRedirects` | `8` | |
| `timeoutMs` | `6000` | Per hop. |
| `method` | `"GET"` | Or `"HEAD"`. Only headers are read either way. |
| `userAgent` | `DEFAULT_USER_AGENT` | Sent on every hop. It names the package and links to the repository. |
| `headers` | `{}` | Extra request headers. |
| `fetchHop` | guarded transport | Replace the function that performs one request. |
| `signal` | none | Aborting it makes the call reject. |
| policy options | as above | `allowedPorts`, `allowAddresses`, `lookup`, ... |

`DEFAULT_AFFILIATE_HOSTS` is a short generic list of well-known network redirect domains. It is a starting point, not a registry: pass your own list for the networks you work with.

Types exported from the root: `AuditOptions`, `AuditResult`, `Hop`, `HopFetch`, `RedirectAudit`, `RequestInit`, `Response`, `SafeFetch`, `SafeFetchOptions`, `SafeRequestInit`, `SsrfErrorCode`, `SsrfPolicy`.

## How the SSRF protection works

1. **URL policy, before anything else.** Scheme, port, credentials and blocked hostnames are checked. If the host is an IP literal it is checked here, because the operating system never does a DNS lookup for a literal. The WHATWG URL parser has already normalised `2130706433`, `0x7f.1` and `0177.0.0.1` to dotted form by then.
2. **DNS guard, at connection time.** The undici `Agent` is given a custom `lookup`. It resolves the name, refuses the connection unless *every* answer is public, and passes the checked answers to the socket. There is no second lookup, so DNS rebinding between "check" and "use" has nothing to exploit. The same guard refuses an IP-literal host, so an agent from `createSafeAgent` is safe on its own.
3. **Every redirect is a new request.** Redirects are followed by hand; each `Location` goes through steps 1 and 2 again.

What counts as public: for IPv4, everything outside the private, loopback, link-local, CGNAT, documentation, benchmarking, multicast and reserved ranges. For IPv6 the rule is an allow-list: only global unicast `2000::/3`, minus documentation, Teredo/IETF and 6to4 ranges. IPv4-mapped (`::ffff:a.b.c.d`), NAT64, unique-local and link-local addresses are therefore all refused.

## Limits

- **It protects the connection, not the response.** There is no response size limit and no content-type check. Read bodies with your own cap.
- **A proxy changes everything.** If you route requests through an HTTP proxy, the guarded socket connects to the proxy and the proxy decides the destination. The library does not read `HTTP_PROXY`.
- **HTTP(S) only.** It does not make other clients (database drivers, `git`, headless browsers) safe.
- **"Public" is not "harmless".** A public address can still be your own internet-facing admin panel. Use `blockHosts` and `blockAddresses` for those.
- **Replacing `fetchHop` in the auditor** removes the DNS guard for that call; the URL policy still applies.
- **The auditor does not run JavaScript** or follow `<meta refresh>` redirects. It sees HTTP redirects only.
- **Be polite.** The default User-Agent says what this is. If you change it to a browser string, you are responsible for respecting the target site's terms and robots rules.

## Alternatives

- [request-filtering-agent](https://github.com/azu/request-filtering-agent) is an `http.Agent`/`https.Agent` that checks the address a request connects to after DNS lookup. It is the mature choice if you use axios, node-fetch or another `http.Agent`-based client. Node's built-in `fetch` does not accept an `http.Agent`; this package covers that case by building on an undici `Agent`.
- [ssrf-req-filter](https://github.com/y-mehta/ssrf-req-filter) is likewise an agent for axios and node-fetch, smaller in scope.
- To crawl a site or a docs folder for broken links, use [linkinator](https://github.com/JustinBeckwith/linkinator), [broken-link-checker](https://github.com/stevenvachon/broken-link-checker) or [lychee](https://github.com/lycheeverse/lychee). `auditRedirects` does not crawl or parse HTML; it is for a list of outbound URLs you already have.

## Contributing and security

See the repository's [CONTRIBUTING.md](https://github.com/victor-studios/safe-redirect-check/blob/main/CONTRIBUTING.md). Please report vulnerabilities privately, as described on the [Security](/project/security) page, not in public issues.
