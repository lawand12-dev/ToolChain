---
schema_version: "2.0.0"
id: "tech:clearml"
record_revision: 1
kind: "library"
name: "ClearML"
aliases: ["ClearML Platform"]
summary: "Apache-2.0 MLOps platform and Python SDK for experiment tracking, data/model versioning, and remote training orchestration."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "self-hosted", "python", "observability", "workflows", "ci-cd"]
maintainer:
  name: "ClearML"
  type: "company"
  url: "https://clear.ml"
external_ids:
  github_repo: "clearml/clearml-server"
  pypi_package: "clearml"
  purl: "pkg:pypi/clearml"
links:
  official_site: "https://clear.ml"
  documentation: "https://docs.clearml.io"
  repository: "https://github.com/clearml/clearml-server"
  changelog: "https://github.com/clearml/clearml-server/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server/SDK free to self-host; ClearML hosted cloud tiers are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Full MLOps stack (tracking, artifact/data versioning, agents/queues for remote runs); hosted or self-hosted server."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.4.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2020-12-22'
    - major: '1'
      status: unknown
      released_at: '2021-05-03'
    - major: '2'
      status: current
      released_at: '2025-05-22'
fit:
  use_when:
    - {"statement": "You want experiment tracking plus remote-training queues/agents in one self-hostable platform.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need data/model versioning and reproducible remote runs tracked from Python code.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You only need lightweight local experiment logging; MLflow's simpler tracking may suffice.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "Your policy forbids hosted MLOps and you cannot operate the ClearML server stack.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Integrated tracking+orchestration trades against operating server/agents or hosted data-boundary review.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:mlflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "MLOps platform alternative adding remote execution/agents to experiment tracking.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lighter self-hostable MLOps alternative to Kubernetes-native pipeline platforms.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
security:
  execution_model: "network_service"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_access", "api_key", "filesystem_read_write"]
  trust_notes: "Scope ClearML credentials per workspace, scrub secrets from logged params/artifacts, and restrict self-hosted server access."
evidence:
  - {"id": "ev-001", "claim": "The clearml/clearml-server repository is Apache-2.0 licensed and presents the ClearML MLOps server.", "source_url": "https://github.com/clearml/clearml-server", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "ClearML documentation covers experiment tracking, data/model versioning, and remote execution.", "source_url": "https://docs.clearml.io", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms clearml latest stable version 2.4.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/clearml/json","source_tier":"tier2_registry_advisory","version_scope":"2.4.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:clearml: versions.tracked_majors (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:clearml: PyPI requires_dist of clearml@2.4.2: attrs>=18.0 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:clearml: PyPI requires_dist of clearml@2.4.2: jsonschema>=2.6.0 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:clearml: PyPI requires_dist of clearml@2.4.2: psutil>=3.4.2 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pyparsing for tech:clearml: PyPI requires_dist of clearml@2.4.2: pyparsing>=2.0.3 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:clearml: PyPI requires_dist of clearml@2.4.2: python-dateutil>=2.6.1 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:clearml: PyPI requires_dist of clearml@2.4.2: pyjwt<3.0.0,>=2.4.0 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:clearml: PyPI requires_dist of clearml@2.4.2: PyYAML>=3.12 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:clearml: PyPI requires_dist of clearml@2.4.2: urllib3>=1.21.1 (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:clearml: PyPI requires_dist of clearml@2.4.2: numpy<1.20,>=1.19.5; python_version < "3.7" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:clearml: PyPI requires_dist of clearml@2.4.2: Pillow>=7.0.0; python_version < "3.8" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:clearml: PyPI requires_dist of clearml@2.4.2: requests>=2.20.0; python_version < "3.8" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:clearml: PyPI requires_dist of clearml@2.4.2: fastapi>=0.115.2; extra == "router" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:clearml: PyPI requires_dist of clearml@2.4.2: uvicorn>=0.31.1; extra == "router" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:clearml: PyPI requires_dist of clearml@2.4.2: httpx>=0.27.2; extra == "router" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:clearml: PyPI requires_dist of clearml@2.4.2: websockets>=10.4; extra == "router" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:clearml: PyPI requires_dist of clearml@2.4.2: boto3>=1.9; extra == "s3" (source: https://pypi.org/pypi/clearml/json).'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/clearml/json). pypi releases: major 0 last published 2021-04-11; major 2 first published 2025-04-20; zero publishes since'
    source_url: https://pypi.org/pypi/clearml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Hosted tiers, agent topologies, and storage backends change over time; verify server/hardware requirements at deployment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "clearml"
  install_command: "pip install clearml"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python SDK against hosted ClearML or a self-hosted clearml-server (Docker); pin SDK and server together"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# ClearML

## Overview
ClearML is an Apache-2.0 MLOps platform with a Python SDK for experiment tracking, data/model versioning, and remote training orchestration. It runs as hosted cloud or a self-hosted server with agents executing queued runs on your machines, so experiments are reproducible and remotely reproducible from code rather than notebook folklore.

## When to use
- You want experiment tracking plus remote-training queues/agents in one self-hostable platform.
- You need data/model versioning and reproducible remote runs tracked from Python code.

## When to avoid
- You only need lightweight local experiment logging; MLflow's simpler tracking may suffice.
- Your policy forbids hosted MLOps and you cannot operate the ClearML server stack.

## Installation and setup
Install the SDK and configure it for hosted or self-hosted ClearML:
```bash
pip install clearml
clearml-init
```

## Configuration and usage
Log a tracked experiment from Python:
```python
from clearml import Task

task = Task.init(project_name="mlops", task_name="baseline")
task.get_logger().report_scalar("loss", "train", value=0.42, iteration=1)
print("Logged to ClearML:", task.get_task_id())
```

## Limitations and trade-offs
- Full-stack value requires running agents/queues and a server (or accepting hosted data flow and tiers).
- SDK/server version skew and storage backends must be pinned and tested as one deployment.

## Security and trust
- Scope API credentials per workspace/environment and redact secrets from logged parameters/artifacts.
- For self-hosted ClearML, restrict server/console access and back up its stores like any internal service.

## Version notes
- Releases are versioned on GitHub/PyPI; pin clearml SDK and clearml-server versions together on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ClearML server repository | https://github.com/clearml/clearml-server | 2026-12-11 |
| `ev-002` | ClearML documentation | https://docs.clearml.io | 2026-12-11 |

**Unknowns:** Hosted tiers, agent topologies, and storage backends change over time; verify server/hardware requirements at deployment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
