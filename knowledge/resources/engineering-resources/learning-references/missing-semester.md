---
schema_version: "2.0.0"
id: "resource:missing-semester"
record_revision: 2
kind: "engineering_resource"
name: "MIT Missing Semester"
aliases: ["Missing Semester", "MIT Missing Semester of Your CS Education"]
summary: "MIT course teaching the practical developer tools omitted from CS curricula, including the shell, editors, version control, debugging, profiling, and related workflows."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "cli-first", "terminal", "git"]
maintainer:
  name: "MIT Missing Semester instructors"
  type: "community"
  url: "https://missing.csail.mit.edu/"
external_ids:
  github_repo: "missing-semester/missing-semester"
links:
  official_site: "https://missing.csail.mit.edu/"
  documentation: "https://github.com/missing-semester/missing-semester/blob/HEAD/README.md"
  repository: "https://github.com/missing-semester/missing-semester"
  changelog: null
license:
  spdx: CC-BY-NC-SA-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public MIT course site and materials repository; exact licence/access terms were not pinned for this record."
  status: "unknown"
platforms: ["linux", "macos", "windows", "browser"]
software_status:
  state: "active"
  note: "MIT course on essential developer tooling missing from standard computer-science curricula, with lectures and exercises."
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
    - {statement: "You are a CS student or self-taught developer whose coursework never taught shell, Git, editors, debugging, or profiling workflows.", evidence_ids: ["ev-001"]}
    - {statement: "You prefer hands-on exercises in real tools over reading about productivity practices in the abstract.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "You need computer-science theory (algorithms, systems, theory of computation); Missing Semester supplements rather than replaces a foundations course.", evidence_ids: ["ev-001"]}
    - {statement: "You need vendor/tool certification training; the course teaches transferable tool concepts, not exam preparation for one product.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Practical, exercise-driven tool fluency taught at MIT, traded against partly Unix-centric examples and supplementary rather than foundational scope.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:cs50", relation: "works_with", conditions: "Missing Semester covers practical tooling often missing alongside foundations courses such as CS50.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "Version control with Git is one of the Missing Semester lecture/exercise topics.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:bash", relation: "works_with", conditions: "Shell and command-line workflows are core Missing Semester topics taught with exercises.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Course exercises run shell and tooling commands locally; practise in a throwaway VM/container and never run exercise commands against production systems or data."
evidence:
  - {id: "ev-001", claim: "The official MIT Missing Semester site presents a course on practical tools and workflows missing from standard CS education, with lectures and exercises.", source_url: "https://missing.csail.mit.edu/", source_tier: "tier1_official_primary", version_scope: "current course", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official missing-semester/missing-semester repository publishes the Missing Semester course website/materials source.", source_url: "https://github.com/missing-semester/missing-semester", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official MIT Missing Semester site states source code/material is licensed under CC BY-NC-SA, per official site page. (accessed 2026-12-12).", "source_url": "https://missing.csail.mit.edu/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Missing Semester license page states all course content is licensed under CC BY-NC-SA 4.0."
    source_url: "https://github.com/missing-semester/missing-semester/blob/HEAD/license.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence/access terms for lectures, slides, and exercises were not pinned for this record on 2026-12-11; confirm on the course site before redistributing materials."
  - "Exact current lecture and exercise list changes over time and was not pinned for this record; check the course site syllabus."
spec:
  resource_subtype: "learning_reference"
  format: "University course (lecture pages and exercises) on command-line and developer tooling workflows"
  intended_audience: "CS students, self-taught developers, engineers filling practical tooling gaps"
  standard_body: "MIT Missing Semester instructors"
  spec_version: null
  last_major_update: null
---

# MIT Missing Semester
## Overview
MIT\u2019s Missing Semester is a course on the practical skills computer-science curricula often skip: working effectively in the shell, using editors and version control, debugging and profiling, scripting/automation, and related developer workflows. Lectures are paired with exercises, so the course is about becoming fluent in the tools real engineering uses daily rather than about CS theory.

## When to use
- You are a CS student or self-taught developer whose coursework never taught shell, Git, editors, debugging, or profiling workflows.
- You prefer hands-on exercises in real tools over reading about productivity practices in the abstract.

## When to avoid
- You need computer-science theory (algorithms, systems, theory of computation); Missing Semester supplements rather than replaces a foundations course.
- You need vendor/tool certification training; the course teaches transferable tool concepts, not exam preparation for one product.

## Installation and setup
Nothing to install to start reading lectures; use the hosted course site and follow its setup/exercise instructions in a local or course-provided environment:

```bash
# open https://missing.csail.mit.edu/ and follow the syllabus/setup for your edition
```

To browse or contribute to the site source, clone the repository:

```bash
git clone https://github.com/missing-semester/missing-semester.git
cd missing-semester
ls
```

## Configuration and usage
Work lecture-by-lecture, doing each exercise in a real terminal/tool before moving on; the value is muscle memory built by repetition:

```bash
# per-topic workflow: lecture page -> guided exercise in your shell/editor/Git -> repeat with your own projects
```

Adopt one tool practice at a time into daily work (shell navigation/search, Git workflow, editor commands) and keep a personal cheat-sheet of the commands you actually retain.

## Limitations and trade-offs
- Supplementary scope: excellent for tooling fluency, but it does not teach algorithms, data structures, or systems theory.
- Examples lean Unix-like environments; Windows learners still transfer most concepts but may need tool equivalents.
- Tool GUIs and defaults change over time; cite the edition/lecture versions you followed.

## Security and trust
- Practise destructive-sounding shell/Git exercises only in throwaway directories, VMs, or containers — never on production checkouts.
- Review any downloaded course scripts before running them and keep credentials out of exercise environments.
- Follow academic-integrity rules for submissions if seeking any course credit/certificate.

## Version notes
- No numbered latest_stable release is recorded; the hosted course site is the living reference for the current edition.
- Licence/access terms were not pinned in this record; verify them on the course site before redistributing materials.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official MIT Missing Semester course site | missing.csail.mit.edu | 2026-12-11 |
| `ev-002` | Official Missing Semester materials repository | github.com | 2026-12-11 |

**Unknowns:** Exact licence/access terms for lectures, slides, and exercises were not pinned for this record on 2026-12-11; confirm on the course site before redistributing materials. Exact current lecture and exercise list changes over time and was not pinned for this record; check the course site syllabus.
