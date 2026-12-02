# docs/postmortems/

Postmortems record incidents, regressions, and near-misses so ToolChain improves change by change.

## When to write one

- Production deploy or MCP endpoint outage/regression.
- Incorrect catalog data shipped to users/agents.
- CI/release process failure with user or maintainer impact.
- Security or data-integrity near-miss.

## Convention

- File name: `YYYY-MM-DD-short-title.md`.
- Use [`TEMPLATE.md`](TEMPLATE.md).
- Focus on facts, impact, root cause, and preventive actions.
- Link follow-up issues, PRs, ADRs, or runbook updates.
