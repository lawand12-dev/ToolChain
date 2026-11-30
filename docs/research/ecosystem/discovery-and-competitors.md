# Discovery And Competitors

## 5. Product and competitor landscape

### Direct vs. adjacent

There is **no verified direct competitor that demonstrably delivers the entire proposed combination**. “No verified product” is bounded by pages checked, not proof of absence. The strongest competitors vary by audience: Port for enterprise agent context and workflow governance; Spotify Backstage AI Explorer for enterprise skill/plugin discovery and distribution; Nia for external context and research; Context7 for version-aware docs; StackShare for human-facing stacks; and Backstage templates for approved internal golden paths. Integrated builders such as Replit, Lovable, and Bolt overlap on generating applications, but were not verified as neutral knowledge/capability layers for agents a user already has.

### Competitor comparison matrix

| Product | Class / purpose | Knowledge & discovery | Recommendation / project fit | Agent interfaces | Open / commercial / limitations observed |
|---|---|---|---|---|---|
| [skills.sh](https://www.skills.sh/docs) · [CLI repo](https://github.com/vercel-labs/skills) | Agent skill catalog and installer | Browse skills, repo pages, leaderboard, CLI install across agents | Discovery/popularity ranking; not project-specific technology choice | `npx skills`, install targets for multiple agents; docs/API | Open-source CLI (MIT per repo); skill licenses vary. Ranking uses anonymous install telemetry. Site says it cannot guarantee every skill’s safety/quality. |
| [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) | Agent harness/capability bundle | Skills, agents, commands, rules, hooks, scripts; guided setup across several coding-agent harnesses | Workflow/configuration expertise, not neutral comparison of technology choices | Claude Code, Codex, OpenCode, Cursor and more per current repository docs | Current repo says core is MIT/free and ECC Pro is a separate hosted GitHub App. Broad and useful, but may add context/configuration overhead; select the relevant profile rather than enabling everything. |
| [Agent Skills](https://agentskills.io/) · [Anthropic guide](https://platform.claude.com/docs/en/build-with-claude/skills-guide) | Portable procedural instruction format | Skills plus references/scripts, progressively disclosed | Teaches task procedure; does not provide technology catalog or fit ranking | Supported coding agents; API also supports hosted/custom skills | Format/standard and examples are reusable; individual skill permissions/licenses vary. Skills are executable/instructional supply-chain inputs. |
| [Agent Plugins](https://agent-plugins.org/) · [spec](https://github.com/agentplugins/agent-plugins-spec) | Portable package standard for agent extensions | Bundles skills and MCP config into a plugin | Distribution/interoperability, not tool-choice quality | Client-specific adapters; skills + MCP server configuration | Open vendor-neutral v1.0.0 format. Reuse it for distribution instead of inventing packaging. |
| [Official MCP Registry](https://modelcontextprotocol.io/registry/about) | MCP server metadata registry | `server.json`, verified namespaces, standardized installation/configuration, REST API | Registry discovery, not suitability or safety certification | REST API intended for clients/aggregators | Registry metadata only, not artifacts; preview docs warn of breaking changes/data resets; private servers not in public registry. |
| [Glama directory/API](https://glama.ai/mcp/reference) | MCP catalog and directory API | Search/list server metadata and remote connectors; connectors describe a running endpoint/auth/tools | Discovery and metadata; no broad stack recommender observed | MCP clients, directory REST API | Terms require attribution for displayed API data (verify current terms before redistribution). Remote connectors are limited to approved/reachable deployments. |
| [Smithery](https://www.smithery.ai/) | MCP discovery/hosting/connectivity | Catalog and hosted connection tooling | Tool discovery, not repository-aware fit | Catalog plus MCP-oriented infrastructure | Current homepage surfaced a proxy/managed-identity change banner and Arcade relationship in research results. Year/status details were not sufficiently verified from primary transition docs; treat as volatile and re-check before relying on service. |
| [Context7](https://context7.com/docs/overview) · [GitHub](https://github.com/upstash/context7) | Current, source-derived library documentation for agents | Find library, retrieve version-relevant docs/examples; docs owner tooling | Strong on “how to use”; not “which library should I choose?” | MCP, CLI/skills/agent integrations, Search API | Public repo is MIT, but hosted indexing/backend components are not the same as the repo; service quotas/pricing change. Direct substitute for docs retrieval, not recommendation engine. |
| [Nia](https://docs.trynia.ai/welcome) · [GitHub](https://github.com/nozomio-labs/nia) | Agent context augmentation and research | Index/search/read docs, repositories, PDFs, datasets, and other connected context | Can support research and project context; no general comparative stack-choice capability verified | MCP and API | Closest adjacent external context layer. Repo describes itself as context augmentation; its own performance claim is vendor-reported, not independently validated here. Hosted/API terms require direct review. |
| [Serena](https://github.com/oraios/serena) · [docs](https://oraios.github.io/serena/) | Local semantic codebase toolkit | LSP-backed symbol-level retrieval, editing/refactoring/debugging operations | Understands/manipulates current repo; not external technology catalog or option recommender | MCP and integrations with terminal/IDE clients | Component licensing differs: SolidLSP MIT; Serena app GPL-3.0-or-later; combined distribution GPL. Strong reuse/integration candidate for deep repo intelligence, but likely overkill for initial manifest-only analysis. |
| [Sourcegraph Cody](https://sourcegraph.com/docs/cody) | Codebase-aware coding assistant | Cross-repository code search/context | Code understanding and assistance, not neutral stack discovery | IDE/web/CLI as documented | Sourcegraph has announced Cody end of life on **2027-01-31**; do not plan a dependency on Cody as a durable foundation. See [announcement](https://sourcegraph.com/blog/sunsetting-cody-future-of-code-intelligence). |
| [Continue](https://docs.continue.dev/) · [repo](https://github.com/continuedev/continue) | Open coding assistant/tool ecosystem | Codebase context, agents, rules/checks | Configurable agent behavior; no general technology catalog evidenced | IDE extensions and CLI | Useful integration target for agent workflows. Current licensing/product transition details not fully verified in this research pass. |
| [Aider](https://aider.chat/) · [repo](https://github.com/Aider-AI/aider) | Terminal pair-programming agent | Repo map, Git, lint/test workflows | Works within existing repo; no broad tool recommendation layer observed | CLI | Strong existing workflow surface; integrate via concise files/CLI output rather than compete as an agent. |
| [StackShare](https://stackshare.io/) | Human-facing technology and company-stack discovery | Tool pages, stacks, comparisons/community signals | Helps humans explore adoption/alternatives; repository-aware constraint scoring not verified | Web; historical/current CLI/API claims require direct verification | Not an open-source knowledge standard. Stack usage/popularity is not evidence of suitability. Current API/license/terms were not confirmed. |
| [Libraries.io](https://github.com/librariesio/libraries.io) | Package/library discovery and dependency data | Package metadata, dependency links, ecosystems, API (repo states API docs) | Candidate discovery/metadata, not project-level design fit | Web/API | Open-source AGPL-3.0 repository; hosted service/API status and limits should be verified. Valuable data source pattern, not a recommender. |
| [GitHub Topics](https://docs.github.com/en/search-github/searching-on-github/searching-topics) / [Awesome](https://github.com/sindresorhus/awesome) | Repository/community discovery | Topic tags, curated lists | Human browsing; inconsistent freshness and selection criteria | GitHub/web/Markdown | Reuse community links only with source/license attribution; no guarantees of fit or safety. |
| [Backstage Software Catalog](https://backstage.io/docs/features/software-catalog/) and [Templates](https://backstage.io/docs/features/software-templates/) | Internal developer portal catalog and golden paths | Organization-owned metadata, ownership, templates | Policies/templates encode human-approved choices, not generic inference for unknown projects | Web portal, YAML catalog, plugins | Open-source platform pattern. For enterprises, this may solve governed recommendations more effectively than a public catalog. |
| [Port](https://www.port.io/) · [agent MCP](https://docs.port.io/agent-management/port-mcp-server/overview/) · [skills](https://docs.port.io/agent-management/skills/overview/) | Commercial internal developer portal/context lake with agent connections, skills, scorecards, and workflows | Connects coding agents to centralized software catalog/context; supports catalog queries and actions through MCP, skill management, workflows, and governance | Strong enterprise overlap on agent context, capability management, and operational recommendations. Inspected evidence did not establish an offline repo-first catalog or project-specific stack/test/CI/CD recommendations for individuals | IDE/agent integrations and MCP | Closest broad competitor for platform teams; requires centralized portal/context setup. See [pricing](https://www.port.io/pricing); terms change. |
| [Spotify Backstage AI Explorer](https://backstage.spotify.com/docs/portal/core-features-and-plugins/ai-explorer) | Commercial enterprise marketplace for agent rules, skills, plugins, and marketplaces | Scans configured GitHub organizations for agent assets; supports discovery, ownership, certification/lifecycle signals, and portal/CLI installation | Strong overlap for organizational capability discovery and governance. Inspected docs did not establish technology-choice reasoning, current-doc retrieval, build blueprint generation, or decision-impact alerts | Spotify Portal UI/CLI | Designed for organizations using Spotify Portal for Backstage; higher setup needs than a local self-serve kit. Pricing was not public in inspected pages. |
| [gstack](https://github.com/garrytan/gstack) | Opinionated coding-agent workflow/capability pack | Role-based skills/commands for product, design, engineering, QA, security, and release workflows | Direct alternative or complement for agent workflow skills, not an independent technology knowledge/recommendation catalog | Agent skills and commands | Current repo describes it as MIT/free, with agent-host and runtime prerequisites. The underlying model/account may still cost money. |
| [AI Stack](https://github.com/alp82/aistack) | Agent configuration inventory and sync (adjacent) | Detects and writes AI config files; README describes collect/create CLI | Manages chosen rules/skills/MCP config, does not establish tech fit | CLI | Direct overlap on config management; scope narrower than engineering decisions. Verify current license/maintenance before integrating. |
| [DevDocs](https://devdocs.io/) / [Zeal](https://zealdocs.org/) / [Dash](https://kapeli.com/dash) | Aggregated/offline developer documentation | Local or bundled docs sets | Retrieval/reference, not recommendation | Web app or native app | Useful for offline docs patterns; update/coverage responsibility differs by product. Not competitors for project-aware selection. |

### Positioning map

```text
                         Project-aware decision / fit
                                     high
                                      |
        Proposed narrow layer        |   Backstage + org policy
        (unvalidated)                 |   (approved internal paths)
                                      |
   Nia (external context/research)    |   coding agents with repo rules
   Context7 (library docs)            |   (not neutral catalogs)
   Serena (repo semantics)            |
--------------------------------------+------------------------------> breadth of discoverable items
   Official MCP Registry / Glama      |   StackShare / GitHub Topics
   skills.sh (extensions)             |   Libraries.io
                                      |
                                     low
```

This map is qualitative, not a measured score. Product boundaries change; assess each link on the cited current page.

### What current solutions do not establish

- A unified project profile that reliably combines codebase signals, explicit requirements, organization preferences, and package/tool evidence.
- A trusted comparison where each assertion is linked to a primary source and marked with provenance, freshness, and confidence.
- Compatibility as conditional, versioned relationships rather than tags or semantic similarity.
- A deterministic “already sufficient / no action” result.
- Public evaluations showing recommendations improve actual implementation outcomes over current agent plus docs search.

These are **observed gaps in the pages reviewed**, not proof no private/internal or newly launched product has them.

### Reuse rather than reinvent

- MCP protocol, official MCP Registry metadata, Agent Skills and Agent Plugins package formats.
- Context7 and Nia for docs/external context retrieval through their existing interfaces.
- Serena/LSP only when semantic code understanding is required beyond manifests and config.
- npm/PyPI/crates.io and other package registries for package metadata; GitHub APIs for source/release activity.
- OSV for vulnerability advisories; OpenSSF Scorecard for selected repository security/maintenance checks; Sigstore/SLSA concepts for provenance/build attestations.
- Backstage for internal catalog/golden-path patterns.

## 6. Knowledge taxonomy

The vision includes too much for a manually curated v1. Establish the taxonomy first, but populate only the slices the decision flow needs.

1. **Project and environment:** application type, deployment model, runtime, OS, architecture, budget, data sensitivity, latency/throughput, offline needs.
2. **Languages/runtimes:** language, runtime, compiler, package manager, build/test/lint toolchain, interoperability, supported versions.
3. **Application frameworks:** frontend rendering/router/build framework; backend framework/runtime; mobile/desktop frameworks.
4. **Libraries/services:** UI/components, styling, state/data fetching, auth, validation, API clients, jobs, logging, testing, ORM/data access.
5. **Data systems:** relational/document/graph stores, cache, search, vector retrieval, queues/streams, migration/backup/replication.
6. **Delivery/operations:** CI/CD, containers, hosting/cloud, secrets, observability, security scanning, release/versioning.
7. **Agent infrastructure:** coding agents, MCP servers, skills, plugins, memory, repository indexes, browser/research tools, sandboxes, evaluation, model serving.
8. **Engineering practices:** architecture patterns, API design, security, performance, testing, accessibility, reliability, maintainability, migration.
9. **Organization layer:** approved/prohibited tools, support ownership, procurement, data residency, exceptions, golden paths.

Represent concepts as linked entities without requiring a graph database: `technology`, `project_requirement`, `compatibility`, `alternative`, `pattern`, `claim`, `source`, `evaluation`, `decision`. Edges need direction, version scope, conditions, and evidence. “Works with” is weaker than “compatible with React Router vX under framework mode Y.”
