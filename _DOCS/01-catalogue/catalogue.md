# Tool catalogue

Summary registry for every tool in `tools/`. One row per tool; the tool name
links to its canonical entry. Commands live in `../02-runbooks/`.

**Total:** 75 tools · status `proposed` until a local run is logged.

---

## Network vulnerability scanning

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Greenbone Community Edition (OpenVAS)](tools/network/greenbone-ce.md) | GPL-2.0 / AGPL-3.0 | no | docker-compose | [greenbone-ce.md](../02-runbooks/tools/greenbone-ce.md) | proposed |
| [Nessus Essentials](tools/network/nessus-essentials.md) | Proprietary (free tier) | no | package | [network-baseline.md](../02-runbooks/profiles/network-baseline.md) | proposed |
| [Nuclei](tools/network/nuclei.md) | MIT | no | binary | [network-baseline.md](../02-runbooks/profiles/network-baseline.md) | proposed |
| [Nmap](tools/network/nmap.md) | Nmap Public Source Licence | no | apt | [network-baseline.md](../02-runbooks/profiles/network-baseline.md) | proposed |
| [IVRE](tools/network/ivre.md) | GPL-3.0 | no | docker-compose | [network-baseline.md](../02-runbooks/profiles/network-baseline.md) | proposed |

## Vulnerability management

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [DefectDojo](tools/vuln-management/defectdojo.md) | BSD-3-Clause | no | docker-compose | [vuln-management.md](../02-runbooks/profiles/vuln-management.md) | proposed |
| [Faraday](tools/vuln-management/faraday.md) | GPL-3.0 | no | docker-compose | [vuln-management.md](../02-runbooks/profiles/vuln-management.md) | proposed |
| [OWASP Dependency-Track](tools/vuln-management/dependency-track.md) | Apache-2.0 | no | docker-compose | [vuln-management.md](../02-runbooks/profiles/vuln-management.md) | proposed |
| [TheHive](tools/vuln-management/thehive.md) | AGPL-3.0 | no | docker-compose | [vuln-management.md](../02-runbooks/profiles/vuln-management.md) | proposed |
| [Cortex](tools/vuln-management/cortex.md) | AGPL-3.0 | no | docker-compose | [vuln-management.md](../02-runbooks/profiles/vuln-management.md) | proposed |

## Containers, images and SBOM

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Trivy](tools/containers/trivy.md) | Apache-2.0 | no | binary | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |
| [Grype](tools/containers/grype.md) | Apache-2.0 | no | binary | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |
| [Syft](tools/containers/syft.md) | Apache-2.0 | no | binary | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |
| [Clair](tools/containers/clair.md) | Apache-2.0 | no | docker-compose | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |
| [Dockle](tools/containers/dockle.md) | Apache-2.0 | no | binary | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |
| [OSV-Scanner](tools/containers/osv-scanner.md) | Apache-2.0 | no | binary | [container-supply-chain.md](../02-runbooks/profiles/container-supply-chain.md) | proposed |

## Cloud, Kubernetes and IaC posture

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Prowler](tools/cloud/prowler.md) | Apache-2.0 | no | pipx | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [ScoutSuite](tools/cloud/scoutsuite.md) | GPL-3.0 | no | pipx | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [Steampipe](tools/cloud/steampipe.md) | AGPL-3.0 | no | binary | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [Kubescape](tools/cloud/kubescape.md) | Apache-2.0 | no | binary | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [kube-bench](tools/cloud/kube-bench.md) | Apache-2.0 | no | binary | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [kube-hunter](tools/cloud/kube-hunter.md) | Apache-2.0 | no | pipx | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [Checkov](tools/cloud/checkov.md) | Apache-2.0 | no | pipx | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [KICS](tools/cloud/kics.md) | Apache-2.0 | no | binary | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |
| [Terrascan](tools/cloud/terrascan.md) | Apache-2.0 | no | binary | [cloud-posture.md](../02-runbooks/profiles/cloud-posture.md) | proposed |

## Web and API dynamic scanning

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [OWASP ZAP](tools/web/owasp-zap.md) | Apache-2.0 | no | docker-compose | [web-app.md](../02-runbooks/profiles/web-app.md) | proposed |
| [Wapiti](tools/web/wapiti.md) | GPL-2.0 | no | pipx | [web-app.md](../02-runbooks/profiles/web-app.md) | proposed |
| [Nikto](tools/web/nikto.md) | GPL-2.0 | no | apt | [web-app.md](../02-runbooks/profiles/web-app.md) | proposed |
| [MobSF](tools/web/mobsf.md) | GPL-3.0 | no | docker-compose | [web-app.md](../02-runbooks/profiles/web-app.md) | proposed |
| [Burp Suite Community](tools/web/burp-community.md) | Proprietary (free) | no | package | [web-app.md](../02-runbooks/profiles/web-app.md) | proposed |

