---
schema_version: "2.0.0"
id: "resource:the-odin-project"
record_revision: 2
kind: "engineering_resource"
name: "The Odin Project"
aliases: ["The Odin Project", "odin project"]
summary: "Free open-source curriculum teaching full-stack web development through project-based lessons on JavaScript and Ruby on Rails paths."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "frontend", "fullstack", "javascript", "open-source"]
maintainer:
  name: "The Odin Project contributors"
  type: "community"
  url: "https://github.com/TheOdinProject"
external_ids:
  github_repo: "TheOdinProject/theodinproject"
links:
  official_site: "https://www.theodinproject.com/"
  documentation: "https://www.theodinproject.com/paths"
  repository: "https://github.com/TheOdinProject/theodinproject"
  changelog: "https://github.com/TheOdinProject/theodinproject/releases"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Free open-source curriculum website/repository; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "Ruby", "HTML", "CSS"]
software_status:
  state: "active"
  note: "Project-based full-stack curriculum (Foundations plus JavaScript and Ruby paths) maintained as an open-source community project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You learn full-stack web development through sequenced lessons and build-along projects at no cost.", evidence_ids: ["ev-002"]}
    - {statement: "You want a complete path from Foundations into JavaScript/Node or Ruby on Rails rather than isolated tutorials.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your target stack is neither the JavaScript nor Ruby paths (for example mobile/native); the curriculum is web-focused.", evidence_ids: ["ev-002"]}
    - {statement: "You need instructor-led pacing/feedback; Odin is self-paced community curriculum with external community support.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Complete project-based path for free, traded against self-discipline and variable depth outside the chosen path.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:nodejs", relation: "works_with", conditions: "The Odin Project JavaScript path includes Node.js among its full-stack topics/projects.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:freecodecamp", relation: "alternative_to", conditions: "Both are free structured web-development curricula; Odin is project/path based while freeCodeCamp is exercise/certification based.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ruby", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "The Odin Project offers a Ruby learning path for full-stack web development.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Curriculum site and linked community resources are for learning; never use real credentials/secrets in lesson projects or deploy practice apps with production keys."
evidence:
  - {id: "ev-001", claim: "The official TheOdinProject/theodinproject repository publishes The Odin Project website code.", source_url: "https://github.com/TheOdinProject/theodinproject", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Odin Project paths page lists its learning paths (Foundations, JavaScript, Ruby) for full-stack web development.", source_url: "https://www.theodinproject.com/paths", source_tier: "tier1_official_primary", version_scope: "current curriculum", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TheOdinProject/theodinproject license.txt is the MIT License text for the website/code repository.", source_url: "https://raw.githubusercontent.com/TheOdinProject/theodinproject/main/license.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo is MIT licensed and describes an open-source curriculum provided to learn web development for free, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/TheOdinProject/theodinproject", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact licence expression for site/curriculum content was not pinned for this record on 2026-12-11; confirm in the repository before redistributing lessons."
  - "Exact current path/lesson catalogue changes over time and was not pinned for this record; check the paths page for current tracks."
spec:
  resource_subtype: "learning_reference"
  format: "Interactive web curriculum (lessons, projects, learning paths) with open-source website code"
  intended_audience: "Self-taught web developers, career changers, students, study-group organisers"
  standard_body: "The Odin Project contributors"
  spec_version: null
  last_major_update: null
---

# The Odin Project
## Overview
The Odin Project is a free, open-source curriculum for full-stack web development. Learners follow learning paths — Foundations, then JavaScript or Ruby tracks — through lessons that mix reading, external references, and mandatory build-along projects (HTML/CSS, JavaScript, Node/Rails backends, databases, and testing topics). The website code lives in the public TheOdinProject/theodinproject repository.

## When to use
- You learn full-stack web development through sequenced lessons and build-along projects at no cost.
- You want a complete path from Foundations into JavaScript/Node or Ruby on Rails rather than isolated tutorials.

## When to avoid
- Your target stack is neither the JavaScript nor Ruby paths (for example mobile/native); the curriculum is web-focused.
- You need instructor-led pacing/feedback; Odin is self-paced community curriculum with external community support.

## Installation and setup
Nothing to install to learn; use the hosted curriculum. To work on the platform code itself, clone the repository:

```bash
git clone https://github.com/TheOdinProject/theodinproject.git
cd theodinproject
ls
```

## Configuration and usage
Choose a path on the paths page, complete lessons in order, and actually finish the projects (local tooling setup is spelled out per lesson, including Git and a code editor):

```bash
# no local command needed to start: open https://www.theodinproject.com/paths
# follow each lesson's setup section for local tools/projects
```

Publish finished projects in your own portfolio repositories; completed lessons alone are weak evidence of skill to employers.

## Limitations and trade-offs
- Self-paced means motivation-sensitive: projects balloon for learners who skim lessons without building.
- Path choice commits you to a JS or Ruby ecosystem; concepts transfer, but the second stack must be learned separately.
- Curriculum updates over time; cite the path/version you completed in applications.

## Security and trust
- Never deploy practice projects with real API keys, database credentials, or production secrets.
- Vet external tutorials linked from lessons the same way you would any third-party code before running setup scripts.

## Version notes
- No numbered latest_stable release is recorded; the hosted paths pages are the living curriculum reference.
- Licence expression was not pinned in this record; verify repository terms before redistributing lesson content.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Odin Project website repository | github.com | 2026-12-11 |
| `ev-002` | Official Odin Project learning paths page | theodinproject.com | 2026-12-11 |

**Unknowns:** Exact licence expression for site/curriculum content was not pinned for this record on 2026-12-11; confirm in the repository before redistributing lessons. Exact current path/lesson catalogue changes over time and was not pinned for this record; check the paths page for current tracks.
