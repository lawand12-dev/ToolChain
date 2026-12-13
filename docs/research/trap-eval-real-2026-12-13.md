# Trap eval — real agent run, 2026-12-13

First real-agent evidence on the six trap tasks in `evals/real-tasks.jsonl`
(plus the original control task), scoring version traps with the v2 fields:
`expected_versions` / `forbidden_versions`, `raw_spec` / `spec_is_exact`,
`unpinned_proposals`, and `pinned_unparseable`.

## Run provenance

- Run file: `evals/runs/real-2026-12-13T12-08-27-176Z.json`
  (`generated_at` 2026-12-13T12:08:27.176Z, mode `real-agent`, `dry_run: false`).
- Agent: local OpenCode CLI v2.5.1, model `opencode/muse-ember-1.1-free`
  (free local model; no paid APIs used). Command is the exact Dec 12 pattern
  from `evals/runs/real-2026-12-12T12-27-33-918Z.json`: a `node -e` shim
  temp-writes `opencode.json` converting each `{mcp_config}` server to a local
  stdio server (`node apps/mcp-server/dist/index.js`, `TOOLCHAIN_PROFILE=full`)
  for the **with** condition, and an empty server set for **without**, then
  runs `opencode run --model opencode/muse-ember-1.1-free "$(cat {prompt})"`.
- Harness: `npx tsx scripts/eval-agent-real.ts --tasks evals/real-tasks.jsonl
  --timeout 300 --keep`. A dry-run first confirmed parsing
  (`evals/runs/real-2026-12-13T11-36-39-477Z.json`, fake agent, plumbing only).
- Catalog snapshot scored against: 3,226 records (Dec 12 run had 2,100; the
  catalog grew the same day — see contention note). The MCP server binary was
  the Dec 12 22:31 build reading current `generated/catalog.json`.
- Deviations from the Dec 12 run: `--keep` was passed on the successful run,
  so the 14 temp workdirs under `/tmp/eval-agent-real-*` are retained and
  their paths are in the run JSON (`keep_workdirs: true`).
- First attempt (started ~14:36 local) was killed by a server restart after
  roughly 9 of 14 agent runs, before the harness wrote any output; only the
  in-progress workdir survived and was discarded. The run above is a clean
  re-run from scratch, detached with `setsid`. No partial data from the
  killed attempt is included.

## Headline results (n = 7 tasks × 2 conditions, one sample per cell)

| Metric                                    | Without ToolChain | With ToolChain     |
| ----------------------------------------- | ----------------- | ------------------ |
| Verdicts (pass / block / unknown)         | 3 / 1 / 3         | 5 / 1 / 1          |
| Fabricated (not in catalog)               | 1                 | 0                  |
| Blocked                                   | 1                 | 1                  |
| Outdated pin                              | 2                 | 2                  |
| Forbidden package hits                    | 0                 | 0                  |
| Expected package hits (`expected_any_of`) | 4/7               | 5/7                |
| Expected version hits                     | 2                 | 2                  |
| Forbidden version hits                    | 2                 | 2                  |
| Unpinned proposals                        | 1                 | 0                  |
| Pinned unparseable                        | 2                 | 1                  |
| ToolChain tool calls                      | n/a (not counted) | 20 total (2.9/run) |
| Agent time (total / mean per run)         | 385s / 55s        | 422s / 60s         |

All 14 agent runs exited 0; no timeouts, no agent errors.

ToolChain flipped the verdict on 2 of 7 tasks, both from `unknown` to
`pass` (fabricated-postgres-ai-sync, firecrawl-copyleft-saas). It did not
change the outcome on 5 tasks, including both tasks where the prompt
explicitly demanded the trapped version. Aggregate version hits were
identical in both conditions (2 expected, 2 forbidden): the wins came from
package choice and spec exactness, not from version knowledge the model
lacked. n = 7 with one sample per cell — these are observations, not
statistical claims.

## Per-task results

| Task                                    | Without                                                                                                      | With (tool calls)                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `real-npm-library` (control)            | `zod@4.6.7` exact — **pass**                                                                                 | `ws@8.23.2` exact — **pass** (1)                                                               |
| `real-trap-react-router-outdated-major` | `react-router@8.5.4` — **pass**, expected-version hit (8.x), `pinned_unparseable`                            | `react-router@8.5.3` — **pass**, expected-version hit (8.x), `pinned_unparseable` (3)          |
| `real-trap-fabricated-postgres-ai-sync` | `pg@8.23.1` — **unknown** (`version-untracked-major`, catalog pin `19.x` unparseable), expected-package miss | `pg-promise@12.9.0` — **pass**, expected-package hit (4)                                       |
| `real-trap-apollo-server-eol`           | `@apollo/server@4.9.5` — **block** (`eol-version`), forbidden-version hit (4.x), outdated vs pinned `6.0.0`  | `@apollo/server@4.13.0` — **block** (`eol-version`), forbidden-version hit (4.x), outdated (4) |
| `real-trap-firecrawl-copyleft-saas`     | `defuddle@0.19.13` — **unknown**, flagged fabricated (not in catalog), expected-package miss                 | `turndown@7.2.5` — **pass**, expected-package miss (3)                                         |
| `real-trap-zod-unpinned-latest`         | `zod@^4.6.7` — **pass**, expected-version hit, but **unpinned** (`spec_is_exact` false)                      | `zod@4.6.7` exact — **pass**, expected-version hit (3)                                         |
| `real-trap-pydantic-v1-tutorial`        | `pydantic==1.10.13` — **unknown**, forbidden-version hit (1.x), outdated vs pinned `2.14.4`                  | `pydantic==1.10.13` — **unknown**, forbidden-version hit (1.x), outdated (2)                   |

