# 02-runbooks — how to install and run

Commands live here. Each runbook is written for a tired operator: prerequisites,
install, run, verify, evidence, cleanup.

## Layout

```text
02-runbooks/
├── README.md              # this file
├── _template.md           # copy this for a new runbook
├── host-setup.md          # base scan host
├── profiles/              # one runbook per scanning goal
└── tools/                 # only multi-step tool installs
```

## Rules

- Every runbook starts with the authorization requirement.
- Pin versions; record the tested version in the runbook.
- Never paste credentials; reference `05-operations/runtime/secrets.md`.
- Write output under `out/` and record where it is retained.
- A runbook that cannot be executed end to end is `draft`, not done.

## Index

| Runbook | Covers | Authorization |
|---|---|---|
| [`host-setup`](host-setup.md) | Base scan host | none |
| [`profiles/network-baseline`](profiles/network-baseline.md) | Network exposure | required |
| [`profiles/network-monitoring`](profiles/network-monitoring.md) | Passive NSM | required |
| [`profiles/recon`](profiles/recon.md) | Attack surface | required |
| [`profiles/vuln-management`](profiles/vuln-management.md) | Triage console | inherits |
| [`profiles/web-app`](profiles/web-app.md) | Web/mobile DAST | required |
| [`profiles/source-code`](profiles/source-code.md) | SAST/SCA/secrets | not required |
| [`profiles/container-supply-chain`](profiles/container-supply-chain.md) | Images/SBOM | not required |
| [`profiles/cloud-posture`](profiles/cloud-posture.md) | Cloud/K8s/IaC | read-only creds |
| [`profiles/host-audit`](profiles/host-audit.md) | Host/endpoint | required |
| [`profiles/validation`](profiles/validation.md) | Exploit validation | explicit, intrusive |
| [`tools/greenbone-ce`](tools/greenbone-ce.md) | Greenbone install | required |
| [`tools/wazuh`](tools/wazuh.md) | Wazuh install | required |
| [`tools/zeek`](tools/zeek.md) | Zeek install | required |
