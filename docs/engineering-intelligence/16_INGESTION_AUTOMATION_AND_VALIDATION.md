# Automation, ingestion, and validation pipelines

ToolChain separates read-only automated discovery (`packages/source-adapters/` and `scripts/check-upstream-releases.ts`), deterministic schema and integrity validation (`scripts/build-catalog.ts`, `scripts/validate-references.ts`, `scripts/check-prompt-injection.ts`, `scripts/secret-scan.js`), and human review via Git pull requests before any fact enters `knowledge/`.

```mermaid
flowchart LR
  subgraph Discovery["1. Automated Discovery & Extraction (Read-Only)"]
    CDev["Context.dev MCP / API\n(brand-retrieve-unified, web-search, web-answers, monitors)"]
    Reg["Registries & Advisories\n(npm, PyPI, GitHub Releases, OSV.dev)"]
  end

  subgraph Staging["2. Untrusted Staging"]
    Stg["staging/<adapter>/*.json\n(verification: unknown, confidence: low)"]
  end

  subgraph Review["3. Human Review & Deterministic Gates"]
    PR["Git Pull Request"]
    Val["Ajv Draft 2020-12 + validate-references +\nprompt-injection + brand-assets + links + Vitest"]
  end

  subgraph Publish["4. Deterministic Build & Serving"]
    Can["knowledge/ (Single Source of Truth)"]
    Gen["generated/ + site-data/ + apps/catalog-web/public/"]
  end

  CDev --> Stg
  Reg --> Stg
  Stg --> PR --> Val --> Can --> Gen
```

## 16.1 Pipeline stages and trust boundaries

ToolChain strictly enforces five distinct operational stages so automated scraping never corrupts verified engineering knowledge:

1. **Automated discovery:** Context.dev (`web-search`, `company-search`, `brand-search`), official MCP Registry, GitHub Releases, and package registries discover candidate tools, release tags, and official URLs.
2. **Automated extraction:** pure parsers in `packages/source-adapters/src/` (`parse.ts`, `freshness.ts`, `context-dev.ts`) normalize SPDX strings, PURLs, version tags, and Context.dev brand payloads into `SourceObservation[]` with `verification: "unknown"`, `confidence: "low"`, and explicit `anomalies[]`.
3. **Deterministic validation:** Ajv Draft 2020-12 schemas, referential checks, link canonicalization, collision checks, prompt-injection scanning, and Vitest unit/parity suites verify structural and referential soundness.
4. **External source verification:** reviewers confirm primary-source URLs (official docs, `LICENSE`, release notes, `server.json`, security advisories) and record `observed_at` and `version_scope`.
5. **Manual engineering review:** Git PR approval promotes reviewed records into `knowledge/` and triggers deterministic builds (`npm run build`).

## 16.2 Context.dev role in ingestion (verified capabilities and boundaries)

Live verification against the Context.dev MCP server (`2026-12-02`) confirmed the following concrete ingestion roles:

| Context.dev tool                          | Verified ToolChain ingestion use                                                                                                            | Mandatory guardrail                                                                                                                                           |
| :---------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `brand-retrieve-unified`                  | Official domain logo/icon extraction (`url`, `mode`, `resolution`, `type`, `request_id`) into `packages/source-adapters/src/context-dev.ts` | Run `detectContextDevAnomalies`; never overwrite product `name` with `brand.title` (caught `nextjs.org -> Vercel`), ignore anomalous addresses/phones/socials |
| `brand-search` / `company-search`         | Candidate organization and domain discovery for future `org:` entities                                                                      | Stage as unverified leads; verify legal/governance identity on official sites                                                                                 |
| `web-search` / `web-answers`              | Research-stage source URL discovery and cross-source triage                                                                                 | Verify every cited technical claim directly against primary official URLs                                                                                     |
| `web-scrape` / `web-map`                  | Targeted documentation page inspection and URL discovery for link-health checks                                                             | Respect host policies; do not mirror copyrighted upstream docs into Git                                                                                       |
| `create-monitor` / `list-monitor-changes` | Watch selected high-volatility changelogs, pricing, and security advisory pages                                                             | Emit staging review tasks only; never auto-commit changes                                                                                                     |

**Runtime independence rule:** ToolChain's public serving runtime (`apps/catalog-web`, `apps/mcp-server`, `api/mcp.mjs`, `apps/catalog-cli`) has **zero** runtime dependency on Context.dev being online.

## 16.3 Validation test matrix across all 8 required domains

| Validation domain | Required checks                                                                                                                                                                               | Status                                                               | Enforcement location                                                                                                                                |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Identity**      | Canonical ID format, no duplicate IDs/PURLs/repos/MCP registry names, redirect `from_id` non-collision, name/alias/domain collision audit                                                     | Implemented and verified                                             | `resource.base.schema.json`, `scripts/validate-references.ts`, `packages/catalog-core/src/identity.ts` (`identity.test.ts`)                         |
| **Assets**        | Brand registry JSON Schema (`brand-assets.schema.json`), HTTPS URLs, no orphan asset keys, provenance fields & anomaly detection                                                              | Implemented and verified (live image HTTP check planned)             | `scripts/build-catalog.ts`, `scripts/validate-references.ts`, `packages/source-adapters/src/context-dev.test.ts`                                    |
| **Links**         | HTTPS-only links, URL normalization (`canonicalizeUrl`), invalid URL failure, duplicate canonical URL audit (`auditResourceLinks`), authority classification                                  | Implemented (live HTTP redirect/broken-link CI check designed)       | `packages/catalog-schema/src/links.ts` (`links.test.ts`), `scripts/validate-references.ts`                                                          |
| **Schemas**       | Base schema + all 12 kind schemas + collection + playbook + taxonomy + redirects + brand assets (`additionalProperties: false`), size cap (`<=600 lines`, `<=48 KiB`), 9 required H2 sections | Implemented and verified                                             | `packages/catalog-schema/src/validate.ts`, `scripts/build-catalog.ts`, `validate.v2.test.ts`                                                        |
| **Versions**      | Valid `scheme`, `tracked_majors` status/date patterns, EOL/migration lookup (`checkVersionStatus`), upstream release diff classification (`classifyReleaseDiff`)                              | Implemented (SemVer range syntax validator planned)                  | `packages/catalog-core/src/version.ts`, `packages/source-adapters/src/freshness.ts`                                                                 |
| **Graph**         | No dangling `relationships[].target_id`, valid relation enum, non-empty `evidence_ids`, contradictory unscoped `works_with` + `incompatible_with` rejection, stack conflict audit             | Implemented and verified                                             | `scripts/validate-references.ts`, `packages/catalog-core/src/impact.ts` (`impact.test.ts`)                                                          |
| **Provenance**    | Every record has `>=1` evidence entry; all `evidence_ids` on license, pricing, fit, and relationships resolve to `evidence[]`; `source_tier` and `observed_at` required                       | Implemented and verified                                             | `resource.base.schema.json`, `scripts/validate-references.ts`                                                                                       |
| **Freshness**     | Evidence age (`maxEvidenceAgeDays`), lifecycle age (`maxLifecycleAgeDays`), deprecated/unavailable flags, weekly npm/PyPI/GitHub/OSV staging report, generated drift check                    | Implemented (automated CI schedule + live broken-link check planned) | `packages/catalog-schema/src/freshness.ts`, `scripts/check-freshness.js`, `scripts/check-upstream-releases.ts`, `scripts/check-generated-drift.mjs` |
