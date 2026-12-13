---
schema_version: "2.0.0"
id: "tech:buf"
record_revision: 1
kind: "developer_tool"
name: "Buf"
aliases: []
summary: "CLI for Protobuf development providing linting, breaking-change detection, code generation, and a remote schema registry for gRPC and Connect APIs."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["go", "cli-first", "rpc", "api-first", "open-source", "compiler"]
maintainer: {name: "Buf", type: "company", url: "https://buf.build"}
external_ids: {github_repo: "bufbuild/buf"}
links: {official_site: "https://buf.build", documentation: "https://buf.build/docs", repository: "https://github.com/bufbuild/buf", changelog: null, pricing: "https://buf.build/pricing", security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source CLI; Buf Schema Registry cloud features are paid, with current pricing not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Community
      price_usd_month: 0
      summary: '$0 (Free card): Buf Schema Registry starter — 1 private repository (up to 100 types per FAQ), unlimited public repos, Community Slack support'
    - name: Teams
      price_usd_month: 0.5
      summary: '$0.50/type/month: everything in Community plus unlimited private repositories, email support within 48 business hours; 30-day trial (types = messages/enums/RPCs in private repos)'
    - name: Pro
      price_usd_month: 5
      summary: '$5/type/month* with $3,000/month minimum spend: everything in Teams plus private BSR instance, unlimited organizations, custom plugins, SAML/OIDC SSO, SCIM, audit logging'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom/contact sales: everything in Pro plus full data isolation/dedicated resources, self-hosted/on-prem options, dedicated Slack/Customer Engineer, custom terms/retention'
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Buf CLI is Apache-2.0 open source; the hosted Buf Schema Registry is a separate paid service."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.76.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-10-18"
    - major: '1'
      status: current
      released_at: "2022-02-17"
fit:
  use_when:
    - {statement: "Your team develops Protobuf APIs and wants lint, breaking-change, and generation checks in CI.", evidence_ids: ["ev-002"]}
    - {statement: "You want Buf modules and remote plugins instead of hand-maintained protoc invocations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You do not use Protobuf; Buf only helps Protobuf-based APIs.", evidence_ids: ["ev-002"]}
    - {statement: "You need a hosted schema registry budget approved before adopting BSR features.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Buf makes Protobuf development fast and checked, traded against migrating configs and, optionally, BSR hosting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:grpc", relation: "works_with", status: "conditional", conditions: "Buf commonly lints and generates code for gRPC Protobuf services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:connect-rpc", relation: "works_with", status: "conditional", conditions: "Buf generates code for Connect RPC services alongside gRPC targets.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:go", relation: "requires", status: "verified", conditions: "The Buf CLI is a Go binary installed via Go tooling or package managers.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Buf runs locally for lint and generation: review remote plugin executables before running them, and treat registry tokens as CI secrets."
evidence:
  - {id: "ev-001", claim: "The bufbuild/buf repository distributes the Buf CLI under the Apache-2.0 License.", source_url: "https://github.com/bufbuild/buf", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Buf documentation covers buf.yaml modules, lint rules, breaking-change checks, and code generation.", source_url: "https://buf.build/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms bufbuild/buf latest stable version 1.76.0 (accessed 2026-12-12).","source_url":"https://github.com/bufbuild/buf/releases/tag/v1.76.0","source_tier":"tier2_registry_advisory","version_scope":"1.76.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:buf: versions.tracked_majors (source: https://github.com/bufbuild/buf/releases).'
    source_url: https://github.com/bufbuild/buf/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:buf: pricing.tiers (source: https://buf.build/pricing).'
    source_url: https://buf.build/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Buf version was not verified in this revision; check official Buf releases."
  - "Exact Buf Schema Registry pricing and plan limits were not verified in this revision; check buf.build pricing."
spec:
  interface: "cli"
  install_methods: ["go install github.com/bufbuild/buf/cmd/buf@latest", "brew install buf", "Download binaries from GitHub releases"]
  primary_workflows: ["Lint Protobuf modules with buf lint", "Detect breaking changes with buf breaking", "Generate code with buf generate"]
  config_files: ["buf.yaml", "buf.gen.yaml", "buf.work.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---
# Buf
## Overview
Buf is a CLI for Protobuf development.
It lints schemas and detects breaking changes against baselines.
`buf generate` runs local and remote code-generation plugins.
Buf modules package Protobuf files for registry workflows.
The CLI is Apache-2.0; the schema registry is hosted.
## When to use
- Your team develops Protobuf APIs and wants lint, breaking-change, and generation checks in CI.
- You want Buf modules and remote plugins instead of hand-maintained protoc invocations.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You do not use Protobuf; Buf only helps Protobuf-based APIs.
- You need a hosted schema registry budget approved before adopting BSR features.
## Installation and setup
Install the Buf CLI with Go or a package manager:
```bash
go install github.com/bufbuild/buf/cmd/buf@latest
buf --version
```
## Configuration and usage
A minimal module configuration in `buf.yaml`:
```yaml
version: v2
modules:
  - path: proto
lint:
  use:
    - DEFAULT
breaking:
  use:
    - FILE
```
Run `buf lint`, `buf breaking --against '.git#branch=main'`, and `buf generate`.
## Limitations and trade-offs
- Remote plugins execute code; pin and review them in CI.
- Migrating protoc builds to Buf modules takes upfront work.
- Hosted registry features require a paid plan.
- Breaking-change baselines need branch discipline.
## Security and trust
- Buf runs locally for lint and generation: review remote plugin executables before running them, and treat registry tokens as CI secrets.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin the Buf CLI version in CI and pre-commit hooks.
- Regenerate code whenever buf.gen.yaml plugins change.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The bufbuild/buf repository distributes the Buf CLI under the Apache-2.0 License. | https://github.com/bufbuild/buf | 2026-12-11 |
| `ev-002` | Official Buf documentation covers buf.yaml modules, lint rules, breaking-change checks, and code generation. | https://buf.build/docs | 2026-12-11 |
**Unknowns:** Exact latest stable Buf version was not verified in this revision; check official Buf releases. Exact Buf Schema Registry pricing and plan limits were not verified in this revision; check buf.build pricing.
