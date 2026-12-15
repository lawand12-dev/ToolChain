---
schema_version: "2.0.0"
id: "tech:soapui"
record_revision: 2
kind: "developer_tool"
name: "SoapUI"
aliases: ["SoapUI API testing"]
summary: "API testing tool from SmartBear for designing, running, and automating SOAP, REST, and GraphQL tests with assertions, mocks, and data-driven test steps."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["api-client", "testing", "desktop", "graphql", "java"]
maintainer:
  name: "SmartBear"
  type: "company"
  url: "https://www.soapui.org/"
external_ids:
  github_repo: "SmartBear/soapui"
links:
  official_site: "https://www.soapui.org/"
  documentation: "https://www.soapui.org/docs/"
  repository: "https://github.com/SmartBear/soapui"
license:
  spdx: EUPL-1.1
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Commercial product with free downloads and paid editions; exact licence and tier terms were not pinned as one SPDX record here."
  status: "unknown"
  tiers:
    - name: ReadyAPI Test Essentials
      price_usd_month: null
      summary: Starting at ,985 per license, billed annually.
    - name: ReadyAPI Test Advanced
      price_usd_month: null
      summary: Custom pricing per license.
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  note: "Long-established SmartBear API testing tool, strongest for SOAP/WSDL projects with data-driven and security test suites."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.10.1"
  tracked_majors:
    - major: '5'
      status: current
      released_at: "2014-05-27"
fit:
  use_when:
    - {statement: "You test SOAP/WSDL services and need WSDL-driven test generation, assertions, and data-driven steps in one GUI.", evidence_ids: ["ev-002"]}
    - {statement: "You need mock services, security scans, and load-style test suites around existing API projects.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your APIs are REST/GraphQL-first and you want Git-plain-text collections; Bruno or Hoppscotch fit that model better.", evidence_ids: ["ev-002"]}
    - {statement: "You standardise on open-source tooling with pinned SPDX terms; SoapUI edition terms were not pinned here.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep SOAP testing and mature GUI project tooling, traded against proprietary edition boundaries and a heavier Java desktop app.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:postman", relation: "alternative_to", conditions: "Both are GUI API testing clients; SoapUI emphasises SOAP/WSDL projects and test suites, Postman emphasises collections and cloud workspaces.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "resource:openapi-specification", relation: "works_with", conditions: "SoapUI builds API test cases from OpenAPI definitions alongside its SOAP and WSDL testing support.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:k6", relation: "alternative_to", conditions: "Both test APIs; SoapUI emphasises graphical functional testing of SOAP and REST services while k6 focuses on scripted load testing.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process", "outbound_network"]
  trust_notes: "SoapUI projects can embed endpoints, credentials, and Groovy scripts that run locally; audit imported projects and keep production credentials out of shared project files."
evidence:
  - {id: "ev-001", claim: "The official SmartBear/soapui repository distributes the SoapUI core project structure and build modules under SmartBear terms.", source_url: "https://github.com/SmartBear/soapui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official SoapUI site documents SOAP, REST, and GraphQL testing, mocking, assertions, and automation features.", source_url: "https://www.soapui.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official SmartBear/soapui release v5.10.1 confirms SoapUI version 5.10.1.", "source_url": "https://github.com/SmartBear/soapui/releases/tag/v5.10.1", "source_tier": "tier1_official_primary", "version_scope": "5.10.1", "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official site presents 'SoapUI Open Source' alongside a full platform trial (14-day trial, no credit card required); no amount in highlights. (accessed 2026-12-12).", "source_url": "https://www.soapui.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official SmartBear/soapui releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/SmartBear/soapui/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SmartBear/soapui LICENSE.md states SoapUI is licensed under the European Union Public Licence Version 1.1 terms."
    source_url: "https://raw.githubusercontent.com/SmartBear/soapui/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:soapui: pricing.tiers (source: https://smartbear.com/product/ready-api/pricing/).'
    source_url: https://smartbear.com/product/ready-api/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check soapui.org before citing one."
  - "No single SPDX identifier is recorded here; check current SoapUI edition and licence terms before redistributing or standardising."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["soap_api_testing", "rest_and_graphql_testing", "api_mock_services", "data_driven_test_suites"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# SoapUI

## Overview
SoapUI is SmartBear's long-established API testing tool for SOAP, REST, and GraphQL services. Project files contain interfaces imported from WSDL or OpenAPI descriptions, functional test suites with property transfers and assertions, security tests, load tests, and mock services. Its historical strength is SOAP projects, where WSDL-driven request generation and data-driven test steps remain deeper than typical REST-first clients, with a Maven plugin for CI runs.

## When to use
- You test SOAP/WSDL services and need WSDL-driven test generation, assertions, and data-driven steps in one GUI.
- You need mock services, security scans, and load-style test suites around existing API projects.

## When to avoid
- Your APIs are REST/GraphQL-first and you want Git-plain-text collections; Bruno or Hoppscotch fit that model better.
- You standardise on open-source tooling with pinned SPDX terms; SoapUI edition terms were not pinned here.

## Installation and setup
Install SoapUI with the installer for your platform from soapui.org:
```bash
# Launch the installed SoapUI GUI for your OS, then verify the bundled Java runtime:
java -version
```

## Configuration and usage
Projects are XML workspace files created in the GUI; endpoints and environment properties should point at staging systems first:
```bash
# Create or open a project, import the WSDL/OpenAPI definition, then run a single request before a suite:
grep -o 'https://[^"]*' soapui-project.xml | head -5
```

## Limitations and trade-offs
- Edition boundaries between free and paid SoapUI variants shift features and support; verify what your team is licensed for.
- Project XML diffs poorly in Git compared with plain-text collection formats from Bruno-class tools.
- Java desktop footprint and SOAP-centric heritage can feel heavy for simple REST request debugging.

## Security and trust
- SoapUI Groovy scripts and project files execute locally with your credentials; review imported projects before running suites.
- Projects often embed endpoints and auth values; scrub secrets before committing sample projects to shared repositories.

## Version notes
- Exact latest stable release was not pinned for this record; check soapui.org downloads for the current release.
- No single SPDX identifier is pinned here; check current SoapUI edition terms before redistributing builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SoapUI repository and SmartBear terms | github.com | 2026-12-11 |
| `ev-002` | Official SoapUI site | soapui.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check soapui.org before citing one. No single SPDX identifier is recorded here; check current SoapUI edition and licence terms before redistributing or standardising.
