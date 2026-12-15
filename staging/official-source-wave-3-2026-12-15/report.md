# Official-source wave 3 — 2026-12-15

Third gap-fill wave. Eight records moved to elite using official primary sources
only. No registry URL was re-tiered: registry-derived entries were replaced with
official GitHub releases, vendor docs, or official wikis.

## Records

| Record | Changes | Tier |
| --- | --- | --- |
| `tech:owasp-zap` | Added official Java requirement evidence and a `requires` edge to `tech:java` from the ZAP FAQ | elite |
| `tech:kubectl` | Added kind `works_with` edge from official kind Quick Start; tracked major 1 added; version evidence confirmed tier1 | elite |
| `tech:helm` | 4 registry entries replaced with official `helm/helm` releases; added Argo CD and Flux `works_with` edges from official docs | elite |
| `tech:fluxcd` | 2 registry entries replaced with official `fluxcd/flux2` releases; added Helm `works_with` and Argo CD `alternative_to` edges | elite |
| `tech:presto` | 2 registry entries replaced with official `prestodb/presto` releases; added DuckDB `alternative_to` edge | elite |
| `tech:sqlmap` | 2 registry entries replaced with official releases; added Python `requires` (official wiki) and Metasploit `works_with` (official plugin docs) edges | elite |
| `tech:ragas` | PyPI lifecycle entry replaced with official `v0.4.4` release evidence | elite |
| `tech:rust` | Tracked-majors registry draft replaced with official `rust-lang/rust` releases evidence | elite |

Record revisions incremented on every edited record; each edited record's
`last_verified_at` set to `2026-12-15`.

## Verification

- `npm run build:catalog` — 3226 records.
- `npm run check:data` — **errors 0**, warnings 3503 (unchanged).
- `npm run report:perfect` — thin 109, core+ 3117, strict+ 1644,
  elite **172** (164 before this wave; 147 before wave 1).
- `git diff --check` — clean.

Gap movement, wave 3 only:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2735 | 2729 |
| relationships_lt_3 | 2153 | 2147 |
| missing_docs_link | 1069 | 1069 |
| missing_tracked_majors | 918 | 917 |

## Sources

- GitHub API (`gh`, authenticated): release dates and tags for
  `helm/helm`, `fluxcd/flux2`, `prestodb/presto`, `sqlmapproject/sqlmap`,
  and `vibrantlabsai/ragas`.
- Official docs: ZAP Java FAQ, kind Quick Start, Argo CD Helm docs, Flux
  Helm Controller docs, DuckDB docs, sqlmap wiki, Metasploit plugin API docs.

## Remaining

- 2729 records still carry at least one non-tier1 evidence entry.
- 2147 records have fewer than three relationships.
- 1069 missing documentation links, 917 missing tracked majors.
- `npm run check:revisions` still fails on the earlier `octokit-rest` commit;
  unrelated to these waves.
