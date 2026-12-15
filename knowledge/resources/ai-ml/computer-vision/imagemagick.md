---
schema_version: "2.0.0"
id: "tech:imagemagick"
record_revision: 2
kind: "developer_tool"
name: "ImageMagick"
aliases: ["magick", "convert", "identify"]
summary: "ImageMagick suite of command-line image tools (magick/convert/identify) for creating, converting, compositing, and inspecting raster and vector images."
primary_category: "ai-ml"
subcategory: "computer-vision"
tags: ["open-source", "cli-first", "terminal", "cross-platform", "local-first"]
maintainer:
  name: "ImageMagick Studio LLC"
  type: "company"
  url: "https://imagemagick.org"
external_ids:
  github_repo: "ImageMagick/ImageMagick"
links:
  official_site: "https://imagemagick.org"
  documentation: "https://imagemagick.org/script/command-line-tools.php"
  repository: "https://github.com/ImageMagick/ImageMagick"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free open-source software under the ImageMagick License (Apache-2.0 terms as published on imagemagick.org)."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "The default shell image tool (magick/convert/identify/montage); version 7 renamed convert to magick."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.1.2-38"
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need shell-driven image conversion, resizing, montage/thumbnail batches, or format fixes in scripts and CI.", evidence_ids: ["ev-002"]}
    - {statement: "You want quick image inspection (identify) or preprocessing before feeding assets to a vision model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need programmatic CV algorithms (features, calibration, tracking) in code; use OpenCV instead.", evidence_ids: ["ev-002"]}
    - {statement: "You process untrusted images at scale without sandboxing; ImageMagick delegates and policy limits need hardening.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "One ubiquitous CLI for nearly every image operation, traded against a sprawling option surface and coder-delegate risk.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:opencv", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Shell image conversion/inspection versus OpenCV programmatic image IO and classical CV algorithms.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:ffmpeg"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ImageMagick and FFmpeg both process image and video files in command-line media pipelines."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sharp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both convert and transform images; ImageMagick is a CLI toolkit while sharp is a Node.js library built on libvips."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "ImageMagick has a long history of parser/delegate vulnerabilities (ImageTragick class): apply a restrictive policy.xml, disable unused delegates/coders (GS, ffmpeg, URL), bound dimensions/memory, and sandbox untrusted image processing."
evidence:
  - {id: "ev-001", claim: "ImageMagick is published under the ImageMagick License on Apache-2.0 terms, per the official licence page and repository.", source_url: "https://imagemagick.org/license/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ImageMagick command-line tool documentation covers magick/convert/identify/montage operations and formats.", source_url: "https://imagemagick.org/script/command-line-tools.php", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ImageMagick/ImageMagick release 7.1.2-38 confirms latest stable version 7.1.2-38 published 2026-12-13.", source_url: "https://github.com/ImageMagick/ImageMagick/releases/tag/7.1.2-38", source_tier: "tier1_official_primary", version_scope: "7.1.2-38", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official sharp documentation describes sharp as a Node.js image processing library.", source_url: "https://sharp.pixelplumbing.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable ImageMagick release was not pinned for this record on 2026-12-11; check imagemagick.org downloads before citing one."
  - "Delegate availability (Ghostscript, heic, webp, avif) varies by build; verify with magick -list format on the target host."
spec:
  interface: "cli"
  install_methods: ["apt/dnf/brew/winget package managers", "official binary releases from imagemagick.org"]
  primary_workflows: ["format-conversion", "resize-and-thumbnail", "montage-and-compositing", "image-inspection"]
  config_files: ["policy.xml (security/resource policy)", "delegates.xml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ImageMagick

## Overview

ImageMagick is the standard command-line image suite: `magick` (v7's unified driver; `convert` in v6), `identify` for metadata/format inspection, `montage` for contact sheets, and `composite` for layering. It reads and writes 200+ raster/vector formats, handles resize/crop/rotate/colour operations as a pipeline of command-line operations, and fills the shell role that OpenCV fills inside programs.

## When to use

- You need shell-driven image conversion, resizing, montage/thumbnail batches, or format fixes in scripts and CI.
- You want quick image inspection (identify) or preprocessing before feeding assets to a vision model.

## When to avoid

- You need programmatic CV algorithms (features, calibration, tracking) in code; use OpenCV instead.
- You process untrusted images at scale without sandboxing; ImageMagick delegates and policy limits need hardening.

## Installation and setup

```bash
magick -version | head -1
sudo apt install imagemagick   # or: brew install imagemagick
identify -version | head -1
```

## Configuration and usage

```bash
identify -verbose photo.jpg | head -30
magick input.png -resize 800x600 -quality 85 thumb.jpg
magick *.jpg -append contact-sheet.jpg
magick logo.png -gravity southeast -geometry +10+10 -composite photo.jpg branded.jpg
magick -density 150 page.pdf page-%02d.png
```

## Limitations and trade-offs

- Operation order matters and the option surface is vast; script conversions explicitly and test on samples.
- Format/delegate support varies by build (PDF/PS need Ghostscript; HEIC/AVIF need extra libraries).
- Resource limits and security policy live in `policy.xml` — distro defaults differ and must be audited.

## Security and trust

- Harden `policy.xml`: disable unused coders/delegates, forbid URL/password features, cap width/height/memory.
- Never run ImageMagick on untrusted uploads outside a sandbox with CPU/memory/time bounds.
- Prefer the `magick` driver over legacy `convert` on v7 installs when standardising scripts.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published at imagemagick.org (ImageMagick License, Apache-2.0 terms).
- v7 replaced `convert` with `magick convert` semantics; distro packages may still ship v6 command names.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ImageMagick licence page (Apache-2.0 terms) | imagemagick.org | 2026-12-11 |
| `ev-002` | Official command-line tool documentation | imagemagick.org | 2026-12-11 |

**Unknowns:** Exact latest stable ImageMagick release was not pinned for this record on 2026-12-11; check imagemagick.org downloads before citing one. Delegate availability (Ghostscript, heic, webp, avif) varies by build; verify with magick -list format on the target host.
