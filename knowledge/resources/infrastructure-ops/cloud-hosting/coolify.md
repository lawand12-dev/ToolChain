---
schema_version: "2.0.0"
id: "tech:coolify"
record_revision: 2
kind: "developer_tool"
name: "Coolify"
aliases: []
summary: "Self-hosted PaaS deploying applications, databases, and services to your servers via Docker Compose, Buildpacks, or Dockerfiles with a web dashboard and Git webhooks."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "containers", "ci-cd", "git"]
maintainer:
  name: "Coolify contributors"
  type: "community"
  url: "https://coolify.io"
external_ids:
  github_repo: "coollabsio/coolify"
links:
  official_site: "https://coolify.io"
  documentation: "https://coolify.io/docs"
  repository: "https://github.com/coollabsio/coolify"
  changelog: "https://github.com/coollabsio/coolify/releases"
  pricing: "https://coolify.io/pricing"
  security_advisories: "https://github.com/coollabsio/coolify/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed and free to self-host; Coolify Cloud hosting is a separate commercial offering."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "browser", "cloud"]
languages: ["PHP", "Docker"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted Coolify is the product recorded here; managed Coolify Cloud has separate pricing and operations."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.7.10"
  lts: null
  tracked_majors:
    - major: '4'
      status: current
      released_at: "2026-04-27"
fit:
  use_when:
    - statement: "You have your own VPS or servers and want Heroku-style Git deployments, databases, preview apps, and env management from one dashboard."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-region orchestration, fine-grained IAM, or compliance controls beyond what a single Coolify instance provides."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full PaaS convenience on hardware you own, traded against operating and patching the Coolify server itself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Coolify builds and runs applications as Docker containers and Compose services on connected servers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fly-io"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted PaaS alternative to Fly.io: you supply the servers, Coolify supplies the deployment platform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Coolify deploys PostgreSQL databases as container resources on connected servers."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ssh_server_access", "docker_access", "outbound_network"]
  trust_notes: "Coolify holds SSH keys and deployment secrets for every server: protect the admin account with MFA, scope server access, and back up its database."
evidence:
  - id: "ev-001"
    claim: "The coollabsio/coolify repository publishes Coolify under the MIT license on GitHub."
    source_url: "https://github.com/coollabsio/coolify"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Coolify documentation covers installation, applications, databases, services, Traefik routing, webhooks, and server management."
    source_url: "https://coolify.io/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official coollabsio/coolify release v4.7.10 confirms latest stable version 4.7.10."
    source_url: "https://github.com/coollabsio/coolify/releases/tag/v4.7.10"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.10"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official coollabsio/coolify releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/coollabsio/coolify/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Coolify documentation describes deploying PostgreSQL as a standalone container database resource on a Coolify server."
    source_url: "https://coolify.io/docs/databases/postgresql"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Coolify release number is not pinned in this entry; check coollabsio/coolify releases before pinning an upgrade."
spec:
  interface: "browser"
  install_methods: ["Docker Compose installer script", "managed Coolify Cloud"]
  primary_workflows: ["app deployment from Git", "database provisioning", "environment seeding", "preview deployments"]
  config_files: ["docker-compose.yml (generated)"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Coolify

## Overview
Coolify is an open-source, self-hosted PaaS that turns your own servers into an application platform: connect a Git repository or Compose file, and Coolify builds containers, routes traffic through Traefik, provisions databases, manages environment variables, and runs preview deployments from a web dashboard. It is the main alternative when you want Fly.io/Render ergonomics without per-app platform fees.

## When to use
- You have your own VPS or servers and want Heroku-style Git deployments, databases, preview apps, and env management from one dashboard.

## When to avoid
- You need multi-region orchestration, fine-grained IAM, or compliance controls beyond what a single Coolify instance provides.

## Installation and setup
Run the official installer on a fresh Linux server, then open the dashboard and create the first admin account immediately:

```bash
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash
docker compose -f /data/coolify/docker-compose.yml ps
```

## Configuration and usage
Most configuration is Compose plus Coolify environment variables. Applications and databases can also be deployed from a service Compose file:

```yaml
services:
  app:
    build: .
    environment:
      - NODE_ENV=production
    depends_on: [db]
  db:
    image: postgres:16
```

## Limitations and trade-offs
- You own upgrades, backups, TLS, and disk-full incidents for the Coolify server and everything it deploys.
- Scaling beyond one deployment target means manually connecting and balancing additional servers.

## Security and trust
- Restrict Coolify admin access, enable MFA, and give webhook/SSH credentials the smallest server scope possible.
- Back up Coolify's own data volume; losing it can orphan every deployed service and secret it manages.

## Version notes
- Coolify follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before upgrading a production instance.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The coollabsio/coolify repository publishes Coolify under the MIT license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Coolify documentation covers installation, applications, databases, services, Traefik routing, webhooks, and server management. | coolify.io | 2026-12-11 |

**Unknowns:** Latest stable Coolify release number is not pinned in this entry; check coollabsio/coolify releases before pinning an upgrade.
