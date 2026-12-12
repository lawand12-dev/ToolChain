---
schema_version: "2.0.0"
id: "tech:angularjs"
record_revision: 1
kind: "library"
name: "AngularJS"
aliases: ["Angular.js"]
summary: "Legacy JavaScript MVW framework that extended HTML with data binding, directives, scopes, and dependency injection for single-page applications before support ended."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend", "components", "routing"]
maintainer: {name: "Google LLC", type: "company", url: "https://angularjs.org"}
external_ids: {npm_package: "angular", purl: "pkg:npm/angular", github_repo: "angular/angular.js"}
links: {official_site: "https://angularjs.org", documentation: "https://docs.angularjs.org", repository: "https://github.com/angular/angular.js", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; support ended in January 2022 and the repository is archived."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Support ended January 2022; repository archived. Angular is the supported successor but not a drop-in replacement."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.8.3"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2013-11-23"}]
fit:
  use_when:
    - {statement: "You maintain or migrate an existing AngularJS 1.x application that cannot be rewritten immediately.", evidence_ids: ["ev-002"]}
    - {statement: "You must support a frozen legacy intranet or vendor product built on AngularJS directives and scopes.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new application; AngularJS receives no upstream security fixes.", evidence_ids: ["ev-002"]}
    - {statement: "You need TypeScript-first components, server rendering, or modern build tooling out of the box.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "AngularJS offers mature two-way binding and directives, traded against end-of-life support and rewrite cost to migrate.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "alternative_to", status: "conditional", conditions: "Angular is the actively supported successor framework, but it is a rewrite rather than a compatible upgrade from AngularJS 1.x.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "React provides a maintained component model for new browser UIs; AngularJS binds scopes and directives to DOM templates.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "AngularJS has no upstream security fixes: never render untrusted HTML with ng-bind-html, escape user data, and plan migration while running legacy apps."
evidence:
  - {id: "ev-001", claim: "AngularJS is distributed under the MIT License in the angular/angular.js repository on GitHub.", source_url: "https://github.com/angular/angular.js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official AngularJS documentation states support ended in January 2022 and describes version support status for the 1.x line.", source_url: "https://docs.angularjs.org/misc/version-support-status", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms angular latest stable version 1.8.3 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/angular","source_tier":"tier2_registry_advisory","version_scope":"1.8.3","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/angular", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official AngularJS releases."
  - "Extended long-term support vendor terms for AngularJS were not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "angular"
  install_command: "npm install angular"
  module_formats: ["script"]
  typescript_types: "none"
---

# AngularJS

## Overview
AngularJS is the legacy 1.x JavaScript MVW framework from Google. It extends HTML with directives, scopes, two-way data binding, dependency injection, routing via ngRoute/ngView patterns, and $http services for single-page applications.

Support officially ended in January 2022 and the GitHub repository is archived, so AngularJS is a maintenance-and-migration technology rather than a platform for new work.

## When to use
- Maintaining existing AngularJS applications during a planned migration.
- Frozen legacy internal tools where a rewrite is scheduled but not yet funded.

## When to avoid
- New single-page applications that expect security patches and maintained dependencies.
- Teams requiring TypeScript, SSR, or small tree-shaken bundles from a modern framework.

## Installation and setup
```bash
npm install angular
```

## Configuration and usage
Declare a small module and bind a scope value in markup:

```javascript
angular.module("app", []).controller("HelloCtrl", function ($scope) {
  $scope.title = "Legacy app";
});
// <div ng-controller="HelloCtrl">{{title}}</div>
```

## Limitations and trade-offs
- No upstream security fixes since end of support; dependencies around AngularJS also age quickly.
- Digest-cycle scaling and scope hierarchy constrain large applications.
- Migration to Angular, React, or Vue is a rewrite, not an in-place upgrade.

## Security and trust
- Treat AngularJS as unsupported code: audit every DOM sink and avoid ng-bind-html with untrusted input.
- Escape user-supplied values before interpolation into HTML contexts.
- Freeze and pin known-good versions, monitor advisories yourself, and schedule migration.

## Version notes
- AngularJS stayed on the 1.x line; support ended in January 2022 and the repository is archived.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | AngularJS is distributed under the MIT License in the angular/angular.js repository on GitHub. | https://github.com/angular/angular.js/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official AngularJS documentation states support ended in January 2022 and describes version support status for the 1.x line. | https://docs.angularjs.org/misc/version-support-status | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official AngularJS releases. Extended long-term support vendor terms for AngularJS were not verified in this revision.
