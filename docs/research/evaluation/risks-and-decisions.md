# Risks And Decisions

## 17. Technical risks

- **Knowledge acquisition cost:** use/avoid, version compatibility, security, and deployment claims are more labor-intensive than names/descriptions.
- **False confidence:** a score hides missing requirements and weak evidence; show unknowns and abstain.
- **Freshness/completeness trade-off:** broad scope quickly becomes stale; narrow domains and visible check dates.
- **Incompatible evidence:** official docs may differ by version/hosting model; model conditions explicitly.
- **Privacy:** project metadata can reveal internal stack; local-first defaults and explicit network boundaries are mandatory.
- **Agent/protocol churn:** formats and client support evolve; isolate adapters, use standards, pin versions.
- **Source rights and attribution:** public web access is not a license to mirror docs or package metadata wholesale.
- **Prompt injection/supply chain:** crawled docs, repo descriptions, skill files and README content are untrusted input.
- **Evaluation validity:** acceptable tools vary by team; public labels can encode reviewer preference rather than objective correctness.

## 18. Product risks

- The product may be redundant with improved coding agents, Context7/Nia, or internal platform catalogs.
- Developers may prefer conversation plus official docs over installing another CLI/MCP.
- Tool choice is infrequent; ongoing maintenance may exceed recurring user value.
- Broad catalogue coverage can become a content operation masquerading as software.
- Agent recommendations can carry more authority than evidence warrants and harm trust after one bad choice.
- Open-source popularity does not ensure sustainable review of security and compatibility claims.
- The value proposition may split: MCP context optimization is frequent and measurable; architecture recommendations are higher-impact but less frequent. One MVP should not obscure which is winning.

## 19. Final questions answered

1. **Is this a genuinely valuable problem?** Yes, for agent context/tool selection and trustworthy engineering decisions in some workflows. The broad frequency and economic value of stack recommendation are not yet validated.
2. **Does a product already solve the entire problem?** None was verified. Nia is closest on current external context/research; Context7 on library docs; Backstage on internal catalogs/templates; none reviewed establishes all-in-one project-aware tool choice plus trust/evaluation.
3. **Who are the strongest competitors?** Nia, Context7, skills.sh, official MCP Registry/Glama, Serena, StackShare, Libraries.io, Backstage, and agent platforms/configuration ecosystems. Directness depends on which job becomes primary.
4. **What do existing solutions fail to provide?** The reviewed sources do not demonstrate a neutral end-to-end decision flow grounded in repo requirements, conditional compatibility, evidence provenance, and measurable quality. MCP directories list servers; the proposed additional value is project-aware capability matching and guided, permission-aware configuration. Some internal systems can encode approved choices but are not general recommenders.
5. **Is differentiation meaningful?** Potentially: project-aware, explainable “keep/add/replace” recommendations with provenance and an abstain path. “More tools in one directory” is not meaningful differentiation.
6. **Build from scratch or extend?** Build only the schema, evidence model, decision method, and thin local interface. Extend standards and connect to Context7/Nia/registries/Serena rather than rebuilding their retrieval or protocol layers.
7. **Repository, CLI, MCP, skill, or hybrid?** The foundation is the public, source-backed knowledge repository, served as a searchable catalog and read-only MCP. Offer a downloadable snapshot and optional CLI for offline use; an optional skill can teach agents when to query it. No installer or MCP client configuration is required for the core product.
8. **Ideal architecture?** Portable records and evidence, public catalog, read-only MCP retrieval/comparison service, optional local snapshot and CLI, and a reviewed freshness pipeline. The calling agent supplies task context and makes the decision.
9. **How to avoid excess context?** Retrieve one decision domain, filter locally, return a few candidates with compact evidence pointers, fetch details only on demand, and avoid per-item MCP tools.
10. **How to keep recommendations current?** Primary-source provenance, timestamped claims, automated release/advisory checks, monitored changes staged for review, bounded fact-specific freshness windows, and explicit stale/unknown states.
11. **What should v1 contain?** A curated, source-backed catalog of MCPs, skills, plugins, and relevant TypeScript web engineering tools; search/profile/compare/setup/update queries over read-only MCP; a public catalog; current price/license/permissions and official setup links; and evaluation cases for retrieval usefulness, factual support, freshness, and context cost. The calling agent remains responsible for project analysis, final recommendations, and connecting tools.
12. **What should be avoided?** Universal scope, popularity leaderboard, opaque LLM score, auto-install, hosted platform, graph DB, complete docs mirror, and an unverified “best stack” answer.
13. **What gets developers to use it?** Their coding agent can quickly find a suitable MCP, skill, or tool; understand what it does and what access it needs; compare alternatives; see whether it is free or paid and maintained; and get authoritative install/setup links. Queries should be compact and source-backed, making this easier than manually searching directories and vendor docs.
14. **Worth building as a serious open-source project?** Worth a narrow, evidence-driven capability-pack MVP and validation cycle. Not yet justified as the full-scale universal engineering intelligence platform described in the original vision.

## 22. Final go/no-go

**Conditional GO:** Build the v1 knowledge catalog and read-only MCP described above, and publish evaluation cases. The strongest product bet is **“make it easy for an existing agent to find the right current tool knowledge, understand trade-offs and permissions, and show the user authoritative next steps.”** Broad catalog coverage is valuable only if freshness, source quality, and query usefulness remain trustworthy.

If the pilot cannot beat a plain agent with repository instructions and current documentation retrieval on constraint violations, unsupported claims, decision time, and user trust, stop or reposition as a small open-source integration/evaluation layer for Context7/Nia/Backstage rather than expanding the catalog.
