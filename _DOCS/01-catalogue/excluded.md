# Excluded tools

Tools considered for the catalogue and deliberately left out, with the reason.
Re-adding one requires an entry here removed in the same change as the tool
entry, plus a note on what changed.

| Tool | Reason for exclusion |
|---|---|
| Tenable Nessus Professional / Manager / Security Center | Commercial licence; needs a purchase. `Nessus Essentials` is kept only as a free-tier reference. |
| Qualys VMDR, Rapid7 InsightVM, Invicti, Acunetix | Commercial, licence-bound. |
| Snyk | Commercial SaaS-first; no self-hosted free tier for the core workflow. |
| Shodan, Censys, BinaryEdge | SaaS services; not self-hostable. |
| Arachni | Unmaintained; OWASP ZAP covers the same DAST ground. |
| w3af | Unmaintained; OWASP ZAP covers the same DAST ground. |
| OpenVAS standalone | Superseded by Greenbone Community Edition (same engine, maintained feed). |
| Snort | Suricata is preferred: similar rule language, multi-threading, and protocol logging. |
| Metasploit Pro | Commercial; the Metasploit Framework is kept under `validation`. |
| Burp Suite Professional | Commercial; the free Community edition is kept for manual testing. |
| Nessus plugins / Tenable feeds | Not redistributable; use the vendor's free tier or Greenbone feeds. |
| GVM Enterprise appliances | Commercial support product; the Community Edition is kept. |

## Rules

- "Excluded" is a decision, not a TODO. Record the reason and the date in the
  change that adds the row.
- A commercial tool may be listed in the catalogue only as a `free tier` or
  `reference` entry, and never as a default profile member.
- If a tool is unmaintained, say so; do not silently drop it from a profile
  without updating `profiles.md` and any runbook that referenced it.
