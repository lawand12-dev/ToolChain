---
schema_version: "2.0.0"
id: "tech:taipy"
record_revision: 1
kind: "library"
name: "Taipy"
aliases: ["taipy"]
summary: "Open-source Python library (Apache-2.0 core, enterprise edition separate) for building data-driven web apps and scenario-based decision tools."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "self-hosted", "api-first"]
maintainer:
  name: "Avaiga"
  type: "company"
  url: "https://www.taipy.io"
external_ids:
  github_repo: "Avaiga/taipy"
  pypi_package: "taipy"
  purl: "pkg:pypi/taipy"
links:
  official_site: "https://www.taipy.io"
  documentation: "https://docs.taipy.io/"
  repository: "https://github.com/Avaiga/taipy"
  changelog: "https://github.com/Avaiga/taipy/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to self-host; Taipy Enterprise features are a separate commercial edition."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Two-part product: Taipy Core (data/scenario orchestration) and Taipy GUI (Python-built web apps); enterprise edition extends both."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.1.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2022-04-07'
    - major: '2'
      status: eol
      released_at: '2022-10-03'
      snapshot_path: "knowledge/versions/tech-taipy/2.md"
      migration_url: "https://pypi.org/pypi/taipy/json"
    - major: '3'
      status: unknown
      released_at: '2023-10-27'
    - major: '4'
      status: current
      released_at: '2024-10-09'
fit:
  use_when:
    - {"statement": "You need to turn Python/ML logic into a data-driven web app or scenario-comparison tool without a separate frontend stack.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want scenario management (alternative data/model runs) surfaced to business users through a generated GUI.", "evidence_ids": ["ev-002"]}
  avoid_when:
    - {"statement": "You need a bespoke, design-led frontend in React/TypeScript; build the UI directly and call your Python services via API.", "evidence_ids": ["ev-002"]}
    - {"statement": "You only need lightweight notebook dashboards; Streamlit covers that surface with less framework.", "evidence_ids": ["ev-002"]}
  tradeoffs:
    - {"statement": "Full-stack Python app generation trades against GUI-component constraints and OSS/enterprise feature split.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:streamlit", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Full Python web-app framework with scenarios versus Streamlit's lightweight dashboard apps.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:pandas", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Taipy apps commonly bind pandas-backed data and model outputs to GUI elements and scenarios.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Taipy apps execute your Python server-side; authenticate the app, keep credentials out of scenario data, and pin taipy packages."
evidence:
  - {"id": "ev-001", "claim": "The Avaiga/taipy repository is Apache-2.0 licensed and presents Taipy for data-driven web applications.", "source_url": "https://github.com/Avaiga/taipy", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Taipy documentation covers Taipy GUI pages/controls and Taipy Core data nodes and scenarios.", "source_url": "https://docs.taipy.io/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms taipy latest stable version 4.1.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/taipy/json","source_tier":"tier2_registry_advisory","version_scope":"4.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:taipy: versions.tracked_majors (source: https://pypi.org/pypi/taipy/json).'
    source_url: https://pypi.org/pypi/taipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:taipy: PyPI requires_dist of taipy@4.1.1: pyarrow<19.0,>=16.0.0; extra == "arrow" (source: https://pypi.org/pypi/taipy/json).'
    source_url: https://pypi.org/pypi/taipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:taipy: PyPI requires_dist of taipy@4.1.1: pytest>=6.0; extra == "test" (source: https://pypi.org/pypi/taipy/json).'
    source_url: https://pypi.org/pypi/taipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/taipy/json). pypi releases: major 1 last published 2022-06-23; major 3 first published 2023-10-27; zero publishes since || pypi releases: major 2 last…'
    source_url: https://pypi.org/pypi/taipy/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "The boundary between the Apache-2.0 open-source packages and Taipy Enterprise features was not pinned here; verify which edition your app needs."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "taipy"
  install_command: "pip install taipy"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python; GUI apps run a local Taipy web server, with separate taipy packages per pinned release"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Taipy

## Overview
Taipy (Avaiga) is a Python framework for data-driven applications with two halves: Taipy Core models data and scenarios as nodes/tasks you can rerun under alternative assumptions, and Taipy GUI builds web pages from Markdown/controls bound to those Python variables. The open-source packages are Apache-2.0; Taipy Enterprise extends deployment and collaboration features commercially.

## When to use
- You need to turn Python/ML logic into a data-driven web app or scenario-comparison tool without a separate frontend stack.
- You want scenario management (alternative data/model runs) surfaced to business users through a generated GUI.

## When to avoid
- You need a bespoke, design-led frontend in React/TypeScript; build the UI directly and call your Python services via API.
- You only need lightweight notebook dashboards; Streamlit covers that surface with less framework.

## Installation and setup
Install the Taipy packages for the pinned release line:
```bash
pip install taipy
```

## Configuration and usage
Bind a Python variable to a GUI input and run the app:
```python
from taipy.gui import Gui

text = "Hello Taipy"
page = "# Decision app\n<|{text}|input|>\n\nResult: <|{text}|>"
Gui(page).run()
```

## Limitations and trade-offs
- Generated GUIs follow Taipy's control/markdown model; highly custom interfaces are cheaper with a real frontend stack.
- Confirm whether your deployment needs Taipy Enterprise features before building against enterprise-only components.

## Security and trust
- Taipy GUI executes your Python server-side when controls change; put authentication in front of anything non-local.
- Keep credentials out of scenario/data-node payloads and pin taipy packages against their release docs.

## Version notes
- Releases are versioned on GitHub/PyPI; pin the taipy packages for your edition together and re-test apps on upgrade.
- GUI control and Core scenario APIs evolve across majors — snapshot pages and scenario runs before upgrading.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Avaiga/taipy repository is Apache-2.0 licensed and | https://github.com/Avaiga/taipy | 2026-12-11 |
| `ev-002` | Taipy documentation | https://docs.taipy.io/ | 2026-12-11 |

**Unknowns:** The boundary between the Apache-2.0 open-source packages and Taipy Enterprise features was not pinned here; verify which edition your app needs. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
