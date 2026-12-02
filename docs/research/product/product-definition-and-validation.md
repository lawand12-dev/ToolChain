# Product Definition And Validation

## 1. Executive summary

**Recommendation: conditional go.** The product is a **source-backed engineering knowledge service for existing coding agents**, delivered through our MCP server, public catalog, and downloadable data. It teaches agents what technologies, MCPs, skills, plugins, and tools exist; what they do; when they fit; how they compare; and how to get started. The user's existing agent supplies project context, makes the final choice, and performs any implementation or connection. Our product is not another autonomous coding agent, project generator, or external-tool execution gateway.

For the tightened product boundary, serving model, local skill audit, and pre-coding decisions, see the [pre-coding product blueprint](../../plans/archive/pre-coding-product-blueprint.md).

The problem is real in pieces. Dated first-hand discussions describe substantial MCP schema/context overhead and difficulty selecting tools among large MCP sets. Users also report unsafe or opaque skill installation and cross-agent installation friction. However, the research found weak direct evidence that developers frequently seek an independent product for broad stack recommendations, and no evidence of willingness to pay. Tool directories, documentation retrieval, code intelligence, package metadata, skill installers, and internal catalogs already serve neighboring jobs.

No product found in this review demonstrably combines a broad, source-backed catalog of technologies and agent capabilities with fit/trade-off guidance, cost/license/security data, setup instructions, freshness tracking, and agent-queryable MCP access. **Port and Spotify Backstage AI Explorer are the strongest organizational competitors** for agent context, skill/plugin catalogs, and governance. **Nia** provides external context retrieval; **Context7** focuses on current library documentation; **Serena** on semantic repository operations; **skills.sh and MCP registries** on extension discovery/distribution. The product's plausible gap is an agent-neutral knowledge layer that explains what to use and how, across engineering tools and agent extensions. This is a bounded finding from pages checked, not proof of absence.

The product should **extend existing standards and services** (MCP, Agent Skills, Agent Plugins, package registries, official docs, GitHub metadata, OSV/Sigstore/SLSA) rather than replace them. The durable asset would be a source-backed engineering knowledge base, tested skills, curated tool integrations, compatibility constraints, and evaluations—not a crawler or a list of links.

**Go/no-go:** Go for a narrow validation/MVP focused on existing JavaScript/TypeScript repositories and a small set of high-frequency decisions. Do not commit to the broad product vision until a pilot shows that recommendations are materially better than an agent plus Context7/Nia/search and team-owned rules. If the main validated need is current docs retrieval or MCP discovery alone, integrate with Context7/Nia or existing registries instead of building a competing catalog.

## 2. Problem analysis

### The actual jobs hidden inside the vision

1. **Know what is already in a repository.** Identify language, package manager, framework, runtime, tests, deployment, conventions, and constraints from manifests and config.
2. **Know which facts are current.** Locate authoritative docs/releases and distinguish them from the model's pretrained knowledge.
3. **Choose or change a technology.** Compare a small candidate set against hard constraints and soft preferences; explain trade-offs and migration cost.
4. **Find agent extensions.** Locate a relevant skill/MCP server and determine installability, compatibility, permissions, ownership, and trust.
5. **Keep a decision reusable.** Record a compact, portable explanation so the same recommendation can be used across coding agents and reviewed by humans.

These are related, but they are not one database query. Current documentation retrieval, project understanding, tool discovery, and architecture decisions have different evidence, freshness, trust, and evaluation requirements. Bundling them behind one product name does not make one source of truth feasible.

### Why agents make poor choices

**Inference:** A wrong stack choice can come from missing requirements, stale API knowledge, an incomplete repository view, familiar-tool bias, no explicit compatibility check, or a poor request—not simply missing catalog data. An external directory alone will not fix the most important failure modes. A useful system needs to answer “what does this project need?” before “what tools exist?”

The knowledge service must show when a listed tool is unnecessary, poorly matched, or not supported by enough evidence. The calling agent may then recommend keeping the existing stack or asking for more information. More tools and options can make agent output worse, so the catalog must not rank by popularity alone.

