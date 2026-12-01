# Data Model

## 6. Knowledge record contract

Use a shared identity/evidence envelope with a discriminated `kind` and type-specific profile. Do not make all records carry irrelevant fields. Contributors author one Markdown file per resource; YAML frontmatter holds the machine-readable fields and the Markdown body holds the explanation. Parse frontmatter and validate it against the JSON Schema before building normalized JSON and SQLite. The JSON example below shows the normalized record shape, not the hand-edited source format. See [record authoring](record-authoring.md) for the Markdown template.

```json
{
  "schema_version": "1.0.0",
  "id": "framework.web.nextjs",
  "kind": "framework",
  "name": "Next.js",
  "aliases": ["NextJS"],
  "summary": "React framework with documented routing, rendering, and deployment capabilities.",
  "categories": ["web", "full-stack"],
  "links": {
    "official_site": "https://nextjs.org/",
    "documentation": "https://nextjs.org/docs",
    "repository": "https://github.com/vercel/next.js"
  },
  "evidence": [
    {
      "id": "ev-next-docs",
      "claim": "The official documentation describes the framework's routing and rendering capabilities.",
      "source_url": "https://nextjs.org/docs",
      "source_type": "official_documentation",
      "scope": { "versions": ["current-docs"] },
      "observed_at": "2026-11-30",
      "verification": "verified_from_official_source",
      "confidence": "high"
    },
    {
      "id": "ev-next-license",
      "claim": "MIT license in repository.",
      "source_url": "https://github.com/vercel/next.js/blob/canary/license.md",
      "source_type": "official_repository",
      "scope": {},
      "observed_at": "2026-11-30",
      "verification": "verified_from_official_repository",
      "confidence": "high"
    }
  ],
  "license": { "spdx": "MIT", "status": "verified", "evidence_ids": ["ev-next-license"] },
  "lifecycle": { "status": "active", "checked_at": "2026-11-30" },
  "profile": {
    "runtime": ["Node.js", "edge runtimes (version/platform dependent)"],
    "capabilities": [
      { "statement": "React application framework", "evidence_ids": ["ev-next-docs"] },
      { "statement": "Routing and rendering capabilities", "evidence_ids": ["ev-next-docs"] }
    ],
    "use_when": [
      {
        "statement": "The project benefits from the framework capabilities documented for its target deployment.",
        "evidence_ids": ["ev-next-docs"]
      }
    ],
    "avoid_when": [],
    "unknowns": [
      "Suitability for a particular deployment cannot be inferred without the agent's project requirements."
    ],
    "compatibility": [
      {
        "target_id": "library.ui.react",
        "relation": "requires",
        "version_constraint": "see version-scoped official docs",
        "status": "conditional",
        "evidence_ids": ["ev-next-docs"]
      }
    ]
  }
}
```

The record is illustrative, not a production recommendation. Never treat `current-docs` or a bare semver range as permanent: releases and documentation move. A production record must pin version scope and source revision/check date for every compatibility claim. `unknown` is a first-class state and must not be normalized to `false`.

### Shared required fields

`schema_version`, stable namespaced `id`, `kind`, `name`, `summary`, canonical official/source links, lifecycle state, `checked_at`, and at least one evidence record. License, security, or compatibility claims may explicitly be unknown; do not omit their state if the query may depend on it.

### Typed profile fields

| Kind                     | Type-specific information                                                                                                                                                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `language` / `framework` | Languages, runtimes, platforms, capabilities, supported versions, dependencies, fit/non-fit conditions, compatibility edges, migration notes.                                                                                                 |
| `library`                | Package coordinates and ecosystem, package version evidence, peer/runtime dependency constraints, install reference, API-purpose description.                                                                                                 |
| `mcp_server`             | Declared server name, source/package/remote endpoint, transports, exposed tools/resources/prompts when inspected, host/client compatibility, setup link, data access and permission signals, whether behavior was actually sandbox-inspected. |
| `agent_skill`            | Skill repository/path and immutable revision, SKILL.md identity, format validation status, compatible hosts, included scripts/references, required tools/permissions, license, audit/evaluation scope.                                        |
| `developer_tool`         | Tool/service category, supported integrations, operating/deployment model, license vs price/free-tier facts, auth/permission needs, service status.                                                                                           |
| `repository`             | GitHub namespace/repo and default branch, fork/archive state, releases/activity observations, declared license, repository purpose (example/starter/library/tool), package links and security signals.                                        |

