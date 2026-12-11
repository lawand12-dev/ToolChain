---
schema_version: "2.0.0"
id: "tech:vercel-ai-sdk"
record_revision: 1
kind: "library"
name: "Vercel AI SDK"
aliases:
  - "AI SDK"
  - "ai"
summary: "Open-source TypeScript toolkit providing a unified provider API for LLM text generation, structured outputs, tool calling, and streaming UI hooks."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags:
  - "open-source"
  - "llm-sdk"
  - "typescript"
  - "react"
  - "edge-compatible"
  - "typed"
  - "api-first"
maintainer:
  name: "Vercel"
  type: "company"
  url: "https://vercel.com"
external_ids:
  npm_package: "ai"
  purl: "pkg:npm/ai"
  github_repo: "vercel/ai"
  context7_id: "/vercel/ai"
links:
  official_site: "https://sdk.vercel.ai"
  documentation: "https://vercel.com/docs/ai-sdk"
  repository: "https://github.com/vercel/ai"
  changelog: "https://github.com/vercel/ai/releases"
  security_advisories: "https://github.com/vercel/ai/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source TypeScript library; underlying LLM provider API tokens are billed separately by each model vendor."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "browser"
  - "cloud"
  - "edge"
languages:
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "v7.0.0 is the verified stable major release with modular provider packages and framework-specific UI hooks."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "7.0.0"
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are building a TypeScript or React/Next.js AI application that streams chat responses, structured Zod outputs, or multi-step tool calls across multiple model providers."
      evidence_ids:
        - "ev-002"
    - statement: "You want to swap OpenAI, Anthropic, Google Gemini, or local Ollama models behind one consistent TypeScript interface."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your AI backend is written in Python (evaluate PydanticAI, LangGraph, or vendor Python SDKs)."
      evidence_ids:
        - "ev-002"
    - statement: "You need durable multi-day distributed workflow replay with server-side checkpoint databases (pair with Temporal or an agent runtime)."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Rapid major version cadence (v3 through v7) introduces breaking API migrations between majors, requiring explicit version pinning."
      evidence_ids:
        - "ev-001"
    - statement: "Provider abstractions lag behind brand-new vendor-specific beta features until the corresponding @ai-sdk/* provider package ships updates."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=14.0"
    conditions: "First-class streaming integration with Next.js App Router Route Handlers and Server Actions."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=18.0"
    conditions: "Provides @ai-sdk/react hooks such as useChat and useCompletion for streaming UI state."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=5.0"
    conditions: "Uses TypeScript generics and Zod schemas for compile-time and runtime validation of tool inputs and structured outputs."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:ollama"
    relation: "works_with"
    source_version_range: ">=5.0"
    target_version_range: ">=0.1"
    conditions: "Connects to local Ollama endpoints via OpenAI-compatible provider adapters or community Ollama providers."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "llm_provider_api_keys"
    - "outbound_https"
  trust_notes: "Keep model API keys strictly in server Route Handlers, authorize every tool execution against the caller's session, and cap multi-step tool loops with explicit step limits."
evidence:
  - id: "ev-001"
    claim: "Vercel AI SDK is Apache-2.0 licensed on GitHub with verified stable release 7.0.0."
    source_url: "https://github.com/vercel/ai"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official AI SDK documentation covers generateText, streamText, structured outputs, tool calling, OpenTelemetry telemetry, and React/Next.js hooks."
    source_url: "https://vercel.com/docs/ai-sdk"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official provider documentation confirms OpenAI-compatible adapter support for local servers such as Ollama and vLLM."
    source_url: "https://sdk.vercel.ai"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official AI SDK documentation introduction explains building AI-powered features with providers, models, and UI hooks."
    source_url: "https://ai-sdk.dev/docs/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact breaking changes introduced between AI SDK v6 and v7 should be checked against the official v7 migration guide before upgrading existing apps."
spec:
  package_ecosystem: "npm"
  package_name: "ai"
  install_command: "npm install ai @ai-sdk/openai @ai-sdk/react zod"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "Node.js >= 18, Bun, Deno, or Web Streams-compatible edge runtimes"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Vercel AI SDK

