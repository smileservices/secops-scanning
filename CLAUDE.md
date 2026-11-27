# CLAUDE.md — SECOPS invariants for AI-assisted work

SECOPS is a curated, self-hosted catalogue of open-source security scanning
tools, guides, and scripts. Its value proposition is **authorized, reproducible
scanning with the data path under the owner's control**. When generating or
modifying docs, runbooks, or scripts in this repo, treat the following as hard
constraints.

## Workflow (hard rule — plan first, confirm between parts)

**Never start writing code, a runbook, or a profile without an approved plan.**
The cycle is:

1. **Plan** the work and **refine it with the project owner** in conversation
   until they approve it.
2. Write the approved plan into `_DOCS/04-development/plan/wip.md` (active work
   in progress), with milestones tracked in
   `_DOCS/04-development/plan/queue.md` and completed parts archived in
   `_DOCS/04-development/plan/done.md`. The plan files hold intent; they are
   updated when the plan changes, with the owner's agreement — never silently.
3. Implement **one part at a time**, exactly as planned. If reality forces a
   deviation, stop and renegotiate the plan first.
4. After each part: record what was actually done in
   `_DOCS/04-development/log.md` (what landed, what was verified vs merely
   written, surprises/cost, what is deliberately not done), mark the part's
   status in `wip.md`/`queue.md`, move completed items to `done.md`, and **stop
   — wait for the owner's confirmation before starting the next part.**

This applies to every session, including "small" changes that grow: if a task
turns out to need more than the current approved part, go back to step 1.

## Bug-fix workflow (trigger: "fix reported bugs")

Bug reports are tracked in `_DOCS/04-development/bugs.md`. When the owner says
**"fix reported bugs"**:

1. **Investigate** — read `bugs.md` and investigate every listed bug.
2. **Plan** — write the investigation findings and fix plan into
   `_DOCS/04-development/plan/wip.md`.
3. **Track** — record each bug's progress and status in `bugs.md`, showing the
   status inline (`[ ] open`, `[~] in progress`, `[x] fixed`, `[!] blocked`).
4. **Stop** — wait for the owner's confirmation before writing any fix.
5. **Archive** — once fixed, move the work from `wip.md` to
   `_DOCS/04-development/plan/done.md`.

This is the plan-first cycle applied to bugs; the same confirmation gate and
logging rules apply.

## Change-request workflow (trigger: "implement changes")

Minor change requests are tracked in `_DOCS/04-development/changes.md`. When
the owner says **"implement changes"** (or points you at `changes.md`):

1. **Classify** each listed change:
   - **Design-related** — anything that changes a layout, copy, or interaction
     → **work in the design docs first**: update the rendering plan under
     `_DOCS/04-development/design/` and the matching `_DOCS` doc, get them
     reviewed, and only then implement production frontend against them.
   - **Anything else** — everything else → **analyze and plan first**:
     investigate and write findings + plan into
     `_DOCS/04-development/plan/wip.md`.
2. **Track** — record each change's progress and status in `changes.md`
   (`[ ] open`, `[~] in progress`, `[x] done`, `[!] blocked`).
3. **Stop** — wait for the owner's confirmation before implementing.
4. **Archive** — once done, move the work from `wip.md` to
   `_DOCS/04-development/plan/done.md`.

## Terminology (be specific, no euphemisms)

- **Tool** — one installable scanner or analyser; one file under
  `_DOCS/01-catalogue/tools/<category>/`.
- **Profile** — a named bundle of tools that answers one scanning goal
  (`profile-network-baseline`, `profile-web-app`, …).
- **Runbook** — the executable install/run/verify/evidence/cleanup procedure in
  `_DOCS/02-runbooks/`.
- **Authorization record** — the time-bounded, owner-attested permission that
  names the target's scope (`_DOCS/06-compliance/authorization-records.md`).
- **Evidence** — the stored output that proves a run or a finding.
- **Intrusive tool** — a tool that can alter, damage, or exploit a target;
  isolated under `tools/validation/`.

## Read first

- `_DOCS/01-catalogue/catalogue.md` — the tools, grouped by capability.
- `_DOCS/01-catalogue/profiles.md` — the bundles and their authorization needs.
- `_DOCS/04-development/plan/wip.md` & `queue.md` — **the approved plan & work
  queue**. Work outside the plan is a workflow violation.
- `_DOCS/04-development/log.md` — **where the build currently is**.
- `_DOCS/03-architecture/decisions/` — the stack and boundary decisions.
- `_DOCS/04-development/security-guards.md` — enforceable rules.
- `_DOCS/07-open_questions/index.md` — every unresolved question.

## Hard invariants (never violate, never "temporarily" bypass)

1. **No authorization record, no scan.** Every run names a current record that
   covers the target's scope.
2. **Read-only by default; intrusive tools are isolated.** Nothing under
   `tools/validation/` runs outside the `validation` profile with explicit
   authorization.
3. **One owner per fact.** Tool metadata in the tool entry; commands in the
   runbook; rationale in an ADR; permission in the authorization record. Link,
   do not duplicate.
4. **Secrets and scan output are sensitive.** Never commit, log, or paste
   credentials; redact evidence; handle PCAP and OSINT as personal data.
5. **A tool is `verified` only after a logged local run** against an authorized
   target, with the version recorded.
6. **Every tool entry states a licence and a safety class.** No licence, no
   entry.
7. **Intrusive tools never appear in a default profile.**

## Placement

- Automation lives in the real `scripts/` directory; `_DOCS/04-development/scripts.md`
  indexes it.
- Scanner output goes to `out/<profile>/`; promoted evidence goes to
  `evidence/<engagement>/` (append-only).
- No scanning logic lives in `_DOCS`; the docs describe and link, they do not
  execute.
- A new tool is added only with a catalogue row, a runbook link, a licence, and
  a safety note in the same change.

## When unsure

If a change touches **authorization, scope, egress, credentials, evidence, or an
intrusive tool**, stop, check the docs above, and prefer writing/updating an ADR
in `_DOCS/03-architecture/decisions/` over guessing.
