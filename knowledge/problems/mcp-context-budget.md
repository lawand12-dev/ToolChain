---
schema_version: "1.0.0"
slug: "mcp-context-budget"
title: "MCP Tool Surfaces That Fit a Context Window"
domain: "agent-engineering"
summary: "Design and consume MCP servers without spending the session's context on tool definitions, verbose payloads, and repeated fetches before the real task starts."
symptoms:
  - "An agent that felt capable in a bare session starts forgetting instructions after three MCP servers connect."
  - "Every tool call returns a full JSON record when the agent needed one field, and the window fills after a handful of calls."
  - "A list response is cut off mid-record, so the agent cannot tell which item was truncated or whether more exist."
  - "The same catalog data is fetched again each turn because no response says whether anything changed."
pitfalls:
  - title: "Registering every tool a server can expose"
    detail: "Tool definitions are paid on every request, before any work happens. A server with dozens of tools can consume most of the window while the agent uses two of them."
  - title: "Returning full records for discovery"
    detail: "Search and list calls should carry the few fields needed to decide what to fetch next. Bodies, sections, and evidence belong behind an explicit detail request."
  - title: "Pretty-printed JSON"
    detail: "Indentation and newlines add tens of percent to every payload for no semantic gain. Agents read compact JSON at least as well."
  - title: "Cutting text to enforce a budget"
    detail: "Mid-string truncation produces invalid JSON or half a fact. Drop whole array items and report how many were dropped."
  - title: "No pagination or cursor"
    detail: "An agent cannot recover from an unbounded list. It either loses items or burns calls re-querying with guesses."
  - title: "No snapshot identity"
    detail: "Without a version or ETag, an agent cannot know whether a refetch is necessary, so it refetches defensively."
recommended_patterns:
  - "Expose a small tool set with one-clause descriptions, and put detail behind parameters rather than separate tools."
  - "Default to summary payloads with IDs and names; add detail levels such as sections, section, and full only where callers ask."
  - "Return compact JSON, estimate tokens in the payload, and enforce a per-call max_tokens that drops whole items with a dropped count."
  - "Page lists with an opaque cursor and report total, returned, and has_more."
  - "Stamp every response with a snapshot version so callers can skip refetches, and offer a diff call for incremental sync."
  - "Keep error payloads actionable: error code, did-you-mean, and exact next tool calls."
related_resource_ids:
  - "resource:mcp-specification"
  - "mcp:oraios-serena"
  - "mcp:upstash-context7"
  - "resource:agents-md"
verification_checklist:
  - "Measure tools/list size in bytes with the real tool count, and set a regression budget in CI."
  - "Measure the default search and one-record payloads; confirm bodies are absent unless detail is requested."
  - "Send an oversized request and confirm the payload stays valid JSON with truncated and dropped fields."
  - "Check that two identical calls report the same snapshot version, and that a changed record changes it."
  - "Confirm a zero-result or unknown-ID call returns a recovery hint, not an exception."
sources:
  - label: "Model Context Protocol specification"
    url: "https://modelcontextprotocol.io/specification/2026-07-28"
  - label: "MCP specification repository"
    url: "https://github.com/modelcontextprotocol/modelcontextprotocol"
  - label: "Context7 MCP documentation"
    url: "https://context7.com/docs/overview"
  - label: "Serena MCP server"
    url: "https://github.com/oraios/serena"
last_reviewed_at: "2026-12-10"
---

# MCP Tool Surfaces That Fit a Context Window

## The budget is spent before the task

Every MCP session pays for three things in order: tool definitions, tool results, and the conversation that reasons over them. Definitions are the quietest cost because they arrive before the first user message and are re-sent on every turn. A server that exposes twenty tools with a paragraph each can cost more than the task itself.

Two rules follow:

1. **Tool count and description length are product decisions.** Keep one-clause descriptions, drop repeated titles, and remove per-parameter prose that the schema already conveys.
2. **Payload shape is a product decision.** A discovery call that returns a whole record is a context leak.

## Progressive detail beats one big response

The useful shape is a ladder:

| Need | Payload |
| --- | --- |
| Which category? | taxonomy slugs and counts |
| Which candidates? | ID, name, kind, one-line summary, match reason |
| Shortlist details | summary per ID, batched |
| Trade-offs | dimension matrix, facts only |
| Deep read | one section or the full record |

Each rung should be reachable by a parameter on an existing tool, not by adding another tool. Detail levels keep the definition surface small while letting a caller pay only for what it reads.

## Enforce budgets mechanically

- Serialize compact JSON.
- Estimate tokens in the response.
- Accept a caller-provided cap.
- When over the cap, remove complete array items from the tail and report `truncated` plus `dropped`. Never slice a string in the middle of a fact.
- Keep errors short and actionable: code, suggestion, next call.

## Make refetching unnecessary

An agent that cannot tell whether data changed will fetch it again. A short deterministic snapshot hash in every response solves that: equal hash means reuse, different hash means fetch. A diff call that accepts the last seen hash and known record revisions turns a full refetch into a list of changed IDs.

## Anti-patterns to reject in review

- A tool per detail level.
- Pretty-printed responses.
- Unbounded lists.
- Silent truncation.
- Errors as prose.
- Repeated static text in every item.
