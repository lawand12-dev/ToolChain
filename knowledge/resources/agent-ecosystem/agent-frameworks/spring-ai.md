---
schema_version: "2.0.0"
id: tech:spring-ai
record_revision: 2
kind: framework
name: Spring AI
aliases:
- spring-projects/spring-ai
summary: Java Spring framework for building AI applications with model abstractions, tool calling, advisors, and MCP support on the JVM.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- java
- agent-framework
- llm-sdk
- mcp
maintainer:
  name: Spring
  type: company
  url: https://spring.io/projects/spring-ai
external_ids:
  github_repo: spring-projects/spring-ai
links:
  official_site: https://spring.io/projects/spring-ai
  documentation: https://docs.spring.io/spring-ai/reference/
  repository: https://github.com/spring-projects/spring-ai
  changelog: https://github.com/spring-projects/spring-ai/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 licensed open-source framework is free to run in your own Spring applications with your own provider keys.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Java
software_status:
  state: active
  replaced_by: null
  note: Java Spring AI framework from the Spring project; exact latest version and starter artefacts were not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "2.1.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2025-08-08"
    - major: '2'
      status: current
      released_at: "2026-06-12"
fit:
  use_when:
  - statement: Your Java or Spring Boot team is adding LLM features such as chat, tool calling, or retrieval.
    evidence_ids:
    - ev-002
  - statement: You need Spring-style model abstractions, advisors, and MCP support inside a JVM application.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your stack is Python or TypeScript first, where Spring AI requires a separate JVM service.
    evidence_ids:
    - ev-002
  - statement: You need a lightweight script-level agent loop rather than a full Spring application framework.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Spring integration reduces JVM boilerplate, at the cost of Spring Boot conventions and a versioned dependency stack to manage.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langchain
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are LLM application frameworks; Spring AI is Java and Spring centred, LangChain is Python and JavaScript centred.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:spring-boot"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Use the Spring Boot version mapped to the Spring AI branch in the official README compatibility table."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:openai-api"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "When choosing the OpenAI model provider, add the OpenAI dependency and spring.ai.openai.api-key property."
  status: "conditional"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - mcp_server_credentials
  trust_notes: Treat model outputs and tool results as untrusted input to your Java application; scope provider keys and confirm tool actions that mutate external systems.
evidence:
- id: ev-001
  claim: spring-projects/spring-ai is licensed under Apache-2.0 and provides the Spring AI framework.
  source_url: https://github.com/spring-projects/spring-ai/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Spring AI pages describe a Spring framework for AI applications with model, tool, and MCP abstractions.
  source_url: https://spring.io/projects/spring-ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official spring-projects/spring-ai release v2.1.0 corresponds to recorded latest stable version 2.1.0."
  source_url: "https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0"
  source_tier: "tier1_official_primary"
  version_scope: "2.1.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Spring AI README includes a Spring Boot version compatibility table mapping Spring AI branches to Spring Boot versions."
  source_url: "https://raw.githubusercontent.com/spring-projects/spring-ai/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "2.1.x"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Spring AI README getting started instructs creating a project with the Spring Web and OpenAI dependencies, setting spring.ai.openai.api-key, and injecting the auto-configured ChatClient.Builder."
  source_url: "https://raw.githubusercontent.com/spring-projects/spring-ai/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Which providers and vector stores your chosen artefacts support was not pinned here.
spec:
  domain: llm_application_framework
  primary_languages:
  - Java
  rendering_or_execution_model: Spring Boot applications executing LLM calls and tools on the JVM
  install_command: org.springframework.ai:spring-ai-starter-model-chat-client
  routing_model: null
  deployment_targets:
  - local
  - server
  built_in_capabilities:
  - chat_client
  - tool_calling
  - advisors
  - mcp_support
  starter_cli: null
---

# Spring AI

## Overview
Spring AI is the Spring project's framework for AI applications on the JVM. It provides portable model abstractions, a fluent ChatClient, tool calling, advisors, retrieval support, and Model Context Protocol integration inside Spring Boot applications.

It is a library for Spring applications you operate, not a hosted LLM or hosted agent service.

## When to use
- Your Java or Spring Boot team is adding LLM features such as chat, tool calling, or retrieval.
- You need Spring-style model abstractions, advisors, and MCP support inside a JVM application.

## When to avoid
- Your stack is Python or TypeScript first, where Spring AI requires a separate JVM service.
- You need a lightweight script-level agent loop rather than a full Spring application framework.

## Installation and setup
Add the Spring AI starter dependency for your chosen model provider to your Maven or Gradle build:

```bash
<dependency>  <!-- org.springframework.ai spring-ai starter for your provider, per official docs -->
```

## Configuration and usage
Inject a ChatClient in your Spring service and call it like a fluent API, keeping provider keys in application configuration from the environment:

```java
chatClient.prompt("Summarize the ticket").call().content();  // ChatClient injected by Spring
```

## Limitations and trade-offs
- JVM and Spring Boot are required; the framework does not replace Python or TypeScript agent stacks.
- Starter artefacts and provider support evolve per release, so versions must be pinned and upgraded deliberately.

## Security and trust
- Treat model outputs and tool results as untrusted input to your Java application; scope provider keys and confirm tool actions that mutate external systems.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | spring-projects/spring-ai is licensed under Apache-2.0 and provides the  | Official primary source | 2026-12-11 |
| `ev-002` | Official Spring AI pages describe a Spring framework for AI applications | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version and starter artefact coordinates were not pinned during this verification.
