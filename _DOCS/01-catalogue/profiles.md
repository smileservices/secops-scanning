# Scanning profiles

A **profile** is a named bundle of tools that answers one scanning goal. It is
the unit a runbook executes and an authorization record covers.

Every profile states: goal, tool set, whether authorization is required, cadence,
and where the evidence goes. Intrusive tools appear only in the `validation`
profile.

---

## `profile-network-baseline`

**Goal:** periodic network exposure scan of authorized ranges.
**Tools:** [Greenbone CE](tools/network/greenbone-ce.md) ·
[Nmap](tools/network/nmap.md) · [Nuclei](tools/network/nuclei.md) ·
[IVRE](tools/network/ivre.md) · [Nessus Essentials](tools/network/nessus-essentials.md) (reference only)
**Authorization:** required — scope is the IP range and ports.
**Cadence:** weekly, or on change to the target range.
**Evidence:** raw scanner output plus a [DefectDojo](tools/vuln-management/defectdojo.md) import.
**Runbook:** [`network-baseline`](../02-runbooks/profiles/network-baseline.md)

## `profile-network-monitoring`

**Goal:** passive visibility into lab and authorized network traffic.
**Tools:** [Suricata](tools/network-monitoring/suricata.md) ·
[Zeek](tools/network-monitoring/zeek.md) ·
[Security Onion](tools/network-monitoring/security-onion.md) ·
[Arkime](tools/network-monitoring/arkime.md) ·
[Malcolm](tools/network-monitoring/malcolm.md) · [RITA](tools/network-monitoring/rita.md)
**Authorization:** required for any network you do not own.
**Cadence:** continuous while the lab is active.
**Evidence:** PCAP + Zeek/Suricata logs; retention per `06-compliance/data-handling.md`.
**Runbook:** [`network-monitoring`](../02-runbooks/profiles/network-monitoring.md)

## `profile-recon`

**Goal:** map the external attack surface of an authorized domain.
**Tools:** [Amass](tools/recon/amass.md) · [Subfinder](tools/recon/subfinder.md) ·
[httpx](tools/recon/httpx.md) · [Naabu](tools/recon/naabu.md) ·
[Katana](tools/recon/katana.md) · [theHarvester](tools/recon/theharvester.md) ·
[SpiderFoot](tools/recon/spiderfoot.md) · [Recon-ng](tools/recon/recon-ng.md)
**Authorization:** required before active probing; passive OSINT still respects
the target's policy.
**Cadence:** monthly.
**Evidence:** host/endpoint inventory; feeds `profile-network-baseline`.
**Runbook:** [`recon`](../02-runbooks/profiles/recon.md)

## `profile-vuln-management`

**Goal:** aggregate, deduplicate, and triage findings from every other profile.
**Tools:** [DefectDojo](tools/vuln-management/defectdojo.md) ·
[Faraday](tools/vuln-management/faraday.md) ·
[Dependency-Track](tools/vuln-management/dependency-track.md) ·
[TheHive](tools/vuln-management/thehive.md) · [Cortex](tools/vuln-management/cortex.md)
**Authorization:** not a scanner; it stores results, so it inherits the data
handling rules.
**Cadence:** continuous.
**Evidence:** this *is* the evidence store.
**Runbook:** [`vuln-management`](../02-runbooks/profiles/vuln-management.md)

## `profile-web-app`

**Goal:** dynamic testing of authorized web and mobile applications.
**Tools:** [OWASP ZAP](tools/web/owasp-zap.md) · [Wapiti](tools/web/wapiti.md) ·
[Nikto](tools/web/nikto.md) · [MobSF](tools/web/mobsf.md) ·
[Burp Community](tools/web/burp-community.md) (manual)
**Authorization:** required — scope is scheme, host, path, and method.
**Cadence:** per release, and before exposing a new app.
**Evidence:** ZAP report + request/response pairs, redacted.
**Runbook:** [`web-app`](../02-runbooks/profiles/web-app.md)

## `profile-source-code`

