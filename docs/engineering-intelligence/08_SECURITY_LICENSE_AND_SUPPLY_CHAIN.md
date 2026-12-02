# Security, trust, license, and software supply-chain intelligence

Security is modeled as a first-class property in ToolChain rather than an afterthought. Every canonical record carries verified SPDX licensing (`license.{spdx,status,evidence_ids}`), execution and permission boundaries (`security.{execution_model, osv_ecosystem, openssf_scorecard, permissions_required, trust_notes}`), static prompt-injection scanning in CI (`scripts/check-prompt-injection.ts`), secret scanning (`scripts/secret-scan.js`), and automated weekly OSV.dev vulnerability batch checks (`scripts/check-upstream-releases.ts`).

## Implementation status

| Security & supply-chain capability                                                                                                | Status                        | Location                                                                                                 |
| :-------------------------------------------------------------------------------------------------------------------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------- |
| Verified SPDX license + `status` (`verified`/`unknown`/`disputed`) + `evidence_ids`                                               | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`, `packages/source-adapters/src/parse.ts` (`normalizeSpdx`) |
| Execution model & permissions (`local_code`, `remote_api`, `network_service`, `prompt_instructions`, `static_reference`, `mixed`) | Implemented and verified      | `knowledge/schemas/resource.base.schema.json`                                                            |
| MCP server blast-radius model (`filesystem`, `network`, `external_mutations`, `read_only`, `auth_methods`, `env_vars[].secret`)   | Implemented and verified      | `knowledge/schemas/kinds/mcp_server.schema.json`                                                         |
| Agent Skill safety flags (`has_executable_scripts`, `allowed_tools`, `bundled_dirs`, `content_hash_sha256`)                       | Implemented and verified      | `knowledge/schemas/kinds/agent_skill.schema.json`                                                        |
| Automated OSV.dev batch vulnerability queries (`https://api.osv.dev/v1/querybatch`)                                               | Implemented (staging bot)     | `scripts/check-upstream-releases.ts`, `packages/source-adapters/src/freshness.ts`                        |
| Static prompt-injection & hidden-Unicode scanner across `knowledge/`                                                              | Implemented and verified      | `scripts/check-prompt-injection.ts`, `scripts/validate-references.ts`                                    |
| Copyleft license review warnings in stack conflict detector                                                                       | Implemented and verified      | `packages/catalog-core/src/impact.ts` (`detectStackConflicts`)                                           |
| OpenSSF Scorecard automated ingestion, SBOM/SLSA provenance checks, runtime MCP sandbox observation                               | Designed, not yet implemented | Sections 8.1-8.3 below                                                                                   |

## 8.1 Software supply-chain risk model

### Authoritative security sources integrated or targeted

| Risk area                            | Primary authoritative source                                                                                                      | Integration status in ToolChain                                                                             |
| :----------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| Known package vulnerabilities        | OSV.dev (`api.osv.dev/v1/querybatch`) keyed by `external_ids.purl` + `versions.latest_stable`                                     | Implemented in `scripts/check-upstream-releases.ts` for npm, PyPI, crates.io, Go                            |
| Vendor & repository advisories       | `links.security_advisories` (GitHub Security Advisories, vendor security pages)                                                   | Linked on canonical records; manual/staging ingestion                                                       |
| End-of-life & unsupported majors     | `versions.tracked_majors[].{status, eol_at}` + `checkVersionStatus`                                                               | Implemented across CLI (`catalog version`), MCP (`get_resource`), and Web (`DetailVersionSection.tsx`)      |
| Maintainer & repo hygiene            | OpenSSF Scorecard API (`api.securityscorecards.dev/projects/github.com/<owner>/<repo>`)                                           | Field `security.openssf_scorecard` exists in schema (`0-10`, nullable); automated staging collector planned |
| Package provenance & signing         | npm provenance attestations (Sigstore/SLSA), PyPI Trusted Publishers, GitHub Artifact Attestations                                | Designed (v2.1 `security.supply_chain` object)                                                              |
| Typosquatting & dependency confusion | Package registry namespace verification (`external_ids.purl`, `mcp_registry_name`) + duplicate checks in `validate-references.ts` | Uniqueness enforced; typosquat lookalike heuristics planned for staging                                     |
| Telemetry & privacy posture          | Official privacy/telemetry docs                                                                                                   | Designed (`security.telemetry_default`: `none` \| `opt_in` \| `opt_out` \| `unknown`)                       |

