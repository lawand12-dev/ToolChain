# Pre-coding product blueprint

**Kind:** Design proposal. **Audience:** Project owner and future contributors. **Purpose:** Set a product and architecture boundary before implementation. **Non-goals:** Build code, mirror vendors' documentation, or promise an exhaustive index of every tool.

**Research snapshot:** 2026-11-30. Context.dev was used as the primary live research system, with official documentation used to check product and protocol facts. This document adds decisions and gaps to the [engineering intelligence research](../../research/engineering-intelligence-research.md) and [public launch plan](repo-first-public-launch-plan.md).

## Decision

Build an open, source-backed catalog of engineering tools, MCP servers, skills, plugins, repositories, and useful research capabilities. Serve the catalog through a searchable website and a read-only MCP interface. The agent a developer already uses queries this service, gets focused evidence and official links, then makes the project-specific decision and performs any authorized setup.

The product is a knowledge provider. It is not a coding agent, a third-party MCP execution proxy, an automatic installer, or an oracle that declares one universal best stack.

## The user experience

1. A developer asks their existing agent to build a product, compare a stack, find an MCP, discover a skill, or research a competitor.
2. The agent queries our MCP with a narrow task or capability. It may include constraints the user has shared, such as budget, framework, operating environment, or read-only access. It does not need to send source code.
3. Our service returns a small set of relevant records, why they may fit, known limits, permissions, price and license, freshness, and official links.
4. The agent follows source links when it needs detail, compares the evidence against the user's requirements, and explains its choice.
5. The user decides whether to connect or install the suggested third-party tool. Their existing agent client handles credentials and permissions.

For competitor research, the service can identify Context.dev as a fit for public web discovery, page scraping/crawling, and source collection. Context.dev's documented search, scrape, crawl, and structured-answer features make it a research provider, not the source of truth; verify important claims on competitor-owned sources ([Context.dev introduction](https://docs.context.dev/introduction), [scrape overview](https://docs.context.dev/scrape/overview), [crawl API](https://docs.context.dev/api-reference/web-scraping/crawl), [Answers API](https://www.context.dev/answers-api)).

REA is a different class of capability. The installed REA connector on this machine describes tools for inspecting local artifacts, browser pages, native binaries, managed code, and runtimes. That makes it potentially useful only when a user has a relevant target and authority to inspect it. The public sources found in this research did not establish a public REA product page or documentation set. Do not list it as a general web research engine or claim product capabilities until its public documentation, support, licensing, and access model can be verified.

## What the product serves

| Interface                        | Job                                                                      | Recommendation                                                                          |
| -------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Public searchable catalog        | Let people browse the same evidence the agents use                       | Generate from canonical records; show coverage, sources, and checked dates.             |
| Read-only MCP                    | Let compatible agents search, compare, and retrieve profiles on demand   | Main agent interface. Keep queries narrow and outputs compact.                          |
| Public machine-readable snapshot | Let other clients and offline tools consume records without our protocol | Publish versioned JSON first. Consider SQLite when real offline query needs justify it. |
| Optional CLI                     | Search a downloaded snapshot and help diagnose local data freshness      | Later interface, not a prerequisite for serving knowledge.                              |

The implementation can share one query core. Start with a static catalog and public read-only MCP if the project can operate and monitor the endpoint. Keep it stateless and do not require accounts to read public records. Add request limits and minimal, disclosed service logs. Keep a local stdio server or CLI as an offline path if user evidence warrants the extra packaging surface. The MCP protocol defines Streamable HTTP for remote servers and stdio for local servers; client support still needs to be checked in practice ([transport specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)).