Keep evidence as separate objects so source quality attaches to individual claims. Model relations in a table/list with `target_id`, `relation`, version range, conditions, evidence IDs, and status. Core relations: `requires`, `works_with`, `alternative_to`, `integrates_with`, `replaces`, `incompatible_with`. Alternatives are editorial relationships, not automatically inferred from category or popularity.

### Example resource records (abridged profiles)

Each example below shows only the differing profile. Production records use the shared envelope above and source-specific evidence IDs. The examples do not assert a general quality rating.

```json
[
  {
    "id": "framework.web.nextjs",
    "kind": "framework",
    "name": "Next.js",
    "links": {
      "documentation": "https://nextjs.org/docs",
      "repository": "https://github.com/vercel/next.js"
    },
    "profile": {
      "capabilities": ["React framework", "routing", "rendering"],
      "fit_conditions": [
        "Choose only when the agent's requirements match documented framework/deployment capabilities"
      ],
      "avoid_or_unknown": [
        "Do not infer necessity for a client-only/static app without a requirement"
      ]
    }
  },
  {
    "id": "library.validation.zod",
    "kind": "library",
    "name": "Zod",
    "links": {
      "documentation": "https://zod.dev/",
      "repository": "https://github.com/colinhacks/zod"
    },
    "profile": {
      "package": { "ecosystem": "npm", "name": "zod" },
      "capability": "TypeScript-first schema validation",
      "version_constraints": [],
      "install_guidance": "Link to official installation documentation; exact version is a live registry fact"
    }
  },
  {
    "id": "mcp.server.filesystem",
    "kind": "mcp_server",
    "name": "MCP Filesystem Server",
    "links": { "repository": "https://github.com/modelcontextprotocol/servers" },
    "profile": {
      "declared_capabilities": [
        "filesystem operations; inspect current repository tool list before describing exact methods"
      ],
      "transports": ["verify current README/package release"],
      "permissions": {
        "filesystem_scope": "user-configured paths",
        "risk_note": "filesystem access can expose or modify local data; catalog listing is not a safety certification"
      },
      "execution_verified": false
    }
  },
  {
    "id": "skill.catalog.lookup",
    "kind": "agent_skill",
    "name": "Engineering Catalog Lookup",
    "links": { "source": "https://agentskills.io/specification" },
    "profile": {
      "format": "Agent Skills SKILL.md directory",
      "purpose": "Tell a compatible agent when to query this catalog and how to cite evidence",
      "scripts": [],
      "permissions": ["read-only catalog query"],
      "host_compatibility": "verify per agent",
      "tested": false
    }
  },
  {
    "id": "tool.build.vite",
    "kind": "developer_tool",
    "name": "Vite",
    "links": {
      "documentation": "https://vite.dev/guide/",
      "repository": "https://github.com/vitejs/vite"
    },
    "profile": {
      "category": "frontend build tool",
      "capabilities": ["development server", "production build"],
      "relationships": [{ "relation": "works_with", "target_id": "library.ui.react" }],
      "fit_conditions": [
        "The selected framework integration is supported by the relevant official guide"
      ]
    }
  },
  {
    "id": "repository.template.public-apis",
    "kind": "repository",
    "name": "public-apis",
    "links": { "repository": "https://github.com/public-apis/public-apis" },
    "profile": {
      "purpose": "Community-maintained categorized API list",
      "repository_role": "directory/list, not a structured engineering knowledge service",
      "license": "read current LICENSE before reuse",
      "maintenance_signals": ["record observed GitHub activity and archive state separately"],
      "quality_assessment": "unrated"
    }
  }
]
```

These records intentionally leave fields incomplete where current inspection is still required. Do not publish an example like “filesystem server uses X transport” or “this alternative is best” unless a dated, version-specific source supports it.
