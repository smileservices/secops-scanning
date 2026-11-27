# `_TEST/` — end-to-end suite

Playwright, host Node, driving a **real browser** through the real screens
against the `_DEV` stack. This is the permanent regression net for the
project's critical user journeys.

```sh
cd _DEV && make e2e-full     # stack up + suite
# stack already up:
cd _DEV && make e2e
cd _DEV && make e2e-deps     # install browser + OS dependencies only
```

## Layout

Specs are grouped by product capability. Keep non-spec helpers in `support/`
and cross-cutting infra checks in `platform/`.

| Folder | Covers |
|---|---|
| `auth/` | Sign-in, sign-out, credentials, MFA |
| `registration/` | Sign-up and onboarding |
| `consent/` | The core authorization/consent journey |
| `dashboard/` | The signed-in product areas |
| `platform/` | Cross-cutting: serving headers, health, API contract |
| `support/` | Shared helpers (no specs) |

Add folders as the product grows. Every folder maps to a documented flow in
`_DOCS/01-product/`.

## What each spec is for

| Spec | Asserts |
|---|---|
| `platform/01-smoke` | The stack is reachable through the first-party origin |
| `_<capability>/…` | `<one line: the user outcome and the invariant it pins>` |

## Around every run

- **`global-setup.ts` preflight.** One GET per dependency before any spec, so a
  stack that is down (or half up) fails in seconds naming the missing service
  instead of timing out inside the first spec. Poll for
  `E2E_WAIT_MS` (default 20s) on a cold stack.
- **Reset state per test.** Each spec's `beforeEach` resets the fixtures it
  depends on, so tests do not depend on what ran before.
- **`global-teardown.ts` cleans up** the accounts/data the run created. Make it
  best-effort and never fail the run. Provide an env flag to skip cleanup when
  inspecting state (`E2E_KEEP_STATE=1`).

## Things that look like tuning but are not

- **`workers: 1`.** Shared server-side state makes parallel flows interleave.
- **`data-testid` selectors only.** A UI rewrite should keep behaviour
  identical; selectors bound to copy turn the suite into a rewrite.
- **Distinct hosts/tenants for cross-account tests.** A test that intends to
  prove isolation must assert its premise (the fixtures really differ), or it
  can pass vacuously.

## Not covered here

- Unit and integration tests (they live with the code).
- Visual regression and accessibility assertions, unless the project adds them
  explicitly.
