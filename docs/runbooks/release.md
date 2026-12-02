# Runbook: Release

## Purpose

Create a traceable ToolChain release with changelog, release record, verification, and tag.

## Checklist

1. **Confirm scope**
   - Review merged PRs and `git log --oneline` since last tag.
   - Confirm version bump (SemVer) and target date.

2. **Update release docs**
   - Add/update entry in [`../../CHANGELOG.md`](../../CHANGELOG.md).
   - Create `docs/releases/vX.Y.Z.md` from [`../releases/TEMPLATE.md`](../releases/TEMPLATE.md).
   - Update [`../releases/README.md`](../releases/README.md) table.
   - Update [`../plans/ROADMAP.md`](../plans/ROADMAP.md) if milestones changed.

3. **Verify quality gates**

   ```bash
   npm run check:config
   npm run lint
   npm run typecheck
   npm run validate
   npm test
   npm run build
   node scripts/smoke-mcp-stdio.mjs
   ```

4. **Verify routes/deploy (as applicable)**

   ```bash
   npm run verify:routes -- --base http://127.0.0.1:4173 --skip-api
   ```

5. **Tag and publish**
   - Create git tag `vX.Y.Z` on the release commit.
   - Create GitHub release with highlights and migration notes.
   - If publishing packages/registry, follow `.github/workflows/publish.yml` prerequisites.

6. **Post-release**
   - Verify production URLs (`/api/mcp`, `/server.json`, `/llms.txt`, downloads).
   - Record any issues in [`../postmortems/`](../postmortems/) if needed.
   - Add benchmark/metric snapshot in [`../metrics/`](../metrics/) for major releases.
