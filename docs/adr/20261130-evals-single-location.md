# ADR 20261130: one evals location + honest harness

## Status

Accepted. Implemented.

## Context

`evals/` vs `docs/evals`; `evals/` empty; `docs/evals` had queries+judgments; metric lists disagreed; no harness; `kind=tool`. no claim before baseline.

## Decision

**`evals/queries.jsonl`, `evals/judgments.jsonl`, `evals/runs/`** (moved from `docs/evals`). `scripts/eval-retrieval.ts`: Recall@5, MRR, honest baseline, writes `evals/runs/<id>.json`, `kind=developer_tool`. `docs/evals` re-exports. No improvement claimed. One metric list.

## Consequences

frozen evals runnable; `docs/evals/README` re-exports.
