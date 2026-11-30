# Security And Open Source

## 12. Security and trust model

This product influences what agents install or execute. A record needs security fields, but they must be signals with provenance, not badges implying certification:

- Canonical repository/registry identity; maintainer/namespace verification.
- Declared license and license-source timestamp; unknown stays unknown.
- Release/version and dependency metadata; transitive dependency count/source where available.
- OSV advisories and status checked timestamp; do not equate “no advisory found” with safe.
- OpenSSF Scorecard checks as separate measurements; do not use one score as suitability proof.
- Build/release provenance or Sigstore/SLSA attestation links when present.
- Install behavior: scripts/hooks, network, filesystem, shell, secrets, model/API data egress, required permissions.
- Skill prompt-injection exposure, executable content, external URLs, and audit/version hash.
- Evidence confidence, reviewer, last verification, and report/suppression process.

Default to **recommend-only**, no automatic execution/installation. Display risk and permissions before an install flow. Inspect skill source as untrusted data; never follow instructions embedded in the skill being reviewed. Fetching arbitrary URLs can create SSRF and prompt-injection risks in hosted ingestion; isolate fetchers, apply URL/host policy, avoid executing repository code, sanitize content, and separate retrieved text from trusted instructions. Packages, popularity, and install counts are not safety evidence.

References: [skills.sh safety statement](https://www.skills.sh/docs); [MCP registry scope](https://modelcontextprotocol.io/registry/about); [OpenSSF Scorecard checks](https://github.com/ossf/scorecard/blob/main/docs/checks.md); [OSV](https://osv.dev/); [Sigstore](https://docs.sigstore.dev/); [SLSA](https://slsa.dev/).

## 13. Open-source strategy

- **License:** Apache-2.0 for engine, CLI, schema, and original data records is a pragmatic permissive choice for adoption and contributions. Keep third-party records/content under their actual terms; do not assume the project license relicenses indexed content. Require explicit provenance/license metadata for contributed records.
- **Contribution format:** one JSON/YAML record plus evidence URLs and a short decision note; schema validation and link/source checks in CI. Use PRs for editorial claims; allow automated metadata submissions into a review queue.
- **Validation:** automated schema/liveness/registry checks; source-specific extraction tests; human review of use/avoid guidance and compatibility claims. Reject unsupported popularity-based claims.
- **Governance:** maintainers own schema and release criteria; domain maintainers review high-impact records; publish an appeal/correction path and conflict-of-interest disclosures.
- **Versioning:** semver schema; dataset snapshot versions; recommendation-engine version recorded with each output; deprecations include migration/replacement evidence.
- **Offline:** yes. A signed/downloadable SQLite release gives reproducibility and avoids network round trips; fresh evidence can be opt-in.
- **Community scoring:** do not start with star/install rankings. Allow structured evaluations tied to scenario, version, date, workload, and reviewer, and show disagreement.
