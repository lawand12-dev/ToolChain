# MCP directory listings — submission checklist

Goal: list ToolChain in the directories agents and users browse when choosing an
MCP server. This is a **goal, not a claim**: nothing below is submitted yet.
Update the status column only with a live listing URL as proof.

Directories in scope: official MCP Registry, Smithery, Glama, mcp.so.

## Canonical listing fields (reuse everywhere)

Source of truth: [`server.json`](../../server.json) at the repo root, served at
<https://toolchain.run/server.json>.

- [ ] **Name:** `run.toolchain/catalog` (MCP Registry namespace; `toolchain` as the short client name)
- [ ] **Title:** ToolChain Engineering Knowledge & Project Preparation Catalog
- [ ] **Description (≤100 chars, MCP Registry limit):** copy verbatim from
      `server.json` — currently 86 chars:
      "Read-only evidence-first catalog MCP for stack compare, audit, and project blueprints."
      Verify before every submit: `python3 -c "import json; print(len(json.load(open('server.json'))['description']))"`
- [ ] **Website:** <https://toolchain.run>
- [ ] **Repository:** <https://github.com/lawand12-dev/ToolChain> (`github.com/lawand12-dev/ToolChain`)
- [ ] **Package:** `@toolchain-run/mcp-server` (npm, stdio transport, version matches the git tag)
- [ ] **Remote:** `https://toolchain.run/api/mcp` (Streamable HTTP)

## Pre-submit checks (all directories)

- [ ] `npx -y @modelcontextprotocol/publisher validate` passes against `server.json`
      (runs in `.github/workflows/publish.yml` before any publish step)
- [ ] `tools/list` smoke passes on both transports:
      `node scripts/smoke-mcp-stdio.mjs` and `node scripts/smoke-mcp-http.mjs`
- [ ] Tag version equals `apps/mcp-server/package.json` and `apps/catalog-cli/package.json` versions
- [ ] npm packages published via trusted publishing (OIDC, `--provenance`) — no long-lived `NPM_TOKEN`

## Ownership proof

- [ ] **Official MCP Registry:** prove control of the `run.toolchain` namespace and
      the GitHub repo. Preferred path: publish from GitHub Actions with
      `npx -y @modelcontextprotocol/publisher login github-oidc`, then
      `npx -y @modelcontextprotocol/publisher publish` (already wired in
      `publish.yml`, gated by the `ENABLE_MCP_REGISTRY_PUBLISH` repo variable).
      Domain-namespace proof, if challenged: serve the server card at
      `https://toolchain.run/.well-known/mcp/server-card.json` and link the repo
      from `toolchain.run`.
- [ ] **Smithery:** submit the server, then claim/verify the listing with the
      GitHub repo owner account (`lawand12-dev`) and link `toolchain.run`.
- [ ] **Glama:** submit via the Glama MCP directory form with the same canonical
      fields; verify ownership from the repo owner account if asked.
- [ ] **mcp.so:** submit with the canonical name/description/URLs above; keep the
      proof link (repo or `toolchain.run`) in the submission notes.

Never claim a listing exists until its URL loads. Record each live URL and date
below when submitted.

## Status

| Directory    | Status        | Live URL | Submitted |
| ------------ | ------------- | -------- | --------- |
| MCP Registry | Not submitted | —        | —         |
| Smithery     | Not submitted | —        | —         |
| Glama        | Not submitted | —        | —         |
| mcp.so       | Not submitted | —        | —         |
