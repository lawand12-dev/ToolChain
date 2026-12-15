---
schema_version: "2.0.0"
id: "tech:pmd"
record_revision: 2
kind: "developer_tool"
name: "PMD"
aliases: ["pmd-source-analyzer"]
summary: "PMD is a static source-code analyser for Java, Apex, and other languages that enforces rulesets for bugs, best practices, code style, design, and security patterns."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "code-review", "java", "cli-first", "ci-cd", "sast", "local-first"]
maintainer:
  name: "PMD contributors"
  type: "community"
  url: "https://pmd.github.io"
external_ids:
  github_repo: "pmd/pmd"
links:
  official_site: "https://pmd.github.io"
  documentation: "https://pmd.github.io/latest/"
  repository: "https://github.com/pmd/pmd"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/pmd/pmd/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source static analyser."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java", "Apex", "JavaScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Rulesets (rulesets/java/quickstart.xml etc.) select rule categories; custom XPath rules and designer tooling extend built-in rules."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.30.0"
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A JVM/Apex codebase wants ruleset-driven static analysis for bugs, design, and style beyond Checkstyle in CI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Java-only style checks where Checkstyle suffices, or deep taint/dataflow SAST better served by CodeQL/Semgrep."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad multi-language rulesets and custom XPath rules, balanced against ruleset tuning effort and Java-runtime operation."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:checkstyle"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare PMD bug/design rulesets with Checkstyle's Java style-focused checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:semgrep"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare PMD ruleset/XPath analysis with Semgrep pattern-taint scanning for security rules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sonarqube"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PMD and SonarQube both perform static code analysis; PMD runs as a command-line analyser while SonarQube provides a server platform with dashboards."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read", "java_runtime"]
  trust_notes: "PMD statically analyses source on a local JVM; custom rules run local XPath/Java code, so only enable trusted rulesets in CI."
evidence:
  - id: "ev-001"
    claim: "PMD is released on GitHub under the BSD-3-Clause license."
    source_url: "https://github.com/pmd/pmd"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official PMD documentation describes rulesets, supported languages, running the analyser, and custom rules."
    source_url: "https://pmd.github.io/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 7.30.0 confirmed via GitHub releases/latest redirects to tag pmd_releases/7.30.0 in official pmd/pmd repo. (accessed 2026-12-12)."
    source_url: https://github.com/pmd/pmd/releases/tag/pmd_releases/7.30.0
    source_tier: tier1_official_primary
    version_scope: "7.30.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: "Latest stable version 7.30.0 confirmed via official source (wave-3 appendix research) (accessed 2026-12-12)."
    source_url: https://github.com/pmd/pmd/releases/tag/pmd_releases/7.30.0
    source_tier: tier1_official_primary
    version_scope: "7.30.0"
    observed_at: '2026-12-12'
unknowns:
  - "Exact latest stable PMD version was not pinned in this entry; check GitHub releases before pinning."
  - "Ruleset contents change between majors; diff quickstart rulesets before upgrading gates."
spec:
  interface: "cli"
  install_methods: ["binary_release", "brew", "docker"]
  primary_workflows: ["linting", "static_analysis", "ci_lint_gate"]
  config_files: ["rulesets/*.xml", "pmd.xml (via build tools)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# PMD

## Overview
PMD is a static analyser that parses source (primarily Java, plus Apex and others) and applies rulesets covering error-prone patterns, best practices, code style, design complexity, documentation, and security. Rules are selected per-language via XML rulesets, can be extended with custom XPath/Java rules, and findings report in text/HTML/XML/SARIF-style formats for CI gating.

## When to use
- JVM/Apex projects needing design/bug rules beyond style checks in CI.
- Teams authoring organisation-specific rulesets (XPath) enforced across repos.

## When to avoid
- Style-only Java checks where Checkstyle is simpler and sufficient.
- Interprocedural taint tracking better handled by CodeQL-class SAST.

## Installation and setup
Download a PMD binary release (requires a JDK) and run a ruleset:

```bash
curl -L https://github.com/pmd/pmd/releases/download/YOUR_PINNED_VERSION/pmd-dist-*.zip -o pmd.zip
unzip pmd.zip
./pmd/bin/run.sh pmd -d src/main/java -R rulesets/java/quickstart.xml -f text
```

## Configuration and usage
Pick a starting ruleset and narrow it per project:

```xml
<ruleset name="quickstart">
  <rule ref="category/java/bestpractices.xml"/>
  <rule ref="category/java/errorprone.xml/UnusedPrivateMethod"/>
</ruleset>
```

Run in CI with a failure threshold on priority/violations; suppress single findings with PMD suppression comments plus justification.

## Limitations and trade-offs
- Java runtime plus ruleset XML is heavier to operate than single-binary linters.
- Default rulesets are noisy on legacy code; adopt category-by-category with a baseline.

## Security and trust
- Analysis is local/static, but custom rules execute code in the PMD JVM; pin rulesets like code.
- PMD itself needs no network access or credentials to scan source.

## Version notes
- PMD majors rename/retire rules and change defaults; re-diff ruleset findings on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: "7.30.0"`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PMD is released on GitHub under the BSD-3-Clause license. | https://github.com/pmd/pmd | 2026-12-11 |
| `ev-002` | Official PMD documentation describes rulesets, supported languages, running the analyser, and custom rules. | https://pmd.github.io/latest/ | 2026-12-11 |

**Unknowns:** Exact latest stable PMD version was not pinned in this entry; check GitHub releases before pinning. Ruleset contents change between majors; diff quickstart rulesets before upgrading gates.
