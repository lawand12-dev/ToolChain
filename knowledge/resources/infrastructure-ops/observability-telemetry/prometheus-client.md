---
schema_version: "2.0.0"
id: "tech:prometheus-client"
record_revision: 2
kind: "library"
name: "prometheus-client"
aliases: []
summary: "Official Prometheus Python client library for metrics instrumentation."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: [open-source]
external_ids: {pypi_package: "prometheus-client", github_repo: "prometheus/client_python"}
links:
  official_site: "https://prometheus.github.io/client_python/"
  documentation: null
  repository: "https://github.com/prometheus/client_python"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0 AND BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 AND BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.26.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.26.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2015-02-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Official Prometheus Python client library for metrics instrumentation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 AND BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:twisted
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists prometheus-client version 0.26.0 under license Apache-2.0 AND BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/prometheus-client/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.26.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 178,642,811 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/prometheus-client", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms prometheus-client module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/prometheus-client/json","source_tier":"tier2_registry_advisory","version_scope":"0.26.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:prometheus-client: versions.tracked_majors (source: https://pypi.org/pypi/prometheus-client/json).'
    source_url: https://pypi.org/pypi/prometheus-client/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:prometheus-client: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/prometheus/client_python).'
    source_url: https://github.com/prometheus/client_python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:twisted for tech:prometheus-client: PyPI requires_dist of prometheus-client@0.26.0: twisted; extra == "twisted" (source: https://pypi.org/pypi/prometheus-client/json).'
    source_url: https://pypi.org/pypi/prometheus-client/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:prometheus-client: PyPI requires_dist of prometheus-client@0.26.0: aiohttp; extra == "aiohttp" (source: https://pypi.org/pypi/prometheus-client/json).'
    source_url: https://pypi.org/pypi/prometheus-client/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:django for tech:prometheus-client: PyPI requires_dist of prometheus-client@0.26.0: django; extra == "django" (source: https://pypi.org/pypi/prometheus-client/json).'
    source_url: https://pypi.org/pypi/prometheus-client/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "prometheus-client"
  install_command: "pip install prometheus-client"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: prometheus
  type: company
  url: https://github.com/prometheus
---

# prometheus-client

## Overview
Official Prometheus Python client library for metrics instrumentation.

## When to use
- You are working on a pypi project and need: Official Prometheus Python client library for metrics instrumentation.

## When to avoid
- Your license policy cannot accept Apache-2.0 AND BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install prometheus-client
```

## Configuration and usage
See the upstream documentation at https://prometheus.github.io/client_python/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.26.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists prometheus-client version 0.26.0 under license Apache-2.0 AND BSD-2-Clause (accessed 2026-12-12). | pypi.org/pypi/prometheus-client/json | 2026-12-12 |
| `ev-002` | Demand evidence: 178,642,811 PyPI downloads last month (pypistats.org). | pypistats.org/packages/prometheus-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