## 3. Product definition

**Proposed definition:** A vendor-neutral engineering knowledge base and query service for coding agents. It provides structured, source-backed information about software technologies and agent capabilities—MCP servers, skills, plugins, libraries, frameworks, infrastructure, and engineering practices. Through our own MCP server/API, an agent can search, compare, retrieve current setup guidance, and check updates. The calling agent may pass project details and preferences to tailor the result; our product returns compact evidence and links. The calling agent decides what to use and carries out any changes or external connections.

**Target user for the first release:** An individual developer or small product team making a bounded change in a TypeScript repository, such as selecting a router, test tool, ORM, or MCP integration. Platform engineering teams are a later audience for approved catalogs, policy, and golden paths.

**Not the product:** a new coding agent, project generator, or gateway that executes third-party MCP tools; a promise to know literally every package/server/startup; a blanket bundle of every free tool; a replacement for official docs; or a security certification. The product provides knowledge and setup instructions. The user's agent/client performs installation, authentication, code changes, and deployments with the user's existing safeguards.

### Product boundary: knowledge provider for existing agents

The user-visible promise is: **“Give your existing agent a reliable way to discover MCPs, skills, plugins, and engineering tools, understand what they can do, and find evidence-backed setup guidance.”** Literal coverage of every tool is not attainable; coverage must be broad, clearly scoped, and labeled by verification status. The catalog retrieves only the records relevant to the current task.

| Layer      | What it adds                                                      | Example                                                                                                     | What it cannot guarantee                                                                     |
| ---------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Knowledge  | Facts, relationships, trade-offs, version constraints and sources | When React Router + Vite, Next.js, or the existing app is plausible                                         | That every record is complete or that the model interprets it correctly                      |
| Skill      | A reusable method and task behavior                               | Inspect repo first, surface requirements, compare options, preserve working conventions, explain trade-offs | Better outcomes for every task; bad or over-broad instructions can regress performance       |
| MCP/tool   | Live retrieval or capability outside the model                    | Fetch current library docs or query a codebase                                                              | Correct technology choice by itself; more schemas can increase context and choice complexity |
| Evaluation | Evidence that the component helps on representative tasks         | Compare skill on/off; measure correctness, regressions, tokens, latency                                     | Universal performance across models, repositories, or tasks                                  |

An Andrej Karpathy-inspired skill is a useful example of the **skill layer**, but treat that phrasing carefully: the repository found in this research is a community-authored interpretation, not a canonical Andrej Karpathy-authored or endorsed standard. Its principles—think before coding, simplicity, surgical changes, and goal-driven execution—are reasonable candidates, but not universal laws. A minimal typo fix should not pay the cost of a lengthy planning ritual.