## Overview
Vercel AI SDK is an Apache-2.0 TypeScript library for building LLM-powered web applications and agentic workflows. It separates core model invocation (`ai`) from modular provider packages (`@ai-sdk/openai`, `@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai-compatible`) and frontend streaming adapters (`@ai-sdk/react`, `@ai-sdk/vue`, `@ai-sdk/svelte`), enabling teams to stream text, validate structured JSON against Zod schemas, and run multi-step tool loops across runtimes.

## When to use
- TypeScript web applications (Next.js, Hono, SvelteKit, Node.js, Cloudflare Workers) streaming LLM responses and tool-call updates to browsers.
- Teams wanting provider portability across commercial model APIs and local OpenAI-compatible servers like Ollama or vLLM.
- Applications needing OpenTelemetry trace hooks (`experimental_telemetry`) exported into observability platforms such as Langfuse.

## When to avoid
- Python-native ML/agent stacks where PydanticAI or LangGraph integrates directly with PyTorch, NumPy, and FastAPI.
- Heavy offline batch inference pipelines running directly against GPU weights (use vLLM).

## Installation and setup
```bash
npm install ai @ai-sdk/openai @ai-sdk/react zod
```

Set the provider key on the server environment only (never prefix with `NEXT_PUBLIC_`):

```bash
export OPENAI_API_KEY="sk-..."
```

## Configuration and usage
Stream text with validated tool calls inside a Next.js App Router Route Handler:

```typescript
// app/api/chat/route.ts
import { openai } from "@ai-sdk/openai";
import { streamText, tool, stepCountIs } from "ai";
import { z } from "zod";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4.1-mini"),
    messages,
    stopWhen: stepCountIs(5),
    tools: {
      lookupStatus: tool({
        description: "Look up deployment status by service slug",
        inputSchema: z.object({ service: z.string().min(1) }),
        execute: async ({ service }) => ({ service, healthy: true }),
      }),
    },
    experimental_telemetry: { isEnabled: true, functionId: "support-chat" },
  });

  return result.toUIMessageStreamResponse();
}
```

Connect to a local Ollama model with `@ai-sdk/openai-compatible`:

```typescript
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText } from "ai";

const ollama = createOpenAICompatible({
  name: "ollama",
  baseURL: "http://127.0.0.1:11434/v1",
});

const { text } = await generateText({
  model: ollama("qwen2.5-coder"),
  prompt: "Explain TypeScript satisfies in two sentences.",
});
```

## Limitations and trade-offs
- **Frequent major releases:** The SDK evolves quickly alongside model vendor APIs; lock major versions in `package.json` and review codemods before upgrading.
- **Stateless by default:** Conversation persistence, auth, rate limiting, and durable background retries must be wired into your own database or workflow engine.
- **Provider version alignment:** Core `ai` and `@ai-sdk/*` provider packages must match compatible specification versions (`LanguageModelV*`).

## Security and trust
- Authenticate requests to `/api/chat` and enforce per-user token/rate limits to prevent API key abuse.
- Validate tool arguments with strict Zod schemas and re-check authorization inside every `tool.execute()` handler to mitigate prompt-injection escalation.
- Always bound agentic tool loops (`stopWhen: stepCountIs(...)`) to cap runaway token spend.
- Track advisories at `https://github.com/vercel/ai/security/advisories`.

## Version notes
- **v7.0.0 (verified 2026-12-01):** Latest stable major release in the `ai` package family; keep `ai` and `@ai-sdk/*` provider packages upgraded together via official migration codemods.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and `7.0.0` release | Vercel AI GitHub | 2026-12-01 |
| `ev-002` | Core streaming, tools, Zod schemas, React/Next.js hooks | Vercel AI SDK docs | 2026-12-01 |
| `ev-003` | OpenAI-compatible local provider support | sdk.vercel.ai | 2026-12-01 |
| `ev-004` | AI SDK introduction | AI SDK docs introduction | 2026-12-11 |

**Unknowns:** Exact v6-to-v7 breaking API diffs should be verified against the official v7 migration guide prior to upgrading production services.
