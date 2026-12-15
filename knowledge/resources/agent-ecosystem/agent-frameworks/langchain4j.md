---
schema_version: 2.0.0
id: tech:langchain4j
record_revision: 2
kind: library
name: LangChain4j
aliases:
- langchain4j
summary: Apache-2.0 Java library for building LLM-powered applications and agents on the JVM with unified model APIs, tools, memory, and RAG.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- java
- llm-sdk
- agent-framework
- rag
- llm
- typed
maintainer:
  name: LangChain4j Community
  type: community
  url: https://www.langchain4j.dev
external_ids:
  github_repo: langchain4j/langchain4j
  purl: pkg:maven/dev.langchain4j/langchain4j
links:
  official_site: https://www.langchain4j.dev
  documentation: https://docs.langchain4j.dev/
  repository: https://github.com/langchain4j/langchain4j
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: Apache-2.0 JVM library is free to use; LLM provider and infrastructure usage are billed separately.
  status: verified
  evidence_ids: ["ev-001"]
platforms:
- linux
- macos
- windows
- cloud
languages:
- Java
software_status:
  state: active
  replaced_by: null
  note: Mature JVM library ecosystem; provider/vector-store integrations are separate modules with their own versions.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.25.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-06-20"
    - major: '1'
      status: current
      released_at: "2025-05-14"
fit:
  use_when:
  - statement: You are building LLM applications or agents in Java/Kotlin on the JVM and want a unified provider API.
    evidence_ids: ["ev-002"]
  - statement: You need LangChain-style chains, tools, memory, or RAG inside an existing JVM service.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You are in a Python or TypeScript codebase where LangChain/LangGraph/Mastra already fit better.
    evidence_ids: ["ev-002"]
  - statement: You need a hosted agent platform rather than a library embedded in your JVM service.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Provider and vector-store integrations are separate artifacts, so version alignment across modules is on you.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:langchain
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LangChain4j brings the LangChain idiom to the JVM; LangChain targets Python/TypeScript ecosystems.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LangGraph offers explicit stateful graph orchestration in Python/TypeScript; LangChain4j is a JVM LLM-application library.
  status: verified
  evidence_ids: ["ev-002"]
- target_id: "tech:java"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "LangChain4j needs Java 17 or newer."
  status: "verified"
  evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: Maven
  openssf_scorecard: null
  permissions_required: ["llm_provider_api_keys", "optional_vector_store_credentials"]
  trust_notes: Library code and tools run in your JVM process; keep provider keys in environment/secret management and validate untrusted tool input.
evidence:
- id: ev-001
  claim: langchain4j/langchain4j is an Apache-2.0 idiomatic Java library for LLM-powered applications on the JVM.
  source_url: https://github.com/langchain4j/langchain4j
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official LangChain4j documentation covers model APIs, tools, memory, and RAG integrations for JVM applications.
  source_url: https://docs.langchain4j.dev/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official langchain4j/langchain4j release 1.25.0 confirms latest stable version 1.25.0."
  source_url: "https://github.com/langchain4j/langchain4j/releases/tag/1.25.0"
  source_tier: "tier1_official_primary"
  version_scope: "1.25.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official LangChain4j README states LangChain4j needs Java 17 or newer and shows adding its dependencies for Java 17 or newer projects."
  source_url: "https://github.com/langchain4j/langchain4j"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable LangChain4j version was not pinned during this verification; align the dev.langchain4j modules from Maven Central before release.
- Individual provider/vector-store module versions and licenses can differ from the core artifact.
spec:
  package_ecosystem: maven
  package_name: dev.langchain4j:langchain4j
  install_command: <dependency><groupId>dev.langchain4j</groupId><artifactId>langchain4j</artifactId><version>VERSION</version></dependency>
  module_formats: ["jar"]
  runtime_requirements: JVM (Java 8+; check module docs for current minimum)
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# LangChain4j

## Overview
LangChain4j is an idiomatic, open-source Java library for building LLM-powered applications on the JVM. It offers a unified API over popular LLM providers and vector stores, with building blocks for chatbots, agents, tools, memory, and retrieval-augmented generation inside Java/Kotlin services.

## When to use
- Java/Kotlin services that need LLM calls, agents, tools, or RAG without leaving the JVM.
- Teams standardizing provider access behind one API while swapping model or vector-store vendors.

## When to avoid
- Python/TypeScript codebases where LangChain, LangGraph, or Mastra are native fits.
- Teams wanting a hosted agent platform instead of embedding a library.

## Installation and setup
Add the core artifact (and provider modules you use) as Maven dependencies, pinning one consistent version across dev.langchain4j modules:

```bash
<dependency><groupId>dev.langchain4j</groupId><artifactId>langchain4j</artifactId><version>VERSION</version></dependency>
```

## Configuration and usage
Replace VERSION with a current pinned release from Maven Central, add the matching provider module (for example an OpenAI or Anthropic integration), and supply provider keys via environment variables. See official docs for current module coordinates.

```text
ChatModel model = OpenAiChatModel.withApiKey(System.getenv("OPENAI_API_KEY"));
String answer = model.chat("Summarize this ticket.");
```

## Limitations and trade-offs
- Core plus per-provider/per-store modules means version alignment is your responsibility.
- RAG quality depends on your chosen embedding model, chunking, and vector store, not the library alone.

## Security and trust
- Library/tool code runs inside your JVM; validate tool inputs and sandbox generated code if you execute it.
- Keep provider and vector-store credentials in secret management; never commit API keys.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Pin a current `dev.langchain4j` version from Maven Central for any real deployment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 langchain4j/langchain4j Java LLM library | GitHub langchain4j/langchain4j | 2026-12-11 |
| `ev-002` | Official docs for model APIs, tools, memory, and RAG on the JVM | docs.langchain4j.dev | 2026-12-11 |

**Unknowns:** Exact latest stable version and per-module version alignment were not pinned here.
