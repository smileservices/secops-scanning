# 06-compliance

Authorization, rules of engagement, data handling, and licensing. For a scanning
toolbox, compliance starts with permission to touch a target.

## Contents

| File | Covers |
|---|---|
| `authorization-records.md` | Per-target permission, scope, window, owner |
| `rules-of-engagement.md` | What may run, intrusive restrictions, stop conditions |
| `data-handling.md` | Evidence, secrets, and scan-output retention and redaction |
| `licensing.md` | Per-tool licence obligations and the commercial-reference list |

## Rules

- **No authorization record, no scan.** A record must cover the target's scope
  and be current.
- Intrusive tools require separate, explicit authorization.
- Scan output, credentials, and OSINT are sensitive; redact before sharing.
- Licence facts live in the tool entry; obligations live in `licensing.md`.
- Do not add a data class or retention rule silently; change this folder and the
  tool/runbook that produces it in the same change.
