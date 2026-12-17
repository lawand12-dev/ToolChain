# repo_proprietary-1 — official-source wave 2026-12-16

Slice: `staging/elite-2026-12-16/repo_proprietary-1.json` (24 records, sole gap
`missing_repo_link`, SPDX Proprietary). Method: GitHub MCP
`search_repositories` with `org:` scoping (owner taken from
`maintainer.url` / `official_site` domain) plus `get_file_contents` README
checks for ambiguous candidates. Accept only if repo exists, is not
fork/archived, and tie (a) vendor-org owner + product SDK/CLI/MCP(
documentation) repo (description/homepage names the product or homepage
domain equals official_site/documentation domain), or tie (b)
official_site/documentation page links the repo. Unknown stays unknown;
sample/awesome/unrelated/tangential vendor repos do not count.

Result: **16 EDITED, 8 BLOCKED.**

Each EDITED record: `links.repository` set, one tier1 evidence appended
(next ev id, observed_at 2026-12-16), `record_revision` +1,
`verification.last_verified_at` = 2026-12-16, body byte-identical.
`external_ids.github_repo` mirrored only where the file already had an
`external_ids` block (`external_ids: {}` → block) — the 9 mcp records +
`resource:codewars` below; tech records had no `external_ids` key in file,
so none added.

## EDITED

### mcp:airtable-mcp — https://github.com/Airtable/airtable-mcp-cli (ev-004)
Tie (a): owner `Airtable` = maintainer org. Repo description: "The official
Airtable CLI." README: "# Airtable MCP CLI … This CLI discovers commands
from the Airtable MCP server at runtime." Official CLI client repo for the
hosted Airtable MCP server. Not fork, not archived.

### mcp:databricks-mcp — https://github.com/databrickslabs/mcp (ev-005)
Tie (a): owner `databrickslabs` (Databricks Labs). README: "# Databricks
MCP servers", including a "Databricks Managed MCP servers" section matching
the record documentation (`built-in-mcp-services`). Not fork, not archived.

### mcp:figma-mcp — https://github.com/figma/mcp-server-guide (ev-004)
Tie (a) docs/client: owner `figma`. Description: "A guide on how to use the
Figma MCP server"; README "# Figma MCP Server Guide". Repo also carries
client entry configs (`.mcp.json`, `.claude-plugin/`, `.cursor-plugin/`).
Not fork, not archived.

### mcp:hubspot-mcp — https://github.com/HubSpot/mcp-server (ev-004)
Tie (a): owner `HubSpot`. Description: "MCP Server for HubSpot". Not fork,
not archived. Note: repo was empty at check time (no README/default-branch
content returned); accepted on owner + exact product description only.

### mcp:intercom-mcp — https://github.com/intercom/intercom-mcp-server (ev-004)
Tie (a) docs: owner `intercom`. Repo named exactly for the product;
description: "Intercom MCP Server documentation"; README documents the
hosted Intercom MCP server. Not fork, not archived.

### mcp:miro-mcp — https://github.com/miroapp/miro-ai (ev-005)
Tie (a): owner `miroapp` (Miro). Description: "Official Miro AI developer
tools and integrations. Includes MCP server configuration…". README table
lists "Miro MCP Server | API that gives AI agents access to your Miro
boards" and links `developers.miro.com/docs/mcp-intro` (record
documentation domain). Not fork, not archived.

### mcp:oracle-mcp — https://github.com/oracle/mcp (ev-004)
Tie (a): owner `oracle`. Description: "Repository containing MCP servers
that provides a suite of tools for managing and interacting with Oracle
products." README: "# Oracle MCP Server Repository" (reference
implementations). Not fork, not archived.

### mcp:paypal-mcp — https://github.com/paypal/paypal-mcp-server (ev-005)
Tie (a): owner `paypal`. README: "## PayPal Model Context Protocol … The
PayPal MCP server allows you to integrate with PayPal APIs … `npx -y
@paypal/mcp`". Not fork, not archived.

### mcp:vercel-mcp — https://github.com/vercel/vercel-mcp-overview (ev-004)
Tie (a) docs/overview: owner `vercel`. Description: "Public overview of
Vercel's MCP server for the github.com/mcp directory." README: "# Vercel
MCP … Connect to `https://mcp.vercel.com`". Not fork, not archived.

### resource:codewars — https://github.com/codewars/docs (ev-006)
Tie (a) docs: owner `codewars`. Description: "The Codewars Docs"; homepage
`https://docs.codewars.com` = record `documentation` domain; repo is the
Docusaurus source for that docs site. Not fork, not archived. (The
`codewars/codewars.com` repo is an issue tracker only — not used.)

