---
schema_version: "2.0.0"
id: "tech:moodle"
record_revision: 2
kind: "framework"
name: "Moodle"
aliases: ["Moodle LMS"]
summary: "Open-source learning management system for delivering courses, quizzes, assignments, and tracked learner activity through a PHP web platform."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "fullstack"]
maintainer: {name: "Moodle HQ", type: "company", url: "https://moodle.org"}
external_ids: {github_repo: "moodle/moodle"}
links: {official_site: "https://moodle.org", documentation: "https://docs.moodle.org/", repository: "https://github.com/moodle/moodle", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-3.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-or-later open-source platform; MoodleCloud hosting is a separate paid service."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Moodle plugin and theme compatibility varies by Moodle major; pin PHP and database versions to the release you run."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.3.2"
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": "2026-12-04"}]
fit:
  use_when:
    - {statement: "You deliver courses with enrolment, quizzes, assignments, and grade tracking on a self-hosted LMS.", evidence_ids: ["ev-002"]}
    - {statement: "Your institution needs Moodle course, activity, and web-service tooling in PHP.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You publish marketing pages or blog content; a CMS such as WordPress fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot operate PHP upgrades, plugins, and database hosting.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Moodle gives a complete self-hosted learning platform, traded against operating PHP, plugins, and upgrades yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Moodle is a PHP web application requiring a PHP web server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postgresql", relation: "works_with", status: "conditional", conditions: "Moodle commonly runs on PostgreSQL or MySQL-family databases for course data.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress publishes general content; Moodle is purpose-built for courses and learner tracking.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access"]
  trust_notes: "Moodle holds learner records: protect admin access, patch PHP and plugins, back up the database and data directory, and keep secrets in server config."
evidence:
  - {id: "ev-001", claim: "Moodle is distributed under GPL-3.0-or-later terms as an open-source learning platform.", source_url: "https://moodle.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Moodle documentation covers installing Moodle, building courses, activities, and administering the platform.", source_url: "https://docs.moodle.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.3.2 confirmed via Highest stable vX.Y.Z tag (v5.3.2) in official moodle/moodle repo; v5.3.0-beta/rc tags excluded. moodle.org/downloads is bot-challenged for curl. (accessed 2026-12-12).", "source_url": "https://github.com/moodle/moodle/tree/v5.3.2", "source_tier": "tier1_official_primary", "version_scope": "5.3.2", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Moodle version was not pinned in this revision; check moodle.org downloads."
  - "Exact PHP and database requirements per Moodle major were not pinned in this revision."
spec:
  domain: "learning_management_system"
  primary_languages: ["PHP", "JavaScript"]
  rendering_or_execution_model: "Server-rendered PHP learning platform with course pages, activities, and web services"
  install_command: "Download a Moodle release from moodle.org and deploy it on a PHP web server (see body)"
  routing_model: "course_activity"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["courses", "quizzes", "assignments", "gradebook", "web_services", "plugins"]
  starter_cli: null
---
# Moodle

## Overview
Moodle is an open-source learning management system.
Courses organise lessons, quizzes, and assignments.
Learner activity and grades are tracked centrally.
Plugins and themes extend the platform.
Web services expose course data to integrations.
Institutions typically self-host Moodle on PHP infrastructure.

For evaluation, compare Moodle against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["linux", "macos", "windows", "cloud"], with languages ["PHP", "JavaScript"].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- Schools and training providers delivering online courses.
- Courses needing enrolment, quizzes, and gradebooks.
- Self-hosted LMS requirements with data control.
- Integrations consuming Moodle web services.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: "GPL-3.0-or-later" (see the licence evidence in the frontmatter).
- Platform fit: ["linux", "macos", "windows", "cloud"] environments matching the languages listed above.

## When to avoid
- Marketing sites and blogs without learning workflows.
- Teams unwilling to operate PHP and database upgrades.
- Fully managed SaaS preferences with no hosting duties.
- Lightweight content sites where a CMS suffices.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
Download a Moodle release from moodle.org,
place it on a PHP web server, and follow the
installer for your pinned major:

```bash
# Download the pinned Moodle release from moodle.org,
# unpack it into your web root, then run the web installer.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Server configuration supplies database and data settings:

```php
<?php  // config.php (server-side, not committed with secrets)
$CFG->dbtype = "pgsql";
$CFG->dataroot = "/var/moodledata";
$CFG->wwwroot = "https://learn.example.org";
```
Create the data directory outside the web root.
Complete the web installer and remove install access.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- You operate PHP, database, plugin, and major upgrades.
- Plugin compatibility varies across Moodle majors.
- Course-scale performance needs database tuning.
- Learner data raises privacy and backup duties.

- Exact latest stable Moodle version was not pinned in this revision; check moodle.org downloads.
- Exact PHP and database requirements per Moodle major were not pinned in this revision.

## Security and trust
- Moodle stores learner records and credentials centrally.
- Restrict admin roles and patch plugins promptly.
- Back up both the database and the data directory.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- Moodle majors pin supported PHP and database versions.
- Test plugins and themes before major upgrades.
- Exact latest versions are not pinned where unverified; see Unknowns.
- Schedule upgrades with course-calendar downtime in mind.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Moodle is GPL-3.0-or-later open-source LMS software. | https://moodle.org/ | 2026-12-11 |
| `ev-002` | Moodle docs cover courses, activities, and administration. | https://docs.moodle.org/ | 2026-12-11 |

**Unknowns:** Exact latest stable Moodle version was not pinned in this revision; check moodle.org downloads.
Exact PHP and database requirements per Moodle major were not pinned in this revision.
