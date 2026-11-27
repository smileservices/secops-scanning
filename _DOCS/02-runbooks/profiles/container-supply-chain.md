# Container supply chain runbook

**Profile:** `profile-container-supply-chain`
**Goal:** image, SBOM, dependency, and image-configuration scanning.
**Authorization:** not required for your own images.
**Cadence:** every image build + daily re-scan.
**Evidence sink:** SBOM + vulnerability report per image digest.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Docker, Trivy, Syft, Grype, Dockle (pinned binaries).
- The image reference and digest under test.

## 2. Install

```sh
# Install pinned release binaries for Trivy, Syft, Grype, and Dockle.
# Verify each with `<tool> --version` before use.
```

## 3. Run

```sh
export IMAGE="<registry>/<image>:<tag>"
mkdir -p out/containers
syft "$IMAGE" -o spdx-json > out/containers/sbom.json
grype "sbom:out/containers/sbom.json" -o json > out/containers/grype.json
trivy image --format sarif -o out/containers/trivy.sarif "$IMAGE"
dockle "$IMAGE"
```

## 4. Verify

```sh
jq -e . out/containers/sbom.json >/dev/null
jq -e . out/containers/grype.json >/dev/null
ls -l out/containers
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Remove pulled images that are not needed.
- Keep the SBOM keyed by image digest, not tag.

## 7. Notes

- Re-scan against a fresh DB; a stale DB hides new CVEs.
- SBOMs can disclose internal package names; treat as internal.

## Tool entries

- [Trivy](../../01-catalogue/tools/containers/trivy.md)
- [Grype](../../01-catalogue/tools/containers/grype.md)
- [Syft](../../01-catalogue/tools/containers/syft.md)
- [Clair](../../01-catalogue/tools/containers/clair.md)
- [Dockle](../../01-catalogue/tools/containers/dockle.md)
- [OSV-Scanner](../../01-catalogue/tools/containers/osv-scanner.md)
