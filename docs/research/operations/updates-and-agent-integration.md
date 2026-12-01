# Updates And Agent Integration

## 21. How updates reach the repository and how agents use it

### Keep the repository as the source of truth

Do not make each agent query an enormous live web crawl at the start of every task. Maintain a reviewed, versioned dataset in the project repository and publish local snapshots. Freshness comes from a separate update pipeline:

```mermaid
flowchart LR
  Sources[Official docs, changelogs, GitHub releases, package registries, OSV, MCP Registry] --> Watch[Scheduled checks + Context.dev monitors]
  Watch --> Event[Changed source event]
  Event --> Fetch[Fetch only the changed pages/metadata]
  Fetch --> Diff[Extract proposed facts and compare with current record]
  Diff --> Verify[Validate schema, source authority, versions, license/security]
  Verify --> Review[Human review for use/avoid/compatibility claims]
  Review --> Release[Versioned knowledge release + changelog]
  Release --> Local[CLI update downloads/merges local SQLite snapshot]
  Local --> MCP[Local MCP reads the current snapshot]
  MCP --> Agent[Coding agent gets only task-relevant results]
```

### How to keep knowledge current

1. **Maintain a source manifest** for each record: official docs, repository/release page, package registry, advisory source, and which fact each source supports.
2. **Watch the right things at the right cadence.** Package releases and security advisories are high-change; core conceptual descriptions are lower-change. Use package registry/GitHub release APIs and OSV for mechanical metadata. Use Context.dev maps/crawls/batches to discover and scrape official documentation, and monitors for key docs/changelog pages. Context.dev documentation describes scheduled page/sitemap/site monitors that record changes and deliver signed webhooks or can be polled ([monitors overview](https://docs.context.dev/monitors/overview)); it supports asynchronous multi-URL scrape/crawl batches ([batches overview](https://docs.context.dev/batches/overview)).
3. **Treat a change notification as a review trigger, not an approved fact.** Fetch the changed source, extract a proposed patch with source URL/date/version, show the exact diff, and run schema/link checks. A docs change may be a typo or generated page churn.
4. **Auto-publish only verifiable mechanical fields** under narrow rules (new release/version, archived repository flag, advisory ID/status). Require human review for suitability, strengths/weaknesses, alternatives, compatibility, migration advice, or security conclusions.
5. **Publish dataset releases** with a changelog, schema version, record versions, checked timestamps, and a reproducible SQLite snapshot. Keep old releases usable and support rollback. CLI can notify of an update; users can update explicitly or configure automatic refresh.
6. **Serve offline with visible age.** An agent should be told when data is stale or an update is unavailable. Do not silently present a months-old compatibility statement as current.

Context.dev is well suited to help the **maintainer-side research/update pipeline**. It should not be a hard runtime dependency for every end user's recommendation. The user can optionally connect Context7 or another docs MCP for current source retrieval; the core tool should still work from its local snapshot.

### Yes: serve the product as an MCP, but keep it an adapter

The recommended product has **both a local CLI and an MCP server** over the same engine/data. The repository and released local database are the source of truth; MCP is one interface agents use to query them. Start with local **stdio MCP** for privacy and offline use. Add remote **Streamable HTTP** only if shared/team data or centralized fresh service is a demonstrated need. MCP's current docs define tool discovery/calling and official local stdio/remote Streamable HTTP transports ([tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools), [architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)).

Keep the exposed tools few and decision-shaped, for example:

| MCP tool                               | Input                                                        | Output                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `search_tools`                         | Task, capability, category, platform, cost, or other filters | Small relevant set of tool/MCP/skill records with source and freshness metadata                             |
| `get_tool_profile`                     | Stable catalog ID                                            | Capability details, fit and non-fit conditions, permissions, price/license, official links, lifecycle state |
| `compare_tools` / `get_setup_guidance` | Candidate IDs and optional task constraints                  | Evidence-linked differences or official setup path and prerequisites                                        |

Avoid a separate tool for every catalog item and avoid returning full records by default. The agent asks a focused question, receives a small relevant set, then fetches more evidence only when needed. The agent—not our MCP—decides what to recommend and whether to connect it. If the host supports dynamic discovery or server-side filtering, use it, while still measuring context costs.

### What users install

Users can browse the public catalog, connect their existing agent to the read-only MCP, or download an offline snapshot and optional CLI. Our setup guide explains how to register the knowledge MCP with supported clients. Users separately choose and configure any third-party MCPs using that vendor's official instructions and their existing client permissions.
