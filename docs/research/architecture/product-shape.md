# Product Shape

## 20. What we should build

**Product in one sentence:** An agent-queryable, source-backed engineering knowledge service that tells a user's existing coding agent what tools and technologies exist, when to use them, how they compare, and how to get started.

**Product boundary:** We are the knowledge catalog and query interface, not the agent. We do not generate project files, connect to third-party accounts, or execute the MCP servers we catalog. The user's agent can use our evidence and instructions to make its own recommendation and carry it out under its existing permission flow.

**User-facing promise:** For technologies in its verified coverage, the agent can explain what they do, when they fit or do not fit, how they compare, how they work with the project's existing stack, and where to get started. Recommendations link to the official product/download page, documentation, repository or package page, and current installation/setup instructions where available. Each claim shows its source and last-checked date. The product also publishes notable changes to tracked records—releases, deprecations, breaking compatibility changes, and security advisories—with a short impact explanation.

Do not promise complete knowledge of every technology or instantaneous detection of every change. Coverage is explicit and can be expanded through contributions; when coverage or evidence is missing, the agent says so. Fetch detailed knowledge on demand rather than loading the whole catalog into every agent context.

This is the end-state product definition. It does **not** mean filling every category before release. Start in one ecosystem and grow only where evidence says users need it.

### The complete product

1. **Engineering knowledge base**
   - Versioned records for technologies, libraries, MCP servers, skills, and architecture patterns.
   - Facts and recommendations kept separate; every important claim linked to primary evidence, checked date, version scope, and confidence.
   - Relationships such as alternatives, complements, requirements, compatibility, incompatibility, and replacement—with conditions and version bounds.
   - Fields for strengths, limitations, suitable/unsuitable cases, setup references, maintenance, license, permissions, and security signals.
   - Shipped as source records plus a compact local SQLite index; no graph database at first.

   **Why:** This is the reusable engineering knowledge that an agent cannot reliably reconstruct from its model weights. Structured records allow retrieval, compatibility checks, freshness tracking, and cross-agent reuse.

2. **Project-aware knowledge queries**
   - Accept concise project facts and requirements supplied by the caller (for example language, current framework, deployment target, budget, and supported agent).
   - Return matched knowledge records, compatibility constraints, alternatives, cost/license details, and unknowns; do not scan or upload the user's repository by default.
   - Keep the interface useful when the caller provides no project profile: return general knowledge with its limits clearly marked.

   **Why:** The existing agent already understands its repository and can share only the context needed for a query. Our role is to enrich that reasoning with verified external knowledge, not duplicate the agent's repo inspection.

3. **Knowledge retrieval and comparison service**
   - Generate a bounded shortlist for the requested decision.
   - Apply verified hard constraints first; then rank soft preferences transparently.
   - Compare “keep current choice” with alternatives, including the cost and complexity of switching.
   - Return a compact shortlist and structured comparison with reasons, uncertainty, counterfactuals (“what would change the fit”), and source links. The calling agent makes the final project decision.
   - Use deterministic filters for verified compatibility and explicit constraints; keep an LLM optional for query parsing, never as the authority for catalog facts.

   **Why:** The product's value is useful, grounded information at the point of an agent's decision. A “no additional tool needed” result and an honest unknown are essential outputs.

4. **Skill/plugin knowledge records**
   - Index skills and plugins as catalog entities: what workflow they support, compatible agents, prerequisites, required tools, permissions, cost/license, sources, and update status.
   - Optionally provide one small access skill that tells supported agents when and how to query our knowledge service. This is a bridge to the knowledge base, not a competing skill marketplace.
   - Attach capability-evaluation receipts to records where measured; do not claim that a skill improves every agent.

   **Why:** Users need their agent to know which reusable instructions exist and when they help. Cataloging a skill is different from automatically installing or running it.

5. **Our MCP knowledge server**
   - Expose a few read-only, knowledge-shaped operations: search tools/technologies, get a detailed record, compare options, retrieve setup guidance, and list relevant updates.
   - Serve catalog facts and source links only. Do not proxy calls to Supabase, GitHub, or any other external MCP; do not request the user's third-party credentials.
   - Provide a public remote endpoint for easy agent setup, a local/offline option for privacy and reliability, and a static web catalog for people.
   - Keep responses concise and allow follow-up queries for selected evidence so the agent does not load the entire catalog into context.

   **Why:** The product is itself an MCP knowledge source. It helps an agent discover and understand other MCPs; it does not act as an MCP gateway or install them.

