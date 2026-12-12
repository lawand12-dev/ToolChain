# evals/

Frozen evaluation harness for comparing agent runs with and without the catalog.

- `queries.jsonl` — frozen realistic query / task set (60 tasks across every
  category). Each row carries `expected_ids` (canonical) and `expected_tools`
  (human names) so the runner can report ranking and stale expectations.
- `tasks.jsonl` — 12 decision tasks. Each row lists required payload paths
  (license, latest version, fit, trade-offs, coverage) that an agent needs to
  answer, independent of ranking.
- `npm run eval:retrieval` — Recall@5, MRR, and tokens-per-query against the
  shipped `searchResources` payload; writes a snapshot to `runs/` and fails
  when Recall@5 drops below `EVAL_MIN_RECALL` (default 0.95) or an expected ID
  no longer exists.
- `npm run eval:tasks` — search recall plus the share of required decision
  facts present in the default summary, and the token cost of obtaining them.
  Fails below `EVAL_MIN_COVERAGE` (default 0.9).
- `judgments.jsonl` — human relevance and constraint judgments.
- `runs/` — reproducible output snapshots per run.

## Real-agent benchmark (opt-in)

`scripts/eval-agent-real.ts` runs a real external agent on each task in
`evals/real-tasks.jsonl` (optional; falls back to two built-in sample tasks)
under two conditions — without ToolChain, and with ToolChain MCP config
(`.mcp.json` + an `AGENTS.md` snippet telling the agent to call
`check_dependencies` and pin the returned version) — then scores the
resulting `package.json` / `requirements.txt` against the local catalog.
Each run writes `runs/real-<timestamp>.json` and prints a summary table;
exit code stays 0 because bad metrics are data, not harness failures.

Dry-run first (no agent needed). This uses a built-in fake agent and is
labeled "dry-run fake agent, not a real model result" — plumbing check only:

```bash
npx tsx scripts/eval-agent-real.ts --dry-run
```

Real run (you must have the agent installed and authenticated; runs cost
tokens and time). Placeholders `{prompt}`, `{workdir}`, and `{mcp_config}`
are replaced with shell-escaped paths to temp files, so read prompt/config
files with `cat`. Generic examples — adjust flags to your installed agent:

```bash
# Claude Code
npx tsx scripts/eval-agent-real.ts --agent-command 'claude -p "$(cat {prompt})" --mcp-config {mcp_config}'
# Codex
npx tsx scripts/eval-agent-real.ts --agent-command 'codex exec "$(cat {prompt})"'
# OpenCode
npx tsx scripts/eval-agent-real.ts --agent-command 'opencode run "$(cat {prompt})"'
```

Options: `--tasks <path>`, `--timeout <seconds>` (default 120), `--keep`
(keep temp workdirs). This differs from `scripts/eval-agent-tasks.ts`, which
is a deterministic proxy eval with no model in the loop.
