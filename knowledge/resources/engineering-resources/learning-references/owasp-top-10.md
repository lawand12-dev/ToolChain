---
schema_version: "2.0.0"
id: "resource:owasp-top-10"
record_revision: 2
kind: "engineering_resource"
name: "OWASP Top 10"
aliases: ["owasp top 10 web application security risks"]
summary: "OWASP awareness document listing the ten most critical web application security risks, from broken access control to cryptographic failures."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["reference", "security", "documentation"]
maintainer:
  name: "OWASP Foundation"
  type: "foundation"
  url: "https://owasp.org"
external_ids:
  github_repo: "OWASP/Top10"
links:
  official_site: "https://owasp.org/Top10/"
  documentation: "https://owasp.org/Top10/2021/"
  repository: "https://github.com/OWASP/Top10"
license:
  spdx: CC-BY-SA-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public OWASP awareness document; no single SPDX licence expression was verified for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Markdown"]
software_status:
  state: "active"
  note: "OWASP's periodic Top 10 list (2021 edition is the widely deployed baseline) framing web risk awareness and training."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You teach or audit web security and need the canonical Top 10 risk list as a shared starting vocabulary.", evidence_ids: ["ev-002"]}
    - {statement: "You scope secure-code training, reviews, or awareness material around broken access control and injection risks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need testable verification requirements, where OWASP ASVS gives checkable controls instead.", evidence_ids: ["ev-002"]}
    - {statement: "You treat the Top 10 ranking as a complete security programme or compliance checklist.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Universal shared vocabulary for the highest-impact web risks, traded against list-level generality that needs ASVS-style requirements for testing.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:owasp-asvs", relation: "works_with", conditions: "ASVS turns Top 10 risk categories into verifiable security requirements for testing and review.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:owasp-zap", relation: "works_with", conditions: "ZAP supports hands-on testing against web targets while the Top 10 frames which risk classes to look for.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:semgrep", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Security teams map OWASP Top 10 risk categories to Semgrep SAST rules when scanning web applications.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Awareness document with descriptive text and examples of vulnerable patterns; never copy vulnerable examples into production code."
evidence:
  - {id: "ev-001", claim: "The official OWASP Top 10 site publishes the Top 10 web application security risks awareness document.", source_url: "https://owasp.org/Top10/", source_tier: "tier1_official_primary", version_scope: "2021 edition baseline", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The OWASP Top 10 2021 pages enumerate risk categories such as broken access control, cryptographic failures, and injection with mitigations.", source_url: "https://owasp.org/Top10/2021/", source_tier: "tier1_official_primary", version_scope: "2021 edition", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repository LICENSE is the Creative Commons Attribution-ShareAlike 4.0 International Public License, per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/OWASP/Top10/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official OWASP/Top10 LICENSE file is the Creative Commons Attribution-ShareAlike 4.0 International Public License."
    source_url: "https://raw.githubusercontent.com/OWASP/Top10/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No single SPDX licence expression was verified for this document for this record on 2026-12-11; follow OWASP terms for reproduction."
  - "Edition status (2021 baseline versus newer editions in preparation) should be confirmed on owasp.org before citing a current list."
spec:
  resource_subtype: "learning_reference"
  format: "OWASP awareness document (web pages and repository-sourced Markdown)"
  intended_audience: "Security engineers, web developers, engineering managers, trainers"
  standard_body: "OWASP Foundation"
  spec_version: "2021 edition baseline"
  last_major_update: null
---

# OWASP Top 10

## Overview
The OWASP Top 10 is the OWASP Foundation's periodic list of the ten most critical web application security risks — broken access control, cryptographic failures, injection, insecure design, security misconfiguration, and more — each with description, examples, and prevention guidance. It is an awareness and training baseline, not a test specification.

## When to use
- You teach or audit web security and need the canonical Top 10 risk list as a shared starting vocabulary.
- You scope secure-code training, reviews, or awareness material around broken access control and injection risks.

## When to avoid
- You need testable verification requirements, where OWASP ASVS gives checkable controls instead.
- You treat the Top 10 ranking as a complete security programme or compliance checklist.

## Installation and setup
Clone the Top 10 repository to read the source material:
```bash
git clone https://github.com/OWASP/Top10.git
cd Top10 && ls
```

## Configuration and usage
Use the live site as the reading copy; the 2021 edition pages are the stable baseline most teams cite:
```bash
curl -fsSL https://owasp.org/Top10/2021/A01_2021-Broken_Access_Control/ | head -n 20
```

## Limitations and trade-offs
- A ranked awareness list cannot replace threat modelling or verifiable requirements (use ASVS).
- Rankings shift between editions; cite the edition year in training and audit material.
- Example vulnerable patterns must never be copied into production code bases.

## Security and trust
- Treat the Top 10 as the floor of security awareness, then layer ASVS requirements and testing on top.
- Keep the document's vulnerable-code examples clearly labelled as anti-patterns in training repos.

## Version notes
- No numbered latest_stable release is pinned; editions are cited by year (2021 baseline recorded here).
- Confirm the current edition on owasp.org before presenting a Top 10 list as current.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official OWASP Top 10 site | owasp.org | 2026-12-11 |
| `ev-002` | OWASP Top 10 2021 documentation | owasp.org | 2026-12-11 |

**Unknowns:** No single SPDX licence expression was verified for this document for this record on 2026-12-11; follow OWASP terms for reproduction. Edition status (2021 baseline versus newer editions in preparation) should be confirmed on owasp.org before citing a current list.
