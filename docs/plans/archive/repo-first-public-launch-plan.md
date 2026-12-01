# Repo-First Public Launch and Technical Plan

**Research date:** 2026-11-30  
**Purpose:** Define how to turn this repository into a credible public open-source knowledge catalog and MCP service, what stack to use, and how to publish it.
**Research infrastructure:** Context.dev MCP used for current web research, source discovery, and structured source collection; Context7 used to check current MCP TypeScript SDK and SQLite documentation.  
**Status:** Research/design only. No implementation code has been written.

See the [pre-coding product blueprint](pre-coding-product-blueprint.md) for the refined product boundary, source verification model, MCP/skills discovery limits, local skill audit, and decisions required before implementation.

## Recommendation

Build this as a **repo-first, source-backed catalog of MCPs, skills, plugins, and engineering tools, served to existing agents as knowledge**. The public Git repository is canonical for curated records, schemas, evidence, and release definitions. A static catalog and read-only MCP expose the same records; downloadable snapshots and an optional CLI support offline use. The user’s own agent interprets the returned knowledge and performs any setup or implementation.

Recommended baseline:

- **Language/runtime:** TypeScript on Node.js for the shared query core, optional CLI, data/index builder, and MCP server.
- **MCP:** Official MCP TypeScript SDK v2 line, local stdio transport first; pin and test a specific version because the SDK recently moved to v2.
- **Canonical data:** One human-readable Markdown profile per resource, with YAML frontmatter validated against JSON Schema. Generate normalized JSON and SQLite snapshots from the profiles.
- **Local search:** SQLite with FTS5 generated deterministically from canonical records. Choose a maintained Node binding only after verifying FTS5 and platform support; Context7 surfaced that Node’s built-in `node:sqlite` was marked release-candidate stability in the retrieved docs.
- **Public site:** Static catalog and documentation generated from the same records, hosted on GitHub Pages initially.
- **Distribution:** npm package for the CLI/local MCP; GitHub Releases for versioned database and catalog snapshots; npm OIDC trusted publishing and package provenance; GitHub artifact attestations for release files where useful.
- **Updates:** Automated discovery and refresh proposals, but reviewed PRs—not crawler output—change trusted editorial claims.
- **Initial repository:** Documentation, schema, a few excellent records, and data validation first. Then publish the public catalog and read-only MCP. Add offline snapshots and an optional CLI after the core query flow works.

This is the simplest shape that serves both humans and agents without requiring users to trust a hosted service. It keeps the catalog, MCP responses, and offline snapshots derived from one auditable data source.

## 1. What “best repo in the world” should mean

“Best” is not a promise we can make or measure by stars. The project should earn trust through:

1. **Decision quality:** recommendations match stated constraints and can say “keep what you have” or “I do not know.”
2. **Evidence quality:** claims link to the official source, version, and check date; facts, human judgments, automated checks, and generated advice remain distinguishable.
3. **Freshness:** updates are visible, reviewable, and traceable; stale claims are marked rather than silently presented as current.
4. **Installability:** a developer can install the CLI and connect one supported agent through a short, reproducible quickstart.
5. **Portability:** one knowledge source works offline through the CLI and locally through MCP; agent-specific adapters stay thin.
6. **Security:** read-only/local defaults, least privilege, audited supply chain, private vulnerability reporting, and no surprise execution.
7. **Contribution quality:** contributors can submit one useful record or correction without understanding the entire engine.
8. **Honest scope:** show coverage and limitations; do not market the index as “all technologies” or “every MCP.”

