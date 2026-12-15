---
schema_version: 2.0.0
id: resource:owasp-asvs
record_revision: 3
kind: engineering_resource
name: OWASP ASVS (Application Security Verification Standard)
aliases:
  - OWASP ASVS
  - ASVS
summary: Authoritative open security verification standard providing testable, tiered (Level 1-3) requirements for web apps, APIs, authentication, session management, and cryptography.
primary_category: engineering-resources
subcategory: learning-references
tags:
  - open-standard
  - reference
  - security
  - auth
  - documentation
  - evidence-first
maintainer:
  name: OWASP Foundation
  type: foundation
  url: https://owasp.org/www-project-application-security-verification-standard/
external_ids:
  github_repo: OWASP/ASVS
links:
  official_site: https://owasp.org/www-project-application-security-verification-standard/
  documentation: https://asvs.owasp.org/
  repository: https://github.com/OWASP/ASVS
  changelog: https://github.com/OWASP/ASVS/releases
  pricing: null
  security_advisories: null
license:
  spdx: CC-BY-SA-4.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Free public open standard licensed under CC-BY-SA-4.0 in Markdown, JSON, CSV, and PDF formats.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - cross-platform
languages:
  - Markdown
  - JSON
software_status:
  state: active
  replaced_by: null
  note: Primary actionable web/API security verification checklist (v5.0 release line) far more granular than the OWASP Top 10.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 5.0.0
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: You are designing authentication, session cookies, access control, SSRF protection, or API rate limits and want concrete, testable acceptance criteria.
      evidence_ids:
        - ev-001
    - statement: You are preparing for a security audit, penetration test, or SOC 2 / ISO 27001 readiness review and need a verifiable baseline (L1, L2, or L3).
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You treat compliance checklists as a substitute for automated testing (Semgrep, Trivy, integration authz tests) and threat modeling.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Comprehensive scope (hundreds of controls across L1-L3) requires selecting the appropriate assurance level (L1 baseline vs L2 standard B2B SaaS vs L3 critical finance/health).
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:semgrep
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Many ASVS code-level controls can be enforced continuously using Semgrep SAST rules in CI.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:owasp-zap
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: OWASP ZAP is OWASP's DAST scanner for running web apps; ASVS L1-L3 defines the testable requirements such scans verify.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:playwright
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: ASVS L1/L2 runtime controls (Secure/HttpOnly/SameSite session cookies, CSP/HSTS headers, access control) can be asserted in real-browser Playwright tests, complementing Semgrep SAST and ZAP DAST checks.
    status: verified
    evidence_ids:
      - ev-001
      - ev-005
security:
  execution_model: static_reference
  osv_ecosystem: null
  openssf_scorecard: 5.6
  permissions_required: []
  trust_notes: Map ASVS controls directly to automated integration tests (especially access control, tenant isolation, and session invalidation) so controls never regress.
evidence:
  - id: ev-001
    claim: OWASP ASVS v5.0.0 (CC-BY-SA-4.0) defines tiered L1/L2/L3 security verification requirements for web applications and APIs.
    source_url: https://owasp.org/www-project-application-security-verification-standard/
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official changelog or releases page for OWASP ASVS (Application Security Verification Standard) lists versioned releases and changes.
    source_url: https://github.com/OWASP/ASVS/releases
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for OWASP ASVS (Application Security Verification Standard) contains source code, README, and project documentation.
    source_url: https://github.com/OWASP/ASVS
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official repository README for OWASP ASVS (Application Security Verification Standard) describes installation, features, and usage.
    source_url: https://github.com/OWASP/ASVS/blob/master/README.md
    source_tier: tier1_official_primary
    version_scope: 5.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Playwright authentication documentation covers signed-in browser test setup via storageState reuse across Chromium, Firefox, and WebKit.
    source_url: https://playwright.dev/docs/auth
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: "ev-006"
    claim: "Official OWASP/ASVS release v5.0.0_release publishes ASVS 5.0.0."
    source_url: "https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release"
    source_tier: "tier1_official_primary"
    version_scope: "5.0.0"
    observed_at: "2026-12-15"
unknowns:
  - Exact mapping between ASVS v5.0 control numbers and legacy v4.0.3 spreadsheets requires consulting the official OWASP migration notes.
spec:
  resource_subtype: open_standard
  format: Markdown, JSON, CSV, PDF checklist
  intended_audience: application security engineers, backend engineers, architects
  standard_body: OWASP Foundation
---

# OWASP ASVS (Application Security Verification Standard)

## Overview
The OWASP Application Security Verification Standard (ASVS) is an open, actionable catalog of security controls for web applications and APIs. Unlike the high-level OWASP Top 10 awareness list, ASVS defines concrete, testable engineering requirements organized across three assurance tiers: Level 1 (baseline), Level 2 (standard applications handling sensitive data), and Level 3 (high-assurance financial, healthcare, or critical systems).

## When to use
- Writing security acceptance criteria during architecture review for auth, session cookies, multi-tenant RBAC/RLS, CSP headers, and webhook signature verification.
- Scoping external penetration tests and tracking engineering remediation against machine-readable JSON/CSV checklists.

## When to avoid
- Checking boxes manually once a year without encoding core invariants (tenant isolation, parameterized SQL, CSRF/CORS, password hashing) into automated tests.

## Installation and setup
Download or consume the official machine-readable JSON/CSV checklist directly from `https://github.com/OWASP/ASVS`.

## Configuration and usage
- **Level 1:** Minimum floor for every internet-facing web app (parameterized queries, secure cookies, CSP/HSTS, brute-force throttling).
- **Level 2:** Default target for B2B SaaS and customer-data products (MFA, session rotation, least-privilege tenant isolation, verified webhook signatures).
- **Level 3:** Defense-in-depth for payments, healthcare, and regulated infrastructure.

## Limitations and trade-offs
- ASVS covers application architecture and code controls; combine it with container/IaC scanning (Trivy) and secrets management (Infisical/Vault) for full-stack coverage.

## Security and trust
- Prioritize Chapter 2 (Authentication), Chapter 3 (Session Management), and Chapter 4 (Access Control) first, since broken access control and broken auth dominate real-world SaaS breaches.

## Version notes
- `v5.0.0` (verified 2026-12-01 via OWASP Foundation / `OWASP/ASVS`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CC-BY-SA-4.0 OWASP ASVS v5.0.0 L1-L3 verification standard | OWASP Foundation / GitHub | 2026-12-01 |
| `ev-002` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Repository README | GitHub repository | 2026-12-11 |

**Unknowns:** Exact mapping between ASVS v5.0 control numbers and legacy v4.0.3 spreadsheets requires consulting the official OWASP migration notes.
