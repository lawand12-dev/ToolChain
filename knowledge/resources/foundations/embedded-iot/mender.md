---
schema_version: "2.0.0"
id: "tech:mender"
record_revision: 2
kind: "developer_tool"
name: "Mender"
aliases: []
summary: "Open-source over-the-air update manager for embedded Linux and IoT devices with staged rollouts, rollback, and fleet reporting."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "managed-saas", "self-hosted", "ci-cd"]
maintainer: {"name": "Northern.tech", "type": "company", "url": "https://mender.io/"}
external_ids: {"github_repo": "mendersoftware/mender"}
links:
  official_site: "https://mender.io/"
  documentation: "https://docs.mender.io/"
  repository: "https://github.com/mendersoftware/mender"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "Open-source Mender client and server core are free; hosted and enterprise features are paid, exact tiers not recorded.", "status": "unknown", "evidence_ids": ["ev-002"], "tiers": [{name: "Free", price_usd_month: 0, summary: "Free and open source; core Mender over-the-air update features and Mender Hub community forum. No device limit or billing basis stated."}, {name: "Basic", price_usd_month: 34, summary: "$34/month for up to 50 devices; for small teams."}, {name: "Professional", price_usd_month: 291, summary: "$291/month for up to 250 devices; for small-to-medium businesses."}, {name: "Enterprise", price_usd_month: null, summary: "Custom pricing; for medium-to-large enterprises, tailored to requirements, device count, and SLA parameters."}]}
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mender continues releases for its open-source client and hosted platform."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "5.2.0", "lts": null, "tracked_majors": [{major: "5", status: "current", released_at: "2026-05-12"}]}
fit:
  use_when:
    - statement: "You ship embedded Linux devices that need signed OTA updates with staged rollout and automatic rollback on failure."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only update MCU firmware images with no Linux rootfs to manage; a bootloader-level updater may be simpler."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Atomic signed OTA updates with rollback versus integration effort across bootloader, rootfs, and server."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:yocto", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Yocto builds often produce the rootfs images and integration layers that Mender updates on devices.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:buildroot", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Buildroot-based embedded images can integrate the Mender client for A/B rootfs updates.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Mender server is installed and evaluated with Docker Compose per official docs."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {"execution_model": "mixed", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Update artifacts are signed and installed by a privileged client; protect signing keys and verify artifact provenance in CI."}
evidence:
  - {"id": "ev-001", "claim": "The mendersoftware/mender client repository LICENSE states the Mender client is distributed under the Apache License 2.0.", "source_url": "https://github.com/mendersoftware/mender", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Mender presents itself as an over-the-air update manager for embedded and IoT devices with staged deployments and rollback.", "source_url": "https://mender.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.2.0 confirmed via GitHub releases/latest redirects to tag 5.2.0 in official mendersoftware/mender repo. (accessed 2026-12-12).", "source_url": "https://github.com/mendersoftware/mender/releases/tag/5.2.0", "source_tier": "tier1_official_primary", "version_scope": "5.2.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official mendersoftware/mender releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/mendersoftware/mender/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:mender: pricing.tiers (source: https://mender.io/pricing/plans).'
    source_url: https://mender.io/pricing/plans
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Mender documentation provides a Docker Compose evaluation installation for the Mender server."
    source_url: "https://docs.mender.io/server-installation/evaluation-with-docker-compose"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Mender release was not recorded; check docs.mender.io before integrating a client."
  - "Which Mender features require hosted or enterprise plans was not recorded."
spec:
  interface: "browser"
  install_methods: ["package_manager", "binary_release"]
  primary_workflows: ["ota_update_deployment", "device_management", "rollback"]
  config_files: ["mender.conf"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Mender

## Overview
Mender is an over-the-air update manager for embedded Linux devices: a small client on the device downloads signed update artifacts, installs them into A/B partitions, verifies health, and rolls back automatically on failure, while the server (hosted or self-hosted) stages rollouts and reports fleet state. It integrates with Yocto and Buildroot image builds and is used for industrial gateways, medical and energy devices, and other fleets that cannot be serviced by hand.

## When to use
- You ship embedded Linux devices that need signed OTA updates with staged rollout and automatic rollback on failure.
- Embedded Linux products needing signed, staged OTA updates with automatic rollback across a device fleet.

## When to avoid
- You only update MCU firmware images with no Linux rootfs to manage; a bootloader-level updater may be simpler.
- One-off devices you can reflash physically, or MCU-only firmware with no Linux rootfs A/B scheme.

## Installation and setup
Install the Mender client package on the target (package name varies by distro):
```bash
sudo apt install -y mender-client
mender --version
```

## Configuration and usage
Point the client at your server in `/etc/mender/mender.conf`:
```json
{
  "Connectivity": {
    "ServerUrl": "https://hosted.mender.io",
    "TenantToken": "REPLACE_WITH_TOKEN"
  },
  "ArtifactInfo": { "compatibilities": "raspberrypi4" }
}
```

## Limitations and trade-offs
- A/B partition layout, bootloader integration, and artifact signing must be designed into the image from the start.
- Server features split between open-source self-hosted and paid hosted/enterprise tiers.
- Atomic signed OTA updates with rollback versus integration effort across bootloader, rootfs, and server.

## Security and trust
- Signing keys are fleet crown jewels; sign artifacts in CI with protected keys and never ship test keys.
- Clients verify signatures before installing; audit server TLS and token handling like any production service.

## Version notes
- Mender follows semantic releases for client and server; exact latest release was not recorded.
- Coordinate client, artifact format, and server versions during upgrades; rollback support depends on the pairing.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The mendersoftware/mender client repository LICENSE states the Mender client is distributed under the Apache License 2.0. | github.com/mendersoftware/mender | 2026-12-11 |
| `ev-002` | Mender presents itself as an over-the-air update manager for embedded and IoT devices with staged deployments and rollback. | mender.io/ | 2026-12-11 |

**Unknowns:** The exact latest stable Mender release was not recorded; check docs.mender.io before integrating a client. Which Mender features require hosted or enterprise plans was not recorded.
