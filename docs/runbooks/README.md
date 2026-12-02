# docs/runbooks/

Operational runbooks for maintaining ToolChain safely and repeatably. These are maintainer-facing procedures; user-facing guides live in [`../guides/`](../guides/).

## Runbooks

| Runbook                                    | Use when                                                      |
| ------------------------------------------ | ------------------------------------------------------------- |
| [release.md](release.md)                   | Cutting a release, updating changelog/release docs, tagging   |
| [deploy-vercel.md](deploy-vercel.md)       | Deploying or verifying `toolchain.run` on Vercel              |
| [freshness-review.md](freshness-review.md) | Reviewing weekly freshness/staging updates                    |
| [rollback.md](rollback.md)                 | Reverting a bad deploy, release, or generated artifact change |

## Principles

- Prefer deterministic commands and checklists.
- Record evidence: command output, PR, tag, deployment URL, or incident.
- After a non-routine incident, add a postmortem in [`../postmortems/`](../postmortems/).
