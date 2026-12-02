# Runbook: Rollback

## Purpose

Safely revert a bad release, deployment, or data/process change.

## When to roll back

- Production routes/MCP endpoints fail smoke checks.
- Generated catalog artifacts are corrupt or inconsistent.
- A release introduces a critical regression or incorrect data.

## Checklist

1. **Contain**
   - Identify the bad commit/tag/deployment.
   - Pause further publishes or automated merges if needed.

2. **Choose rollback type**
   - **Deploy rollback:** redeploy last known good Vercel deployment.
   - **Code rollback:** revert offending commit(s) on a branch, PR, and merge through CI.
   - **Data rollback:** revert affected `knowledge/` or generated artifacts from last known good commit; rebuild and validate.

3. **Verify**

   ```bash
   npm run lint
   npm run typecheck
   npm run validate
   npm test
   npm run build
   ```

   - Re-run route smoke checks and MCP handshake.

4. **Record**
   - Add release note/changelog entry if user-facing.
   - Create a postmortem in [`../postmortems/`](../postmortems/) for non-trivial incidents.
   - Open follow-up issue/plan for root cause fix.
