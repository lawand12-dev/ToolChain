---
schema_version: "2.0.0"
id: "tech:mplfinance"
record_revision: 3
kind: "library"
name: "mplfinance"
aliases: []
summary: "Utilities for the visualization, and visual analysis, of financial data."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mplfinance", github_repo: "matplotlib/mplfinance"}
links:
  official_site: null
  documentation: https://pypi.org/project/mplfinance/
  repository: "https://github.com/matplotlib/mplfinance"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.12.10b0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.12.10b0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Utilities for the visualization, and visual analysis, of financial data."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:matplotlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:plotly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "mplfinance and Plotly both chart financial data; mplfinance renders static matplotlib charts while Plotly produces interactive web charts from Python."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official matplotlib/mplfinance LICENSE file is a license agreement between the Matplotlib Development Team and licensees granting a royalty-free license.", source_url: "https://raw.githubusercontent.com/matplotlib/mplfinance/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mplfinance README describes mplfinance as matplotlib utilities for visualization and visual analysis of financial data, requiring matplotlib and pandas.", source_url: "https://raw.githubusercontent.com/matplotlib/mplfinance/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official matplotlib/mplfinance setup.py describes mplfinance as utilities for the visualization and visual analysis of financial data.", source_url: "https://github.com/matplotlib/mplfinance/blob/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official matplotlib/mplfinance setup.py lists MPL Developers as the package author for mplfinance."
    source_url: "https://github.com/matplotlib/mplfinance/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official matplotlib/mplfinance repository contains the mplfinance source code and README documentation."
    source_url: "https://github.com/matplotlib/mplfinance"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official matplotlib/mplfinance setup.py lists matplotlib in install_requires for mplfinance."
    source_url: "https://github.com/matplotlib/mplfinance/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official matplotlib/mplfinance setup.py lists pandas in install_requires for mplfinance."
    source_url: "https://github.com/matplotlib/mplfinance/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Plotly financial charts documentation covers candlestick, OHLC, waterfall and funnel chart tutorials for Python."
    source_url: "https://plotly.com/python/financial-charts/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mplfinance"
  install_command: "pip install mplfinance"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: MPL Developers
  type: unknown
---

# mplfinance

## Overview
Utilities for the visualization, and visual analysis, of financial data.

## When to use
- You are working on a pypi project and need: Utilities for the visualization, and visual analysis, of financial data.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mplfinance
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.12.10b0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mplfinance version 0.12.10b0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/mplfinance/json | 2026-12-12 |
| `ev-002` | Demand evidence: 413,711 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/mplfinance | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
