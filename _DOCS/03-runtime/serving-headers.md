# Serving headers — the console's browser contract

The scanner console is a high-value target: it can display target data and
trigger scans. These headers are the browser-side hardening contract.

## Headers

| Header | Value | Why |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'` | Block injected scripts; no framing |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Force TLS (production) |
| `X-Content-Type-Options` | `nosniff` | No MIME sniffing |
| `Referrer-Policy` | `no-referrer` | Don't leak scan ids/URLs |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolation |
| `Cross-Origin-Resource-Policy` | `same-origin` | Isolation |

## Cookies

- Session cookie: `HttpOnly`, `Secure` (production), `SameSite=Lax`, scoped to
  the console origin.
- No secrets in cookies; no long-lived tokens in `localStorage`.

## CORS

- No wildcard `Access-Control-Allow-Origin`.
- The API and console share one origin; cross-origin access is denied by default.

## Rules

- Evidence is rendered as sanitized text/preformatted blocks, never as raw HTML.
- Downloading a report is an attachment with `Content-Disposition`, not inline.
- These headers are set by the proxy and verified by the e2e `platform` specs.
