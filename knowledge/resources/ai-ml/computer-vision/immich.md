---
schema_version: "2.0.0"
id: "tech:immich"
record_revision: 2
kind: "developer_tool"
name: "Immich"
aliases: []
summary: "AGPL-3.0-only self-hosted photo/video backup server with mobile apps and a web gallery for your own media library."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "self-hosted", "local-first", "mobile"]
maintainer:
  name: "Immich Contributors"
  type: "community"
  url: "https://immich.app"
external_ids:
  github_repo: "immich-app/immich"
links:
  official_site: "https://immich.app"
  documentation: "https://immich.app/docs"
  repository: "https://github.com/immich-app/immich"
  changelog: "https://github.com/immich-app/immich/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "AGPL-3.0-only open-source server free to self-host; your storage and backup media are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "ios", "android", "browser"]
languages: ["TypeScript", "Dart"]
software_status:
  state: "active"
  replaced_by: null
  note: "Self-hosted media server (Docker Compose) with mobile backup apps; back up the library and database deliberately."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.4.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2023-01-27"
    - major: '2'
      status: unknown
      released_at: "2025-10-01"
    - major: '3'
      status: current
      released_at: "2026-07-02"
fit:
  use_when:
    - {"statement": "You want self-hosted Google-Photos-style backup and gallery for family phones under your own storage.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need an open-source media server on your NAS/home server with mobile upload apps.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a managed cloud photo service with vendor support; Immich is self-operated software.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot operate Docker services, storage, and database backups yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Private self-hosted media library trades against operating storage, upgrades, and your own backups.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:postgresql", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Immich stores its metadata in PostgreSQL as part of the Compose stack.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Immich is deployed with Docker Compose containers on the host.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Immich can be deployed on Kubernetes using the official Helm chart."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "filesystem_read_write", "postgresql"]
  trust_notes: "Keep the web UI behind your own auth/VPN, and treat the photo library plus database as crown-jewel backup targets."
evidence:
  - {"id": "ev-001", "claim": "The immich-app/immich repository is AGPL-3.0 licensed and presents Immich as a self-hosted photo backup server.", "source_url": "https://github.com/immich-app/immich", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Immich documentation covers installing the self-hosted server with Docker Compose and mobile apps.", "source_url": "https://immich.app/docs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official immich-app/immich release v3.4.2 confirms latest stable version 3.4.2.", source_url: "https://github.com/immich-app/immich/releases/tag/v3.4.2", source_tier: "tier1_official_primary", version_scope: "3.4.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official immich-app/immich releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/immich-app/immich/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Immich documentation states Immich can be deployed on Kubernetes using the official Helm chart."
    source_url: "https://docs.immich.app/install/kubernetes/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Release cadence is fast; pin a version, read upgrade notes (including database migrations), and test restores."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "daemon"
  install_methods: ["docker_compose"]
  primary_workflows: ["photo-video-backup", "self-hosted-gallery", "mobile-upload"]
  config_files: ["docker-compose.yml", ".env"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Immich

## Overview
Immich is a self-hosted photo and video backup server: a Docker Compose stack (server, machine-learning service, PostgreSQL) stores your library on your own storage, mobile apps back up device media, and a web UI provides gallery search and sharing. It is the open-source alternative to cloud photo services for people willing to operate storage themselves.

## When to use
- You want self-hosted Google-Photos-style backup and gallery for family phones under your own storage.
- You need an open-source media server on your NAS/home server with mobile upload apps.

## When to avoid
- You need a managed cloud photo service with vendor support; Immich is self-operated software.
- You cannot operate Docker services, storage, and database backups yourself.

## Installation and setup
Deploy the pinned Docker Compose stack from the official compose file:
```bash
docker compose pull
docker compose up -d
```

## Configuration and usage
Confirm the stack is up, then finish first-user setup in the web UI:
```bash
docker compose ps
```

## Limitations and trade-offs
- You own upgrades, storage growth, and backups — a broken database or disk is your incident.
- Fast release cadence with migrations; jump versions only via the documented upgrade path.

## Security and trust
- Expose the UI only over VPN/Tailscale or an authenticated reverse proxy, never bare to the internet.
- Back up both the upload library and the PostgreSQL database, and test restores.

## Version notes
- Releases are versioned on GitHub; pin the Immich version and follow its upgrade/migration notes per release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Immich repository | https://github.com/immich-app/immich | 2026-12-11 |
| `ev-002` | Immich documentation | https://immich.app/docs | 2026-12-11 |

**Unknowns:** Release cadence is fast; pin a version, read upgrade notes (including database migrations), and test restores. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