6. **MCP and plugin capability catalog + setup guidance**
   - Index public MCP and agent-plugin metadata from the official MCP Registry, Agent Plugins repositories/catalogs, and selected directories (for example Glama, Smithery, skills.sh, and GitHub sources). De-duplicate identities and show which source supplied each listing.
   - Expand discovery through source adapters: official MCP/plugin registries for submitted records; GitHub for new repositories/releases; npm, PyPI, crates.io and other package indexes for package metadata; official vendor pages, changelogs, feeds, and Context.dev monitors for product facts and change signals. Startup discovery uses multiple public signals because there is no complete startup registry for developer tools.
   - Give each record an evidence state: `discovered` → `metadata-verified` → `format-validated` → `capabilities-reviewed` → `recommendable`; also mark `stale`, `deprecated`, or `unavailable`. Show coverage by source and last checked date. A listing or valid package format does not mean the tool is safe, maintained, or useful.
   - Describe capabilities at the **tool/action level**, not only by server name: tools and schemas, resources/prompts, read/write/destructive behavior, project/data scope, transports, authentication, environment variables, network endpoints, supported agents/OSes, license, source/release, and last verified date.
   - Use static registry/plugin metadata first. Inspect live `tools/list` only after the user selects or approves a server; do not execute an unknown server just to catalogue it.
   - When an agent needs a capability, return the official install/configuration docs, command, supported hosts, permissions, and alternatives. The user's agent/client handles connection and authentication.
   - Never receive or store third-party credentials, generate secret-bearing config, or test a user's external connection. Explain sensitive scopes and link to official least-privilege guidance.
   - Mark coverage as **known public sources indexed**, not “all MCPs.” Private/internal servers, unpublished tools, and newly created servers cannot be comprehensively known.

   **Why:** This turns a directory into useful capability knowledge and action-ready setup guidance. The [official MCP Registry](https://modelcontextprotocol.io/registry/about) supplies public server metadata and a REST API; it does not enumerate every private server or certify suitability. [Agent Plugins](https://agent-plugins.org/specification) standardizes packaging for skills and MCP configuration, not runtime safety or usefulness.

   **Coverage caveat:** The MCP Registry covers publisher-submitted public metadata; Agent Skills and Agent Plugins define formats, not universal indexes; package/GitHub search depends on metadata, query, paging, and API limits. Use their natural source endpoints, preserve provenance, and describe the catalog as broad and continuously expanding—not exhaustive. See [GitHub REST search](https://docs.github.com/en/rest/search/search), [npm registry API](https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md), [PyPI JSON API](https://docs.pypi.org/api/json/), and [crates.io data access](https://crates.io/data-access).

   **Example: Supabase MCP.** If a user asks their agent to inspect or change a database, our knowledge record explains the Supabase MCP's documented capabilities, project scoping, read-only options, risks, and official setup page. The user's agent/client handles the actual connection. Supabase's [official guidance](https://supabase.com/docs/guides/ai-tools/mcp) recommends scoping and restricted/read-only access for sensitive production work.

7. **Public knowledge delivery**
   - Publish a static browsable catalog, versioned JSON data, and offline SQLite snapshots.
   - Offer our public MCP endpoint and an optional local stdio MCP/CLI for users who need offline or local-only query.
   - Keep the data schema independent of one agent; document supported MCP clients and add thin client setup instructions.

   **Why:** A developer can connect an agent to our read-only knowledge source without changing agent models or asking our service to perform project work.

8. **Freshness, trust, and evaluations**
   - Use Context.dev and direct source adapters to discover/crawl/monitor sources into a staging queue; review before promoting substantive claims.
   - Automatically refresh mechanical facts where possible (releases, package metadata, advisories); flag changes for editorial review.
   - Scan/label licenses, permissions, scripts, provenance, advisories, and maintenance indicators; never call a tool safe just because it is popular or has no known CVE.
   - Publish capability-evaluation receipts and catalog-quality results: retrieval relevance, unsupported claims, stale evidence, context tokens, latency, and source coverage. Compare how agents answer representative tasks with and without our knowledge service where possible.

   **Why:** “Better-informed agent” is an outcome claim. Demonstrate that our knowledge changes answers usefully and accurately without unacceptable context cost or regressions.

9. **Getting-started and update experience**
   - Every recommendation includes direct official links for downloading, documentation, install/configuration, source/license, and relevant alternatives.
   - Where an official command exists, return it with prerequisites and version scope; link to the source rather than inventing or mirroring instructions.
   - Provide a concise “what changed / why it matters / affected projects” digest for tracked technologies. Let users update the local snapshot manually or opt into automatic updates.
   - Show `last checked`, coverage status, and stale/unknown warnings. Updates to security advisories and breaking changes should be distinguishable from ordinary releases.

   **Why:** A recommendation is only useful if developers can act on it and understand whether the advice is current. Direct primary-source links make the agent's answer verifiable and give the user a clear path to install and learn the selected tool.

### End-to-end user experience

1. User connects their existing agent to our read-only MCP endpoint, installs an optional local MCP, or browses the public catalog.
2. User asks their own agent to build or change a product.
3. The agent sends a narrow knowledge query with project facts or requirements; it does not need to upload source code.
4. Our service returns relevant records: what tools do, fit conditions, limitations, compatibility, price/license, setup links, freshness, and evidence.
5. The user's agent decides what to use and explains the choice. It can use our knowledge about testing, CI/CD, and MCPs to plan its own work.
6. The user's agent performs any code changes or external connections through its existing tools and permission flow. Our product does not execute those actions.

### Vibe-coder use case: give the agent better knowledge

This is a strong use case for the knowledge service. The user asks their coding agent to build a project; our MCP supplies relevant tool knowledge and sources. The coding agent—not our product—creates the stack, tests, CI/CD, and configuration.

- The user's agent gathers product shape, users, data sensitivity, hosting/budget, team familiarity, performance needs, and current repository context.
- Our knowledge service returns relevant candidates, reasons, alternatives, and requirements that would change the fit.
- Include current official download/install/setup links and a concise usage starting point for each selected technology; include last-checked dates and distinguish verified details from unknowns.
- Select test coverage by risk and app shape: unit tests for isolated logic, integration tests at service/data boundaries, and browser/end-to-end checks where user flows justify them. Reuse the project's local scripts so developers and CI run the same commands. GitHub documents CI as running builds/tests and optionally linters, security checks, coverage, and functional tests ([CI overview](https://docs.github.com/en/actions/get-started/continuous-integration); [Node.js example](https://docs.github.com/actions/automating-builds-and-tests/building-and-testing-nodejs)).
- Choose CI based on the repository host and existing conventions. For a first JS/TS workflow, GitHub Actions is a reasonable supported target when the project is on GitHub; do not force it on GitLab or another host.
- Keep deploy workflow separate from test CI. Ask for the target platform and release model. Use protected environments and least-privilege secrets/credentials; GitHub documents deployment protection rules and environment-scoped secrets ([deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments), [secure use](https://docs.github.com/en/actions/reference/security/secure-use)). Never ask the agent to invent or commit credentials.
- Our records describe MCP capability, price, license, required permissions, hosting, and official setup documentation. The user's agent handles connection and authentication. Supabase recommends project scoping, read-only mode, and restricted feature groups for sensitive production work ([official guidance](https://supabase.com/docs/guides/ai-tools/mcp)).
- Our knowledge may inform a plan, but the coding agent generates implementation changes and reports what it tested.

For v1, scope knowledge coverage to TypeScript web projects, GitHub Actions, testing approaches, and a small set of popular MCPs/plugins. The agent may use the information to build a project baseline; our product remains the knowledge provider.

### What v1 actually ships

- Small, reviewed set of TypeScript/web technologies, testing/CI tools, MCP servers, skills, and plugins, with capability, cost/license, permission, setup, and evidence fields.
- Local SQLite snapshot and source-linked knowledge schema.
- Read-only MCP knowledge service with tools for searching records, retrieving detailed profiles, comparing options, and getting setup/update information.
- Public static catalog and source/evidence pages; optional CLI/local MCP for offline knowledge access.
- Optional minimal skill that teaches supported agents when and how to query the knowledge service.
- Direct official download/docs/setup links and a visible freshness date for every selected technology; update notes for tracked releases/deprecations/security changes.
- Evaluation set with matched runs: base agent vs. base agent + knowledge service on tool/stack selection, source accuracy, context cost, and unsupported claims.

### What we do not build, even in the initial full product direction

- A foundation model or coding agent.
- A project-file generator or gateway that executes third-party MCPs.
- A copy of every framework’s docs or a universal package database.
- A public popularity leaderboard or “top stack” generator.
- A promise to know every public, private, or unpublished MCP/plugin, or a bundle that auto-enables every free MCP server.
- Automatic installs/execution of third-party tools without explicit review.
- A graph database, multi-tenant hosted API, or complex web dashboard before the local product proves value.
- A promise that any single skill or MCP makes every agent better.

### Why this is the strongest product shape

It gives existing agents a neutral, source-backed way to retrieve knowledge they may lack and learn how to use relevant technologies. The agent remains responsible for understanding its repository, making the final choice, and using its own authorized tools. The product stays focused on catalog coverage, evidence, freshness, and retrieval quality instead of competing as another agent.
