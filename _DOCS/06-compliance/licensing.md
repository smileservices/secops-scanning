# Licensing

The per-tool licence is recorded in each tool entry and summarised in
`../01-catalogue/catalogue.md`. This file records the **obligations** that matter
when the toolbox is used or redistributed.

## Obligations by licence family

| Family | Tools (examples) | Obligation |
|---|---|---|
| Permissive (MIT / Apache-2.0 / BSD) | Nuclei, Trivy, ZAP, DefectDojo, Prowler | Keep copyright and licence notices when redistributing. |
| Weak copyleft (LGPL) | Semgrep, OpenSCAP, SonarQube CE | Linking is allowed; changes to the library itself stay LGPL. |
| Strong copyleft (GPL / AGPL) | Greenbone, Wazuh, Zeek? (Zeek is BSD), Suricata, TheHive | Distributing a modified work triggers source obligations; AGPL also covers network use. |
| Proprietary free tier | Nessus Essentials, Burp Community, CodeQL (OSS) | Use is bounded by the vendor's EULA; do not assume redistribution rights. |
| Free self-hosted platform | Security Onion | Check the current platform licence; components vary. |

## Rules

- **Verify the pinned version's licence.** Several projects change terms between
  releases; the catalogue records the family, not the legal text.
- If a tool is only used internally, copyleft usually imposes no distribution
  obligation — but the AGPL can apply to network-accessible modifications.
- Do not bundle proprietary free-tier tools into a redistributed image.
- A new tool entry must state a licence; if it is unclear, the tool is not
  `verified`.
- This file is a summary, not legal advice.

## Commercial reference

Tenable/Nessus, Qualys, Rapid7, Invicti, Acunetix, and Snyk are commercial. They
are not part of the default stack; see `../01-catalogue/excluded.md`.
