---
schema_version: "2.0.0"
id: "tech:grunt"
record_revision: 2
kind: "runtime_toolchain"
name: "Grunt"
aliases: []
summary: "Configuration-based JavaScript task runner executing plugin tasks such as minification, linting, and copying from a Gruntfile."
primary_category: "foundations"
subcategory: "build-systems"
tags: [javascript, nodejs, cli-first, workflows]
maintainer: {"name": "Grunt contributors", "type": "community", "url": "https://gruntjs.com/"}
external_ids: {"github_repo": "gruntjs/grunt"}
links:
  official_site: "https://gruntjs.com/"
  documentation: "https://gruntjs.com/getting-started"
  repository: "https://github.com/gruntjs/grunt"
  changelog: "https://github.com/gruntjs/grunt/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source task runner.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: [linux, macos, windows, cross-platform]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Mature configuration-driven runner; new projects usually choose Gulp, npm scripts, or a bundler instead."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: semver, latest_stable: "1.6.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2020-03-17"}]}
fit:
  use_when:
    - statement: "You inherit or maintain a Gruntfile-based build with many configured plugin tasks, or need declarative task config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start new tooling where streaming pipelines, bundlers, or plain npm scripts are simpler and maintained."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Declarative configured tasks versus verbose configuration and an ageing plugin ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Grunt runs on Node.js and loads its tasks and plugins from a Gruntfile.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:make", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GNU Make and Grunt are both task runners; Grunt configures plugin tasks, Make executes Makefile graphs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grunt and its plugins are installed via npm; grunt-cli is installed globally with npm."
    status: "verified"
    evidence_ids: ["ev-005"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "The gruntjs/grunt repository states Grunt is distributed under the MIT License.", "source_url": "https://github.com/gruntjs/grunt", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Grunt official documentation describes Grunt as the JavaScript task runner driven by a Gruntfile with plugin tasks.", "source_url": "https://gruntjs.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official gruntjs/grunt release v1.6.1 publishes version 1.6.1.", source_url: "https://github.com/gruntjs/grunt/releases/tag/v1.6.1", source_tier: "tier1_official_primary", version_scope: "1.6.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official gruntjs/grunt releases page publishes the Grunt release history used for tracked majors."
    source_url: "https://github.com/gruntjs/grunt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Grunt getting-started documentation states Grunt and Grunt plugins are installed and managed via npm, the Node.js package manager."
    source_url: "https://gruntjs.com/getting-started"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Grunt minor was not recorded; check gruntjs.com before pinning plugins."
  - "Maintenance status of specific grunt-contrib plugins on current Node.js was not recorded."
spec:
  role: "task_runner"
  target_languages: ["JavaScript"]
  install_methods: ["npm_package"]
  supported_specs: ["Gruntfile task configuration"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Grunt

## Overview
Grunt is the original JavaScript task runner: a Gruntfile declares named tasks with per-plugin configuration, plugins load the task implementations, and `grunt` runs the default task list. Its declarative style made common jobs (minify, lint, copy, compile) uniform across projects in the early Node era. New builds have largely moved to Gulp, npm scripts, and bundlers, but countless legacy repositories still build through a Gruntfile.

## When to use
- You inherit or maintain a Gruntfile-based build with many configured plugin tasks, or need declarative task config.
- Maintaining legacy Node.js builds configured through a Gruntfile and grunt-contrib plugins.

## When to avoid
- You start new tooling where streaming pipelines, bundlers, or plain npm scripts are simpler and maintained.
- New tooling where Gulp streams, Vite/Webpack builds, or simple npm scripts fit better.

## Installation and setup
Install Grunt locally and check the CLI:
```bash
npm install --save-dev grunt
npx grunt --version
```

## Configuration and usage
A Gruntfile running a minification task (`Gruntfile.js`, run with `npx grunt`):
```javascript
module.exports = function (grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    uglify: { build: { src: 'src/app.js', dest: 'dist/app.min.js' } }
  });
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.registerTask('default', ['uglify']);
};
```

## Limitations and trade-offs
- Configuration grows verbose and boilerplate-heavy as tasks multiply.
- Plugin ecosystem has thinned since Gulp and bundlers took over new projects.
- Declarative configured tasks versus verbose configuration and an ageing plugin ecosystem.

## Security and trust
- Grunt plugins execute Node.js code with build privileges; audit plugins loaded in CI.
- Pin grunt and plugin versions in package-lock.json.

## Version notes
- Grunt 1.x is the mature line; exact latest minor was not recorded.
- Test plugin compatibility before upgrading Node.js LTS releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The gruntjs/grunt repository states Grunt is distributed under the MIT License. | github.com/gruntjs/grunt | 2026-12-11 |
| `ev-002` | Grunt official documentation describes Grunt as the JavaScript task runner driven by a Gruntfile with plugin tasks. | gruntjs.com/ | 2026-12-11 |

**Unknowns:** The exact latest stable Grunt minor was not recorded; check gruntjs.com before pinning plugins. Maintenance status of specific grunt-contrib plugins on current Node.js was not recorded.
