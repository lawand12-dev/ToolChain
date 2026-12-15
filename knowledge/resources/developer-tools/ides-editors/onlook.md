---
schema_version: "2.0.0"
id: "tech:onlook"
record_revision: 3
kind: "developer_tool"
name: "Onlook"
aliases: ["Onlook"]
summary: "Free local-first desktop visual editor for building and editing real React/Next.js code on a live canvas, with AI assistance from Claude and Codex."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source", "editor", "react", "frontend", "components", "y-combinator"]
maintainer:
  name: "On Off, Inc. (Onlook)"
  type: "company"
  url: "https://onlook.com"
external_ids:
  github_repo: "onlook-dev/onlook"
links:
  official_site: "https://onlook.com"
  documentation: https://docs.onlook.com/start/welcome
  repository: "https://github.com/onlook-dev/onlook"
  changelog: "https://github.com/onlook-dev/onlook/releases"
  pricing: "https://onlook.com/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Free desktop download for Mac/Windows/Linux; team features are sold as custom-priced For Teams plans, not pinned in this entry."
  status: "unknown"
  evidence_ids: ["ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free to download; no billing basis or usage limits stated.
    - name: For Teams
      price_usd_month: null
      summary: Custom pricing tailored to your team's needs; contact us or book a demo. No billing basis or limits stated.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Desktop app releases roll from the OSS repo; hosted/team features are separate from the free local editor."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-07-20"
    - major: '2'
      status: current
      released_at: "2026-11-19"
fit:
  use_when:
    - statement: "Designers and developers should edit the real React/Next.js product on canvas instead of maintaining mockups that drift from shipped code."
      evidence_ids: ["ev-001"]
    - statement: "You want visual editing of components, tokens, styles, and pages in an existing codebase with Claude/Codex assistance and code you own."
      evidence_ids: ["ev-001", "ev-003"]
  avoid_when:
    - statement: "You need a general-purpose code IDE rather than a visual-first editor for web/code-driven interfaces."
      evidence_ids: ["ev-001"]
    - statement: "Your stack is not web/React-oriented or you cannot run the desktop app on a supported OS."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Designing directly in real code removes handoff drift, traded against a desktop-app workflow and custom-priced team features."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:claude-code"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Onlook is a visual editor for React and Next.js code with AI assistance from Claude and Codex."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:codex"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Onlook runs ChatGPT through the Codex app-server, downloading Codex on setup, on your Mac under your own subscription."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Onlook v1 browser editor targeted Next.js and Tailwind projects; the current desktop app runs your existing codebase and dev command."
    status: "conditional"
    evidence_ids: ["ev-009"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_project_filesystem", "local_dev_server", "outbound_https (collaboration/AI, when used)"]
  trust_notes: "Onlook edits your real codebase locally: review generated code diffs like any editor/agent output and confirm what leaves the machine for AI or team sync."
evidence:
  - id: "ev-001"
    claim: "Official Onlook site describes a free, local-first desktop editor where designers craft experiences in real code on a working canvas, with Claude and Codex support."
    source_url: "https://onlook.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists a free download and custom-priced For Teams features; no numeric tier prices are pinned in this entry."
    source_url: "https://onlook.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Onlook in Winter 2025 (W25) as an open-source visual editor for code merging design, development, and AI, with 26,000+ GitHub stars."
    source_url: "https://www.ycombinator.com/companies/onlook"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "The onlook-dev/onlook GitHub LICENSE is Apache License 2.0, and GitHub releases latest resolves to tag v2.0.2."
    source_url: "https://raw.githubusercontent.com/onlook-dev/onlook/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.2"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official Onlook documentation welcome page describes Onlook as a free, open-source editor for designers and visual engineers who shape their product in real code, with Claude or ChatGPT design in chat."
    source_url: "https://docs.onlook.com/start/welcome"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official onlook-dev/onlook releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/onlook-dev/onlook/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:onlook: pricing.tiers (source: https://www.onlook.com/pricing).'
    source_url: https://www.onlook.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-008"
    claim: "Official Onlook architecture documentation states ChatGPT runs through Codex app-server, Onlook downloads Codex when you set it up, and both agents run on your Mac under your own subscription."
    source_url: "https://docs.onlook.com/developers/architecture.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Onlook architecture documentation states the earlier browser-based v1 editor was the visual editor for Next.js and Tailwind projects."
    source_url: "https://docs.onlook.com/developers/architecture.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Official documentation URL, current desktop version support matrix, and For Teams prices were not pinned here; check onlook.com/pricing and GitHub releases."
spec:
  interface: "gui"
  install_methods: ["desktop_installer", "source_build (GitHub)"]
  primary_workflows: ["visual_interface_editing", "prototyping", "component_and_style_editing", "ai_assisted_design"]
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# Onlook

## Overview
Onlook is a desktop visual editor for code: you open a real React/Next.js (and similar web) project and design directly on the running product canvas, so edits land in actual components, styles, and pages instead of a mockup. It is positioned as a free, local-first editor for visual engineers, with Claude and Codex assistance (bring your own AI subscription).

## When to use
- Designers need to craft, preview, and iterate interfaces in the real codebase with your design system, tokens, and components.
- You want to spin up variations or pages on canvas, then hand off, branch, publish to GitHub, or host the resulting code.
- AI-assisted visual editing is wanted alongside normal code editing in your preferred editor.

## When to avoid
- You mainly need a conventional IDE for backend, systems, or non-visual code.
- Your project is not code-driven/web-oriented, so designing on a live canvas offers no advantage over a mockup tool.

## Installation and setup
Download the desktop app for Mac, Windows, or Linux from onlook.com/install (or build from the GitHub repo), then open an existing project:

```bash
# Download installer: https://onlook.com/install
# Source: https://github.com/onlook-dev/onlook (Apache-2.0)
```

## Configuration and usage
Open your project, let Onlook run it, and edit elements visually on the canvas; use AI chat/Claude/Codex for changes, right-click through to code in your editor, and export/share a branch, artifact, or hosted link when done. The code you produce remains yours to export locally or publish.

## Limitations and trade-offs
- Visual-first editing is strongest for web interfaces; it is not a general-purpose replacement for a full IDE.
- Team features (templates, branching/version control, theming/branding, SSO, audit logs) are custom-priced For Teams offerings, so collaboration costs are not pinned here.

## Security and trust
- Onlook runs locally on your project files; review every visual/AI-generated change as a normal code diff before committing.
- Confirm exactly what collaboration or AI features send off-device before opening private repositories.
- The editor core is Apache-2.0 on GitHub; self-hosting/team deployments are directed to the repository or the vendor.

## Version notes
- `latest_stable: 2.0.2` is the latest GitHub release of `onlook-dev/onlook` observed 2026-12-12; desktop builds track the rolling release train.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Free local-first visual editor in real code; Claude/Codex | onlook.com | 2026-12-12 |
| `ev-002` | Free download; For Teams custom pricing, prices not pinned | onlook.com/pricing | 2026-12-12 |
| `ev-003` | YC Winter 2025 open-source visual editor page | ycombinator.com/companies/onlook | 2026-12-12 |
| `ev-004` | Apache-2.0 LICENSE; latest release v2.0.2 | GitHub onlook-dev/onlook | 2026-12-12 |

**Unknowns:** Documentation URL, OS/version support matrix, and team prices were not pinned here; check GitHub releases and the official pricing page.
