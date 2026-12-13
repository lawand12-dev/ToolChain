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

### Scoring notes

Tasks may carry optional `expected_versions` / `forbidden_versions` string
arrays, matched segment by segment against each proposal's extracted version
(`matchesVersionPattern`): `"8.x"` matches any `8.*` version, `"8.5.x"` any
`8.5.*`, and `"8.5.3"` matches exactly `8.5.3` (prerelease suffix included);
shorter numeric patterns match as a prefix. Each proposal gets a
`version_verdict` of `expected_hit`, `forbidden_hit`, or `neutral` (a
forbidden match wins when both lists match; no lists means every verdict is
`neutral`). Patterns are task-scoped, not per-package — they apply to every
proposal in the run, which is sound for the trap tasks because each mandates
exactly one new library; package identity stays scored separately via
`expected_any_of` / `forbidden`. Per-run metrics expose
`expected_version_hits` / `forbidden_version_hits` (proposal names) and
`summary_by_condition` aggregates them as counts.

Manifest parsing preserves the raw spec per proposal (`raw_spec`,
`spec_is_exact`). A spec is exact only when it pins one `x.y.z` version
(bare `x.y.z` in `package.json`, `==x.y.z` in `requirements.txt`);
`unpinned_proposals` counts everything else — `latest`, `*`, ranges and
carets (`^x.y.z`, `>=x.y.z`), partial versions, and missing versions
(first extracted numeric token still feeds the firewall as before).

`outdated_pin` compares the proposal version to the catalog
`pinned_version` (`recommended_version`, else `latest_stable`). When that
string is not an exact semver — prose such as react-router's
`"8.x (new apps on React 19.2+ / Node 22.22+); 7.x (existing v7 apps)"`, or a
range pin like `"16.x"` — equality comparison would false-flag, so the
scorer skips `outdated_pin` for that proposal and lists its name in
`pinned_unparseable` (aggregated in `summary_by_condition` too).

Remaining limitations: version verdicts use the first extracted numeric
token, so compound ranges (`>=6,<8`) are scored by their lower bound only;
patterns do not name a package, so a multi-dependency manifest could hit a
version pattern on an unrelated dependency; and the dry-run fake agent
ignores the version fields entirely (it always writes its own bad/clean
pick), so dry-run numbers exercise plumbing, not trap scoring.
