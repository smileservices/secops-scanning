# `_TEST/` — end-to-end suite

Playwright, host Node, driving the real console/API and the **authorized local
target** (`_DEV` Juice Shop). This is the permanent regression net for the
scanner's critical behaviours — especially its safety guarantees.

```sh
cd _DEV && make e2e-full     # stack + target up + suite
# stack already up:
cd _DEV && make e2e
cd _DEV && make e2e-deps     # install browser + OS dependencies only
```

## Layout

Specs are grouped by capability. Keep non-spec helpers in `support/` and
cross-cutting infra checks in `platform/`.

| Folder | Covers |
|---|---|
| `security/` | Authorization, scope enforcement, SSRF/private-range denial (the negative tests) |
| `scanning/` | Crawl + check execution against the authorized dev target |
| `findings/` | Evidence integrity, redaction, findings lifecycle |
| `platform/` | Cross-cutting: serving headers, health, API contract |
| `support/` | Shared helpers (no specs) |

Every folder maps to a documented flow or guard in `_DOCS/`.

## What each spec is for

| Spec | Asserts |
|---|---|
| `platform/01-smoke` | The proxy and the authorized target are reachable |
| `security/01-scope-and-authorization` | No scan without authorization; out-of-scope and private-range requests are denied at egress |
| `scanning/01-authorized-scan` | A scan of the authorized target completes and yields evidenced findings |
| `findings/01-evidence` | A finding cannot exist without stored, replayable evidence |

Specs marked `test.fixme` are **planned safety tests**; they must be flipped to
real tests before the corresponding milestone is called done.

## Around every run

- **`global-setup.ts` preflight.** One GET per dependency (proxy, target) before
  any spec, so a stack that is down fails in seconds naming the missing service.
- **Reset state per test.** Each spec's `beforeEach` resets the fixtures it
  depends on, so tests do not depend on what ran before.
- **`global-teardown.ts` cleans up** the targets/scans the run created. Best
  effort; never fails the run. `E2E_KEEP_STATE=1` skips cleanup.

## Things that look like tuning but are not

- **`workers: 1`.** Shared server-side scan state makes parallel flows interleave.
- **`data-testid` selectors only.** A UI rewrite should keep behaviour identical.
- **Negative tests are mandatory.** A positive scan passing while an out-of-scope
  request is allowed is a P0, not a flaky test.

## Not covered here

- Unit and integration tests (they live with the code).
- Visual regression and accessibility assertions, unless added explicitly.
- Scanning any host other than the authorized `_DEV` target. The suite must
  never reach the public internet.
