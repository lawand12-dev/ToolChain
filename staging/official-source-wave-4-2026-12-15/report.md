# Official-source wave 4 — 2026-12-15

Fourth gap-fill wave, largest so far. Sixteen records moved to elite using
official primary sources only. Registry-derived entries were replaced with
official GitHub releases, manifests, and vendor documentation.

## Records

| Record | Changes | Tier |
| --- | --- | --- |
| `tech:aws-cli` | Latest 2.43.7 → 2.44.0 from official tags; tracked major 2; Azure CLI `alternative_to` and Kubernetes `works_with` edges from official docs | elite |
| `tech:flink` | Tracked major 2; Iceberg `works_with` edge from official Iceberg Flink docs | elite |
| `tech:iceberg` | Tracked major 1; Spark and Flink `works_with` edges from official Iceberg docs | elite |
| `tech:podman` | Added official releases and podman-compose evidence; Docker Compose `works_with` edge | elite |
| `resource:openapi-specification` | Added normative 3.2.1 specification evidence from spec.openapis.org | elite |
| `tech:chart-js` | 3 npm entries replaced with official release evidence; ECharts `alternative_to` edge | elite |
| `tech:leaflet` | 3 npm entries replaced with official release evidence; Mapbox `alternative_to` edge | elite |
| `tech:quill` | 3 npm entries replaced with official releases and the official package manifest; Tiptap `alternative_to` edge; eventemitter3 edge re-evidenced | elite |
| `tech:react-hook-form` | 3 npm entries replaced with official releases; Zod `works_with` edge from official resolver docs | elite |
| `tech:tiptap` | 2 npm entries replaced with official releases; Quill `alternative_to` edge | elite |
| `tech:fastapi` | Latest 0.117.0 → 0.168.1; 3 PyPI entries replaced; all 9 dependency claims refreshed against the official 0.168.1 pyproject | elite |
| `tech:polars` | Tracked-majors registry draft replaced with official releases evidence | elite |
| `tech:ruff` | Latest 0.17.3 → 0.17.7; 2 PyPI entries replaced with official releases | elite |
| `tech:threejs` | 3 npm entries replaced with official r-series releases; Babylon.js `alternative_to` edge | elite |
| `tech:babylonjs` | Latest 9.39.0 → 9.40.0; 3 npm entries replaced with official releases; three.js `alternative_to` edge | elite |
| `tech:echarts` | 2 registry entries replaced with official releases evidence | elite |

Record revisions incremented on every edited record; each edited record's
`last_verified_at` set to `2026-12-15`. Stale "version not pinned" unknowns
removed where the wave pinned the version.

## Verification

- `npm run build:catalog` — 3226 records.
- `npm run check:data` — **errors 0**, warnings 3503 (unchanged).
- `npm run report:perfect` — thin 109, core+ 3117, strict+ 1646,
  elite **188** (172 before this wave; 147 before wave 1).
- `git diff --check` — clean.

Gap movement, wave 4 only:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2729 | 2718 |
| relationships_lt_3 | 2147 | 2136 |
| missing_docs_link | 1069 | 1069 |
| missing_tracked_majors | 917 | 914 |

## Sources

- GitHub API (`gh`, authenticated): latest releases, tags, and release dates
  for Chart.js, Leaflet, Quill, React Hook Form, Tiptap, three.js, Babylon.js,
  ECharts, FastAPI, Polars, Ruff, Iceberg, Podman, and AWS CLI.
- Official manifests: `fastapi/fastapi` `pyproject.toml` at `0.168.1`;
  `slab/quill` `packages/quill/package.json` at `v2.0.3`.
- Official docs: Azure CLI overview, Amazon EKS kubeconfig, Iceberg Spark and
  Flink pages, Podman `podman compose`, Mapbox GL JS, Zod, ECharts,
  Tiptap, Quill, three.js manual, Babylon.js docs, and spec.openapis.org.

## Remaining

- 2718 records still carry at least one non-tier1 evidence entry.
- 2136 records have fewer than three relationships.
- 1069 missing documentation links, 914 missing tracked majors.
- `npm run check:revisions` still fails on the earlier `octokit-rest` commit;
  unrelated to these waves.
