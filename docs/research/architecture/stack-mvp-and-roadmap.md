# Stack Mvp And Roadmap

## 14. Technology stack recommendation

**Recommendation:** TypeScript for the first implementation, with a language-neutral data contract and SQLite snapshot.

| Component           | Suggested choice                                                                                  | Why / trade-off                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Schema              | JSON Schema plus generated TypeScript types; YAML optional for authoring                          | Tool-neutral interchange, validation, low contributor barrier. Pin schema version.                                                                                                            |
| Core engine         | TypeScript library                                                                                | One language can power CLI and MCP, reduces duplicated logic and makes Node ecosystem/package metadata parsing straightforward. No need to introduce Rust/Python before measured bottlenecks. |
| Repository analyzer | TypeScript parsers for package.json/lockfiles/config first; bounded file allowlist                | Safer and simpler than indexing arbitrary source. Use language servers/Serena only in an optional later adapter.                                                                              |
| Local store         | SQLite via a maintained Node binding or pure JS driver; generated release artifact                | Offline, FTS and relational edge queries; relational compatibility table is enough initially. Benchmark chosen driver/packaging before commitment.                                            |
| CLI                 | Node-based cross-platform executable, JSON/Markdown outputs                                       | Easy use in CI and coding-agent shells; no daemon required. Package managers and binary packaging add maintenance—start with npm distribution.                                                |
| MCP                 | Thin adapter using official MCP TypeScript SDK after checking current docs                        | Common access interface; minimal tool count and stable engine API. Do not embed recommendation logic in protocol handlers.                                                                    |
| Search              | SQLite FTS + exact filters/tags; optional embeddings only after retrieval failures are measured   | Explainable, local, cheap; semantic search can broaden candidates but must not decide compatibility.                                                                                          |
| Recommendation      | Deterministic hard constraints + transparent weighted rules + evidence-bounded LLM prose optional | Auditable MVP. Keep fit dimensions visible instead of opaque composite score.                                                                                                                 |
| Research ingestion  | Replaceable Context.dev adapter plus GitHub/package/OSV clients                                   | Context.dev is effective for discovery/crawl/monitor workflows; adapter boundary prevents vendor lock-in.                                                                                     |
| API                 | Defer remote API; define request/response types now                                               | Avoid hosted privacy, uptime, auth and operational burden until community behavior justifies it.                                                                                              |
| Test/CI             | Schema validation, snapshot-based recommendation fixtures, link-source checks, security scans     | Tests are product quality controls: recommendation regressions and source drift are user-facing failures.                                                                                     |

Python would be attractive for deeper data/ML research and NLP, but not needed for a rules-first TypeScript ecosystem MVP. Rust would improve startup/runtime/packaging in some environments but raises contributor friction and offers no demonstrated value at this catalog size. A two-language architecture is unjustified until profiling shows a concrete bottleneck.

## 15. MVP scope

### First release

1. Accept a compact task description and explicit constraints from the connected agent; do not inspect or analyze the user's repository in v1. The agent owns project understanding and sends only the facts needed for retrieval.
2. A curated dataset of roughly 30–60 decision-relevant records across frontend framework/build/router, API/backend, test tooling, database/ORM, auth/UI, and selected agent capabilities. The number is a manageable seed target, not a market-size claim.
3. A schema and evidence model with primary URLs, observation time, license/security pointers, uncertainty, and explicit compatibility/alternative edges.
4. Optional CLI commands: `search`, `show`, `compare`, `sources`, and `update` (names provisional); output compact Markdown/JSON from the same knowledge records as the MCP.
5. One optional thin skill teaching the agent when/how to query the catalog, and at least one documented official-docs integration path. Keep third-party MCP servers opt-in; free/open status is not a quality or safety signal.
6. Deterministic “keep / consider / avoid / unknown” results. Hard constraints can eliminate options; no silent execution or installation of third-party code.
7. A read-only 3–4-tool MCP adapter over the query core: search, fetch a profile, compare a short candidate set, and fetch evidence/setup guidance.
8. Frozen scenario evaluation set including client-only vs SSR, static deployment, existing app continuation, and “add no new tool”; matched runs with and without each skill/tool.

### Exclude deliberately

- Every programming language and cloud provider on day one.
- Full package indexing, rankings, community popularity leaderboard.
- Hosted central API/database and account system.
- Graph database, vector database, or learned ranking model.
- Automatically generated compatibility claims with no source verification.
- Automatic package/skill/MCP installation or privileged code execution.
- Full source-code semantic indexing; integrate with Serena if needed.
- Framework tutorials and full docs mirror; link to Context7/official docs instead.
- “Best stack” one-click output from the vague prompt “build a SaaS.”

### Acceptance criteria

- Every inferred project fact contains its file path and repository revision or a clear local-only observation timestamp.
- Unsupported/missing evidence remains unknown; no missing field is silently interpreted as compatibility.
- All known hard constraints are enforced before ranking; fixture suite has zero known constraint violations.
- Every recommendation contains a rationale, trade-off, source links, data age, engine/dataset version, and confidence/uncertainty.
- Includes “keep current setup,” “ask for a requirement,” and “abstain” outcomes.
- In a human-labeled test set, report retrieval recall@k and NDCG/precision plus unsupported-claim, constraint-violation, stale-source, context-token, and tool-call metrics. Set quality thresholds after establishing a baseline; do not invent a pass score before the first labels.
- No code execution and no network upload by default; network refresh is explicit and source-bound.
- A first-time developer can run it locally against a fixture repo and inspect why a decision was made.

### Demonstration scenario

The connected agent identifies that an existing project uses React + Vite, has a router, and deploys statically, then asks our catalog whether a move to Next.js is justified under the user's stated SSR/SEO/server-side requirements. The catalog returns evidence-backed capabilities, compatibility, deployment constraints, alternatives, and unknowns. The agent interprets this against the project and decides whether to stay or compare migration options. The catalog never reads project files or makes the final choice.

## 16. Implementation roadmap (dependency order, not dates)

1. **Validate behavior:** collect real recent tool/framework decision tasks and define evaluation cases.
2. **Specify the minimal schema:** facts, evidence/provenance, requirements, compatibility, alternatives, and recommendation result.
3. **Seed one ecosystem:** TypeScript web repos and a small curated record set; verify each claim against primary docs.
4. **Build local parser + rules engine + CLI:** no remote service required.
5. **Evaluate and revise:** compare against human decisions and an agent using existing docs/context tools; publish failures.
6. **Add MCP adapter:** only after tool calls/outputs are compact and useful; implement via official protocol SDK.
7. **Automate updates and contributions:** registry/API ingestion into a staging queue; review before promotion.
8. **Consider hosted collaboration/API:** only if users need shared policy or centralized updates and accept the privacy trade-off.