### License compatibility and governance

- Every record validates `license.spdx` with explicit `status: "verified" | "unknown" | "disputed"` and primary-source `evidence_ids` pointing to the canonical `LICENSE` file.
- `packages/catalog-core/src/blueprint-layers.ts` enforces `open-source-only` and `permissive-license` (`MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `PostgreSQL`, `blessing`, `0BSD`, `MPL-2.0`) as hard pre-filters during stack preparation.
- `packages/catalog-core/src/impact.ts` (`detectStackConflicts`) flags copyleft or source-available identifiers (`GPL`, `AGPL`, `SSPL`, `BSL`, `EUPL`) with `severity: "warning"` so engineering teams trigger legal review rather than discovering license obligations late.

## 8.2 Security intelligence for MCP servers and Agent Skills

Agent-connected resources introduce an elevated threat surface: untrusted tool descriptions, over-privileged OAuth scopes, credential leakage, arbitrary command execution, and indirect prompt injection.

### Implemented security schema fields

- **MCP servers (`knowledge/schemas/kinds/mcp_server.schema.json`):**
  - `read_only`: boolean (enforced by `read-only-mcp` hard constraint in `passesConstraints`).
  - `blast_radius.filesystem`: `none` | `read_only` | `workspace_write` | `host_write`.
  - `blast_radius.network`: `none` | `allowlisted_api` | `arbitrary_outbound`.
  - `blast_radius.external_mutations`: boolean (true for servers like `mcp:github-mcp-server` that can open PRs/issues or push commits).
  - `auth_methods[]` and `env_vars[].{name, required, secret, purpose}` so credentials are explicitly inventoried.
- **Agent Skills (`knowledge/schemas/kinds/agent_skill.schema.json`):**
  - `has_executable_scripts`: boolean distinguishing pure prompt-instruction skills (`skill:samber-caveman`, `false`) from skills bundling shell/Python scripts.
  - `allowed_tools[]`: declared tool invocation footprint.
  - `bundled_dirs[]`: presence of `scripts`, `references`, `assets`.
  - `content_hash_sha256`: deterministic SHA-256 content digest (compatible with `skills-lock.json` v2) for tamper detection.

### Mandatory distinction: declared vs runtime-observed permissions (v2.1 design)

Cataloging a server's README claims is NOT equivalent to proving runtime safety. ToolChain will track two separate fields in v2.1 `mcp_server` / `agent_skill` specs:

- `declared_permissions`: capabilities stated in official documentation or `server.json`.
- `observed_runtime_audit`: nullable object `{ audited_at, audited_version, method: "static_source_review" | "isolated_sandbox_probe", observed_network_hosts[], observed_filesystem_paths[], prompt_injection_findings[], auditor }`. When `null`, interfaces explicitly state `"Runtime behavior not independently sandbox-audited"`.

## 8.3 Integration with existing security infrastructure

ToolChain's own repository already catalogs and can integrate with existing open-source security tooling without inventing proprietary scanners:

- **Already active in repo:** `scripts/check-prompt-injection.ts` (Unicode bidi/zero-width + prompt-override regexes across all `knowledge/` files), `scripts/secret-scan.js` (tracked-file secret regex audit), `scripts/check-upstream-releases.ts` (OSV.dev batch API).
- **Cataloged for project-level SCA/SBOM/SAST recommendations:** `tech:osv-scanner`, `tech:trivy`, `tech:semgrep`, `tech:gitleaks`, `resource:owasp-asvs` (bundled in curated stack `knowledge/collections/ci-quality-and-supply-chain-gate.yaml`).
- **Non-goal boundary:** ToolChain never executes third-party cataloged packages or MCP servers inside its public serving runtime (`/api/mcp`, `apps/mcp-server`, `apps/catalog-web`). Any future sandbox inspection belongs strictly in isolated offline CI staging jobs.
