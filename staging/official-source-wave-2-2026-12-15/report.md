# Official-source wave 2 — 2026-12-15

Second gap-fill wave. Eight records moved to elite using official primary
sources only. No registry evidence was re-tiered; every replaced entry now
cites an official manifest, release page, or documentation page.

## Records

| Record | Changes | Tier |
| --- | --- | --- |
| `tech:vllm` | 27 PyPI entries replaced: releases page for versions/lifecycle, official `requirements/common.txt` at `v0.35.0` for all 25 dependency edges; latest 0.33.0 → 0.35.0 | elite |
| `tech:duckdb` | 5 PyPI extra-dependency entries replaced with official `duckdb-python` `pyproject.toml` at `v2.0.1`; latest 2.0.0 → 2.0.1 | elite |
| `tech:anthropic-api` | 2 PyPI lifecycle entries replaced with official releases; 7 dependency entries replaced with official `pyproject.toml` at `v2.21.0`; latest 2.16.0 → 2.21.0 | elite |
| `tech:openai-api` | 2 PyPI lifecycle entries replaced with official releases; 8 dependency entries replaced with official `pyproject.toml` at `v3.69.1`; latest 3.61.0 → 3.69.1 | elite |
| `tech:argo-cd` | Official release evidence tier2 → tier1; added Helm `works_with` and Flux `alternative_to` edges from official docs | elite |
| `tech:docker-compose` | Official release/API evidence tier2 → tier1; added Compose file docs link and Podman `works_with` edge from official docs | elite |
| `tech:browser-use` | PyPI lifecycle entries replaced with official releases; added Python `requires` and OpenAI `works_with` edges from official pyproject/quickstart | elite |
| `tech:clickhouse` | Latest stable 26.11.6.4 → 26.11.20.21; tracked major 26 added from official releases | elite |

Record revisions incremented on every edited record.

## Verification

- `npm run build:catalog` — 3226 records.
- `npm run check:data` — **errors 0**, warnings 3503 (unchanged).
- `npm run report:perfect` — thin 109, core+ 3117, strict+ 1643,
  elite **164** (156 before this wave, 147 before wave 1).
- `git diff --check` — clean.

Gap movement, wave 2 only:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2742 | 2735 |
| relationships_lt_3 | 2156 | 2153 |
| missing_docs_link | 1070 | 1069 |
| missing_tracked_majors | 919 | 918 |

## Sources

- GitHub API (`gh`, authenticated): repository metadata, releases, and file
  contents at pinned tags.
- Official manifests: `vllm-project/vllm` `requirements/common.txt` at
  `v0.35.0`; `duckdb/duckdb-python`, `anthropics/anthropic-sdk-python`, and
  `openai/openai-python` `pyproject.toml` at their latest tags.
- Official docs: Argo CD Helm docs, Flux docs, Podman `podman compose` docs,
  browser-use quickstart, ClickHouse releases.

## Remaining

- 2735 records still carry at least one non-tier1 evidence entry.
- 2153 records have fewer than three relationships.
- 1069 missing documentation links, 918 missing tracked majors.
- `npm run check:revisions` still fails on the earlier `octokit-rest` commit;
  unrelated to these waves.
