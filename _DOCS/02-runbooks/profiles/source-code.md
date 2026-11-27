# Source code runbook

**Profile:** `profile-source-code`
**Goal:** SAST, dependency, and secret scanning in CI.
**Authorization:** not required — source you are allowed to read.
**Cadence:** every pull request + nightly.
**Evidence sink:** SARIF/JSON in the build; secret findings handled as sensitive.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- `pipx`, Go toolchain, and the repository under test.
- A baseline file for `detect-secrets` if the repo already has secrets.

## 2. Install

```sh
pipx install semgrep bandit detect-secrets njsscan
go install github.com/securego/gosec/v2/cmd/gosec@latest
# Install pinned Gitleaks and TruffleHog release binaries.
```

## 3. Run

```sh
mkdir -p out/sast
semgrep --config auto --sarif -o out/sast/semgrep.sarif .
bandit -r . -f json -o out/sast/bandit.json
gosec -fmt=json -out=out/sast/gosec.json ./...
gitleaks detect --source . --report-format sarif --report-path out/sast/gitleaks.sarif
trufflehog filesystem . --json > out/sast/trufflehog.json
```

## 4. Verify

```sh
jq -e . out/sast/semgrep.sarif >/dev/null
jq -e . out/sast/bandit.json >/dev/null
wc -c out/sast/*
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Delete SARIF that contains secret matches after triage.
- Rotate any credential confirmed by a secret scanner.

## 7. Notes

- Tune rules to the stack; do not silence a whole language.
- Secret findings are incidents, not just backlog items.

## Tool entries

- [Semgrep](../../01-catalogue/tools/sast/semgrep.md)
- [SonarQube](../../01-catalogue/tools/sast/sonarqube.md)
- [CodeQL](../../01-catalogue/tools/sast/codeql.md)
- [Bandit](../../01-catalogue/tools/sast/bandit.md)
- [gosec](../../01-catalogue/tools/sast/gosec.md)
- [Brakeman](../../01-catalogue/tools/sast/brakeman.md)
- [njsscan](../../01-catalogue/tools/sast/njsscan.md)
- [Dependency-Check](../../01-catalogue/tools/sast/dependency-check.md)
- [Gitleaks](../../01-catalogue/tools/sast/gitleaks.md)
- [TruffleHog](../../01-catalogue/tools/sast/trufflehog.md)
- [detect-secrets](../../01-catalogue/tools/sast/detect-secrets.md)
- [Retire.js](../../01-catalogue/tools/sast/retire-js.md)
