---
schema_version: "2.0.0"
id: "tech:balena"
record_revision: 1
kind: "developer_tool"
name: "balena"
aliases: []
summary: "Platform for deploying and managing fleets of edge devices running containerised applications with over-the-air updates."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: ["embedded", "containers", "managed-saas", "cross-platform"]
maintainer: {"name": "balena", "type": "company", "url": "https://www.balena.io/"}
external_ids: {"github_repo": "balena-os/balenaos"}
links:
  official_site: "https://www.balena.io/"
  documentation: "https://docs.balena.io/"
  repository: "https://github.com/balena-os/balenaos"
  changelog: null
  pricing: "https://www.balena.io/pricing/"
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "freemium", "summary": "balenaCloud offers free tiers and paid fleet plans; exact current pricing was not recorded.", "status": "unknown", "evidence_ids": ["ev-002"], "tiers": [{name: "Free", price_usd_month: 0, summary: "$0/month; up to 10 devices, unlimited team members, community forum support."}, {name: "Prototype", price_usd_month: 159, summary: "Billed monthly; 30 devices included, $3 per extra device/month, 1 user, private support."}, {name: "Pilot", price_usd_month: 329, summary: "Billed monthly; 60 devices included, $2 per extra device/month, 3 users, private support; volume-discount credits available."}, {name: "Production", price_usd_month: 1439, summary: "Billed monthly; 110 devices included, $2 per extra device/month, 5 users, premium and private support; volume-discount credits available."}, {name: "Enterprise", price_usd_month: null, summary: "Custom pricing; includes everything in Production plus dedicated account management, onboarding and training, quarterly product reviews, and 1-hour support-ticket response."}]}
platforms: ["linux", "cloud", "cross-platform"]
languages: ["JavaScript", "Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "balenaCloud and balenaOS continue to release for managed edge fleets."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You deploy containerised applications to fleets of edge devices (kiosks, gateways, sensors) and need OTA updates per device."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You run a handful of servers or full Kubernetes clusters; balena's device fleet model is the wrong shape there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fleet OTA container delivery to the edge versus hosted-cloud dependence and device-image constraints."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "balena applications are Docker containers built on and managed above balenaEngine.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:kubernetes", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes orchestrates server clusters; balena orchestrates fleets of edge devices running containers.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "mixed", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "balena CLI tokens deploy code to every device in a fleet; scope application access and review release images before pushing."}
evidence:
  - {"id": "ev-001", "claim": "balena's platform spans open-source components, balenaCloud, and device images with differing terms, so no single SPDX identifier was recorded.", "source_url": "https://www.balena.io/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "balena documentation describes managing fleets of connected edge devices, pushing container releases, and over-the-air updates.", "source_url": "https://docs.balena.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:balena: pricing.tiers (source: https://www.balena.io/pricing).'
    source_url: https://www.balena.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No single SPDX identifier was recorded: balenaEngine, balenaOS, and balenaCloud carry different terms."
  - "Exact current balenaCloud pricing tiers were not recorded."
spec:
  interface: "browser"
  install_methods: ["device_image", "cli"]
  primary_workflows: ["fleet_management", "container_deployment", "ota_updates"]
  config_files: ["docker-compose.yml"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# balena

## Overview
balena is a platform for running containerised applications on fleets of edge and embedded devices: balenaOS is a host OS optimised for Yocto-built device images, containers run the application, and balenaCloud (or self-hosted balena) pushes releases over the air and reports device state. It targets kiosks, industrial gateways, digital signage, and sensor fleets where touching each device is not an option.

## When to use
- You deploy containerised applications to fleets of edge devices (kiosks, gateways, sensors) and need OTA updates per device.
- Edge device fleets that need container deployment, remote observability, and OTA updates at scale.

## When to avoid
- You run a handful of servers or full Kubernetes clusters; balena's device fleet model is the wrong shape there.
- Single servers, desktop apps, or data-centre clusters where plain Docker or Kubernetes is simpler.

## Installation and setup
Install the balena CLI and log in, then check your fleets:
```bash
npm install -g balena-cli
balena login
balena fleet list
```

## Configuration and usage
Deploy an application service with `docker-compose.yml`:
```yaml
version: "2"
services:
  main:
    build: .
    labels:
      io.balena.features.sysfs: "1"
    restart: always
```

## Limitations and trade-offs
- Applications must fit the container-on-device model and supported device types from balenaOS images.
- Hosted balenaCloud is a dependency for fleet features unless you self-host the full platform.
- Fleet OTA container delivery to the edge versus hosted-cloud dependence and device-image constraints.

## Security and trust
- A balena release push reaches every device in the fleet; gate releases like production deployments.
- Store balena API tokens in CI secrets with minimum scope and rotate them on staff changes.

## Version notes
- balenaOS and balenaCloud release continuously; exact latest versions were not recorded.
- Pin device supervisor and OS versions per fleet so OTA rollouts stay reversible.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | balena's platform spans open-source components, balenaCloud, and device images with differing terms, so no single SPDX identifier was recorded. | www.balena.io/ | 2026-12-11 |
| `ev-002` | balena documentation describes managing fleets of connected edge devices, pushing container releases, and over-the-air updates. | docs.balena.io/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: balenaEngine, balenaOS, and balenaCloud carry different terms. Exact current balenaCloud pricing tiers were not recorded.
