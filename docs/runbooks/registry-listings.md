# Registry listings runbook (npm + MCP Registry)

Publish prep only. No step here authorizes publishing — npm publish, git
tags, and the official MCP Registry submission require explicit approval.

## npm packages (`@toolchain/mcp-server`, `@toolchain/catalog-cli`)

- Owner: confirm the `@toolchain` npm scope/org is owned before first tag.
- Publishing uses npm trusted publishing (OIDC): the workflow already sets
  `id-token: write` and `--provenance` (`.github/workflows/publish.yml`).
  No `NPM_TOKEN` secret is needed once trusted publishing is configured.
- One-time setup on npmjs.com: create/claim each package, then
  Settings → Trusted Publisher → GitHub Actions (owner/repo
  `lawand12-dev/ToolChain`, workflow `publish.yml`, environment: none).
  If trusted publishing cannot be attached before the first publish, do a
  single manual publish, attach the trusted publisher, then revoke tokens.
- Version sync: tag `vX.Y.Z` must equal `version` in
  `apps/mcp-server/package.json`, `apps/catalog-cli/package.json`, and
  `server.json` (the workflow checks all three).
- Pre-publish gates in the workflow: lint, typecheck, validate, tests,
  build, retrieval eval, clean-room tarball smoke (empty directory,
  bundled SQLite answers MCP + CLI, checksum verifies). Post-publish
  smoke re-installs from npm and calls both binaries before the GitHub
  release and registry steps run.

## Official MCP Registry (`run.toolchain/catalog`)

- `server.json` name must equal `mcpName` in
  `apps/mcp-server/package.json` (`run.toolchain/catalog` today).
- Validate locally with `mcp-publisher validate` before enabling.
- Gate stays off until approval: set repo variable
  `ENABLE_MCP_REGISTRY_PUBLISH=true` only when ready to publish.
- The domain-based namespace (`run.toolchain`) may require proving domain
  control during `mcp-publisher validate`/publish — follow the tool's
  remediation output; do not rename the server to work around it.

## Brand assets

- The npm tarballs bundle `catalog.sqlite`, which contains brand logo
  assets (see `brand_assets`). Before registry submission, confirm the
  logo redistribution terms for bundled snapshots; do not assume retrieval
  rights from the data license (CC BY 4.0 covers catalog data, not
  third-party trademarks).

## Directory listings (Smithery, Glama, mcp.so, …)

- Submit after npm + MCP Registry are live, using the live
  `https://toolchain.run/api/mcp` remote (full profile) URL.
- Keep counts in sync with `MCP_TOOL_NAMES`
  (`packages/catalog-core/src/mcp-contract.ts`); the contract test pins
  the count.
