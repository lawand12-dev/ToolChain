---
schema_version: "2.0.0"
id: "tech:bentoml"
record_revision: 1
kind: "library"
name: "BentoML"
aliases: ["BentoML"]
summary: "Apache-2.0 Python framework for packaging ML models into production APIs and containers with autoscaling deployment to Kubernetes or serverless."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "self-hosted", "api-first", "containers"]
maintainer:
  name: "BentoML"
  type: "company"
  url: "https://www.bentoml.com"
external_ids:
  context7_id: "/bentoml/BentoML"
  github_repo: "bentoml/BentoML"
  pypi_package: "bentoml"
  purl: "pkg:pypi/bentoml"
links:
  official_site: "https://www.bentoml.com"
  documentation: "https://docs.bentoml.com/"
  repository: "https://github.com/bentoml/BentoML"
  changelog: "https://github.com/bentoml/BentoML/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; BentoCloud hosting and infrastructure are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Model packaging (Bentos) plus serving runtime with adaptive batching and container/Kubernetes deployment targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.4.40"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-07-13"}]
  lts: null
fit:
  use_when:
    - {"statement": "You want to ship a Python model as a versioned API/container without hand-writing serving infrastructure.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need adaptive batching, GPU allocation, or one-command deployment from notebook to Kubernetes.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "Your runtime is a generic non-ML service; a plain web framework is simpler.", "evidence_ids": ["ev-001"]}
    - {"statement": "You standardised on KServe/Triton platform-wide and do not want a second serving path.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Packaging-to-production ergonomics trade against framework lock-in to BentoML's service model and release cadence.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:kserve", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Application-level model packaging/serving alternative to KServe's Kubernetes-native serving.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:triton", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python-first model serving alternative to the multi-framework Triton server.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "BentoML builds OCI container images for its packaged services.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiosqlite
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:cattrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:cloudpickle
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:python-json-logger
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:schema
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:tomli-w
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:watchfiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["network_socket", "gpu_compute", "filesystem_read_write"]
  trust_notes: "Pin bentoml and base images in the Bento; serve behind your gateway with auth, and scan built images like any container."
evidence:
  - {"id": "ev-001", "claim": "The bentoml/BentoML repository is Apache-2.0 licensed and describes BentoML for packaging and serving ML models.", "source_url": "https://github.com/bentoml/BentoML", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "BentoML documentation covers defining services, building Bentos, and deploying serving workloads.", "source_url": "https://docs.bentoml.com/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms bentoml latest stable version 1.4.40 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/bentoml/json","source_tier":"tier2_registry_advisory","version_scope":"1.4.40","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/bentoml/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/bentoml/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: aiohttp (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:aiosqlite for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: aiosqlite>=0.20.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: attrs>=22.2.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:cattrs for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: cattrs<23.2.0,>=22.1.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:click for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: click>=7.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:cloudpickle for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: cloudpickle>=2.0.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:fsspec for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: fsspec>=2025.7.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: httpx (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: jinja2>=3.0.1 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: numpy (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: packaging>=22.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pathspec for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: pathspec (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: prometheus-client>=0.10.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:psutil for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: psutil (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: pydantic<3 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: python-dateutil (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:python-json-logger for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: python-json-logger (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: python-multipart (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: pyyaml>=5.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: rich>=11.2.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:schema for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: schema (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:tomli-w for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: tomli-w (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: tomli>=1.1.0; python_version < "3.11" (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: uvicorn>=0.22.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-030
    claim: 'Staging draft evidence: relationship requires tech:watchfiles for tech:bentoml: PyPI requires_dist of bentoml@1.4.40: watchfiles>=0.15.0 (source: https://pypi.org/pypi/bentoml/json).'
    source_url: https://pypi.org/pypi/bentoml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Service-definition APIs changed across BentoML majors (legacy Service vs bentoml.service); pin docs to your major."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "bentoml"
  install_command: "pip install bentoml"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with your model framework (PyTorch/TF/sklearn); Docker for container builds"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# BentoML

## Overview
BentoML packages ML models and their dependencies into versioned, deployable units (Bentos) served through a Python-first API layer with adaptive batching and resource allocation. The same definition builds containers for Kubernetes/serverless targets or runs locally for testing, bridging notebook code and production APIs.

## When to use
- You want to ship a Python model as a versioned API/container without hand-writing serving infrastructure.
- You need adaptive batching, GPU allocation, or one-command deployment from notebook to Kubernetes.

## When to avoid
- Your runtime is a generic non-ML service; a plain web framework is simpler.
- You standardised on KServe/Triton platform-wide and do not want a second serving path.

## Installation and setup
Install BentoML with your model framework, define a service, then serve it:
```bash
pip install bentoml
# bentoml serve service:Classifier   (after creating service.py below)
```

## Configuration and usage
A minimal modern BentoML service definition:
```python
import bentoml


@bentoml.service
class Classifier:
    @bentoml.api
    def predict(self, text: str) -> str:
        return text.upper()


if __name__ == "__main__":
    bentoml.serve("service:Classifier")
```

## Limitations and trade-offs
- BentoML's service/resource model couples application code to its runtime lifecycle.
- Legacy (pre-1.4-style) and current service APIs differ; migration must be deliberate per major.

## Security and trust
- Gate built Bento images through vulnerability scanning and sign/pin digests before deployment.
- Put authentication/rate-limiting in your gateway; the serving API itself is a plain HTTP surface.

## Version notes
- Releases are versioned on GitHub/PyPI; pin bentoml with your model framework and base image per build.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The bentoml/BentoML repository is Apache-2.0 licensed and | https://github.com/bentoml/BentoML | 2026-12-11 |
| `ev-002` | BentoML documentation | https://docs.bentoml.com/ | 2026-12-11 |

**Unknowns:** Service-definition APIs changed across BentoML majors (legacy Service vs bentoml.service); pin docs to your major. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
