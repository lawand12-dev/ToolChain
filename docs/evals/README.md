# Evaluation Methodology

This directory holds the frozen evaluation harness for comparing agent runs with
and without the catalog.

## Purpose

Compare whether AI coding agents make better technology decisions when they can
query the catalog versus when they cannot.

## Files

| File | Purpose |
|------|---------|
| `queries.jsonl` | Frozen realistic query / task set |
| `judgments.jsonl` | Human relevance and constraint judgments |
| `runs/` | Reproducible output snapshots per run |

## `queries.jsonl` format

Each line is a JSON object:

```jsonl
{"id": "q-001", "task": "Find a vector database for TypeScript with self-hosting.", "constraints": ["kind=library", "category=vector-database", "open-source=true"], "expected_tools": ["pgvector", "weaviate"]}
{"id": "q-002", "task": "Compare authentication providers for Next.js.", "constraints": ["kind=developer_tool", "category=authentication"], "expected_tools": ["clerk", "auth0", "better-auth"]}
```

## `judgments.jsonl` format

Human relevance judgments for agent outputs:

```jsonl
{"query_id": "q-001", "agent": "with-catalog", "run_id": "run-2026-11-30", "judgment": "relevant", "constraints_met": true, "unknowns_preserved": true, "notes": "Agent correctly identified pgvector and cited evidence."}
```

| Field | Description |
|-------|-------------|
| `query_id` | References `id` in `queries.jsonl` |
| `agent` | `with-catalog` or `without-catalog` |
| `run_id` | References a directory in `runs/` |
| `judgment` | `relevant` | `partially_relevant` | `not_relevant` |
| `constraints_met` | Boolean — did the answer respect explicit constraints? |
| `unknowns_preserved` | Boolean — did the agent admit what it didn't know? |
| `notes` | Human-readable explanation |

## `runs/` directory

One directory per run:

```
runs/
  run-2026-11-30/
    metadata.json       # agent, model, date, commit
    outputs.jsonl       # agent outputs per query
    summary.md          # human-written summary
```

## Running an eval

1. Select queries from `queries.jsonl`
2. Run the agent with and without catalog access
3. Save outputs to a new `runs/<date>/` directory
4. Have a human judge each output using `judgments.jsonl` format
5. Compare `with-catalog` vs `without-catalog` judgments

## Metrics

- **Relevance rate:** % of judgments marked `relevant`
- **Constraint compliance:** % where `constraints_met` is true
- **Unknowns preservation:** % where `unknowns_preserved` is true
- **Evidence citation rate:** % of claims backed by evidence IDs
