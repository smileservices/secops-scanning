# Cloud posture runbook

**Profile:** `profile-cloud-posture`
**Goal:** cloud, Kubernetes, and IaC configuration posture.
**Authorization:** read-only API credentials for the account under test.
**Cadence:** daily + per PR for IaC.
**Evidence sink:** findings exported to DefectDojo; IaC results in CI.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Read-only cloud credentials scoped to the test account.
- Prowler/ScoutSuite/Checkov/Kubescape installed.

## 2. Install

```sh
pipx install prowler scoutsuite checkov
# Install pinned Kubescape, KICS, and Terrascan release binaries.
```

## 3. Run

```sh
mkdir -p out/cloud
prowler aws -M json-ocsf -o out/cloud/prowler
scoutsuite aws --report-dir out/cloud/scoutsuite
checkov -d . -o sarif --output-file-path out/cloud/checkov.sarif
kubescape scan framework nsa --format sarif --output out/cloud/kubescape.sarif
```

## 4. Verify

```sh
ls -l out/cloud
jq -e . out/cloud/checkov.sarif >/dev/null
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Delete exported reports that contain account identifiers.
- Rotate any credential that was over-privileged for the run.

## 7. Notes

- Least privilege first: read-only is enough for posture checks.
- kube-hunter actively probes; keep it to authorized clusters.

## Tool entries

- [Prowler](../../01-catalogue/tools/cloud/prowler.md)
- [ScoutSuite](../../01-catalogue/tools/cloud/scoutsuite.md)
- [Steampipe](../../01-catalogue/tools/cloud/steampipe.md)
- [Kubescape](../../01-catalogue/tools/cloud/kubescape.md)
- [kube-bench](../../01-catalogue/tools/cloud/kube-bench.md)
- [kube-hunter](../../01-catalogue/tools/cloud/kube-hunter.md)
- [Checkov](../../01-catalogue/tools/cloud/checkov.md)
- [KICS](../../01-catalogue/tools/cloud/kics.md)
- [Terrascan](../../01-catalogue/tools/cloud/terrascan.md)