**Evidence:** Agent Skills defines reusable instructions/resources and progressive disclosure; MCP standardizes external tool/data connections; Agent Plugins packages skills and MCP config. These standards describe interoperability, not efficacy. A Microsoft Research empirical study reports mixed effects: some skills help, while others waste tokens/time or reduce success. Therefore every shipped skill or integration should have task-scoped evaluations and be removable/disableable. See [study](https://www.microsoft.com/en-us/research/publication/agent-skills-can-be-harmful-an-empirical-study-of-skill-induced-failures-in-llm-agents/), [skill evaluation guidance](https://agentskills.io/skill-creation/evaluating-skills), [Agent Skills format](https://agentskills.io/specification), [MCP intro](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro), and [Agent Plugins](https://agent-plugins.org/specification).

**Product implication:** The core deliverable is an inspectable, versioned knowledge catalog and query interface, not a bundle of executable capabilities. We may publish a small optional client skill that teaches an agent how to query the catalog, but the existing agent/client chooses and connects to third-party MCPs or installs skills under the user's normal permissions.

## 4. Market and user validation

### First-hand evidence retrieved

The examples below are user-generated discussions, not a representative survey. They show pain reports and workarounds, not market size, sustained use, or willingness to pay.

| Date              | Evidence                                                                                                                                                                                                                         | What it supports                                                 | Limit                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 2026-04-07        | [GitHub Community discussion](https://github.com/orgs/community/discussions/191803): a Copilot user reports a request payload that forcibly injected definitions for 58 tools.                                                   | Context/tool metadata can be wasteful before it is relevant.     | Underlying log is user-provided; no aggregate prevalence.                  |
| 2026-05-28        | [MCP discussion #2812](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2812): “Every token of schema is a token of context window.”                                                                     | Tool schemas create a measurable design trade-off.               | Discussion is about protocol/client behavior, not demand for this product. |
| 2026-07-11        | [MCP discussion #2036](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions/2036): a participant says with 100+ tools “the model is gonna guess wrong half the time.” Page showed 14 comments and 7 replies. | Tool discovery and selection become harder as tool count grows.  | This error rate is a participant assertion, not a measured result.         |
| Date not verified | [Claude Code issue #11364](https://github.com/anthropics/claude-code/issues/11364): reporter describes 67,300 tokens across 7 MCP servers, with a workaround still consuming 42.6k.                                              | Concrete overhead and painful configuration work.                | Date/engagement not verified in retrieved content; one report.             |
| Date not verified | [HN discussion on skill install management](https://news.ycombinator.com/item?id=45947444): commenter says installation is opaque, with unclear locations and upgrade/removal behavior.                                          | Cross-agent skill management can create friction.                | Comment date not established by retrieved passage.                         |
| Date not verified | [Anthropic skills discussion #1411](https://github.com/anthropics/skills/discussions/1411): author proposes a skill safety audit because skill scripts and instructions execute in a privileged local context.                   | Supply-chain review and prompt injection are practical concerns. | Proposal is not an incident-rate study.                                    |
| Date not verified | [Skills security guidance](https://www.skills.sh/docs): skills.sh says it cannot guarantee every listed skill’s quality/security and recommends review.                                                                          | Even the discovery platform disclaims universal trust.           | Vendor documentation, not user-demand evidence.                            |

Context.dev search also surfaced Reddit posts asking for on-demand MCP loading and complaints about context usage, but several pages did not yield verifiable dates or engagement. They are omitted from demand claims. No strong dated first-hand example specifically about an agent selecting the wrong framework or library was verified in this research pass.

### Who feels it most, and how often?

- **Frequent users of many MCP servers/skills** feel tool definition overhead, conflicts, install-path drift, and discovery cost.
- **Developers working in fast-moving ecosystems** face stale documentation and version mismatch; this is already addressed by Context7 and similar doc retrieval products.
- **Teams with established platform standards** need consistency and policy; internal catalogs and templates (for example Backstage) already solve part of that governance job.
- **Developers starting a new product** face stack selection, but the evidence for repeated, high-pain demand for an external recommender is currently the weakest part of the thesis.

Frequency is **not quantified** by the retrieved user evidence. Stack changes are episodic; MCP/tool context costs can recur per task/session. These are different usage patterns and probably need separate value propositions.

### Current workarounds and their limits

Users rely on model knowledge, web search, official docs, Context7, Nia, skills/MCP directories, GitHub Awesome lists, repo-specific `AGENTS.md`/rules, framework starter templates, StackShare, and internal platform catalogs. These tools reduce specific information gaps. The missing workflow, as an **inference**, is a transparent sequence that reads a repo, gathers requirements, filters incompatible candidates, cites authoritative evidence, and explains “keep / add / replace” with uncertainty. User evidence does not yet prove developers want to install that separate layer.

### Validation judgment

**Evidence of interest:** strong for context efficiency, current docs, and safe extension discovery.  
**Evidence of unmet behavior:** moderate for MCP/skill management; weak-to-moderate for broad stack decision support.  
**Evidence of commercial demand:** not established.  
**Next validation gate:** test 10–15 real decision tasks against (a) the developer’s usual workflow, (b) an agent with repo instructions plus official docs/Context7, and (c) the proposed recommender. Interview users about a recent decision they actually made; do not ask only if the concept sounds useful. Track time-to-decision, unsupported claims, constraint violations, option count, and whether the recommendation is adopted.
