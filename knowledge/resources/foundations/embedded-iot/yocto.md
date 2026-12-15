---
schema_version: "2.0.0"
id: "tech:yocto"
record_revision: 2
kind: "developer_tool"
name: "Yocto Project"
aliases: ["Yocto"]
summary: "Framework for building custom embedded Linux distributions with BitBake recipes, layers, and reproducible system images."
primary_category: "foundations"
subcategory: "embedded-iot"
tags: [embedded, open-source, systems-programming, ci-cd]
maintainer: {"name": "Yocto Project (Linux Foundation)", "type": "foundation", "url": "https://www.yoctoproject.org/"}
links:
  official_site: "https://www.yoctoproject.org/"
  documentation: "https://docs.yoctoproject.org/"
  repository: "https://git.yoctoproject.org/poky"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source build framework and reference metadata.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux]
languages: ["Python", "Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Supports LTS codename releases; the Poky reference distribution anchors the ecosystem."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build a custom embedded Linux distribution with tailored kernel, packages, and images for a product line."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a quick single-board image or an RTOS for a tiny MCU; Buildroot or Zephyr reaches there faster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Product-grade customisable Linux builds and reproducibility versus a steep BitBake/layer learning curve."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cmake", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "OE recipes commonly build CMake-based components into Yocto images.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:zephyr", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Zephyr targets constrained RTOS firmware; Yocto builds full custom Linux distributions.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:buildroot", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Yocto and Buildroot both build custom embedded Linux systems; Yocto uses layers and recipes while Buildroot uses a single build configuration.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Recipes fetch source and execute shell during builds; audit layers, pin revisions, and mirror only trusted sources."}
evidence:
  - {"id": "ev-001", "claim": "Yocto Project documentation presents the Poky reference distribution and its metadata under the MIT License.", "source_url": "https://git.yoctoproject.org/poky", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Yocto documentation describes the Yocto Project as an open source collaboration framework for creating custom Linux-based systems for embedded products.", "source_url": "https://docs.yoctoproject.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official Yocto Project reference manual documents BitBake, recipes, layers, and image creation for custom embedded Linux systems.", "source_url": "https://docs.yoctoproject.org/ref-manual/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
unknowns:
  - "The exact latest stable Yocto LTS codename and minor was not recorded; check docs.yoctoproject.org releases before pinning."
  - "Layer compatibility for your board support package was not recorded."
spec:
  interface: "cli"
  install_methods: ["git_clone_poky", "container_build"]
  primary_workflows: ["custom_image_build", "layer_development", "sdk_generation"]
  config_files: ["local.conf", "bblayers.conf", "recipes (.bb)"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: null
---

# Yocto Project

## Overview
The Yocto Project is a framework for building custom embedded Linux distributions: BitBake recipes package the kernel, bootloader, libraries, and applications into layers, `local.conf` and `bblayers.conf` compose them, and the output is a reproducible root filesystem image (plus SDKs) for your hardware. Poky is the reference distribution. It is the heavyweight option behind countless commercial embedded products, with a correspondingly steep learning curve.

## When to use
- You build a custom embedded Linux distribution with tailored kernel, packages, and images for a product line.
- Product-line embedded Linux distributions needing custom kernels, layers, reproducible images, and long-term support.

## When to avoid
- You need a quick single-board image or an RTOS for a tiny MCU; Buildroot or Zephyr reaches there faster.
- Quick prototypes, single-image needs, or MCU RTOS firmware where Buildroot/Zephyr is proportionate.

## Installation and setup
Clone Poky at the Scarthgap LTS branch and initialise a build directory:
```bash
git clone -b scarthgap git://git.yoctoproject.org/poky
cd poky
source oe-init-build-env build
```

## Configuration and usage
A minimal recipe adding a compiled program to the image (`hello_1.0.bb`):
```bitbake
SUMMARY = "Hello Yocto example"
LICENSE = "MIT"

SRC_URI = "file://hello.c"

do_compile() {
    ${CC} ${WORKDIR}/hello.c -o ${B}/hello
}

do_install() {
    install -D -m 0755 ${B}/hello ${D}${bindir}/hello
}
```

## Limitations and trade-offs
- BitBake, layers, and metadata take weeks of ramp-up before first productive image.
- Builds are large and slow; shared-state caches and builders are effectively required.
- Product-grade customisable Linux builds and reproducibility versus a steep BitBake/layer learning curve.

## Security and trust
- Recipes fetch upstream source and run shell as your user; audit layers and enable source mirrors you trust.
- Pin layer revisions and enable the security manual checks for production images.

## Version notes
- Yocto ships codename releases with LTS lines (for example Scarthgap 5.0); exact latest LTS minor was not recorded.
- Upgrading codename releases requires layer compatibility work; budget for it per LTS cycle.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Yocto Project documentation presents the Poky reference distribution and its metadata under the MIT License. | git.yoctoproject.org/poky | 2026-12-11 |
| `ev-002` | Official Yocto documentation describes the Yocto Project as an open source collaboration framework for creating custom Linux-based systems for embedded products. | docs.yoctoproject.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Yocto LTS codename and minor was not recorded; check docs.yoctoproject.org releases before pinning. Layer compatibility for your board support package was not recorded.
