# evals/

Frozen evaluation harness for comparing agent runs with and without the catalog.

- `queries.jsonl` — frozen realistic query / task set (60 tasks across every
  category). Each row carries `expected_ids` (canonical) and `expected_tools`
  (human names) so the runner can report ranking and stale expectations.
- `npm run eval:retrieval` — Recall@5, MRR, and tokens-per-query against the
  shipped `searchResources` payload; writes a snapshot to `runs/` and fails
  when Recall@5 drops below `EVAL_MIN_RECALL` (default 0.95) or an expected ID
  no longer exists.
- `judgments.jsonl` — human relevance and constraint judgments.
- `runs/` — reproducible output snapshots per run.
