---
schema_version: "2.0.0"
id: "resource:vercel-ai-chatbot"
record_revision: 2
kind: "engineering_resource"
name: "Vercel AI Chatbot template"
aliases: ["vercel chatbot", "ai chatbot template"]
summary: "Vercel's free open-source Chatbot template (formerly AI Chatbot) built with Next.js and the AI SDK for chat applications."
primary_category: "engineering-resources"
subcategory: "starter-templates"
tags: ["starter-template", "typescript", "react", "nextjs", "llm-sdk", "fullstack"]
maintainer:
  name: "Vercel"
  type: "company"
  url: "https://vercel.com"
external_ids:
  github_repo: "vercel/chatbot"
links:
  official_site: "https://vercel.com/templates/next.js/chatbot"
  documentation: "https://github.com/vercel/chatbot/blob/main/README.md"
  repository: "https://github.com/vercel/chatbot"
  changelog: "https://github.com/vercel/chatbot/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source template from Vercel; model API usage is billed by your chosen provider."
  status: "verified"
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Full-featured Next.js AI chatbot template with the AI SDK, maintained by Vercel as vercel/chatbot."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2025-07-03"}]
fit:
  use_when:
    - {statement: "You build a Next.js chatbot and want auth, chat history, model providers, and streaming chat UI pre-wired.", evidence_ids: ["ev-002"]}
    - {statement: "You evaluate Vercel AI SDK patterns (streaming, tool calls, artifact UI) in a complete runnable app.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a non-Next.js or non-React frontend; the template is a Next.js App Router application.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot provision its database/auth dependencies; local runs require the services the template wires up.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Production-shaped chatbot scaffolding from Vercel, traded against Next.js/AI SDK coupling and provider-specific configuration.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nextjs", relation: "requires", conditions: "The template is a Next.js application using App Router conventions and server actions/routes.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vercel-ai-sdk", relation: "requires", conditions: "Chat streaming and model providers in the template are implemented with the Vercel AI SDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "works_with", conditions: "The template's chat UI is built with React components under Next.js.", status: "verified", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "network_access"]
  trust_notes: "Template handles user auth and model API keys; keep provider keys server-side only and review auth/database wiring before deploying."
evidence:
  - {id: "ev-001", claim: "The official vercel/chatbot repository is a free, open-source Next.js AI chatbot template built with the AI SDK.", source_url: "https://github.com/vercel/chatbot", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Vercel's template page describes Chatbot (formerly AI Chatbot) as a free, open-source template built with Next.js and the AI SDK.", source_url: "https://vercel.com/templates/next.js/chatbot", source_tier: "tier1_official_primary", version_scope: "current template page", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.1.0 confirmed via Official vercel/chatbot GitHub tags: highest version tag is v3.1.0 (followed by v3.0.23, v3.0.22...); no release is marked Latest on /releases/latest. (accessed 2026-12-12).", "source_url": "https://github.com/vercel/chatbot/tags", "source_tier": "tier1_official_primary", "version_scope": "3.1.0", "observed_at": "2026-12-12"}
unknowns:
  - "Latest stable release number and pinned dependency set were not pinned for this record on 2026-12-11; check the repository README and lockfile."
spec:
  resource_subtype: "starter_template"
  format: "Full-stack Next.js application template (classroom clone-and-deploy repository) using the Vercel AI SDK"
  intended_audience: "AI application developers, Next.js/full-stack TypeScript engineers"
  standard_body: "Vercel"
---

# Vercel AI Chatbot template
## Overview
The Vercel AI Chatbot template, now published as `vercel/chatbot` (formerly AI Chatbot), is Vercel's free, open-source, full-featured Next.js chatbot template built with the AI SDK. It includes a streaming chat UI, multiple model providers, authentication, and chat history persistence, making it a hackable starting point rather than a minimal hello-world. Vercel lists it among its official Next.js chatbot templates.

## When to use
- You build a Next.js chatbot and want auth, chat history, model providers, and streaming chat UI pre-wired.
- You evaluate Vercel AI SDK patterns (streaming, tool calls, artifact UI) in a complete runnable app.

## When to avoid
- You need a non-Next.js or non-React frontend; the template is a Next.js App Router application.
- You cannot provision its database/auth dependencies; local runs require the services the template wires up.

## Installation and setup
Clone the template repository and follow its README for environment variables and dependency setup:

```bash
git clone https://github.com/vercel/chatbot.git
cd chatbot
```

Alternatively deploy your own copy from Vercel's template page, which provisions the required services.

## Configuration and usage
Copy the example environment file provided by the template, set your model provider keys and database/auth secrets server-side, then run the dev server:

```bash
cp .env.local.example .env.local   # if present; otherwise follow the README env list
pnpm install
pnpm dev
```

Confirm exact script names and required env vars in the repository README for your pinned commit before scripting deployment.

## Limitations and trade-offs
- Opinionated Next.js + AI SDK stack: adopting it means aligning to Vercel's app structure and provider abstractions.
- The template is a living demo codebase, not a versioned library; expect breaking changes between clones.
- Hosted model and database costs apply at runtime even though the template itself is free.

## Security and trust
- Keep all API keys in server-only environment variables; never expose provider keys to the client bundle.
- Review the template's auth and data model before storing real user conversations.

## Version notes
- No numbered latest_stable release is recorded; pin a commit when you clone and record template changes deliberately.
- Template code in the official repository is MIT-licensed.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official vercel/chatbot repository | github.com | 2026-12-11 |
| `ev-002` | Official Vercel chatbot template page | vercel.com | 2026-12-11 |

**Unknowns:** Latest stable release number and pinned dependency set were not pinned for this record on 2026-12-11; check the repository README and lockfile.