GitHub recommends README, license, contribution guidance, and code-of-conduct documentation as core repository information ([repository best practices](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories)). OpenSSF’s baseline adds staged security and release expectations ([OSPS Baseline](https://baseline.openssf.org/versions/2025-10-10.html)). Adopt the smallest useful subset at launch and grow maturity with real maintainers and users.

## 2. Repository is the product foundation

The repository should be the **single source of truth**, not a code dump that points users to an unrelated hosted product. Records are reviewed in Git; CI validates them; releases build the local database, npm packages, and public website from the same commit.

```text
Public repository
  ├── reviewed knowledge records + source evidence
  ├── schemas + validation rules
  ├── shared TypeScript query core
  ├── read-only MCP server + optional CLI
  ├── index builder -> SQLite/FTS5 snapshot
  ├── static catalog/docs site
  └── CI -> checks, provenance, releases, update proposals
```

That gives developers a way to inspect what the system knows and why. The public site is a rendered view; the MCP is a query interface; npm is a convenient installer. None should silently become a separate authority.

### Suggested repository layout

| Path                   | Responsibility                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `README.md`            | What it does, short demo, install/use quickstart, supported agents/runtime, links, coverage limits, status.         |
| `LICENSE`              | Code license and scope. State clearly how original records are licensed and how third-party facts/text are handled. |
| `CONTRIBUTING.md`      | How to add/correct a record, run validation, propose a source, and what maintainers can review.                     |
| `CODE_OF_CONDUCT.md`   | Participation standards and an enforceable reporting route.                                                         |
| `SECURITY.md`          | Supported versions, private vulnerability reporting, response process/contact.                                      |
| `catalog/entries/`     | Canonical Markdown profiles by taxonomy; frontmatter carries searchable fields and claim evidence.                  |
| `data/sources/`        | Source definitions, retrieval policy, and source-specific update behavior.                                          |
| `schemas/`             | Versioned JSON Schema for records, compatibility edges, evidence, and capability manifests.                         |
| `packages/core/`       | Typed loading, validation, filters, compatibility logic, search interface, explanation data.                        |
| `packages/indexer/`    | Deterministic SQLite/FTS5 build and snapshot verification.                                                          |
| `packages/cli/`        | Install/init, inspect, recommend, compare, explain, refresh, and update flows.                                      |
| `packages/mcp-server/` | Local read-only MCP tools over the same core/index.                                                                 |
| `skills/`              | Focused agent skills and references; each includes support/evaluation metadata.                                     |
| `plugins/`             | Agent Plugins-compatible bundles and minimal client-specific adapters, if needed.                                   |
| `site/`                | Static browse/search/docs interface generated from the canonical catalog.                                           |
| `docs/`                | Architecture, data model, evidence policy, security model, release and contributor guides.                          |
| `.github/`             | PR/issue templates, code owners when appropriate, workflows, funding/discussion settings.                           |

Do not create a giant monorepo with many empty packages on day one. Start with `data/`, `schemas/`, `packages/core`, `packages/cli`, and `.github`; split packages when boundaries become real.

## 3. Recommended stack and why

### TypeScript + Node.js

Use one language for CLI, MCP, the static data/index build, and most integration adapters. This lowers duplicated domain logic and fits the primary distribution surfaces. Node.js describes itself as a cross-platform runtime for command-line and server applications ([Node.js overview](https://nodejs.org/en/about)).

**MCP SDK detail:** Context7’s current documentation result identifies the official `@modelcontextprotocol/sdk` v1.32.2 (no v2 published) as the stable line for the 2026-07-28 protocol; the SDK repository now separates server/client packages and documents a v1-to-v2 migration path ([SDK v2 docs](https://ts.sdk.modelcontextprotocol.io/v2/), [official repository](https://github.com/modelcontextprotocol/typescript-sdk)). Pin the SDK version in the lockfile and isolate it behind the MCP package. Re-check v2 compatibility and supported hosts before releases; do not copy v1-era examples into a new codebase uncritically.

Python is a good alternative if the product pivots to data science, large-scale NLP, or evaluation pipelines. Rust would make more sense if compiled standalone binaries or hard performance constraints become central. Neither advantage currently offsets the additional contributor and release surface for this data-and-integration product.

### Canonical records + SQLite FTS5

Keep one editable Markdown profile per resource in Git. Store searchable metadata and claim-level evidence in schema-validated YAML frontmatter; use the body for readable purpose, fit, limits, and setup guidance. Generate normalized JSON and SQLite with ordinary tables for resources, sources, versions, compatibility edges, and evaluations; use FTS5 for full-text candidate retrieval. Relationship queries at this scale do not justify a graph database.

SQLite describes FTS5 as a full-text search module for SQLite applications ([FTS5 documentation](https://sqlite.org/fts5.html)). Do not assume every Node SQLite binding ships the same FTS5 capabilities. The database-binding choice is an implementation spike, with acceptance across supported OS/CPU combinations. The Context7 result for Node documentation marked built-in `node:sqlite` as release-candidate stability at the time fetched ([Node SQLite docs](https://nodejs.org/api/sqlite.html)); re-check before adoption. If reliable FTS5 packaging proves painful, begin with JSON + a small pure-JS search index and keep SQLite behind an interface.

### Read-only MCP + optional CLI

Publish a scoped npm package for an optional local stdio MCP and CLI, both calling the same knowledge query core. Keep diagnostics on stderr and protocol responses on stdout. Expose a few knowledge-shaped tools—such as `search_tools`, `get_tool_profile`, `compare_tools`, and `get_setup_guidance`—not one MCP tool per indexed item. Return concise candidates and source pointers, with deeper evidence fetched only when requested. The client agent supplies the task context and makes the decision; this server does not inspect repositories or connect to the listed tools.

Start with **local stdio MCP**, not a remote server. Local mode works with an offline snapshot and avoids operating auth, tenant isolation, uptime, and abuse defenses. Add remote Streamable HTTP only after teams prove they need shared centralized data. The official MCP SDK supports server construction and stdio; verify API changes against the pinned SDK release ([SDK](https://github.com/modelcontextprotocol/typescript-sdk)).

### Static public catalog

Generate the catalog site and machine-readable JSON from the same records. Host it on GitHub Pages as static output, with category search, source links, last-checked dates, security status, version, and coverage state. A public REST API is unnecessary at launch; static JSON and release snapshots are cheaper and simpler. Build the site with the smallest framework that supports documentation and client-side filtering; do not build a dashboard/auth product before the catalog needs one.

### Avoid premature stack choices

- No graph DB; use relational edge tables.
- No hosted Postgres/API until shared-write or multi-tenant needs are demonstrated.
- No embeddings/vector DB until exact/faceted/FTS search fails on measured retrieval tasks.
- No separate Python or Rust services unless profiling/data workloads justify them.
- No always-on crawl per user query; refresh sources asynchronously and release a current snapshot.

## 4. How to serve it to the public

The public release should offer four complementary paths:

| Surface                  | User                                   | Distribution                                                                         |
| ------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------ |
| GitHub repository        | Contributors, auditors, self-hosters   | Source records, code, schema, docs, decisions, issues/discussions.                   |
| Public catalog website   | People researching a technology or MCP | Static, browsable, searchable catalog with evidence links and coverage caveat.       |
| npm CLI + local MCP      | Coding-agent users                     | `npx` or global install; local data snapshot; config for supported agents.           |
| GitHub Release artifacts | Offline/pinned users, CI               | Versioned JSON shards, SQLite snapshot, checksums, changelog, optional attestations. |

Do not require an account or network connection for the local search/recommendation path. An optional update check can fetch release metadata and a new snapshot; let users pin a dataset version or disable network refresh.

### Version independently

Track three versions in every CLI/MCP result:

- **Engine version:** CLI/core behavior (SemVer).
- **Schema version:** record contract (SemVer, backward-compatibility policy).
- **Dataset revision:** catalog snapshot date/release ID and source commit.

This tells a user whether a change came from software, schema, or knowledge. Maintain release notes for each, especially deprecations and security-sensitive data changes.

## 5. Updating a large public catalog

“Every tool and startup” must be an ambition for coverage, never a completeness guarantee. Sources are fragmented and have different identity, license, rate, and update semantics. The official MCP Registry itself describes publisher-submitted public metadata; skills/plugin formats are not universal catalogs; package registries contain packages that may not be developer tools; and GitHub search has query/index limits. State which sources are indexed and when.

### Discovery and verification pipeline

1. **Discover candidates:** official MCP Registry and package APIs first; GitHub search and plugin/skills sources next; official company/tool sites, releases, changelogs, and Context.dev monitors for changes and new products.
2. **Preserve source-native identity:** MCP namespace/name/version; package registry/name/version; GitHub repository ID; skill repository plus directory path/revision; product/company domain. Keep aliases instead of merging solely by display name.
3. **Normalize:** parse metadata into one schema while retaining original source IDs, raw URL, retrieval time, version/revision, and license assertion.
4. **Validate:** check schema, canonical domain/repository match, package/skill/plugin layout, version state, license evidence, and obvious duplicate identity.
5. **Assess capability:** parse declared MCP tool names/descriptions/schema and plugin manifests. Do not execute unknown tools to discover behavior. Live server inspection is a user-authorized and isolated follow-up.
6. **Review and publish:** machine refreshes create proposed diffs/PRs. Automatically publish only narrow mechanical facts under explicit rules; require a human for suitability, compatibility, security, or “best for” claims.
7. **Monitor status and removals:** record `active`, `stale`, `deprecated`, `unavailable`, `disputed`, and `deleted`; prefer a tombstone/history over silent erasure. Honor takedown/license issues and retain audit history according to policy.

Useful source mechanisms include incremental MCP Registry API sync and pagination ([API docs](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md)), official Agent Skills/Plugins formats ([skills spec](https://agentskills.io/specification), [plugin spec](https://agent-plugins.org/specification)), GitHub repository/search APIs ([repositories](https://docs.github.com/en/rest/repos/repos), [search](https://docs.github.com/en/rest/search/search)), npm registry API ([docs](https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md)), PyPI APIs ([JSON](https://docs.pypi.org/api/json/)), and crates.io data feeds ([access policy](https://crates.io/data-access)). Context.dev can crawl/batch official URLs and monitor selected pages ([monitors](https://docs.context.dev/monitors/overview), [batches](https://docs.context.dev/batches/overview)). None of these sources guarantees complete coverage or truth.

Use evidence states such as `discovered`, `parsed`, `metadata-verified`, `format-validated`, `capabilities-reviewed`, `recommendable`, `stale`, or `disputed`. A valid manifest is not a safety review. A package with many downloads is not automatically useful, secure, or compatible.

## 6. Public-repository quality and governance

### Minimum public launch set

- README with one-line purpose, demo, install, first-use flow, supported agent/runtime, data freshness, known limits, and contribution/security links.
- A recognized project license. Decide separately how original records are licensed, and do not republish vendor docs/skill content without rights. Clearly mark unknown third-party license status.
- `CONTRIBUTING.md`: record format, evidence bar, validation command, PR process, review expectations, what will not be accepted.
- `SECURITY.md`: private vulnerability reporting and a responsible-disclosure contact/process.
- `CODE_OF_CONDUCT.md` with a practical enforcement route.
- A small issue set: bug, data correction/new record, feature request; one PR template.
- Public Discussions or issue labels for proposals, support, roadmap, and rejected records; keep security reports private.
- `CHANGELOG.md`, release notes, deprecation policy, and a brief architecture/decision log.

GitHub docs support issue/PR forms and security policies ([templates](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates), [security policy](https://docs.github.com/code-security/getting-started/adding-a-security-policy-to-your-repository)). Open Source Guides recommends writing governance expectations early but choosing a model proportionate to project size ([governance](https://opensource.guide/leadership-and-governance/)). Start with named maintainers and a clear decision process; do not copy a foundation’s complex governance on day one.

### Contributions need evidence, not just enthusiasm

A technology record PR should include:

- Official website, docs, repository/package identity, and license source.
- Each factual claim paired with a source URL and observation time.
- A reasoned `use_when` and `avoid_when` case; comparison alternatives.
- Version/platform conditions for compatibility.
- Security and permissions facts when the record can install/run code.
- A status/review note when a claim is inference rather than directly documented.

CI can validate schema, links, duplicate IDs, SPDX syntax, record references, and index reproducibility. CI cannot decide whether “best for SaaS” is true; that needs a reviewer and explicit scenario.

## 7. Secure CI, releases, and package publishing

Pull requests should run:

- Schema and record consistency checks.
- Core ranking/compatibility examples, including hard-negative cases and “do nothing.”
- CLI/MCP protocol smoke checks and stdout/stderr correctness.
- Deterministic SQLite/FTS build and query fixtures.
- Static site build and generated-file diff check.
- Dependency, license, secret, and vulnerability checks appropriate to the project.
- No production credentials in CI for ordinary PR tests.

Use least privilege for GitHub Actions permissions; pin third-party actions to full-length commit SHAs where practical, separate publish/deploy permissions from test jobs, and protect the release branch. OpenSSF offers practical [GitHub SCM security recommendations](https://best.openssf.org/SCM-BestPractices/github/).

For npm, use GitHub OIDC **trusted publishing** rather than a long-lived publish token when requirements are met. npm documents automatic provenance for public packages published from public GitHub repositories through trusted publishing ([trusted publishers](https://docs.npmjs.com/trusted-publishers/), [provenance](https://docs.npmjs.com/generating-provenance-statements/)). Verify the package links to the correct public repo and document artifact verification.

Use GitHub Releases for versioned catalog/database artifacts; consider GitHub artifact attestations for release files ([attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations)). Build from a reviewed tag, publish immutable assets with checksums and changelog, then deploy the matching static catalog. GitHub Pages supports custom workflow deployment ([Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)). Re-check eligibility, quota, action versions, and publishing requirements at launch because service policies change.

## 8. Contribution and maintenance model

The repository can be open to contributions while recommendations remain quality-gated:

- Anyone can propose a record, correction, translation, source, or evaluation case.
- Automated PR checks validate format and provenance.
- Maintainers or trusted domain reviewers approve claims that affect recommendations.
- New but unverified submissions can be shown as “discovered” in a review queue, not labeled recommended.
- Data corrections include an audit trail and source references; upstream takedown requests have a documented path.
- Contributors gain credit through changelog attribution and record metadata where appropriate.
- Publish realistic maintainer response expectations and a triage backlog. Avoid promising rapid reviews without capacity.

OpenSSF’s OSPS Baseline provides maturity levels rather than a single all-at-once bar ([baseline](https://baseline.openssf.org/versions/2025-10-10.html)). Use Level 1 controls as a starting checklist; add stronger release signing, attestations, and multiple-reviewer requirements as adoption and team size grow.

## 9. Public launch sequence

These are dependency gates, not arbitrary calendar estimates:

### Gate 1 — A repo people can trust

Define the exact product promise, license policy, evidence rules, record schema, source coverage statement, and first contribution path. Add public repo basics. Publish 10–20 carefully reviewed records and several decision scenarios before implementing a broad ingestion pipeline.

### Gate 2 — Agents can query the knowledge

Build the shared TypeScript query core and a read-only MCP with a small set of source-backed records. Evaluate whether an existing agent using it finds relevant options, explains capabilities accurately, follows authoritative setup links, and avoids unsupported claims compared with its normal workflow.

### Gate 3 — Public discovery and offline access

Publish a browsable static catalog and versioned JSON. Add a downloadable local snapshot and optional CLI for offline querying. Provide setup instructions for connecting the knowledge MCP to supported agent clients; a tiny optional skill may explain when to query it.

### Gate 4 — Trustworthy update automation

Add source adapters and Context.dev monitors. Scheduled jobs open review PRs; they do not overwrite curated records silently. Show source coverage, freshness, stale records, and failure logs.

### Gate 5 — Community expansion

Open targeted issues for missing categories; add domain maintainers only when contributors demonstrate sustained review. Add hosted API, remote MCP, or startup discovery partners only if local installs and public catalog usage prove the need.

## 10. Risks and hard calls

- **Coverage vs. quality:** “Every technology” is not an attainable quality promise. A huge unreviewed directory undermines the product’s core claim.
- **Content operations:** maintaining use/avoid and compatibility claims is a continuing editorial responsibility. If no maintainers can review, keep the dataset narrower.
- **Starter friction:** requiring a local database/native dependency can complicate install. Test platform packaging early; retain a JSON fallback.
- **SDK churn:** current MCP TypeScript SDK has just moved to v2; isolate protocol code and pin compatible clients.
- **Source licensing:** public access to docs or registry fields does not imply permission to mirror full content. Store short original summaries, minimal necessary facts, links, attribution, and license state.
- **Supply chain:** users install and run the CLI/MCP. Use OIDC publishing, provenance/attestations, scoped tokens, dependency review, and private security reporting.
- **Remote-service temptation:** hosted API creates auth, privacy, availability, billing, abuse, and support obligations. Do not add it until an offline release cannot serve a validated user need.
- **Trust claim:** registration, activity, stars, telemetry, or a security score is not a certification. Explain each signal and its limits.

## 11. Final recommendation

Proceed with a public repository that becomes a usable, inspectable knowledge service in layers. First prove that a small but excellent catalog and MCP query experience help an existing agent find and use relevant tool knowledge, with evidence and official links. Then expand coverage without claiming to know literally every tool.

**Recommended initial public stack:** TypeScript/Node + JSON Schema records + read-only MCP using the official TypeScript SDK + static GitHub Pages catalog + GitHub Actions. Add JSON/SQLite snapshots and an optional npm CLI for offline use when the catalog/query workflow validates demand.

**Do not start with:** a hosted database/API, graph DB, remote MCP service, auto-install of third-party servers, giant universal crawler, startup leaderboard, or claim of exhaustive coverage.

The current workspace has the research report and this launch plan; it does not yet contain implementation packages, release metadata, or a download link. The next product decision before coding is to approve the initial schema and define the first set of evaluated TypeScript project decisions. Then the repository can grow around demonstrated value rather than guesses.

## 12. Product feature decisions

### Accepted

**Decision memory with impact alerts.** The product should record why a project selected a technology, MCP, skill, or plugin, what alternatives were considered, and which constraints drove the choice. When monitored release, deprecation, compatibility, or security signals could affect that decision, the product creates an evidence-linked review alert for the project owner. The agent may explain the impact and propose a change; it must not silently replace the choice.

**Why it earned acceptance:** Renovate and Dependabot already report dependency updates and vulnerabilities, while ADRs record architectural rationale. The proposed value is joining project-specific rationale to relevant upstream changes, including MCP/plugin choices. This is a bounded, evidence-backed opportunity—not a claim that adjacent tools cannot be extended to do it. Sources: [Renovate dashboard](https://docs.renovatebot.com/key-concepts/dashboard/), [Dependabot alerts](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts), [MADR](https://adr.github.io/madr/).

**Capability evaluation receipts.** Each shipped skill/MCP/capability pack should carry reproducible evidence for the tasks it was tested on: success/failure, regressions, context/tokens, latency/cost, model/agent versions, and known limits. Do not give one universal score or claim that a skill improves every agent.

**Cost, license, and access transparency.** Every suggested tool must clearly separate its software license from its price and usage model. Show open-source/free, free-tier limits, paid or usage-based cost, self-hosted/hosted options, required agent/model subscription, account/credential needs, and last-checked date. Quote specific prices only with the official pricing source and retrieval date; otherwise link to current pricing and mark the amount unknown. Examples:

- [gstack](https://github.com/garrytan/gstack) currently describes itself as MIT-licensed and free; its prerequisites include an agent host and additional runtime requirements. “Free” here describes the project, not necessarily the model/account it runs through.
- [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) describes its core repository as MIT-licensed/free and a separate ECC Pro hosted GitHub App as paid. Its host support and installation mode matter; recommending the whole bundle to every project would be wrong.
- [Firecrawl](https://www.firecrawl.dev/pricing) and [Context.dev](https://docs.context.dev/account/credits) are hosted web-data APIs with usage/credit models; both are infrastructure candidates, not truth authorities. Compare them on source coverage, extraction success, update monitoring, cost per successful source check, retention/privacy, and failure behavior before selecting one.

The **source of truth** for vendor claims is the vendor's official documentation, repository, package registry, release notes, or other primary source. The project's reviewed, versioned record is the source of truth for our interpretation, provenance, evaluation, and recommendations. Context.dev can be our current research and monitoring provider; Firecrawl can be evaluated as an alternate ingestion adapter. Neither service's summary becomes authoritative just because it was returned by a research API.

### Proposed for evaluation; not yet accepted

| Candidate                                                                                                                                                                                                | User value                                                                                                   | Existing overlap                                                                                                                                                                                                  | Evaluation gate                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Task-aware MCP permission preview** — before connecting, show which requested actions match the task, what data they read/write, credentials/scopes needed, and what seems excessive.                  | Helps the user select the least powerful suitable MCP and understand the consequences before authorizing it. | MCP scanners, registries, and tool annotations already provide security and permission signals; the possible gap is mapping them to the user's immediate task. Annotations/scans are not proof of runtime safety. | Preview should correctly identify read/write/destructive capabilities and flag excess access in reviewed scenarios; hard boundaries must be enforced by client/server controls, not a warning badge alone. Sources: [MCP tool annotations](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/), [Supabase MCP security guidance](https://supabase.com/docs/guides/ai-tools/mcp). |
| **Integration doctor** — diagnose a selected MCP/plugin connection: unsupported transport/client, missing auth, wrong project, stale version, or failed safe read-only check; show a fix and test again. | Reduces the gap between “agent recommended it” and “it actually works.”                                      | Agent clients and service CLIs have their own setup/troubleshooting; no comprehensive cross-agent experience was verified.                                                                                        | Test against a small supported host matrix with intentionally broken configurations; only claim diagnostics for failure classes reproduced by the tool.                                                                                                                                                                                                                                               |
| **Portable project policy pack** — carry approved tools, license/security rules, preferred services, and architecture constraints into the agent’s project context.                                      | Avoids re-entering team preferences and makes recommendations comply with local standards.                   | Agent-specific settings, platform catalogs, and governance/security products cover parts; portability is the possible advantage.                                                                                  | Start only after individual-user workflow validates; measure whether policy changes decisions and reduces rejected recommendations without blocking legitimate work.                                                                                                                                                                                                                                  |

### Core workflow, already in product scope

The product provides source-backed knowledge that lets an existing coding agent make better choices for a project: tool capabilities, fit and non-fit conditions, alternatives, compatibility, pricing and licensing, permissions, setup links, and recent changes. The agent may use this information to recommend a stack, testing and CI/CD approach, or useful MCPs, then explain why. The agent—not this project—inspects the repository, chooses, installs, configures, and implements. Keep the first catalog narrow enough to curate well, starting with TypeScript web projects and their relevant MCPs, skills, testing, and CI/CD tools.

**Suggested next evaluation:** capability evaluation receipts. They strengthen every future feature decision: before claiming the kit makes an agent better, the project should show when, where, and at what cost it did so.

## Appendix: primary source links

### Context.dev, used for this research

- [API introduction](https://docs.context.dev/introduction)
- [MCP server](https://docs.context.dev/install-mcp)
- [Monitor overview](https://docs.context.dev/monitors/overview)
- [Batch overview](https://docs.context.dev/batches/overview)

### GitHub, OpenSSF, and open-source practice

- [GitHub repository best practices](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories)
- [README guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)
- [OpenSSF OSPS Baseline](https://baseline.openssf.org/versions/2025-10-10.html)
- [OpenSSF GitHub SCM practices](https://best.openssf.org/SCM-BestPractices/github/)
- [Open Source Guides: governance](https://opensource.guide/leadership-and-governance/)
- [Private vulnerability reporting](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)

### Stack and publishing

- [Node.js](https://nodejs.org/en/about) · [Node SQLite stability](https://nodejs.org/api/sqlite.html)
- [MCP TypeScript SDK v2](https://ts.sdk.modelcontextprotocol.io/v2/) · [GitHub repository](https://github.com/modelcontextprotocol/typescript-sdk)
- [SQLite FTS5](https://sqlite.org/fts5.html)
- [npm trusted publishers](https://docs.npmjs.com/trusted-publishers/) · [npm provenance](https://docs.npmjs.com/generating-provenance-statements/)
- [GitHub Pages custom workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations)
- [GitHub Node package publishing](https://docs.github.com/actions/publishing-packages/publishing-nodejs-packages)

### Catalog ingestion sources

- [MCP Registry API](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md)
- [Agent Plugins](https://agent-plugins.org/specification) · [Agent Skills](https://agentskills.io/specification)
- [GitHub REST repositories](https://docs.github.com/en/rest/repos/repos) · [GitHub search](https://docs.github.com/en/rest/search/search)
- [npm Registry API](https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md)
- [PyPI JSON API](https://docs.pypi.org/api/json/) · [crates.io data access](https://crates.io/data-access)
