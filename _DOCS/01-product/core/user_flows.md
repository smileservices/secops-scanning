# Canonical user journeys

End-to-end journeys `SECOPS` supports, indexed to the flow diagrams. One goal
per journey; start with the flow, not the screen.

| Journey | Goal | Flow | Related states / sequences |
|---|---|---|---|
| Onboard a target | Register a web app, declare its scope, attach authorization | `flow-onboard-target` | `state-authorization`, `seq-scope-enforcement` |
| Run a scan | Execute a profile against an authorized, in-scope target | `flow-run-scan` | `state-scan`, `seq-scan-orchestration`, `seq-scope-enforcement` |
| Triage findings | Review, confirm/dismiss, and act on findings with evidence | `flow-triage-finding` | `state-finding` |
| Gate CI | Trigger a scan from a pipeline and fail on severity | `flow-ci-scan` | `state-scan` |

## Notes

- Every journey begins with an active authorization; onboarding and scanning are
  the only places requests to a target are introduced.
- The CI journey is a thin API client over the same scan lifecycle — it does not
  bypass authorization or scope.
