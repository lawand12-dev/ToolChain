# Design Rules: Content & UX Writing

ToolChain content should be **clear, factual, developer-oriented, and evidence-first**.

## Voice (must)

- **Direct and technical.** Say what it is, what it does, and what’s unknown.
- **Evidence-first.** Claims should be traceable; avoid hype and vague superlatives.
- **Honest about uncertainty.** Use “unknown”, “stale”, “disputed” explicitly when applicable.
- **No antislop copy.** No em dashes, no decorative emoji, no “it’s not X, it’s Y” filler, no fabricated metrics.

## UI copy rules

- **Labels:** short, specific nouns/verbs. “Compare versions”, not “Get started with magic”.
- **Buttons:** action verb + object when helpful. “Generate blueprint”, “Copy MCP config”.
- **Empty states:** say what’s missing + what user can do next.
- **Errors:** what happened, why (if known), how to fix/retry. No internal stack traces to end users.
- **Loading:** simple and honest. “Loading catalog…” not playful filler.
- **Success:** confirm outcome and next step. “Blueprint copied.”

## Microcopy patterns

| Situation          | Do                                                                      | Don’t                               |
| ------------------ | ----------------------------------------------------------------------- | ----------------------------------- |
| Empty search       | “No records match these filters. Clear filters or try a broader query.” | “Oops! Nothing here!”               |
| Unknown data       | “Unknown - no verified evidence in this record.”                        | Guess or hide silently              |
| Destructive action | “Remove choice? This only removes the local saved choice.”              | “Are you sure?” with no consequence |
| External link      | Indicate destination/context where useful                               | Ambiguous “Click here”              |

## Technical formatting

- Use monospace for IDs, versions, commands, file paths, env vars, JSON keys.
- Use consistent naming: `ToolChain`, `MCP`, `stdio`, `Streamable HTTP`.
- Dates/times: be explicit and consistent (ISO or human-readable with timezone where relevant).
- Numbers: tabular where compared; avoid fake precision.

## Documentation writing

- Prefer short paragraphs, tables, and checklists.
- Start with what the user needs to do/know.
- Link to canonical docs/files instead of duplicating long guidance.
- Mark status clearly: draft/active/archived, verified/unknown/stale.
