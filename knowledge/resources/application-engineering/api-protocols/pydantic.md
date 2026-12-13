---
schema_version: "2.0.0"
id: "tech:pydantic"
record_revision: 2
kind: "library"
name: "Pydantic"
aliases:
  - "pydantic"
  - "Pydantic v2"
summary: "Python data validation using type hints: define models once and get runtime parsing, coercion, and JSON Schema generation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags:
  - "open-source"
  - "python"
  - "typed"
maintainer:
  name: "Pydantic Team (Samuel Colvin et al.)"
  type: "community"
  url: "https://pydantic.dev"
external_ids:
  github_repo: "pydantic/pydantic"
  pypi_package: "pydantic"
  purl: "pkg:pypi/pydantic"
  context7_id: "/pydantic/pydantic"
links:
  official_site: "https://pydantic.dev"
  documentation: "https://docs.pydantic.dev/latest/"
  repository: "https://github.com/pydantic/pydantic"
  changelog: "https://github.com/pydantic/pydantic/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed PyPI library (Rust-powered pydantic-core); free for commercial use."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "v2.14.x is current; v1.10.27 (Oct 2026) was the final v1 release and v1 support ends after it."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.14.4"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://docs.pydantic.dev/latest/migration/"
fit:
  use_when:
    - statement: "You parse untrusted Python inputs into typed models with coercion and structured errors."
      evidence_ids:
        - "ev-002"
    - statement: "Your FastAPI or agent tool inputs/outputs need automatic JSON Schema generation from type hints."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need TypeScript runtime validation (use Zod) or pure ORM persistence (use SQLAlchemy)."
      evidence_ids:
        - "ev-002"
    - statement: "You must stay on Pydantic v1 semantics long-term; v1 support ended with v1.10.27."
      evidence_ids:
        - "ev-003"
  tradeoffs:
    - statement: "Lenient coercion is convenient but can mask upstream type bugs; use Strict mode at hostile boundaries."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:pydantic-ai"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "PydanticAI builds its typed agent inputs/outputs on Pydantic v2 models."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "FastAPI request/response models are Pydantic models with generated OpenAPI schemas."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:sqlalchemy"
    relation: "works_with"
    source_version_range: ">=2.0"
    target_version_range: null
    conditions: "Pydantic schemas validate API payloads while SQLAlchemy models persist rows."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:email-validator
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 6.8
  permissions_required: []
  trust_notes: "Validation is not authorization; enforce Strict types and size limits on untrusted payloads before model parsing."
evidence:
  - id: "ev-001"
    claim: "PyPI lists pydantic 2.14.4 with MIT license expression."
    source_url: "https://pypi.org/project/pydantic/"
    source_tier: "tier1_official_primary"
    version_scope: "2.14.4"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official docs cover BaseModel validation, coercion, JSON Schema generation, and settings management."
    source_url: "https://docs.pydantic.dev/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "GitHub releases show v2.14.4 (2026-11-19) latest and v1.10.27 as the last v1 release."
    source_url: "https://github.com/pydantic/pydantic/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.14.4"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub repository pydantic/pydantic is the official source, including the Rust pydantic-core."
    source_url: "https://github.com/pydantic/pydantic"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:email-validator for tech:pydantic: PyPI requires_dist of pydantic@2.14.4: email-validator>=2.0.0; extra == "email" (source: https://pypi.org/pypi/pydantic/json).'
    source_url: https://pypi.org/pypi/pydantic/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Python 3.15 support was initial in 2.14.0b1; verify wheel availability for newer CPython versions."
spec:
  package_ecosystem: "pypi"
  package_name: "pydantic"
  install_command: "pip install \"pydantic==2.14.4\""
  module_formats:
    - "wheel"
    - "sdist"
  runtime_requirements: "Python >=3.9 (see package metadata); pydantic-core ships compiled wheels"
  tree_shakeable: null
  typescript_types: "none"
  zero_dependencies: false
---

# Pydantic

## Overview
Pydantic is Python's standard data-validation library: annotate a `BaseModel` with type hints and get runtime parsing, coercion, structured errors, and JSON Schema generation. V2 (current 2.14.x) is built on the Rust `pydantic-core` for speed, powers FastAPI request/response models, and underpins PydanticAI's typed agent I/O. The v1 line ended with v1.10.27 in October 2026.

## When to use
- FastAPI payloads, agent tool arguments, settings loading (`BaseSettings` via pydantic-settings), and LLM structured outputs in Python.
- Any boundary where dict/JSON input must become a typed, validated object.

## When to avoid
- TypeScript/JavaScript stacks (Zod) or persistence-focused ORM work (SQLAlchemy).
- New code on v1 semantics; the `pydantic.v1` compatibility namespace is on its final release.

## Installation and setup
```bash
pip install "pydantic==2.14.4"
```

## Configuration and usage
```python
from pydantic import BaseModel, EmailStr, Field


class User(BaseModel):
    id: int
    name: str = Field(min_length=1)
    email: EmailStr

user = User.model_validate(
    {"id": "42", "name": "Ada", "email": "ada@example.com"}
)
print(user.model_dump_json())
```

`model_validate` raises a structured `ValidationError` listing every bad field.

## Limitations and trade-offs
- Default coercion (for example `"42"` to `int`) can hide upstream bugs; use `StrictInt`/`Strict` where inputs are hostile.
- Deeply nested aliases and discriminated unions need care to keep generated schemas clean.
- v1-to-v2 migration touches validators and config keys; budget a codemod pass.

## Security and trust
- Cap payload sizes before parsing deeply nested JSON.
- Treat validation success as shape-only: still enforce authz, quotas, and business rules.

## Version notes
- `2.14.4` is the latest verified stable release (2026-11-19); `1.10.27` was the final v1 release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI 2.14.4, MIT | PyPI project page | 2026-12-11 |
| `ev-002` | BaseModel validation and schemas | Pydantic docs | 2026-12-11 |
| `ev-003` | v2.14.4 latest; final v1 release | GitHub releases | 2026-12-11 |
| `ev-004` | Official source repository | GitHub pydantic/pydantic | 2026-12-11 |

**Unknowns:** Python 3.15 support was initial in 2.14.0b1; verify wheel availability for newer CPython versions.
