---
schema_version: "1.0.0"
slug: "agent-memory-design"
title: "Agent Memory That Earns Its Tokens"
domain: "ai-engineering"
summary: "Separate episodic, semantic, and procedural memory; store with Mem0/Zep/Letta-style layers, retrieve just-in-time, and govern retention so agents remember usefully without leaking."
symptoms:
  - "The agent forgets user preferences every session and re-asks everything."
  - "Memory stuffing blows the context budget and degrades answers."
  - "Stale facts from months ago override current instructions."
  - "One user's memories surface in another user's session."
pitfalls:
  - title: "One vector store for everything"
    detail: "Preferences, episodic transcripts, and procedures have different lifetimes and trust levels. A single bucket makes retention, deletion, and ranking all wrong."
  - title: "Write everything, retrieve blindly"
    detail: "Logging every turn into memory retrieval returns noise. Extract durable facts at write time and rank by relevance, recency, and source trust at read time."
  - title: "No forgetting policy"
    detail: "Memories without expiry or correction paths become liabilities — legally (privacy) and functionally (stale facts win arguments)."
  - title: "Cross-tenant leakage"
    detail: "Memory namespaces are security boundaries. Scope every read/write by user/agent identity and test isolation explicitly."
recommended_patterns:
  - "Split memory into episodic (events), semantic (facts/preferences), and procedural (skills/workflows) stores with separate retention."
  - "Retrieve just-in-time with ranked, budgeted context — never dump the store into the prompt."
  - "Let users inspect, edit, and delete memories; log every memory-driven action."
  - "Evaluate memory quality: does recalled context improve task success versus no-memory baselines?"
related_resource_ids:
  - "tech:mem0"
  - "tech:zep"
  - "tech:letta"
  - "tech:cognee"
  - "tech:langgraph"
  - "resource:mcp-specification"
verification_checklist:
  - "Two tenants' memories are provably isolated in automated tests."
  - "Users can list, correct, and delete stored memories."
  - "Retrieval respects a token budget and logs what entered the prompt."
  - "Stale-memory drill: outdated fact loses to fresh instruction."
sources:
  - label: "Mem0 documentation"
    url: "https://docs.mem0.ai/"
  - label: "Letta documentation"
    url: "https://docs.letta.com/"
  - label: "LangGraph persistence docs"
    url: "https://langchain-ai.github.io/langgraph/"
last_reviewed_at: "2026-12-11"
---

# Agent Memory That Earns Its Tokens

## Three kinds, three lifecycles

Episodic memory records what happened (sessions, tool calls) and ages fast. Semantic memory holds durable facts and preferences and needs curation. Procedural memory encodes how to do things (skills, workflows) and changes on deployment, not conversation. Mem0, Zep, Letta, and Cognee each emphasize different layers — pick by which kinds your agent actually needs.

## Extract at write, rank at read

Raw transcript hoarding fails at read time: retrieval returns plausible noise that still costs tokens. Extract candidate facts when writing, dedupe and source-tag them, then rank at read time by relevance, recency, and trust within a hard token budget. Just-in-time retrieval beats prompt stuffing on both quality and cost.

## Forgetting is a feature

Retention windows, user-visible memory UIs, and correction flows are not compliance garnish — stale memories actively degrade decisions. Schedule forgetting like campaigns: expire episodic detail aggressively, keep semantic facts only while they test as useful.

## Memory is a security boundary

Namespaces keyed by user and agent, with isolation tests in CI, are mandatory. A memory leak is worse than a log leak because it is retrieved into future prompts and acted on.

## Review questions

- Which of the three memory kinds does this agent actually need?
- What token budget bounds recalled memory per request?
- Can a user see and delete everything stored about them?
- Does memory measurably improve task success over the no-memory baseline?