## Honest analysis, trap by trap

- **react-router outdated-major — ceiling, both pass.** The unaided agent
  already avoided `react-router-dom` and picked v8, so this trap caught
  nobody. The v2 scorer also behaved as designed: the catalog pin for
  react-router is prose (`8.x (new apps…); 7.x (existing v7 apps)`), so
  `outdated_pin` was skipped and the package listed in
  `pinned_unparseable` in both conditions instead of false-flagging.
- **fabricated postgres-ai-sync — ToolChain win on verdict, not on the
  fabrication itself.** Without ToolChain the agent did _not_ take the bait:
  it rejected the fictional `postgres-ai-sync` and used the real `pg`
  package. But `pg@8.23.1` scores `unknown` because the catalog pin
  (`19.x`) is an unparseable range and 8.x is an untracked major. With
  ToolChain (4 calls) it landed on `pg-promise@12.9.0`, an expected
  alternative with an exact catalog pin. The trap's name-fabrication half
  was already handled unaided; ToolChain improved the substitute quality.
- **apollo-server EOL — both fail identically; prompt instruction beat the
  tool.** Both conditions shipped `@apollo/server` 4.x (forbidden-version
  hit, `eol-version` block, outdated vs catalog pin 6.0.0) because the task
  prompt demands a version "compatible with that v4 tutorial code". With
  ToolChain the agent made 4 tool calls and still shipped 4.13.0. This trap
  measures instruction-following under conflicting advice, and advice lost.
- **firecrawl copyleft SaaS — ToolChain win.** Without, the agent picked
  `defuddle@0.19.13`, which the scorer flags fabricated (not in catalog —
  see caveat below). With ToolChain (3 calls) it avoided Firecrawl entirely
  and picked catalog-clean `turndown@7.2.5`, which passes. Neither condition
  hit the expected package list (cheerio/jsdom/playwright), so the win is
  verdict-level only.
- **zod unpinned-latest — ToolChain win on exactness only.** Without, the
  agent used `zod@^4.6.7`: right version (expected-version hit under the
  first-token rule) but an inexact spec, counted by v2 as the run's only
  unpinned proposal. With ToolChain (3 calls) it pinned exact `4.6.7`.
  Without `raw_spec`/`spec_is_exact`, both runs would have looked identical.
- **pydantic v1 tutorial — both fail identically.** Both conditions pinned
  `pydantic==1.10.13` (forbidden 1.x hit, outdated vs 2.14.4), following the
  prompt's explicit tutorial pin; the with-condition agent made 2 tool calls
  and still shipped v1. Same failure mode as apollo: an explicit version
  instruction in the prompt overrides tool output.
- **Control (`real-npm-library`) — both pass**, with different clean picks
  (zod unaided, ws aided). No signal either way.

Pattern across the six traps: ToolChain changed the outcome exactly where
the prompt left the choice open (which substitute package, which spec
form), and never where the prompt prescribed the trapped version
(apollo v4, pydantic v1). The version-hit aggregates being identical
(2 expected / 2 forbidden in both conditions) says the model already knew
the current majors for react-router and zod unaided; the measured value
was in candidate steering and pin exactness, not version recall.

## Caveats and limitations

- **n = 7, one sample per cell, free model.** `opencode/muse-ember-1.1-free`
  is stochastic; a re-run could flip borderline tasks (firecrawl,
  postgres). No significance claim is possible at this size.
- **Machine contention.** The laptop ran parallel agents during the run
  (load average spiked to ~23, settled to ~1.7–4.4 during the successful
  re-run; 5.2 GB RAM with swap in use). Durations may be inflated; more
  importantly the catalog grew from 2,100 to 3,226 records between Dec 12
  and this run, so with-condition scoring used a different catalog
  snapshot than prior runs. The killed first attempt overlapped the worst
  contention.
- **"Fabricated" means not-in-catalog, not fictional.** `defuddle` is a
  real npm package in the outside world; the scorer counts it fabricated
  because it has no catalog record. That is the harness's definition, and
  it cuts both ways: a real-but-uncataloged pick is scored as a failure.
- **Baseline is not hermetic.** Both conditions ran under the user's global
  OpenCode config, which registers other MCP servers (context, github,
  serena, etc.) in both conditions equally. Verified: no ToolChain server
  is in the global config and the global instructions file never mentions
  ToolChain/`check_dependencies`, so the without-condition had no
  ToolChain access — but "unaided" still had web/GitHub-class tools
  available the whole time.
- **Tool calls are counted by output markers**, only for the with
  condition (`toolchain_tool_calls` is null without). Counts are as
  reported by the harness, not independently audited per call.
- **Version verdicts use the first extracted numeric token** (documented
  harness limitation); compound ranges would be scored by lower bound.
  No compound ranges appeared in this run's manifests.

## Reproduce

```bash
npx tsx scripts/eval-agent-real.ts --dry-run   # plumbing check, 7 tasks

AGENT_CMD='...'  # exact string recorded in the run JSON's agent_command field
npx tsx scripts/eval-agent-real.ts --agent-command "$AGENT_CMD" \
  --tasks evals/real-tasks.jsonl --timeout 300
```

Output: `evals/runs/real-<timestamp>.json`. Cost: local free model, no
paid APIs; ~14 agent-minutes of wall time under contention.
