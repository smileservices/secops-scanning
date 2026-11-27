# Spikes — open go/no-go questions

A spike is a time-boxed investigation that answers one question with evidence.
The question and its outcome live here; the evidence lives in `spikes/`.

## Register

| ID | Question | Status | Outcome | Evidence |
|---|---|---|---|---|
| `SP-01` | Can a curated check set prove OWASP-Top-10 basics without mutating target data? | `open` | — | `spikes/SP-01.md` |
| `SP-02` | Does delta-based verification cut false positives enough to ship? | `open` | — | `spikes/SP-02.md` |
| `SP-03` | What egress proxy gives reliable scope enforcement + DNS pinning? | `open` | — | `spikes/SP-03.md` |
| `SP-04` | Which auth methods (form login, bearer, cookie replay) are safely supportable? | `open` | — | `spikes/SP-04.md` |
| `SP-05` | Can we crawl a SPA (JS-rendered) target without a full headless browser in v1? | `open` | — | `spikes/SP-05.md` |

Status: `open` · `pass` · `fail` · `partial`.

## Rules

- One question per spike. If you need two, create two.
- Write the outcome even when it is negative; a failed spike is a result.
- Link every spike from `07-open_questions/index.md` while it is open.
- Spike code is throwaway and lives outside production packages; evidence
  (payloads, measurements, traces) is committed under `spikes/`.
- No spike may point at a real third-party target. Use the `_DEV` authorized
  Juice Shop instance or a local synthetic app.
