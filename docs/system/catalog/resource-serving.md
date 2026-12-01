# Resource types and serving flow

## One content path, typed profiles

Every resource is authored as one Markdown file with YAML frontmatter. All kinds share identity, links, lifecycle, and claim-level evidence. A `kind` discriminator selects the relevant profile fields; the Markdown body provides the readable explanation.

```mermaid
flowchart TD
  subgraph Author[Reviewed Markdown source]
    L[data/entries/languages/python.md]
    F[data/entries/frameworks/fastapi.md]
    P[data/entries/libraries/pydantic.md]
    T[data/entries/tools/uv.md]
    M[data/entries/mcp-servers/example.md]
    S[data/entries/skills/example.md]
    R[data/entries/repositories/example.md]
    C[data/entries/stack-recipes/python-api.md]
  end

  Parse[Parse YAML frontmatter and Markdown body]
  Common[Validate shared identity, links, lifecycle, evidence]
  Type{Validate profile for kind}
  L --> Parse
  F --> Parse
  P --> Parse
  T --> Parse
  M --> Parse
  S --> Parse
  R --> Parse
  C --> Parse
  Parse --> Common --> Type

  Type --> Lang[language profile]
  Type --> Framework[framework profile]
  Type --> Library[library profile]
  Type --> Tool[developer tool profile]
  Type --> MCP[MCP server profile]
  Type --> Skill[agent skill profile]
  Type --> Repo[repository profile]
  Type --> Recipe[stack recipe profile]

  Lang --> Normalize[Normalized resource record]
  Framework --> Normalize
  Library --> Normalize
  Tool --> Normalize
  MCP --> Normalize
  Skill --> Normalize
  Repo --> Normalize
  Recipe --> Normalize

  Normalize --> JSON[Versioned JSON export]
  Normalize --> Index[SQLite FTS5 and relationship index]
  Normalize --> Pages[Generated public pages]
  Index --> Core[Shared TypeScript query core]
  Core --> Web[Local browser UI]
  Core --> MCPServer[Local MCP over stdio]
  Core --> CLI[CLI]
  JSON --> Downloads[JSON download]
  Index --> DownloadsDB[SQLite download]
  Pages --> PublicSite[Static public website]
```

The normalizer does not merge different kinds into a flat list of strings. It preserves the `kind` and typed profile while providing common search fields. The website uses a shared page shell with kind-specific sections. The MCP and CLI return compact typed records and source links; they do not expose one command per catalog entry.

## What each profile stores

| Kind             | Profile-specific information                                                                                              | Example                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `language`       | Language purpose, paradigms, implementations, runtimes, versions, package managers, platforms, and related tools          | Python                      |
| `framework`      | Ecosystem, supported language/runtime versions, capabilities, use and avoid conditions, integrations, compatibility       | FastAPI                     |
| `library`        | Package coordinates, supported runtimes, API purpose, peer dependencies, version constraints, compatibility               | Pydantic                    |
| `developer_tool` | Tool category, local/hosted model, supported platforms, integrations, account/auth needs, license and price               | uv                          |
| `mcp_server`     | Package or endpoint, transports, declared tools/resources/prompts, host support, setup, data access, required permissions | A filesystem MCP server     |
| `agent_skill`    | Canonical repository/path/revision, format status, compatible hosts, trigger, scripts, required tools, license            | A repository skill          |
| `repository`     | Repository identity, project role, release and archive state, package links, maintenance observations, declared license   | A library source repository |
| `stack_recipe`   | Referenced resource IDs, intended project conditions, ordering/integration notes, alternatives, evidence                  | Python API stack            |

Price and software license remain separate facts. Permissions and runtime behavior are captured where relevant; an unexecuted MCP or skill is clearly marked as not dynamically inspected.

## Keep identities distinct

Use separate linked records when concepts have separate identities. A programming language is not the same entity as one of its interpreters or runtimes: `language.python`, `runtime.cpython`, and `runtime.pypy` can be distinct records with `implements` relationships. A framework is separate from its package; a package is separate from its source repository; a skill is identified by its source repository, directory path, and revision. Do not merge records based on matching display names.

Stack recipes link to records by stable ID instead of copying their compatibility, price, or license facts. The page explains why the combination fits a stated scenario; generated views fetch current component details from the referenced records.

## How each surface uses a resource

- **Website:** renders the Markdown body and the structured profile on a page such as `/frameworks/fastapi`. It links facts to their evidence and shows current, stale, unknown, or disputed states.
- **Agent search:** `search_resources` searches indexed names, aliases, summary, capability fields, and Markdown text; it applies typed filters and returns a small set of matching IDs and reasons.
- **Agent profile:** `get_resource` returns one ID, its typed profile, relevant evidence references, and a short Markdown explanation. `compare_resources` compares explicit IDs and leaves unknowns visible.
- **CLI:** searches the same index, prints Markdown or JSON, updates the local snapshot, and checks saved project choices.

All interfaces use the same normalizer and query core. A profile change updates the generated JSON, SQLite index, and website during the same build, preventing three versions of a fact from drifting apart.
