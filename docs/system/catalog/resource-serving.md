# Resource types and serving flow

## One content path, typed profiles

Every resource is authored as one Markdown file with YAML frontmatter. All kinds share identity, links, lifecycle, and claim-level evidence. A `kind` discriminator selects the relevant profile fields; the Markdown body provides the readable explanation.

```mermaid
flowchart TD
  subgraph Author[Reviewed Markdown source]
    L[knowledge/resources/foundations/languages/python.md]
    F[knowledge/resources/application-engineering/backend-frameworks/fastapi.md]
    P[knowledge/resources/application-engineering/.../pydantic.md]
    T[knowledge/resources/developer-tools/terminal-shells/uv.md]
    M[knowledge/resources/agent-ecosystem/mcp-servers/example.md]
    S[knowledge/resources/agent-ecosystem/agent-skills/example.md]
    D[knowledge/resources/data-systems/relational-databases/postgresql.md]
    C[knowledge/collections/python-ai-agent-backend.yaml]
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
  D --> Parse
  C --> Parse
  Parse --> Common --> Type

  Type --> Lang[language]
  Type --> Framework[framework]
  Type --> Library[library]
  Type --> Runtime[runtime_toolchain]
  Type --> DB[database_engine]
  Type --> Tool[developer_tool]
  Type --> Cloud[cloud_service]
  Type --> AI[ai_model]
  Type --> MCP[mcp_server]
  Type --> Skill[agent_skill]
  Type --> Plugin[plugin_extension]
  Type --> Res[engineering_resource]

  Lang --> Normalize[Normalized resource record]
  Framework --> Normalize
  Library --> Normalize
  Runtime --> Normalize
  DB --> Normalize
  Tool --> Normalize
  Cloud --> Normalize
  AI --> Normalize
  MCP --> Normalize
  Skill --> Normalize
  Plugin --> Normalize
  Res --> Normalize

  Normalize --> JSON[Versioned JSON export]
  Normalize --> Index[SQLite FTS5 and relationship index]
  Normalize --> Pages[Generated public pages]
  Index --> Core[Shared TypeScript query core]
  Core --> Web[Browser UI and local 127.0.0.1 API]
  Core --> MCPServer[stdio and Streamable HTTP MCP]
  Core --> CLI[CLI]
  JSON --> Downloads[JSON download]
  Index --> DownloadsDB[SQLite download]
  Pages --> PublicSite[Static public website]
```

The normalizer does not merge different kinds into a flat list of strings. It preserves the `kind` and typed profile while providing common search fields. The website uses a shared page shell with kind-specific sections. The MCP and CLI return compact typed records and source links; they do not expose one command per catalog entry.

## What each profile stores

| Kind                   | Profile-specific information                                                                                              | Example                     |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------ | :-------------------------- |
| `language`             | Paradigms, typing discipline, memory model, execution modes, spec body, package ecosystems, interop targets               | Python                      |
| `runtime_toolchain`    | Role, target languages, install methods, lockfile formats, supported specs, native targets                                | Node.js, uv, Vite           |
| `framework`            | Domain, primary languages, execution/rendering model, install command, routing, deployment targets, built-in capabilities | FastAPI, Next.js            |
| `library`              | Package ecosystem/name, install command, module formats, runtime requirements, tree-shaking, bundled types, dependencies  | Pydantic                    |
| `database_engine`      | Data model, query languages, ACID support, deployment modes, indexing/replication, wire protocol, backup/PITR             | PostgreSQL                  |
| `cloud_service`        | Service model, self-hostability, API styles, auth methods, regions, compliance, SLA, free-tier limits, portability        | A hosting or vector service |
| `ai_model`             | Modalities in/out, weights availability, context window, max output, parameters, tool calling, quantization, hosts        | An LLM                      |
| `mcp_server`           | Transports, read-only flag, auth methods, capabilities, blast radius, install/remote URL, env vars                        | Context7 MCP                |
| `agent_skill`          | Spec standard, compatible agents, trigger summary, executable scripts, install command, allowed tools, content hash       | A `SKILL.md` pack           |
| `plugin_extension`     | Host product ID, extension format, install method, marketplace URL, permission manifest, config keys                      | An editor plugin            |
| `developer_tool`       | Interface, install methods, primary workflows, config files, CI integration, offline capability, IDE/LSP support          | Trivy, Biome                |
| `engineering_resource` | Resource subtype, format, intended audience, included stack IDs, spec version, standard body, last major update           | A spec or template set      |

Curated collections (`knowledge/collections/*.yaml`) are not resources. They reference records by stable ID and describe a use case; see `knowledge/schemas/collection.schema.json`. Playbooks (`knowledge/problems/*.md`) are likewise separate, with `knowledge/schemas/playbook.schema.json`.

Price and software license remain separate facts. Permissions and runtime behavior are captured where relevant; an unexecuted MCP or skill is clearly marked as not dynamically inspected.

## Keep identities distinct

Use separate linked records when concepts have separate identities. A programming language is not the same entity as one of its interpreters or runtimes: `language.python`, `runtime.cpython`, and `runtime.pypy` can be distinct records with `implements` relationships. A framework is separate from its package; a package is separate from its source repository; a skill is identified by its source repository, directory path, and revision. Do not merge records based on matching display names.

Stack recipes and curated stacks live in `knowledge/collections/*.yaml` and link to records by stable ID instead of copying their compatibility, price, or license facts. The page explains why the combination fits a stated scenario; generated views fetch current component details from the referenced records.

## How each surface uses a resource

- **Website:** renders the Markdown body and the structured profile on a page such as `/resources/tech:fastapi`. It links facts to their evidence and shows current, stale, unknown, or disputed states.
- **Agent search:** `search_resources` searches indexed names, aliases, summary, capability fields, and Markdown text; it applies typed filters and returns a small set of matching IDs and reasons.
- **Agent profile:** `get_resource` returns one ID, its typed profile, relevant evidence references, and a short Markdown explanation. `compare_resources` compares explicit IDs and leaves unknowns visible.
- **CLI:** searches the same index, prints Markdown or JSON, updates the local snapshot, and checks saved project choices.

All interfaces use the same normalizer and query core. A profile change updates the generated JSON, SQLite index, and website during the same build, preventing three versions of a fact from drifting apart.