**Goal:** SAST, dependency, and secret scanning in CI.
**Tools:** [Semgrep](tools/sast/semgrep.md) · [SonarQube](tools/sast/sonarqube.md) ·
[CodeQL](tools/sast/codeql.md) · [Bandit](tools/sast/bandit.md) ·
[gosec](tools/sast/gosec.md) · [Brakeman](tools/sast/brakeman.md) ·
[njsscan](tools/sast/njsscan.md) ·
[Dependency-Check](tools/sast/dependency-check.md) ·
[Gitleaks](tools/sast/gitleaks.md) · [TruffleHog](tools/sast/trufflehog.md) ·
[detect-secrets](tools/sast/detect-secrets.md) · [Retire.js](tools/sast/retire-js.md)
**Authorization:** not required — source you are allowed to read.
**Cadence:** every pull request, plus a nightly full scan.
**Evidence:** SARIF/JSON in the build; secrets findings handled as sensitive.
**Runbook:** [`source-code`](../02-runbooks/profiles/source-code.md)

## `profile-container-supply-chain`

**Goal:** image, SBOM, dependency, and image-configuration scanning.
**Tools:** [Trivy](tools/containers/trivy.md) · [Grype](tools/containers/grype.md) ·
[Syft](tools/containers/syft.md) · [Clair](tools/containers/clair.md) ·
[Dockle](tools/containers/dockle.md) · [OSV-Scanner](tools/containers/osv-scanner.md)
**Authorization:** not required for your own images.
**Cadence:** every image build, plus a daily re-scan against fresh feeds.
**Evidence:** SBOM + vulnerability report per image digest.
**Runbook:** [`container-supply-chain`](../02-runbooks/profiles/container-supply-chain.md)

## `profile-cloud-posture`

**Goal:** cloud, Kubernetes, and IaC configuration posture.
**Tools:** [Prowler](tools/cloud/prowler.md) · [ScoutSuite](tools/cloud/scoutsuite.md) ·
[Steampipe](tools/cloud/steampipe.md) · [Kubescape](tools/cloud/kubescape.md) ·
[kube-bench](tools/cloud/kube-bench.md) · [kube-hunter](tools/cloud/kube-hunter.md) ·
[Checkov](tools/cloud/checkov.md) · [KICS](tools/cloud/kics.md) ·
[Terrascan](tools/cloud/terrascan.md)
**Authorization:** read-only API credentials for the account/subscription under test.
**Cadence:** daily for accounts, per pull request for IaC.
**Evidence:** findings exported to DefectDojo; IaC results in CI.
**Runbook:** [`cloud-posture`](../02-runbooks/profiles/cloud-posture.md)

## `profile-host-audit`

**Goal:** host hardening, endpoint telemetry, and compliance checks.
**Tools:** [Wazuh](tools/host/wazuh.md) · [Lynis](tools/host/lynis.md) ·
[OpenSCAP](tools/host/openscap.md) · [osquery](tools/host/osquery.md) ·
[Velociraptor](tools/host/velociraptor.md) · [Falco](tools/host/falco.md)
**Authorization:** required for hosts you do not operate.
**Cadence:** monthly audit; continuous telemetry via agents.
**Evidence:** audit reports + agent logs; restrict access.
**Runbook:** [`host-audit`](../02-runbooks/profiles/host-audit.md)

## `profile-validation` — intrusive

**Goal:** verify exploitable findings and measure detection/response, in a lab.
**Tools:** [Metasploit](tools/validation/metasploit.md) ·
[sqlmap](tools/validation/sqlmap.md) · [Dalfox](tools/validation/dalfox.md) ·
[Commix](tools/validation/commix.md) · [ffuf](tools/validation/ffuf.md) ·
[feroxbuster](tools/validation/feroxbuster.md) ·
[Gobuster](tools/validation/gobuster.md) · [dirsearch](tools/validation/dirsearch.md) ·
[Hydra](tools/validation/hydra.md) · [John](tools/validation/john.md) ·
[Hashcat](tools/validation/hashcat.md) · [Caldera](tools/validation/caldera.md) ·
[Infection Monkey](tools/validation/infection-monkey.md)
**Authorization:** explicit written authorization; isolated lab by default.
**Cadence:** ad hoc, after a finding needs proof.
**Evidence:** reproducible exploit transcript, then cleanup.
**Runbook:** [`validation`](../02-runbooks/profiles/validation.md)
