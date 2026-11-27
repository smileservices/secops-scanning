# Web application runbook

**Profile:** `profile-web-app`
**Goal:** dynamic testing of authorized web and mobile applications.
**Authorization:** required — scope is scheme, host, path, and method.
**Cadence:** per release, and before exposing a new app.
**Evidence sink:** ZAP report + request/response pairs, redacted.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- Docker.
- `pipx`, `nikto`, and the authorized target URL.

## 2. Install

```sh
docker pull ghcr.io/zaproxy/zap-stable:latest
pipx install wapiti3
sudo apt install -y nikto
docker run --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
```

## 3. Run

```sh
export TARGET="<authorized-url>"
mkdir -p out/web
docker run --rm -v "$PWD/out/web:/zap/wrk:rw" -t ghcr.io/zaproxy/zap-stable \
  zap-baseline.py -t "$TARGET" -r zap.html
wapiti -u "$TARGET" -o out/web/wapiti
nikto -h "$TARGET" -o out/web/nikto.txt
```

## 4. Verify

```sh
ls -l out/web
jq '.site[].alerts | length' out/web/zap.json 2>/dev/null || true
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Stop MobSF after the analysis; it processes untrusted apps.
- Keep the ZAP session until findings are triaged.

## 7. Notes

- Authenticated scans need a scoped test account, never a real user.
- MobSF must run isolated; do not mount the host filesystem.

## Tool entries

- [OWASP ZAP](../../01-catalogue/tools/web/owasp-zap.md)
- [Wapiti](../../01-catalogue/tools/web/wapiti.md)
- [Nikto](../../01-catalogue/tools/web/nikto.md)
- [MobSF](../../01-catalogue/tools/web/mobsf.md)
- [Burp Community](../../01-catalogue/tools/web/burp-community.md)
