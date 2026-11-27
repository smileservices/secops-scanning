# Validation runbook

**Profile:** `profile-validation`
**Goal:** verify exploitable findings and measure detection/response in a lab.
**Authorization:** explicit written authorization; isolated lab by default. INTRUSIVE.
**Cadence:** ad hoc, after a finding needs proof.
**Evidence sink:** reproducible exploit transcript, then cleanup.

> Authorize first. Never run against a system you do not own or have
> written permission to test.

## 1. Prerequisites

- An isolated lab target dedicated to exploitation.
- Written authorization naming the exact target and window.
- Metasploit, sqlmap, Hydra/John/Hashcat, and the content-discovery tools.

## 2. Install

```sh
sudo apt install -y metasploit-framework hydra john hashcat
pipx install sqlmap commix
# Install pinned Dalfox, ffuf, feroxbuster, Gobuster, and dirsearch.
docker compose -f ~/secops/stacks/caldera/docker-compose.yml up -d
```

## 3. Run

```sh
export TARGET="<authorized-lab-target>"
mkdir -p out/validation
sqlmap -u "$TARGET/?id=1" --batch --level=1 --risk=1 --output-dir out/validation
dalfox url "$TARGET" -o out/validation/dalfox.txt
ffuf -u "$TARGET/FUZZ" -w /usr/share/wordlists/dirb/common.txt \
  -o out/validation/ffuf.json
```

## 4. Verify

```sh
ls -l out/validation
# Confirm the target is still healthy after the test.
curl -sS -o /dev/null -w '%{http_code}\n' "$TARGET"
```

## 5. Evidence and retention

- Store raw output under `out/<profile>/`; promote a copy to
  `evidence/` and link it from the authorization record.
- Redact secrets and personal data before sharing; see
  [`06-compliance/data-handling.md`](../../06-compliance/data-handling.md).

## 6. Cleanup

- Revert every artifact the exploit created; prove the revert.
- Stop Caldera/Infection Monkey; remove any implanted agents.

## 7. Notes

- Never run this profile against production.
- Record the exact payload and window in the evidence file.

## Tool entries

- [Metasploit](../../01-catalogue/tools/validation/metasploit.md)
- [sqlmap](../../01-catalogue/tools/validation/sqlmap.md)
- [Dalfox](../../01-catalogue/tools/validation/dalfox.md)
- [Commix](../../01-catalogue/tools/validation/commix.md)
- [ffuf](../../01-catalogue/tools/validation/ffuf.md)
- [feroxbuster](../../01-catalogue/tools/validation/feroxbuster.md)
- [Gobuster](../../01-catalogue/tools/validation/gobuster.md)
- [dirsearch](../../01-catalogue/tools/validation/dirsearch.md)
- [Hydra](../../01-catalogue/tools/validation/hydra.md)
- [John](../../01-catalogue/tools/validation/john.md)
- [Hashcat](../../01-catalogue/tools/validation/hashcat.md)
- [Caldera](../../01-catalogue/tools/validation/caldera.md)
- [Infection Monkey](../../01-catalogue/tools/validation/infection-monkey.md)
