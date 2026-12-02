# Canonical sources and link intelligence

ToolChain enforces HTTPS-only primary-source links in every canonical record, normalizes and audits URLs via `packages/catalog-schema/src/links.ts`, classifies source authority relative to each resource's official domain and repository, and prevents fabricated official websites when a project lives only in a source repository.

## Integration status

| Capability                                                                                                                             | Status                        | Location                                                                 |
| :------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :----------------------------------------------------------------------- |
| Typed link object on canonical records (`official_site`, `documentation`, `repository`, `changelog`, `pricing`, `security_advisories`) | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`                            |
| Deterministic URL canonicalization (`canonicalizeUrl`)                                                                                 | Implemented and verified      | `packages/catalog-schema/src/links.ts`                                   |
| Source authority classifier (`classifySourceAuthority`)                                                                                | Implemented and verified      | `packages/catalog-schema/src/links.ts`                                   |
| Duplicate canonical URL & invalid URL audit (`auditResourceLinks`)                                                                     | Implemented and verified      | `packages/catalog-schema/src/links.ts`, `scripts/validate-references.ts` |
| Expanded typed link catalog (`api_reference`, `migration_guides`, `package_registry`, `license`, `roadmap`, etc.)                      | Designed, not yet implemented | Proposed schema v2.1 extension                                           |
| Persistent link-health telemetry store (HTTP status, redirect chains, retry state, domain expiry)                                      | Designed, not yet implemented | Proposed `staging/link-health/` workflow                                 |

## 2.1 Link classifications

### Currently enforced fields (v2.0.0)

`resource.base.schema.json` currently validates six canonical link slots plus version-scoped links on `versions.tracked_majors[]`:

- Top-level `links`: `official_site` (required, nullable when only a repository exists), `documentation`, `repository`, `changelog`, `pricing`, `security_advisories`.
- Version-scoped `tracked_majors[]`: `docs_url`, `migration_url`.

### Extended link taxonomy (v2.1 schema proposal)

To cover the full engineering source surface without bloating every record with empty keys, optional keys are added only when they provide distinct, non-duplicate destinations:

| Link group            | Proposed optional keys                                                                           | Purpose                                                   |
| :-------------------- | :----------------------------------------------------------------------------------------------- | :-------------------------------------------------------- |
| Core identity         | `official_site`, `repository`, `documentation`                                                   | Primary website, canonical source repo, docs entry point  |
| Technical reference   | `api_reference`, `architecture_docs`, `specifications`, `research_publications`                  | Formal specs, RFCs, API manuals, whitepapers              |
| Adoption & onboarding | `installation_guide`, `quickstart`, `examples`, `tutorials`, `download_page`, `developer_portal` | Hands-on integration and setup references                 |
| Lifecycle & releases  | `releases`, `changelog`, `migration_guides`, `roadmap`, `package_registry`                       | Release artifacts, breaking-change guides, registry pages |
| Governance & trust    | `security_advisories`, `license`, `community`, `support`                                         | Security reporting, SPDX license text, support channels   |

**Rule:** Never populate a link slot if its canonical URL is identical to an already-populated higher-priority slot.

## 2.2 Canonical URL management

### Deterministic normalization (`canonicalizeUrl`)

`packages/catalog-schema/src/links.ts` implements canonical URL normalization:

1. Rejects non-HTTP(S) schemes (blocks `javascript:`, `data:`, `file:`).
2. Lowercases scheme and hostname; strips default ports (`:443` on HTTPS, `:80` on HTTP).
3. Removes known analytics and referral parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `ref`, `fbclid`, `gclid`, `mc_cid`, `mc_eid`) while sorting and preserving meaningful query parameters.
4. Strips URL fragments (`#...`), trailing `.git` suffixes, and trailing slashes on non-root paths.

### Live catalog duplicate-link audit (2026-12-02)

Running `auditResourceLinks(record)` across all 107 verified catalog records produced:

- **0** invalid URL errors.
- **16** warnings where the same canonical URL appears under multiple labels on the same resource (primarily repository-only projects such as `mcp:oraios-serena`, `skill:samber-caveman`, `skill:samber-ponytail`, and `tech:ripgrep` repeating their GitHub URL in both `links.official_site` and `links.repository`).

