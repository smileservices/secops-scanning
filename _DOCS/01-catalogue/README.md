# 01-catalogue — what we run

The tool inventory for SECOPS: which tools are in scope, what capability each
provides (and which Tenable feature it replaces), its licence, and its safety
class.

## Layout

```text
01-catalogue/
├── AGENTS.md              # contract agents read first
├── README.md              # this file
├── catalogue.md           # summary registry: one row per tool
├── profiles.md            # named tool bundles for a scanning goal
├── excluded.md            # considered and rejected, with reason
├── _tool-template.md      # copy this to add a tool
└── tools/
    ├── network/           # network vulnerability scanning
    ├── vuln-management/   # aggregation and triage
    ├── containers/        # images, SBOM, dependencies
    ├── cloud/             # cloud, Kubernetes, IaC
    ├── web/               # web and mobile DAST
    ├── sast/              # SAST, SCA, secrets
    ├── host/              # host and endpoint
    ├── network-monitoring/# NSM
    ├── recon/             # attack-surface mapping
    └── validation/        # intrusive, authorized only
```

## Rules

- **One tool, one file.** `catalogue.md` links to it; metadata is not duplicated.
- Every entry states: capability, licence, self-hosted, intrusive, install
  method, runbook, status, and last update.
- **Commands live in `../02-runbooks/`**, never here.
- Intrusive and exploit tools are isolated under `tools/validation/` and are
  never in a default profile.
- A tool is `verified` only after a local run against an authorized target, with
  the run logged in `../04-development/log.md`.

## Tool-entry contract

Frontmatter (see `_tool-template.md`):

```yaml
---
id: tool-<slug>
name: <tool>
capability: <network-vuln-scan | vuln-management | container-scan | cloud-posture | web-dast | sast-sca-secrets | host-audit | network-monitor | recon | validation>
tenable_equivalent: <capability it maps to, or "none">
licence: <SPDX or short name>
self_hosted: true
intrusive: false
install: <docker-compose | binary | apt | pipx | helm | npm | package | iso>
version_tested: "<version>"
runbook: ../../../02-runbooks/<path>.md
script: <scripts/... or "none">
status: proposed        # proposed | verified | stale | dropped
updated: <YYYY-MM-DD>
---
```

Body: what it does · why it is in the catalogue · safety notes · links to the
runbook, profiles, and catalogue. Do not paste commands.

Add a tool by copying `_tool-template.md`, filling it, adding a row to
`catalogue.md`, and creating or linking the runbook. Use
`scripts/validate_catalogue.py` before declaring the change done.
