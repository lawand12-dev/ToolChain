---
schema_version: "2.0.0"
id: "tech:locust"
record_revision: 1
kind: "library"
name: "Locust"
aliases: ["locustio"]
summary: "Python load-testing framework defining user behaviour in code, executed by distributed workers with a live web dashboard for capacity and soak tests."
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source", "python", "performance", "testing", "cli-first", "local-first"]
maintainer:
  name: "Locust Contributors"
  type: "community"
  url: "https://locust.io"
external_ids:
  github_repo: "locustio/locust"
  pypi_package: "locust"
links:
  official_site: "https://locust.io"
  documentation: "https://docs.locust.io/en/stable/"
  repository: "https://github.com/locustio/locust"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/locustio/locust/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Python load-testing library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Users are Python classes; scale out with master/worker processes or containers."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.48.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2020-05-16"
    - major: '2'
      status: current
      released_at: "2021-08-01"
fit:
  use_when:
    - statement: "A Python team wants code-defined load scenarios with weighted tasks, custom metrics, and a live dashboard or headless CI runs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need real-browser load (use Playwright-driven or browser-based tools) or you lack authorisation to load-test the target."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full Python programmability for scenarios, balanced against needing to operate distributed workers for very high throughput."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Locust user classes are written in Python and run with the locust CLI."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:flask
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:gevent
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:python-socketio
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyzmq
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:werkzeug
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:dnspython
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "local_test_execution"]
  trust_notes: "Generates real load; only run against systems you own or are authorised to test."
evidence:
  - id: "ev-001"
    claim: "Locust is released on GitHub under the MIT license."
    source_url: "https://github.com/locustio/locust/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation describes defining users and tasks in Python and running Locust locally or distributed."
    source_url: "https://docs.locust.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "PyPI registry confirms locust latest stable version 2.48.0 (accessed 2026-12-12)."
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: "2.48.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:locust: versions.tracked_majors (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:flask for tech:locust: PyPI requires_dist of locust@2.48.0: flask>=2.0.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:gevent for tech:locust: PyPI requires_dist of locust@2.48.0: gevent>=24.11.1 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:locust: PyPI requires_dist of locust@2.48.0: msgpack>=1.0.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:locust: PyPI requires_dist of locust@2.48.0: psutil>=5.9.1 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:locust: PyPI requires_dist of locust@2.48.0: pytest<10,>=8.3.3 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:python-socketio for tech:locust: PyPI requires_dist of locust@2.48.0: python-socketio[client]>=5.13.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyzmq for tech:locust: PyPI requires_dist of locust@2.48.0: pyzmq>=25.0.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:locust: PyPI requires_dist of locust@2.48.0: requests>=2.33.1 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:locust: PyPI requires_dist of locust@2.48.0: urllib3>=2.8.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:werkzeug for tech:locust: PyPI requires_dist of locust@2.48.0: werkzeug>=2.0.0 (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:dnspython for tech:locust: PyPI requires_dist of locust@2.48.0: dnspython>=2.9.2; extra == "dns" (source: https://pypi.org/pypi/locust/json).'
    source_url: https://pypi.org/pypi/locust/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Locust version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Maximum practical RPS per worker depends on scenario cost and hardware and needs local benchmarking."
spec:
  package_ecosystem: "pypi"
  package_name: "locust"
  install_command: "pip install locust"
  module_formats: ["wheel"]
---

# Locust

## Overview
Locust is an open-source load-testing framework written in Python where each virtual user is a class with weighted `@task` methods. A master process can fan out to worker processes/containers while a web UI shows live request statistics.

## When to use
- HTTP load, spike, and soak tests whose scenarios are easier to express in Python than in JS/Go scripts.
- CI performance gates running Locust headless against staging environments.

## When to avoid
- Browser-realistic sessions needing DOM execution or client-side rendering costs.
- Targets you are not authorised to load-test.

## Installation and setup
Install Locust from PyPI:

```bash
pip install locust
locust --version
```

## Configuration and usage
Define a user class and run it:

```python
from locust import HttpUser, task

class SiteUser(HttpUser):
    @task
    def home(self):
        self.client.get("/")
```

```bash
locust --headless -u 100 -r 10 --host https://example.com -f locustfile.py
```

## Limitations and trade-offs
- Python/GIL and per-user overhead bound single-process throughput; scale with workers for large tests.
- The web UI is a convenience, not a metrics platform; export stats for long-term retention.

## Security and trust
- Treat load tests as authorised-traffic-only; confirm scope before running against shared environments.
- Keep credentials out of locustfiles; inject via environment variables.

## Version notes
- Versions are not pinned here; check PyPI releases and upgrade in a venv/requirements pin.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Locust is released on GitHub under the MIT license. | https://github.com/locustio/locust/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation describes defining users and tasks in Python and running Locust locally or distributed. | https://docs.locust.io/en/stable/ | 2026-12-11 |

**Unknowns:** Exact latest stable Locust version was not pinned in this entry; check PyPI/GitHub releases before pinning. Maximum practical RPS per worker depends on scenario cost and hardware and needs local benchmarking.