**Remediation policy:**

- For repository-only resources, set `links.official_site: null` and keep `links.repository` as the sole primary source URL.
- UI (`DetailSidebar.tsx`), CLI (`catalog get`), and MCP (`cards.ts`) should fall back to `links.repository` when `links.official_site` is `null` and deduplicate rendered links by `canonicalizeUrl(url)` so the same URL is never displayed twice under different labels.

## 2.3 Link-health intelligence (design)

ToolChain must not conflate a transient network error, rate limit (`HTTP 429`), or bot wall (`HTTP 403`) with permanent link rot.

### Proposed link-health state model

Link-health telemetry belongs in a separate generated/staged operational ledger (`staging/link-health/status.json`), never hand-edited into Markdown frontmatter:

| Field                           | Semantics                                                                                                 |
| :------------------------------ | :-------------------------------------------------------------------------------------------------------- |
| `canonical_url`                 | Normalized target URL                                                                                     |
| `http_status`                   | Last observed HTTP status code (nullable on DNS/TLS failure)                                              |
| `redirect_chain`                | Ordered list of `[status, location]` hops                                                                 |
| `final_url`                     | Final resolved canonical URL                                                                              |
| `last_ok_at` / `last_failed_at` | Separate timestamps; never collapse into one date                                                         |
| `consecutive_failures`          | Counter separating transient outages (1-2 failures) from persistent failure (>=3 across >=7 days)         |
| `validation_method`             | `http_head`                                                                                               | `http_get` | `context_dev_scrape` | `manual_browser` |
| `validation_confidence`         | `high` (200 with expected content), `medium` (HEAD 200 or expected redirect), `low` (403/429 bot-blocked) |
| `suspicious_redirect`           | Boolean set when final registrable domain changes unexpectedly (possible domain takeover or expiration)   |

### Execution and retry policy

- Run scheduled weekly checks via GitHub Actions (reusing the concurrency and timeout pattern in `scripts/check-upstream-releases.ts`, or Lychee link checker already recommended in `docs/architecture/knowledge-repository-architecture.md`).
- Retry failed URLs with exponential backoff across two separate scheduled runs before raising a staging review issue.
- Treat `HTTP 403` / `429` from bot-protected sites as `validation_confidence: "low"` and queue for `context-dev` `web-scrape` or manual review rather than marking the link broken.

## 2.4 Source authority ranking by claim type

`classifySourceAuthority(sourceUrl, links)` in `packages/catalog-schema/src/links.ts` classifies URLs into `official_primary`, `official_repository`, `package_registry`, `security_advisory`, and `third_party`. Combined with `evidence[].source_tier` (`tier1_official_primary`, `tier2_registry_advisory`, `tier3_independent_audit`, `tier4_community_unverified`), ToolChain ranks authority **per claim category**:

| Claim category                    | Authoritative primary source (highest trust)                         | Secondary / corroborating source    | Disallowed as sole proof                        |
| :-------------------------------- | :------------------------------------------------------------------- | :---------------------------------- | :---------------------------------------------- |
| Supported features, APIs, config  | Official documentation (`official_primary`), official source code    | Official repository README          | Marketing landing pages, third-party blog posts |
| Release dates & version history   | Official release notes (`changelog`), package registry metadata      | Official Git tags                   | Unattributed summaries                          |
| Published package versions & deps | Package registries (npm, PyPI, crates.io, Go proxy, MCP Registry)    | Official GitHub Releases            | Blog announcements                              |
| Security vulnerabilities & CVEs   | Official security advisories (`GHSA`, vendor advisory), OSV.dev, NVD | Reproducible PoC / audit report     | Social media posts                              |
| Standards & protocol compliance   | Standards bodies (W3C, IETF, ECMA, OpenAPI, MCP spec)                | Official conformance test suites    | Vendor claims without spec citation             |
| Comparative performance           | Reproducible open benchmarks with pinned hardware & versions         | Independent third-party evaluations | Vendor marketing benchmarks                     |
| Licensing                         | Official `LICENSE` file in canonical repository                      | Package registry SPDX field         | Third-party directories                         |
