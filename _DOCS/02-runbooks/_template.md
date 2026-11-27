# <profile or tool> runbook

**Profile / tool:** `profile-<slug>` | `tool-<slug>`
**Goal:** <one sentence>
**Authorization:** <required / not required / explicit + intrusive>
**Cadence:** <per PR / weekly / continuous / ad hoc>
**Evidence sink:** <path or DefectDojo engagement>

> Authorize first. Never run against a system you do not own or have written
> permission to test.

## 1. Prerequisites

- <OS, package, credential, target scope>

## 2. Install

```sh
<exact commands, pinned versions>
```

## 3. Run

```sh
<exact commands; quote target variables>
```

## 4. Verify

```sh
<command that proves the run happened and output is valid>
```

## 5. Evidence and retention

- <what is stored, where, redaction, retention>

## 6. Cleanup

- <containers, temp files, accounts, artifacts>

## 7. Notes

- <surprises, version caveats, known false positives>

## Tool entries

- <links back to ../01-catalogue/tools/...>
