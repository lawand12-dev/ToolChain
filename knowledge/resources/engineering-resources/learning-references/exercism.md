---
schema_version: "2.0.0"
id: "resource:exercism"
record_revision: 2
kind: "engineering_resource"
name: "Exercism"
aliases: ["Exercism platform"]
summary: "Free, not-for-profit programming practice platform with 85 language tracks, over 9,000 coding exercises, automated analysis, and optional human mentoring."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "documentation", "cli-first"]
maintainer:
  name: "Exercism"
  type: "foundation"
  url: "https://exercism.org/"
external_ids: {}
links:
  official_site: "https://exercism.org/"
  documentation: "https://exercism.org/docs"
  repository: null
  changelog: null
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-002"]
pricing:
  model: "free"
  summary: "Official site describes Exercism as 100% free, forever, as an independent not-for-profit organisation; any Teams edition terms are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "cross-platform"]
software_status:
  state: "active"
  note: "Community-funded not-for-profit platform; tracks, exercises, and mentoring availability evolve continuously."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You want to build fluency in a programming language by solving many small exercises with automated analysis and optional human mentoring.", evidence_ids: ["ev-001"]}
    - {statement: "You prefer working locally via the CLI (or the in-browser editor) and submitting solutions for feedback.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need an accredited credential or degree; Exercism develops skill and showcases solutions but does not credential study.", evidence_ids: ["ev-001"]}
    - {statement: "You want a single sequenced CS curriculum; Exercism is per-language practice tracks, so a curriculum roadmap fits that need better.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Active practice with feedback across 85 languages for free, traded against self-pacing and no accredited outcome.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:ossu", relation: "alternative_to", conditions: "OSSU sequences external free courses into a CS curriculum roadmap; Exercism provides its own exercises, automated analysis, and mentoring per language track.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "mixed"
  permissions_required: ["outbound_network"]
  trust_notes: "Solutions are submitted to Exercism's service and community mentors; do not submit secrets or private/proprietary code as exercises or solutions."
evidence:
  - {id: "ev-001", claim: "The official Exercism site presents 85 language tracks and over 9,235 exercises, CLI-first local/ browser-editor practice, automated analysis, human mentoring, and 100% free access.", source_url: "https://exercism.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Exercism's official Licenses page states Exercism uses various licenses (MIT, AGPL 3.0, CC-BY-NC-SA 4.0) for different repositories and content.", source_url: "https://exercism.org/docs/using/licenses", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The Tracks page lists language tracks with per-track exercise and concept counts, paradigms, and typing (e.g. Cairo: 86 exercises, 25 concepts).", source_url: "https://exercism.org/tracks", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The documentation home presents Exercism docs for using Exercism (getting started) and for building or contributing to tracks, plus track-specific docs.", source_url: "https://exercism.org/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "No single SPDX licence covers the platform (MIT/AGPL/CC-BY-NC-SA by repository/content per the official licenses page), so SPDX is null; check the specific repository/track terms before reuse."
  - "Exercism spans many repositories, so no single canonical repository is linked; track/exercise counts and mentoring availability change over time."
spec:
  resource_subtype: "learning_reference"
  format: "Hosted programming practice platform (85 language tracks, 9,000+ exercises, Exercism CLI and in-browser editor, automated analysis, human mentoring)"
  intended_audience: "Learner programmers, engineers building language fluency, self-taught developers seeking mentored practice"
  standard_body: "Exercism contributors/mentors"
  spec_version: null
  last_major_update: null
---

# Exercism
## Overview
Exercism is a free, not-for-profit practice platform for getting fluent in a programming language. It offers language tracks (the official site lists 85 languages and over 9,235 exercises), coding exercises solved locally through the CLI-first workflow or the in-browser editor, automated analysis of submissions, and optional feedback from human mentors. It is run by an independent, community-funded not-for-profit organisation and describes itself as 100% free, forever.

## When to use
- You want to build fluency in a programming language by solving many small exercises with automated analysis and optional human mentoring.
- You prefer working locally via the CLI (or the in-browser editor) and submitting solutions for feedback.

## When to avoid
- You need an accredited credential or degree; Exercism develops skill and showcases solutions but does not credential study.
- You want a single sequenced CS curriculum; Exercism is per-language practice tracks, so a curriculum roadmap fits that need better.

## Installation and setup
No installation is required to start in the browser editor; to work locally, install the Exercism CLI per the official docs and configure your API token from the site:

```bash
# install the Exercism CLI from https://exercism.org/docs/using/solving-exercises/working-locally
exercism --help
```

Keep your API token private: it identifies your account when submitting from the terminal.

## Configuration and usage
Typical loop: pick a track, download an exercise, solve and test locally (or in the browser editor), submit, then iterate on automated analysis/mentor feedback:

```text
per-exercise workflow: track -> exercise -> local solve/test (CLI) or browser editor -> submit -> automated/mentor feedback -> next exercise
```

Choose tracks for fluency (idioms/conventions), not just syntax: mentor feedback is where much of the value sits.

## Limitations and trade-offs
- Active practice with feedback across 85 languages for free, traded against self-pacing and no accredited outcome.
- Mentor availability and turnaround vary by track/language, so feedback is best-effort community capacity.
- Exercises are small and self-contained; they build fluency but do not replace larger project or team experience.

## Security and trust
- Solutions are submitted to Exercism's service and community mentors; do not submit secrets or private/proprietary code as exercises or solutions.
- Run downloaded exercise tests/starter code locally only after a quick review, as with any cloned code.
- Licence terms differ by repository/content (MIT, AGPL-3.0, CC-BY-NC-SA-4.0 per the official licenses page); check terms before reusing material.

## Version notes
- No numbered latest_stable is recorded; tracks and exercises roll continuously on the hosted platform.
- Free access is per the official site; any separate Teams/edition terms were not pinned in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site: 85 tracks, 9,235+ exercises, CLI/editor, mentoring, free | exercism.org | 2026-12-11 |
| `ev-002` | Official licenses page: MIT/AGPL/CC-BY-NC-SA by repository and content | exercism.org | 2026-12-11 |

**Unknowns:** No single SPDX licence covers the platform (MIT/AGPL/CC-BY-NC-SA by repository/content per the official licenses page), so SPDX is null; check the specific repository/track terms before reuse. Exercism spans many repositories, so no single canonical repository is linked; track/exercise counts and mentoring availability change over time.