### tech:100ms — https://github.com/100mslive/web-sdks (ev-006)
Tie (a) SDK: owner `100mslive`. Description: "Web SDKs for 100ms";
homepage `https://www.100ms.live/docs/javascript/v2/quickstart/…`
(official_site/documentation domain). README: "This monorepo contains all
the packages required to integrate 100ms on the web." Not fork, not archived.

### tech:1password — https://github.com/1Password/connect (ev-006)
Tie (a): owner `1Password`. Description: "Access your 1Password secrets
using a 1Password Connect Server"; README links
`developer.1password.com/docs/connect/get-started` (record documentation
domain). Connect is the Secrets Automation API server entry point named in
the record summary (CLI/SDKs/Connect API). Not fork, not archived.

### tech:adobe-commerce — https://github.com/magento/magento2 (ev-005)
Tie (a): owner `magento` (Adobe's Magento org — description cites the Adobe
Contributor License Agreement at opensource.adobe.com); homepage
`magento.com`. README shows Adobe branding and "# Magento Open Source" —
this is the Adobe Commerce (Magento) codebase itself, not a connector or
sample repo. Not fork, not archived.

### tech:agentmail — https://github.com/agentmail-to/agentmail-python (ev-005)
Tie (a) SDK: owner `agentmail-to` = maintainer domain `agentmail.to`.
README: "# Agentmail Python Library … provides convenient access to the
Agentmail APIs from Python." Not fork, not archived.

### tech:agora — https://github.com/AgoraIO/AgoraRtcEngine_iOS (ev-005)
Tie (a) SDK: owner `AgoraIO`. Description: "iOS Package for Agora Video
RTE SDK." README links `docs.agora.io` documentation (record
`documentation` domain). Not fork, not archived.

### tech:ai21 — https://github.com/AI21Labs/ai21-python (ev-004)
Tie (a) SDK: owner `AI21Labs`. Description: "AI21 Python SDK"; homepage
`https://docs.ai21.com/docs/sdk` = record documentation domain. Not fork,
not archived.

## BLOCKED

### mcp:asana-mcp — BLOCKED
`org:Asana mcp-server` = 0 results. Only stdin MCP repo is
`Asana/command-mcp`, whose README says deprecated ("Use Asana's Command
MCP server instead") and the record itself states the separate Command MCP
server is not this record (hosted MCP V2). No official repo for this product.

### mcp:canva-mcp — BLOCKED
`org:canva mcp` = 0; `org:canva` has 7 repos total, none an MCP/product
repo (e.g. terraform-provider-buildkite). No official MCP repository found.

### mcp:datadog-mcp — BLOCKED
`org:DataDog mcp-server` = 0. Only MCP-mentioning repo is
`DataDog/gemini-plugin` (a Gemini plugin connecting to the hosted server) —
tangential plugin, not the MCP server repo.

### mcp:google-workspace-mcp — BLOCKED
`googleworkspace/developer-mcp` ("MCP Server for Google Workspace
Developers") is archived=true → reject. `google/mcp` is a cross-product
list of Google MCP servers; its Google Workspace entry links to
`gemini-cli-extensions/workspace` (a Gemini CLI extension), not a Workspace
MCP server repo for this record. No acceptable repo.

### mcp:linear-mcp — BLOCKED
`org:linear mcp-server` returns only `linear/gemini-plugin` ("connects to
the Linear MCP server…") — tangential plugin. No official Linear MCP
server repository.

### mcp:slack-mcp — BLOCKED
`org:slackhq mcp` and `mcp-server` = 0 results (9 `slack` repos, none
MCP-related). Hosted Slack MCP has no official public repository found.

### mcp:snowflake-mcp — BLOCKED
`org:snowflakedb mcp` = 0. `Snowflake-Labs/mcp` ("MCP Server for
Snowflake…") is archived=true → reject. Remaining Snowflake-Labs
`sfguide-*` / benchmark repos are how-to guides and benchmarks, tangential
to the managed Cortex MCP product.

### mcp:stripe — BLOCKED
`stripe/ai` README states the MCP packages are deprecated ("`@stripe/mcp`:
connect directly to the hosted Stripe MCP server" at docs.stripe.com/mcp);
the repo holds agent plugins/skills/benchmarks that redirect to the hosted
server. No official Stripe MCP server repository.

## Verification

All 16 edited files re-parsed as YAML after editing: repository URL,
appended tier1 evidence (source_url = repo, observed_at 2026-12-16,
claim ≤260 chars), revision incremented, last_verified_at 2026-12-16 all
confirmed; edit script asserted body byte-identical per file. Blocked
records untouched. No build, no git operations, no generated files.