## SAST, SCA and secret scanning

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Semgrep](tools/sast/semgrep.md) | LGPL-2.1 | no | pipx | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [SonarQube Community Build](tools/sast/sonarqube.md) | LGPL-3.0 | no | docker-compose | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [CodeQL CLI](tools/sast/codeql.md) | Proprietary (free for OSS) | no | binary | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [Bandit](tools/sast/bandit.md) | Apache-2.0 | no | pipx | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [gosec](tools/sast/gosec.md) | Apache-2.0 | no | binary | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [Brakeman](tools/sast/brakeman.md) | MIT | no | package | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [njsscan](tools/sast/njsscan.md) | GPL-3.0 | no | pipx | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [OWASP Dependency-Check](tools/sast/dependency-check.md) | Apache-2.0 | no | binary | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [Gitleaks](tools/sast/gitleaks.md) | MIT | no | binary | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [TruffleHog](tools/sast/trufflehog.md) | AGPL-3.0 | no | binary | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [detect-secrets](tools/sast/detect-secrets.md) | Apache-2.0 | no | pipx | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |
| [Retire.js](tools/sast/retire-js.md) | OSS | no | npm | [source-code.md](../02-runbooks/profiles/source-code.md) | proposed |

## Host, endpoint and compliance

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Wazuh](tools/host/wazuh.md) | GPL-2.0 | no | docker-compose | [wazuh.md](../02-runbooks/tools/wazuh.md) | proposed |
| [Lynis](tools/host/lynis.md) | GPL-3.0 | no | apt | [host-audit.md](../02-runbooks/profiles/host-audit.md) | proposed |
| [OpenSCAP](tools/host/openscap.md) | LGPL-2.1 | no | apt | [host-audit.md](../02-runbooks/profiles/host-audit.md) | proposed |
| [osquery](tools/host/osquery.md) | Apache-2.0 / GPL-2.0 | no | apt | [host-audit.md](../02-runbooks/profiles/host-audit.md) | proposed |
| [Velociraptor](tools/host/velociraptor.md) | AGPL-3.0 | no | binary | [host-audit.md](../02-runbooks/profiles/host-audit.md) | proposed |
| [Falco](tools/host/falco.md) | Apache-2.0 | no | helm | [host-audit.md](../02-runbooks/profiles/host-audit.md) | proposed |

## Network security monitoring

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Suricata](tools/network-monitoring/suricata.md) | GPL-2.0 | no | apt | [network-monitoring.md](../02-runbooks/profiles/network-monitoring.md) | proposed |
| [Zeek](tools/network-monitoring/zeek.md) | BSD-3-Clause | no | apt | [zeek.md](../02-runbooks/tools/zeek.md) | proposed |
| [Security Onion](tools/network-monitoring/security-onion.md) | Free, self-hosted | no | iso | [network-monitoring.md](../02-runbooks/profiles/network-monitoring.md) | proposed |
| [Arkime](tools/network-monitoring/arkime.md) | Apache-2.0 | no | docker-compose | [network-monitoring.md](../02-runbooks/profiles/network-monitoring.md) | proposed |
| [Malcolm](tools/network-monitoring/malcolm.md) | Apache-2.0 | no | docker-compose | [network-monitoring.md](../02-runbooks/profiles/network-monitoring.md) | proposed |
| [RITA](tools/network-monitoring/rita.md) | OSS | no | docker-compose | [network-monitoring.md](../02-runbooks/profiles/network-monitoring.md) | proposed |

## Reconnaissance and attack-surface mapping

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Amass](tools/recon/amass.md) | Apache-2.0 | no | binary | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [Subfinder](tools/recon/subfinder.md) | MIT | no | binary | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [httpx](tools/recon/httpx.md) | MIT | no | binary | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [Naabu](tools/recon/naabu.md) | MIT | no | binary | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [Katana](tools/recon/katana.md) | MIT | no | binary | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [theHarvester](tools/recon/theharvester.md) | GPL-2.0 | no | pipx | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [SpiderFoot](tools/recon/spiderfoot.md) | GPL-3.0 | no | docker-compose | [recon.md](../02-runbooks/profiles/recon.md) | proposed |
| [Recon-ng](tools/recon/recon-ng.md) | GPL-3.0 | no | pipx | [recon.md](../02-runbooks/profiles/recon.md) | proposed |

## Validation and exploitation (authorized only)

| Tool | Licence | Intrusive | Install | Runbook | Status |
|---|---|---|---|---|---|
| [Metasploit Framework](tools/validation/metasploit.md) | BSD-3-Clause | yes | package | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [sqlmap](tools/validation/sqlmap.md) | GPL-2.0 | yes | pipx | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Dalfox](tools/validation/dalfox.md) | MIT | yes | binary | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Commix](tools/validation/commix.md) | OSS | yes | pipx | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [ffuf](tools/validation/ffuf.md) | MIT | yes | binary | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [feroxbuster](tools/validation/feroxbuster.md) | MIT | yes | binary | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Gobuster](tools/validation/gobuster.md) | Apache-2.0 | yes | binary | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [dirsearch](tools/validation/dirsearch.md) | OSS | yes | pipx | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Hydra](tools/validation/hydra.md) | AGPL-3.0 | yes | apt | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [John the Ripper](tools/validation/john.md) | GPL-2.0 | yes | apt | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Hashcat](tools/validation/hashcat.md) | MIT | yes | apt | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [MITRE Caldera](tools/validation/caldera.md) | Apache-2.0 | yes | docker-compose | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
| [Infection Monkey](tools/validation/infection-monkey.md) | GPL-3.0 | yes | docker-compose | [validation.md](../02-runbooks/profiles/validation.md) | proposed |