For the catalog interface, use a small stable set of operations such as `search_catalog`, `get_record`, `compare_records`, `get_setup_guidance`, and `get_updates`. Stable records can also be exposed as MCP resources. Prompts are optional user-selected workflows, not a substitute for catalog data. Use structured output schemas for machine-readable results and validate input and output. The MCP specification distinguishes resources as addressable data from tools that the model invokes ([resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources), [prompts](https://modelcontextprotocol.io/specification/2026-07-28/server/prompts), [tool output schemas](https://modelcontextprotocol.io/specification/draft/server/tools#output-schema)).

## What counts as a record

Do not treat every item as the same kind of thing. Use a shared identity and evidence base with typed profiles:

- **Tool or service:** library, framework, database, CI service, deployment platform, research service, or engineering product.
- **MCP server:** server identity, transports, packages or remote endpoints, named capabilities, input and output behavior, permissions, and setup details.
- **Skill or plugin:** format and host compatibility, task trigger, included instructions/scripts, required tools, install source, and license.
- **Repository:** canonical source, project type, supported versions, license, releases, maintenance signals, security signals, and status as a library, example, or starter.
- **Stack recipe:** an explicitly conditional combination of components, requirements, integration boundaries, known trade-offs, and evidence. It is an example to evaluate, not a globally best stack.
- **Company or startup:** only when it provides a relevant engineering tool or capability. Keep company facts separate from product capabilities and mark market claims with their source.

Every profile should have a stable ID, type, canonical name, aliases, short original summary, official website, documentation, source repository or registry entry, install/setup links, pricing source, license source, compatibility scope, lifecycle state, and evidence records. Claims that change over time need their own `checked_at`, source URL, source revision when available, version scope, and state such as `verified`, `inferred`, `unknown`, `stale`, or `disputed`. Do not use one record-level date to imply every field is equally fresh.

For a tool or MCP, include capabilities at the action level where possible. Describe data read, data changed, destructive potential, network access, required credentials/scopes, local execution needs, transport, hosting, and whether the vendor or community maintains the implementation. For commercial tools, separate software license from price, free tier, usage limits, paid plans, and required model or agent subscription.

Relationships need explicit conditions and source evidence: `alternative-to`, `works-with`, `requires`, `incompatible-with`, `replaces`, and `integrates-with`. Version bounds matter. Unknown compatibility remains unknown. Popularity, registry presence, stars, or a publisher badge must never be converted into a safety or quality rating.

## Discovery is not verification

The Official MCP Registry is useful as an ingestion source, but it does not solve the product. Its own documentation describes a public metadata registry in preview. It provides namespace management, discovery, package/transport metadata, and version history. Namespace authentication and package matching do not prove safe code, quality, usefulness, or suitability; the registry places security scanning and curation with other parties ([registry overview](https://modelcontextprotocol.io/registry/about), [API reference](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md), [terms](https://modelcontextprotocol.io/registry/terms-of-service)). Its `latest` marker can also refer to a deprecated version, so ingestion must preserve deprecation and version state instead of trusting a single label.

Agent Skills is a portable directory format centered on `SKILL.md`, not a guarantee of skill quality or a single authoritative directory. `skills.sh` provides a discovery and CLI installation surface ([specification](https://agentskills.io/specification), [CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)). A catalog can add fit/non-fit guidance, supported hosts, licensing, source verification, permission and script review, freshness, and task-scoped evaluations. Do not copy and redistribute skill contents by default. Link to their canonical source and respect its license.

### Use `public-apis` as a format reference, not as our product model

The [`public-apis` repository](https://github.com/public-apis/public-apis) is a useful example of a public, categorized list maintained through community pull requests. Its current entries use compact tabular fields. The MCP section includes name, description, auth, transport, and links to install listings; its contribution guide requires proper documentation, one entry per pull request, alphabetical ordering, and link validation in CI ([README](https://github.com/public-apis/public-apis/blob/master/README.md), [contribution guide](https://github.com/public-apis/public-apis/blob/master/CONTRIBUTING.md)). This is useful precedent for contribution ergonomics, a browsable catalog, source links, and separating ordinary APIs from MCP servers.

Its schema is intentionally too small for our goal: it does not capture action-level capabilities, read/write permissions, fit and non-fit cases, compatibility, alternatives, detailed pricing, evidence provenance, per-claim freshness, or evaluations. Reuse the simple contribution shape and CI checks, then store richer machine-readable records behind the human catalog. The repository currently has an APILayer promotional block and product listings in its README while its contribution guide says submissions should not be marketing and should have free access or a free tier. Treat that as a reason to adopt transparent sponsorship and inclusion rules, not as proof that the list is a fully neutral or comprehensive market index. Its [LICENSE](https://github.com/public-apis/public-apis/blob/master/LICENSE) is MIT; do not bulk copy entries without reviewing attribution and what the license covers.

Use primary sources for claims: official vendor documentation for behavior and setup; official repository and package registry for release and package facts; the tool's pricing page for price; OSV or vendor advisories for vulnerabilities. Automated checks can report what they observed, not certify the result:

| Signal                   | It can establish                                                               | It cannot establish                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Release/version metadata | A release or package version is published, with a source-reported date         | Security, compatibility, or continued maintenance                                                                                                                                    |
| License detection        | A registry or repository declares a license signal                             | Legal compliance or whether the user's use is permitted                                                                                                                              |
| Security advisory        | A known issue has been published in the queried source                         | That no unknown or unreported vulnerability exists                                                                                                                                   |
| OpenSSF Scorecard        | An automated set of repository security practices was checked                  | Functional correctness, safe behavior, or task suitability ([checks](https://github.com/ossf/scorecard/blob/main/docs/checks.md))                                                    |
| Package provenance       | Published artifact origin/build claims can be verified where provenance exists | Safe or correct source code ([npm provenance](https://docs.npmjs.com/viewing-package-provenance/), [PyPI provenance](https://docs.pypi.org/using-pypi/package-security/provenance/)) |

Use a visible pipeline such as `discovered -> metadata_checked -> source_checked -> reviewed -> stale/deprecated/disputed`. Only records with an adequate evidence bar should be described as reviewed or included in curated stack recipes. Let users browse discovered records with an explicit status rather than hiding them or silently upgrading them to recommended.

## Freshness and source operations

Keep project-authored records and interpretation in version control. Use automated adapters to detect new/changed entries from the Official MCP Registry, skill indexes and GitHub, package registries, vendor docs/release feeds, and security advisories. Context.dev can help discover, scrape, crawl, answer against, and monitor web sources. It is an ingestion/research provider; its answer text does not become a canonical fact by itself.

The update pipeline should:

1. Discover a candidate or changed source and retain where it came from.
2. Resolve identity and duplicates. An npm package, GitHub repo, MCP server, and vendor product may be separate records linked together.
3. Fetch only the relevant official pages and registry metadata. Do not crawl every website on every user query.
4. Extract candidate claims with source spans/URLs and preserve the raw observation or retrieval snapshot where allowed.
5. Run mechanical validation for schema, links, versions, advisory IDs, and obvious changes.
6. Stage review for suitability, compatibility, security interpretation, pricing changes, and conflicting sources.
7. Publish a record diff and freshness state. Never replace a reviewed claim silently.

Set freshness policies per claim type. Security advisories, versions, hosted pricing, and free-tier limits change faster than a general product description. If a source stops working, mark the relevant fields stale or unknown. Do not claim to detect every update instantly; scheduled checks and vendors' feeds have gaps.

## How recommendations should work

Our service should support decisions, not make a project's final decision. It retrieves candidates by task and capability, then returns the information the user's own agent needs to reason:

- best-fit conditions and unsuitable cases;
- compatibility, dependencies, alternatives, and replacement conditions;
- setup complexity, maintenance, cost, license, and permissions;
- source-backed evidence and uncertainty.

Do not return a universal numeric winner. A stack recipe may say “for a static React app with no server rendering requirement, consider this combination,” state the trade-offs, and list what requirement would change the suggestion. A query for a testing/CI pipeline can return tools that support the user's platform and test approach; the calling agent then chooses and writes the project configuration. Support “keep the current tool” as information when its fit conditions match.

Retrieval evaluation must ask whether the agent can find relevant records, accurately explain their capabilities, follow official install links, and avoid unsupported claims without loading excessive context. Include adversarial or ambiguous queries, stale-price cases, incompatible requirements, and cases where the catalog has no adequate match. Compare agent answers with and without the catalog. Report per-task evidence, not a single claim that all agents improve.

## Accepted product features and their boundaries

These features were accepted during product discussion. Their implementation still needs to follow the knowledge-provider boundary:

- **Decision memory with impact alerts:** retain why a project chose a tool and which constraints mattered, then flag relevant upstream changes for owner review. A privacy-preserving first form is a user-owned decision file in their repository that an optional local checker can compare with catalog updates. A hosted project ledger or GitHub App requires a separate privacy, identity, and operations decision. Never silently change the project's choice.
- **Capability evaluation receipts:** publish scoped evidence about a particular skill/MCP capability on named tasks, agent/model/harness versions, context cost, latency, and failures. The receipt is not a universal rating and must not imply our product executes third-party tools in users' environments.
- **Cost, license, and access transparency:** show explicit sources and checked dates; mark unknown values instead of guessing. A “free” code license does not mean the hosting, model, or API is free.

Do not pull these into the first working release if they would delay the catalog's core loop. Decision alerts depend on stable IDs and change history. Evaluation receipts depend on a reproducible harness and enough careful task cases. Both build on the core record/evidence model.

## Local skills reviewed

There are 176 `SKILL.md` files across the local `.agents/skills` and `.codex/skills` trees. The useful subset for this project is:

| Local skill                                          | Use for this project                                                         | Boundary                                                                                                                             |
| ---------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `competitor-profiling`                               | Dated competitor claims, pricing, features, source/fact separation           | Its default workflow assumes Firecrawl and SEO vendors; adapt it to Context.dev and primary sources available here.                  |
| `customer-research`                                  | Validate real user pain and distinguish demand from interest                 | Use representative evidence; community posts are not market size.                                                                    |
| `find-skills`                                        | Discover existing skills and canonical install sources                       | Its popularity thresholds are not quality evidence; inspect the source and license before recommending.                              |
| `mcp-builder`                                        | Later, design and evaluate the catalog's own MCP interface                   | Verify current MCP protocol and SDK docs at implementation time; the skill is guidance, not the authority.                           |
| `karpathy-guidelines`                                | Keep future implementation focused, assumption-aware, and small              | The local file describes itself as derived from Andrej Karpathy's observations; it is not an official Karpathy skill or endorsement. |
| `karpathy-llm-wiki`                                  | Ideas for a source-backed, compounding knowledge base                        | It specifies a personal wiki workflow; do not adopt its raw/wiki/log structure automatically for a public catalog.                   |
| `ponytail` and `ponytail-review`                     | Resist overbuilding and review for the smallest complete design/change       | Local developer workflow, not a capability to bundle with the product.                                                               |
| `technical-writing`                                  | Keep product/architecture docs clear, source-grounded, and non-duplicative   | Applies to project documentation, not catalog quality validation.                                                                    |
| `schema`, `domain-modeling`, `security-threat-model` | Design the record contract, entities, and threat model before implementation | Use when writing the actual schema and implementation plan.                                                                          |

These are locally installed instructions. They have not been copied into this repository, validated against their upstream repositories, or approved for redistribution. The product should catalog external skills by canonical source and let users choose them. A small first-party skill that teaches agents to query this knowledge service can be considered after the MCP contract is stable.

## Before implementation starts

The following are the minimum design decisions needed for a code-ready specification:

1. **Initial coverage boundary:** choose a deliberate first slice, such as MCPs, agent skills/plugins, and the tools needed for TypeScript web projects. Avoid an all-software crawl.
2. **Public serving model:** decide whether the first MCP is a public stateless remote endpoint or whether the first release is static catalog plus downloadable local server. The product value favors a low-friction public MCP; operational capability and client compatibility must be verified first.
3. **Evidence schema and claim states:** define stable IDs, source roles, per-claim timestamps/version scope, confidence, review state, and allowed reproduction of third-party content.
4. **Ingestion source priority:** start from registries and repositories for discovery, then verify capability/setup/pricing claims against the official source. Decide which source failures create a stale flag versus a review issue.
5. **Human review ownership:** define who may mark a record reviewed or put it in a curated example stack. Community submissions can be discovered without being represented as trusted.
6. **Evaluation contract:** create scenarios and pass criteria for search relevance, source correctness, useful comparisons, context cost, stale data handling, and the agent's behavior when evidence is absent.
7. **License policy:** choose a code license and a separate license for original catalog records; record third-party attribution and avoid redistributing vendor documentation. Get the contribution terms clear before accepting bulk submissions.
8. **Decision-memory privacy:** keep project-specific decisions user-owned by default; do not collect repository manifests or decision files in a hosted service for the initial catalog.

The design is ready to implement only when these decisions are recorded and the chosen delivery path has a thin end-to-end acceptance scenario. This does not require a giant dataset: it requires a few records that prove search, evidence, setup links, freshness, and the agent's ability to use the result.

## Primary sources checked

- [Official MCP Registry overview](https://modelcontextprotocol.io/registry/about), [API](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md), [terms](https://modelcontextprotocol.io/registry/terms-of-service)
- [Agent Skills specification](https://agentskills.io/specification), [skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)
- [MCP resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources), [prompts](https://modelcontextprotocol.io/specification/2026-07-28/server/prompts), [Streamable HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)
- [OpenSSF Scorecard checks](https://github.com/ossf/scorecard/blob/main/docs/checks.md), [npm provenance](https://docs.npmjs.com/viewing-package-provenance/), [PyPI provenance](https://docs.pypi.org/using-pypi/package-security/provenance/)
- [Context.dev introduction](https://docs.context.dev/introduction), [scrape](https://docs.context.dev/scrape/overview), [crawl](https://docs.context.dev/api-reference/web-scraping/crawl), [Answers API](https://www.context.dev/answers-api)
