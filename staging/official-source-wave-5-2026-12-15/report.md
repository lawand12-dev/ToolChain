# Official-source wave 5 — 2026-12-15

Fifth gap-fill wave and the largest so far: 26 records moved to elite using
official primary sources. Registry-derived version, lifecycle, and dependency
entries were replaced with official GitHub release tags, official release
history, manifests, and vendor documentation.

## Records

| Record | Changes | Tier |
| --- | --- | --- |
| `tech:angularjs` | npm entries replaced with official `v1.8.3` release and 1.x history; Vue `alternative_to` edge | elite |
| `tech:knockout` | npm entries replaced with official `v3.5.3` release and 3.x history; AngularJS `alternative_to` edge | elite |
| `tech:polymer` | npm entries replaced with official `v3.5.2` release and 3.x history; Vue `works_with` custom-elements edge | elite |
| `tech:ag-grid` | npm entries replaced with official `release-37.0.0`; Vue `works_with` edge from official AG Grid Vue docs | elite |
| `tech:lexical` | npm entries replaced with official `v0.54.0`; Quill and Tiptap `alternative_to` edges | elite |
| `tech:mediasoup` | npm lifecycle and majors entries replaced with official tags and releases | elite |
| `tech:mastra` | npm entries replaced with official `mastra@1.43.0` tag and 1.x tag history | elite |
| `tech:sqlc` | GitHub/proxy entries replaced with official `v1.31.1` release and 1.x history; MySQL `works_with` edge | elite |
| `tech:testify` | GitHub/proxy entries replaced with official `v1.12.1` release and 1.x history; golangci-lint `works_with` edge | elite |
| `tech:gorm` | GitHub/proxy entries replaced with official `v1.31.2` release and 1.x history; MySQL `works_with` edge | elite |
| `tech:actix-web` | Latest 4.22.0 → 4.23.1; registry majors entry replaced; Tokio `requires` edge | elite |
| `tech:axum` | Registry majors entry replaced; hyper `requires` and Rust `works_with` edges | elite |
| `tech:bevy` | GitHub/crates entries replaced with official `v0.20.1`; three.js `alternative_to` edge | elite |
| `tech:skyvern` | PyPI entry replaced with official `v1.0.58`; Browser Use and Notte `alternative_to` edges | elite |
| `tech:nikto` | GitHub entries replaced with official `2.6.1` release; ZAP and Burp `alternative_to` edges | elite |
| `tech:checkov` | Latest 3.4.14 → 3.4.15; registry majors entry replaced; Terraform and Kubernetes `works_with` edges | elite |
| `tech:ffuf` | GitHub and endoflife-derived entries replaced with official `v2.3.0`; Nikto `alternative_to` edge | elite |
| `tech:jazzer` | GitHub entries replaced with official `v0.30.0`; OSS-Fuzz `works_with` edge | elite |
| `tech:delta-lake` | GitHub and endoflife-derived entries replaced with official `v4.5.0`; Spark and Flink `works_with` edges | elite |
| `tech:materialize` | GitHub entries replaced with official `v26.54.0`; Apache-2.0 license re-evidenced; Flink `alternative_to` edge | elite |
| `tech:fiber` | Latest 3.7.0 → 3.8.0; GitHub/endoflife entries replaced; Echo and Express `alternative_to` edges | elite |
| `tech:echo` | GitHub and endoflife-derived entries replaced with official `v5.5.0`; Fiber `alternative_to` edge | elite |
| `tech:accelerate` | Registry documentation-link entry replaced with the official Hugging Face docs URL | elite |
| `tech:firebird` | Registry lifecycle entry replaced with official `v5.0.4` release | elite |
| `tech:hatchet` | Registry majors entry replaced with official releases; PostgreSQL `works_with` and Celery `alternative_to` edges | elite |
| `tech:notte` | Latest 1.10.34 → 1.10.35; registry majors entry replaced; Playwright `works_with` and Browser Use `alternative_to` edges | elite |

Record revisions incremented on every edited record; each edited record's
`last_verified_at` set to `2026-12-15`. Stale body text that still claimed
`latest_stable` was null was corrected where the wave pinned the version.

## Verification

- `npm run build:catalog` — 3226 records.
- `npm run check:data` — **errors 0**, warnings 3503 (unchanged).
- `npm run report:perfect` — thin 109, core+ 3117, strict+ 1646,
  elite **214** (188 before this wave; 147 before wave 1).
- `git diff --check` — clean.
- All 66 new or changed source URLs returned HTTP 200.
- Every one of the 26 targets reports `elite` with no remaining gaps.

Gap movement, wave 5 only:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2718 | 2692 |
| relationships_lt_3 | 2136 | 2114 |
| missing_docs_link | 1069 | 1069 |
| missing_tracked_majors | 914 | 914 |

## Sources

- GitHub API (`gh`, authenticated): latest releases and tag dates for all 26
  repositories, including non-`v` tags such as `release-37.0.0`,
  `actix-web-v4.23.1`, `axum-v0.8.9`, and `mastra@1.43.0`.
- Official docs: AngularJS, Vue, Knockout, Polymer, AG Grid Vue, Quill,
  Tiptap, sqlc language support, GORM database connection, Actix Web, Axum,
  Bevy, Browser Use, Notte, ZAP, Burp, Checkov, Nikto, OSS-Fuzz, Delta Lake,
  Materialize, Flink SQL, Fiber, Express, Echo, Hatchet self-hosting, and
  Hugging Face Accelerate.
- Official release and license files: `MaterializeInc/materialize` LICENSE and
  `nottelabs/notte` LICENSE.

## Remaining

- 2692 records still carry at least one non-tier1 evidence entry.
- 2114 records have fewer than three relationships.
- 1069 missing documentation links, 914 missing tracked majors.
- The earlier `octokit-rest` revision warning is no longer reported by
  `npm run check:revisions` (exit 0 at the current base).
