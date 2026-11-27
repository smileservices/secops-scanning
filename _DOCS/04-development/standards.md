# Development standards

The project's coding and review conventions. Replace the example commands with
the actual stack; keep the shape.

## Code organization

- Domain logic (targets, scope, authorizations, scans, checks, findings) lives in
  domain packages; transport handlers stay thin.
- **The egress proxy is the only component with a target-facing HTTP client.**
  Every other component asks it. A raw HTTP client against a target elsewhere is
  a review-reject.
- Cross-cutting behaviour sits behind interfaces defined where they are
  *consumed*; concrete adapters (database, queue, object storage, secret manager)
  live in their own packages and are injected at wiring time.
- Workers share domain packages with the API but are a separate process/binary.
- Errors carry context across package boundaries; do not return naked errors.

## Review rules

- Any change touching **authorization, scope, egress, credentials, evidence, or
  tenancy** references the relevant doc (threat model, security guards, ADR) and
  gets a second look.
- A change that alters an architecture invariant requires an ADR first.
- Schema changes state their data/compliance impact in the migration.
- A new check is reviewed for destructiveness and request budget before merge.

## Planning & workflow

- Active development and intent are tracked in `plan/`:
  - `queue.md`: the main milestone queue.
  - `wip.md`: the active detailed plan for the current part.
  - `done.md`: completed plan archives.
- Actual landed outcomes, verification states, and deviations are logged in
  [`log.md`](log.md).
- No code is written without an approved plan.

## Migrations

- Every schema change goes through the single versioned migration tool.
- No manual DDL in any environment.
- Migrations touching evidence, credentials, or findings state their privacy and
  irreversibility impact in a comment.

## Testing (baseline)

- Unit tests are the fast entry point (`<command>`).
- Integration tests run against real dependencies via a compose profile.
- End-to-end is [`_TEST/`](../../_TEST/) (Playwright; drives the console and API
  against the authorized `_DEV` target).
- **Mandatory negative tests:** an unauthorized scan is refused; an out-of-scope
  request is denied at egress; a private-range target is blocked.
- Golden-vector tests are mandatory for scope evaluation and URL normalization.
- Test fixtures contain synthetic data and the local Juice Shop only.

## Lint & typecheck

Replace with the project's real commands; run them before declaring work done.

```sh
<lint command>
<typecheck command>
<test command>
```
