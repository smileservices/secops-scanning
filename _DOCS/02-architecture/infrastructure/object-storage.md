# Object storage (evidence)

Evidence — the redacted request/response pairs that prove findings — lives in
encrypted object storage, not in the relational database.

## Model

| Property | Requirement |
|---|---|
| Bucket per environment | Separate local/staging/production buckets |
| Encryption | Server-side encryption at rest; TLS in transit |
| Access | Only the findings service writes; reads mediated via short-lived, tenant-scoped URLs |
| Naming | `evidence/{engagement_id}/{scan_id}/{finding_id}/{content_hash}` |
| Immutability | Write-once semantics (object lock/versioning); corrections are new objects |
| Integrity | Content hash stored in `evidence` table; verified on read |

## Lifecycle

- Evidence follows the retention schedule in
  [`../../06-compliance/retention-schedule.md`](../../06-compliance/retention-schedule.md).
- Deletion happens only via the retention job or an erasure workflow; both are
  audited.

## Rules

- Evidence is **redacted before upload**; an unredacted object must never land
  in the bucket.
- A presigned URL is scoped to one object, one engagement, and expires quickly.
- The bucket is never public; access keys are least-privilege and rotated.
