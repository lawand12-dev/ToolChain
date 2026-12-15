---
schema_version: "2.0.0"
id: "tech:flagd"
record_revision: 3
kind: "developer_tool"
name: "flagd"
aliases: []
summary: "OpenFeature-compliant feature-flag evaluation service (daemon/remote evaluator) serving flags from files, databases, or synchronised providers to applications via SDK/API."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["open-source", "self-hosted", "feature-flags", "api-first"]
maintainer:
  name: "OpenFeature community"
  type: "foundation"
  url: "https://openfeature.dev/"
external_ids:
  github_repo: "open-feature/flagd"
links:
  official_site: "https://flagd.dev/"
  documentation: "https://flagd.dev/docs/"
  repository: "https://github.com/open-feature/flagd"
  changelog: "https://github.com/open-feature/flagd/releases"
  pricing: null
  security_advisories: "https://github.com/open-feature/flagd/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source daemon free to self-host; your hosting/database/targeting providers are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 OpenFeature project; flagd and its provider/sync components version independently."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.19.0
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2022-06-09"
fit:
  use_when:
    - statement: "You adopted OpenFeature and want a vendor-neutral, self-hosted flag evaluator (file, database, or synced providers) instead of a SaaS flag control plane."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hosted experimentation/analytics platform (exposure analytics, A/B statistics, targeting UI) rather than evaluation infrastructure."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Portable OpenFeature evaluation you operate, traded against building sync/targeting/analytics around it yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:openfeature"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "flagd implements the OpenFeature remote-evaluation model, serving flags to OpenFeature SDKs over its evaluation APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted, vendor-neutral flag evaluation alternative to LaunchDarkly SaaS when analytics/experimentation UI is not required."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "flagd README states flagd can be run as part of the Kubernetes Operator."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "flag_store_access", "outbound_network"]
  trust_notes: "flagd decides feature exposure for apps: restrict its APIs to trusted services, protect flag-store credentials, and audit flag changes like production config deploys."
evidence:
  - id: "ev-001"
    claim: "The open-feature/flagd repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/open-feature/flagd/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official flagd documentation covers deployment modes, flag definitions, targeting, sync providers (file/database/FlagHub-class), and SDK integration."
    source_url: "https://flagd.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official open-feature/flagd releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/open-feature/flagd/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official open-feature/flagd release flagd/v0.19.0 confirms version 0.19.0 exists as a published GitHub release."
    source_url: "https://github.com/open-feature/flagd/releases/tag/flagd/v0.19.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.19.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official flagd README states flagd can also be run as part of the Kubernetes Operator and can run as a container."
    source_url: "https://raw.githubusercontent.com/open-feature/flagd/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable flagd release number is not pinned here; check open-feature/flagd releases before pinning daemon images."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "Helm chart", "binary releases"]
  primary_workflows: ["serve OpenFeature flags to SDKs", "file/database-backed flag stores", "targeting-rule evaluation", "provider synchronisation"]
  config_files: ["flagd configuration (env/flags)", "flag definition JSON"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# flagd

## Overview
flagd is the Apache-2.0 OpenFeature flag-evaluation daemon: applications using OpenFeature SDKs evaluate flags locally
or remotely against flagd, which serves flag definitions from files, databases, or synchronised providers and applies
targeting rules. It provides the vendor-neutral evaluation runtime; control planes, experimentation analytics, and
sync sources sit around it.

## When to use
- You adopted OpenFeature and want a vendor-neutral, self-hosted flag evaluator (file, database, or synced providers) instead of a SaaS flag control plane.

## When to avoid
- You need a hosted experimentation/analytics platform (exposure analytics, A/B statistics, targeting UI) rather than evaluation infrastructure.

## Installation and setup
Run flagd with a flag file (or your store/provider config per docs), then evaluate from an OpenFeature SDK:

```bash
docker run -p 8013:8013 -p 8015:8015 ghcr.io/open-feature/flagd:latest
curl -s http://localhost:8013/ready || curl -s http://localhost:8015/healthz
```

## Configuration and usage
Declare flags with targeting rules in JSON; SDKs fetch/evaluate them with a user context:

```json
{
  "$schema": "https://flagd.dev/schema/v1/flags",
  "flags": {
    "new-checkout": {
      "state": "ENABLED",
      "variants": {"on": true, "off": false},
      "defaultVariant": "off",
      "targeting": {"if": [{"in": ["beta-users", {"var": "groups"}]}, "on", null]}
    }
  }
}
```

## Limitations and trade-offs
- Evaluation only: flag editing UI, approvals, exposure analytics, and experimentation statistics come from surrounding tooling/providers.
- Operating flagd (HA, auth, sync lag, schema migrations) is your platform team's job versus a SaaS control plane.

## Security and trust
- Flag changes are production behaviour changes: version flag definitions in Git/protected stores and audit evaluations that matter.
- Restrict flagd's gRPC/HTTP APIs to application networks; targeting contexts can leak user attributes if logged carelessly.

## Version notes
- flagd follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The open-feature/flagd repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official flagd documentation covers deployment modes, flag definitions, targeting, sync providers (file/database/FlagHub-class), and SDK integration. | flagd.dev | 2026-12-11 |

**Unknowns:** Latest stable flagd release number is not pinned here; check open-feature/flagd releases before pinning daemon images.
