# 0001 — Open source, self-hosted first

- Status: accepted
- Date: 2026-11-27

## Context

The toolbox exists so a small team can run security scans without exporting its
attack surface, credentials, or findings to a third-party SaaS. Commercial
scanners (Tenable, Qualys, Rapid7, Invicti, Snyk) are capable but licence-bound
and often SaaS-first. The team can maintain a small host and prefers to own the
data path.

## Decision

Default to **open-source, self-hosted** tools. A commercial tool may appear only
as a free tier (e.g. Nessus Essentials) or a reference entry, and must never be a
member of a default profile. Every catalogued tool states its licence; the
default profiles use only OSS.

## Consequences

- Easier: no data-egress contract, no per-asset licence, full control of
  retention and versions.
- Harder: the team owns installation, feed updates, and upgrades; some
  capabilities (notably broad cloud coverage) trail commercial suites.
- We must keep `06-compliance/licensing.md` current and verify each pinned
  version's terms.
- Excluded commercial tools are recorded in `01-catalogue/excluded.md` with a
  reason, so the decision is auditable.
