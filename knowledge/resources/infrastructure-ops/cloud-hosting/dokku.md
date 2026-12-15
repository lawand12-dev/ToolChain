---
schema_version: "2.0.0"
id: "tech:dokku"
record_revision: 2
kind: "developer_tool"
name: "Dokku"
aliases: []
summary: "Minimal extensible PaaS built on Docker and SSH that deploys Git-push workflows with plugins for databases, proxies, and certificates on a single server."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "self-hosted", "containers", "cli-first", "git"]
maintainer:
  name: "Dokku community"
  type: "community"
  url: "https://dokku.com"
external_ids:
  github_repo: "dokku/dokku"
links:
  official_site: "https://dokku.com"
  documentation: "https://dokku.com/docs/"
  repository: "https://github.com/dokku/dokku"
  changelog: "https://github.com/dokku/dokku/releases"
  pricing: null
  security_advisories: "https://github.com/dokku/dokku/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; server and domain costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Bash", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Designed for a single host (or a small fleet of Dokku servers); it is not a distributed orchestrator."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.38.34"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-04-29"
fit:
  use_when:
    - statement: "You want the smallest possible self-hosted PaaS: git push to deploy on one VPS, with plugins for Postgres, Redis, and Let's Encrypt."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need multi-host scheduling, rolling cluster deploys, or a graphical operations dashboard rather than SSH and CLI."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny operational footprint and transparent shell-based design, traded against single-host limits and manual fleet care."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Dokku builds application images with Buildpacks or Dockerfiles and runs them via Docker on the host."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fly-io"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted, single-server PaaS alternative to managed Fly.io; you operate the VPS, Dokku operates deployments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Dokku deployments are triggered by git push to a Dokku app repository."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ssh_server_access", "docker_access", "outbound_network"]
  trust_notes: "The dokku SSH user can deploy arbitrary code as root-equivalent services: restrict SSH keys, vet official and community plugins, and patch the host like production."
evidence:
  - id: "ev-001"
    claim: "The dokku/dokku repository publishes Dokku under the MIT license on GitHub."
    source_url: "https://github.com/dokku/dokku"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Dokku documentation covers installation, Git deployment, plugins, domains/proxying, scaling, and configuration."
    source_url: "https://dokku.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official dokku/dokku release v0.38.34 confirms latest stable version 0.38.34."
    source_url: "https://github.com/dokku/dokku/releases/tag/v0.38.34"
    source_tier: "tier1_official_primary"
    version_scope: "0.38.34"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official dokku/dokku releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/dokku/dokku/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Dokku Git Deployment documentation describes git-based deployment via git push building applications through the build pipeline."
    source_url: "https://dokku.com/docs/deployment/methods/git/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Dokku release number is not pinned in this entry; check dokku/dokku releases before pinning an install."
spec:
  interface: "cli"
  install_methods: ["bootstrap installer script", "package installation per docs"]
  primary_workflows: ["git push deployment", "plugin installation", "app scaling", "TLS via plugin"]
  config_files: ["Dockerfile", "Procfile", "app.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Dokku

## Overview
Dokku is a minimal, MIT-licensed PaaS you install on a single server: `git push dokku main` builds your app with Buildpacks or a Dockerfile, runs it in Docker containers behind a proxy, and exposes it by domain. A plugin system adds databases, Redis, cron, and Let's Encrypt without a control plane or dashboard to operate.

## When to use
- You want the smallest possible self-hosted PaaS: git push to deploy on one VPS, with plugins for Postgres, Redis, and Let's Encrypt.

## When to avoid
- You need multi-host scheduling, rolling cluster deploys, or a graphical operations dashboard rather than SSH and CLI.

## Installation and setup
Use the pinned bootstrap script for the Dokku release you intend to run, then add your SSH public key:

```bash
sudo bash bootstrap.sh  # downloaded from dokku.com for your pinned release
sudo dokku apps:list
sudo dokku plugin:install https://github.com/dokku/dokku-postgres.git postgres
ssh-keygen -t ed25519
sudo dokku ssh-keys:add admin ~/.ssh/id_ed25519.pub
```

## Configuration and usage
Deploy by adding the Dokku remote and pushing; app behaviour is tuned with `dokku config` and plugin commands:

```bash
dokku apps:create api
git remote add dokku dokku@your-server:api
git push dokku main
dokku config:set api NODE_ENV=production
dokku ps:scale api web=2
```

## Limitations and trade-offs
- One server is one failure domain: host backups, TLS, and OS patching are entirely your responsibility.
- Plugin quality varies; community plugins execute with serious privileges on the host.

## Security and trust
- Only authorised SSH keys belong in `dokku` access; a push key is a deploy credential for production code.
- Keep secrets in `dokku config`, not in the repository, and review plugin install scripts before running them.

## Version notes
- Dokku follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases and pin the bootstrap version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dokku/dokku repository publishes Dokku under the MIT license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Dokku documentation covers installation, Git deployment, plugins, domains/proxying, scaling, and configuration. | dokku.com | 2026-12-11 |

**Unknowns:** Latest stable Dokku release number is not pinned in this entry; check dokku/dokku releases before pinning an install.
