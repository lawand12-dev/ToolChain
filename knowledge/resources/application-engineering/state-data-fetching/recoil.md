---
schema_version: "2.0.0"
id: "tech:recoil"
record_revision: 2
kind: "library"
name: "Recoil"
aliases: ["Recoil.js"]
summary: "Archived Meta state-management library for React providing atoms and selectors for colocated, derived application state in components."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "javascript", "typescript", "react", "state-management", "frontend"]
maintainer: {name: "Meta", type: "company", url: "https://recoiljs.org"}
external_ids: {npm_package: "recoil", purl: "pkg:npm/recoil", github_repo: "facebookexperimental/Recoil"}
links: {official_site: "https://recoiljs.org", documentation: "https://recoiljs.org/docs/introduction/getting-started", repository: "https://github.com/facebookexperimental/Recoil", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project; repository archived by Meta on 2025-01-01."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "archived"
  replaced_by: null
  note: "Repository was archived by the owner on 2025-01-01 and is read-only; no new releases are expected from facebookexperimental/Recoil."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.7.7"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-05-05"
fit:
  use_when:
    - {statement: "You maintain an existing Recoil app pinned to versions that work, accepting an unmaintained dependency.", evidence_ids: ["ev-002"]}
    - {statement: "You are evaluating historical codebases that already standardize on atoms/selectors.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new React app; choose an actively maintained store such as Zustand or Jotai instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need fixes or React-version compatibility guarantees from upstream.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Recoil colocates state with components, but the archived upstream means security and React-compat fixes are yours to carry.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Recoil is a React state library consumed through RecoilRoot, atoms, and hooks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:jotai", relation: "alternative_to", status: "conditional", conditions: "Jotai is an actively maintained atom-based alternative for new React state work.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:zustand", relation: "alternative_to", status: "conditional", conditions: "Zustand is an actively maintained small-store alternative for new projects.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Because upstream is archived, pin the exact Recoil version, audit it yourself, and plan migration before upgrading React."
evidence:
  - {id: "ev-001", claim: "Recoil is distributed under the MIT License in the facebookexperimental/Recoil repository on GitHub.", source_url: "https://github.com/facebookexperimental/Recoil/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Recoil documentation describes atoms, selectors, RecoilRoot, and getting started; the GitHub repository was archived on 2025-01-01.", source_url: "https://recoiljs.org/docs/introduction/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official facebookexperimental/Recoil release 0.7.7 publishes version 0.7.7.", source_url: "https://github.com/facebookexperimental/Recoil/releases/tag/0.7.7", source_tier: "tier1_official_primary", version_scope: "0.7.7", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official facebookexperimental/Recoil releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/facebookexperimental/Recoil/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check npm/recoil releases."
  - "No maintained fork or successor was verified in this revision; migration target choice is project-specific."
spec:
  package_ecosystem: "npm"
  package_name: "recoil"
  install_command: "npm install recoil"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Recoil

## Overview
Recoil is a state-management library for React built around atoms (units of state) and selectors (derived state). Meta archived the facebookexperimental/Recoil repository on 2025-01-01, so it is read-only and unmaintained; new projects should prefer an actively maintained alternative.

## When to use
- Maintaining existing Recoil applications pinned to known-working versions.
- Evaluating legacy codebases already standardized on atoms/selectors.

## When to avoid
- New React applications — pick a maintained store instead.
- Anything needing upstream fixes or guaranteed compatibility with new React releases.

## Installation and setup
```bash
npm install recoil
```

## Configuration and usage
Atom state wrapped in RecoilRoot (existing apps only):

```tsx
import { RecoilRoot, atom, useRecoilValue } from "recoil";

const textState = atom<string>({ key: "text", default: "hello" });

function Label() {
  return <p>{useRecoilValue(textState)}</p>;
}
```

## Limitations and trade-offs
- Recoil colocates state with components, but the archived upstream means security and React-compat fixes are yours to carry.
- Archived upstream: no fixes, no new React compatibility work.
- Migration to a maintained store is eventual required work, not optional.

## Security and trust
- Because upstream is archived, pin the exact Recoil version, audit it yourself, and plan migration before upgrading React.
- Pin the exact version, audit dependencies yourself, and do not expect upstream security releases.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Repository archived by the owner on 2025-01-01 and now read-only.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Recoil is distributed under the MIT License in the facebookexperimental/Recoil repository on GitHub. | https://github.com/facebookexperimental/Recoil/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Recoil documentation describes atoms, selectors, RecoilRoot, and getting started; the GitHub repository was archived on 2025-01-01. | https://recoiljs.org/docs/introduction/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check npm/recoil releases. No maintained fork or successor was verified in this revision; migration target choice is project-specific.
