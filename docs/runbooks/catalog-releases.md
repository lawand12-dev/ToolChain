# Runbook: catalog download releases (GitHub)

## Why

Vercel free plan meters egress (10 GB/month). The downloadable catalog
artifacts (sqlite ~11 MB, JSON copies) burned that budget under repeated
bot/agent fetches. They now ship from GitHub Releases, whose egress is
free at this scale. The website and MCP API stay on Vercel.

## Stable URLs

```
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.sqlite
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.json
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog-index.json
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/categories.json
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/SHA256SUMS
```

## Publish a new snapshot

Manual workflow: **Actions → Publish catalog release → Run workflow**
(`.github/workflows/publish-catalog.yml`, `workflow_dispatch` only).

Local equivalent:

```bash
npm run build:catalog
node scripts/publish-catalog-release.mjs          # replaces catalog-latest
node scripts/publish-catalog-release.mjs --dry-run # plan only
```

The script deletes and recreates the rolling `catalog-latest` release
with fresh assets + `manifest.json` + `SHA256SUMS` (Ed25519 `.sig` when
`TOOLCHAIN_SIGNING_PRIVATE_KEY` is set). Requires `gh` authenticated.

## What stays on Vercel

Site pages, `/indexes/*`, `/resources-data/*`, root `/catalog.json`
(agent API surface), `/downloads/latest/redirects.json` (tiny, fetched
by the web UI at runtime). Only the big downloadable copies moved.

## Incident: bandwidth spike again

1. Vercel dashboard → Analytics: confirm top paths.
2. Firewall → Attack Challenge Mode; rate-limit `/catalog.json` if needed.
3. Check `robots.txt` deployments (PR #41) reached production.
