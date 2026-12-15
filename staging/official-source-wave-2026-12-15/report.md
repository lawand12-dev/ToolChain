# Official-source wave 2026-12-15

## Scope

Wave 1 of the gap-fill work the user requested. Targeted the highest-ranked
records whose remaining gaps could close with official primary sources. Nine
records edited; no values guessed; no registry evidence promoted to tier1.

## Tools and sources

- **GitHub API** (`gh api`, authenticated as `lawand12-dev`): repository
  metadata, releases, and README checks for all nine records.
- **Context7**: resolved the official GitHub MCP Server library ID
  (`/github/github-mcp-server`) and pulled README/remote-server source URLs.
- **Context.dev**: scraped official pricing, docs, changelog, license, and
  container pages to confirm content and live URLs.
- **Craft Anything (browser toolset)**: rendered captures of
  `https://github.com/pricing`, `https://kind.sigs.k8s.io/docs/user/quick-start/`,
  and `https://docs.sigstore.dev/quickstart/quickstart-ci/`; open/capture
  titles and URLs matched the targets. Evidence IDs:
  - GitHub pricing: `ev_7d0e62f3366021c3543d0004cc9b413de438c48f439b4c6cb870b846a65cd83a` (open), `ev_610fe024eea0a2265dab026b373f8a996f43a4f213a1f29ffb0c6a8b9c18ea4e` (capture)
  - kind quick start: `ev_a70c2dbd55c80e435d6786c59891e9ded1b0df7f14cd82a2b93750b0fbebe5bd` (open), `ev_37e44539b94890c9e4dab894b6994f3cbd55e59b643737175587a27debc84ec0` (capture)
  - Sigstore CI quickstart: `ev_faf2f8c986feef7dcc0e058d72a65a555afd9e7fc19d431f65aebd8d3e5b8c5f` (open), `ev_bf6f4e566a3ac4c23d7c979b771986c238b8674f1d33ee05aa66c44cc937fb5c` (capture)

## Record changes

| Record | Changes | Result |
| --- | --- | --- |
| `mcp:github-mcp-server` | Documentation link to official README; latest stable 2.0.2 → 2.3.0; major 2 release date; evidence refreshed | elite |
| `tech:github-actions` | `actions/runner` releases evidence tier2 → tier1; evidence claim rewritten | elite |
| `tech:kind` | Release evidence tier2 → tier1; added podman `works_with` edge backed by official Quick Start | elite |
| `tech:trino` | Releases evidence tier2 → tier1; added Docker `requires` edge backed by official container docs | elite |
| `tech:prowler` | Three release/API evidence entries replaced with official releases; added Python `requires` edge from README | elite |
| `tech:sigstore` | Cosign and sigstore release evidence tier2 → tier1; added Kubernetes and GitHub Actions `works_with` edges from official docs | elite |
| `tech:together-ai` | Added official Python SDK repository; tracked major 1 with latest 1.6.0; replaced unsupported pricing-license draft evidence with SDK releases | elite |
| `tech:nmap` | Official changelog and NPSL evidence tier2 → tier1; added official SVN mirror repository; added Metasploit `works_with` and Nessus `alternative_to` edges from official docs | elite |
| `tech:context-dev` | Two npm registry version entries replaced with one official GitHub SDK releases entry | elite |

Record revisions incremented by one on every edited record.

## Verification

- `npm run build:catalog` — built 3226 records.
- `npm run check:data` — **errors 0**, warnings 3503 (unchanged; version-delta
  warnings plus 22 records with no relationships).
- `npm run report:perfect` — records 3226; thin 109, core+ 3117,
  strict+ 1642, elite **156** (was 147).
- `npx vitest run scripts/report-perfect.test.ts packages/catalog-core/src/perfect.test.ts`
  — 57 tests pass.

Gap movement vs pre-wave:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2750 | 2742 |
| relationships_lt_3 | 2161 | 2156 |
| missing_docs_link | 1071 | 1070 |
| missing_tracked_majors | 920 | 919 |
| missing_repo_link | 518 | 516 |

## Remaining work

- 2742 records still have at least one non-tier1 evidence item. Most are
  registry-derived dependency edges. Wave 2 should replace them with official
  dependency manifests per tagged release, not by re-tiering registry URLs.
- 2157 records have fewer than three relationships.
- 1070 missing documentation links and 516 missing repository links remain.
- 3481 version-delta warnings remain because tracked majors still lack
  `snapshot_path` snapshots.
- Pre-existing: `npm run check:revisions` fails on the previous commit's
  `octokit-rest` change (`record_revision 2 -> 2`); unrelated to this wave.
