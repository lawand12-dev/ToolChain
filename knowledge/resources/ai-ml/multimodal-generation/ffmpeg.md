---
schema_version: "2.0.0"
id: "tech:ffmpeg"
record_revision: 2
kind: "developer_tool"
name: "FFmpeg"
aliases: ["ffmpeg", "ffprobe"]
summary: "FFmpeg multimedia framework and CLI for decoding, transcoding, filtering, and streaming audio/video; placed in multimodal-generation by media theme."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["open-source", "cli-first", "terminal", "cross-platform", "local-first"]
maintainer:
  name: "FFmpeg project"
  type: "community"
  url: "https://ffmpeg.org"
external_ids:
  github_repo: "FFmpeg/FFmpeg"
links:
  official_site: "https://ffmpeg.org"
  documentation: "https://ffmpeg.org/documentation.html"
  repository: "https://github.com/FFmpeg/FFmpeg"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "LGPL-2.1-only"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free software: LGPL-2.1-or-later by default, becoming GPL-2.0-or-later when optional GPL parts are enabled."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Placed in ai-ml/multimodal-generation by media theme (the standard local audio/video tool of generative pipelines), not model inference."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: '9.1'
  lts: null
  tracked_majors: [{"major": "9", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need to transcode, trim, extract frames/audio, or normalise media files for a generative or ML pipeline.", evidence_ids: ["ev-002"]}
    - {statement: "You need ffprobe metadata (duration, streams, codecs) to validate generated or uploaded media.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need to generate video from text/images; use a generative video model such as Runway instead.", evidence_ids: ["ev-002"]}
    - {statement: "Your media work is pure still-image manipulation in code; OpenCV or ImageMagick fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal media Swiss knife with every codec/filter, traded against config-dependent licensing and a steep CLI surface.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:opencv", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "OpenCV video capture/decode commonly delegates to FFmpeg backends for container and codec support.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:imagemagick"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FFmpeg and ImageMagick both process media files in command-line pipelines."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:blender"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Blender renders video output through FFmpeg encoding."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_access"]
  trust_notes: "Treat media files as untrusted parser input (bound sizes/durations, patch distro ffmpeg), remember most distro builds enable GPL parts so licence obligations follow the build, and avoid shell-interpolating filenames."
evidence:
  - {id: "ev-001", claim: "FFmpeg is LGPL-2.1-or-later by default; optional GPL parts enabled at configure time change the licence to GPL-2.0-or-later.", source_url: "https://ffmpeg.org/legal.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official FFmpeg documentation covers ffmpeg/ffprobe tools, codecs, formats, filters, and transcoding workflows.", source_url: "https://ffmpeg.org/documentation.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official FFmpeg LICENSE.md in the FFmpeg/FFmpeg repository states LGPL-2.1-or-later terms for the default build.", source_url: "https://raw.githubusercontent.com/FFmpeg/FFmpeg/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official FFmpeg download page lists release 9.1 as current."
    source_url: "https://ffmpeg.org/download.html"
    source_tier: "tier1_official_primary"
    version_scope: "9.1"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Blender manual documents video output rendering, which uses FFmpeg for encoding."
    source_url: "https://docs.blender.org/manual/en/latest/render/output/index.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable FFmpeg release was not pinned for this record on 2026-12-11; check ffmpeg.org/download before citing one."
  - "No single SPDX identifier is claimed: the effective licence depends on configure flags (LGPL default versus GPL builds); check ffmpeg -version output."
  - "Placement note: filed under ai-ml/multimodal-generation by media theme; FFmpeg performs no model inference itself."
spec:
  interface: "cli"
  install_methods: ["apt/dnf/brew/winget package managers", "official static builds", "source build with configure flags"]
  primary_workflows: ["transcoding", "frame-and-audio-extraction", "media-probing", "filtering-and-trimming"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# FFmpeg

## Overview

FFmpeg is the universal multimedia framework: `ffmpeg` decodes, re-encodes, filters, trims, and streams audio/video across virtually every container and codec, while `ffprobe` reports stream metadata. In generative pipelines it is the local plumbing around models — extracting frames from a generated clip, transcode outputs to delivery formats, loudness-normalising audio, or probing uploads before inference. That media role, not inference, is why this record sits in multimodal-generation.

## When to use

- You need to transcode, trim, extract frames/audio, or normalise media files for a generative or ML pipeline.
- You need ffprobe metadata (duration, streams, codecs) to validate generated or uploaded media.

## When to avoid

- You need to generate video from text/images; use a generative video model such as Runway instead.
- Your media work is pure still-image manipulation in code; OpenCV or ImageMagick fits better.

## Installation and setup

```bash
ffmpeg -version | head -3
sudo apt install ffmpeg   # or: brew install ffmpeg
ffprobe -version | head -1
```

## Configuration and usage

```bash
ffprobe -v error -show_entries format=duration -show_streams input.mp4
ffmpeg -i input.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3
ffmpeg -i generated.mp4 -ss 00:00:02 -frames:v 1 poster.jpg
ffmpeg -i input.mov -c:v libx264 -crf 20 -preset medium -c:a aac output.mp4
ffmpeg -ss 10 -t 5 -i input.mp4 -c copy clip.mp4
```

## Limitations and trade-offs

- The CLI surface is enormous: pin exact command lines in scripts and test with `ffprobe` first.
- Licence follows the build: distro/static builds with `--enable-gpl`/nonfree codecs change redistribution terms.
- Hardware acceleration (NVENC/QSV/VAAPI) varies per host GPU and driver, making encodes host-dependent.

## Security and trust

- Parse untrusted media defensively: cap input sizes/durations and keep ffmpeg patched — decoders are a classic CVE surface.
- Pass filenames as argv (never shell-interpolated) to avoid command injection via crafted media names.
- Check `ffmpeg -version` configure line before redistributing binaries or bundling static builds.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published at ffmpeg.org (licence depends on build flags, see probe).
- Distro packages lag upstream and differ in enabled codecs/filters; verify features on the deployment host.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | FFmpeg licence: LGPL-2.1-or-later default, GPL when optional parts enabled | ffmpeg.org | 2026-12-11 |
| `ev-002` | Official FFmpeg documentation | ffmpeg.org | 2026-12-11 |

**Unknowns:** Exact latest stable FFmpeg release was not pinned for this record on 2026-12-11; check ffmpeg.org/download before citing one. No single SPDX identifier is claimed: the effective licence depends on configure flags (LGPL default versus GPL builds); check ffmpeg -version output. Placement note: filed under ai-ml/multimodal-generation by media theme; FFmpeg performs no model inference itself.
