---
schema_version: "2.0.0"
id: "tech:sst"
record_revision: 2
kind: "developer_tool"
name: "SST"
aliases: ["Serverless Stack"]
summary: "TypeScript framework for defining and deploying full-stack serverless applications on AWS from a single sst.config.ts, with components for APIs, functions, queues, and live development."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "serverless", "typescript", "cli-first"]
maintainer:
  name: "SST (Anomaly Labs)"
  type: "company"
  url: "https://sst.dev"
external_ids:
  github_repo: "sst/sst"
links:
  official_site: "https://sst.dev/"
  documentation: "https://sst.dev/docs/"
  repository: "https://github.com/sst/sst"
  changelog: "https://github.com/sst/sst/releases"
  pricing: null
  security_advisories: "https://github.com/sst/sst/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source framework (LICENSE verified on the dev branch); AWS resources it deploys are billed by AWS."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "SST v3 (Ion) is the current major line and is a rewrite from the CDK/Pulumi-based v2; migrate deliberately rather than upgrading in place blindly."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.17.2"
  lts: null
  tracked_majors:
    - major: '3'
      status: unknown
      released_at: "2025-02-10"
    - major: '4'
      status: current
      released_at: "2026-02-24"
fit:
  use_when:
    - statement: "You build TypeScript serverless apps on AWS and want high-level components (API, Function, Queue, Bucket) plus a live Lambda dev loop."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your infrastructure is multi-cloud or non-serverless, or you require fine-grained control over raw provider resources throughout."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fastest path from TypeScript code to deployed AWS serverless components, traded against a young v3 engine and SST-specific abstractions."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:aws"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "SST components deploy AWS resources (Lambda, API Gateway, S3, queues) into a target account/region and stage."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-cdk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Higher-level serverless-app framework alternative to raw AWS CDK for TypeScript-first AWS deployments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SST applications are defined in TypeScript in sst.config.ts."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_credentials", "stage_deploy_role", "outbound_network"]
  trust_notes: "sst deploy/dev holds AWS credentials and live-dev tunnels code locally: use scoped stage roles, review planned resources, and never point dev stages at production data by default."
evidence:
  - id: "ev-001"
    claim: "The sst/sst repository LICENSE on the dev branch is the MIT License text (Copyright 2024 SST)."
    source_url: "https://github.com/sst/sst/blob/dev/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "dev"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official SST documentation covers sst.config.ts, components such as Function and Api, stages, deploy, and the live development loop."
    source_url: "https://sst.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official anomalyco/sst release v4.17.2 (repository renamed from sst/sst) corresponds to recorded latest stable version 4.17.2."
    source_url: "https://github.com/anomalyco/sst/releases/tag/v4.17.2"
    source_tier: "tier1_official_primary"
    version_scope: "4.17.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official anomalyco/sst releases page (repository renamed from sst/sst) publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/anomalyco/sst/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SST documentation states the entire app is defined in a single sst.config.ts file and describes defining infrastructure using TypeScript."
    source_url: "https://sst.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable SST release number is not pinned here; check sst/sst releases and pin the package version in project lockfiles."
spec:
  interface: "cli"
  install_methods: ["npm/npx sst package", "global CLI install"]
  primary_workflows: ["define components in sst.config.ts", "sst deploy per stage", "sst dev live Lambda development", "sst remove for teardown"]
  config_files: ["sst.config.ts"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# SST

## Overview
SST is an MIT-licensed TypeScript framework for full-stack serverless apps on AWS: you declare high-level components (`sst.aws.Function`, `sst.aws.Api`, queues, buckets, databases) in a single `sst.config.ts`, organized by stage, and SST provisions them with its own engine. Its headline workflow is `sst dev`, a live loop that runs Lambda code locally against real AWS resources. Version 3 (Ion) is a rewrite of the earlier CDK-based v2.

## When to use
- You build TypeScript serverless apps on AWS and want high-level components (API, Function, Queue, Bucket) plus a live Lambda dev loop.

## When to avoid
- Your infrastructure is multi-cloud or non-serverless, or you require fine-grained control over raw provider resources throughout.

## Installation and setup
Add SST to a TypeScript project, configure AWS credentials for the target account, and scaffold the config:

```bash
npm install -D sst
npx sst init
npx sst deploy
```

## Configuration and usage
One `sst.config.ts` declares the app, stage defaults, and components; stage values flow from the CLI:

```ts
export default $config({
  app(input) {
    return { name: "my-app", stage: input.stage, region: "us-east-1" };
  },
  async run() {
    new sst.aws.Function("Api", { handler: "src/api.handler" });
  },
});
```

## Limitations and trade-offs
- The v3 engine is younger than Terraform/CDK: escape hatches to raw provider resources exist but component coverage varies.
- `sst dev` convenience creates a local-dev-to-production tunnel that must be kept stage-scoped and audited.

## Security and trust
- Deploy with least-privilege, stage-scoped AWS roles (prefer CI OIDC); SST components generate broad managed policies by default.
- Treat live-dev sessions as production-adjacent: they execute your code against real resources with real credentials.

## Version notes
- SST follows semver on the v3 line; the exact latest stable release is not pinned — check GitHub releases and pin `sst` in the project lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The sst/sst repository LICENSE on the dev branch is the MIT License text (Copyright 2024 SST). | github.com | 2026-12-11 |
| `ev-002` | Official SST documentation covers sst.config.ts, components such as Function and Api, stages, deploy, and the live development loop. | sst.dev | 2026-12-11 |

**Unknowns:** Latest stable SST release number is not pinned here; check sst/sst releases and pin the package version in project lockfiles.
