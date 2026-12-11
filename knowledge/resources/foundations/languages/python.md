---
schema_version: "2.0.0"
id: "tech:python"
record_revision: 1
kind: "language"
name: "Python"
aliases:
  - "CPython"
  - "Python 3"
summary: "High-level, dynamically typed general-purpose language with a broad standard library and dominant ecosystems in backend APIs, data engineering, automation, and AI/ML."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "python"
  - "extensible"
maintainer:
  name: "Python Software Foundation"
  type: "foundation"
  url: "https://www.python.org/psf-landing/"
external_ids:
  context7_id: "/python/cpython"
  github_repo: "python/cpython"
  wikidata_qid: "Q28865"
links:
  official_site: "https://www.python.org"
  documentation: "https://docs.python.org/3/"
  repository: "https://github.com/python/cpython"
  changelog: "https://docs.python.org/3/whatsnew/index.html"
  security_advisories: "https://www.python.org/news/security/"
license:
  spdx: "Python-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "PSF License (Python-2.0); free to run, embed, and distribute."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
  - "wasm"
  - "cross-platform"
languages:
  - "Python"
  - "C"
software_status:
  state: "active"
  replaced_by: null
  note: "Annual feature release cadence; each Python 3.x minor receives 5 years of maintenance and security fixes."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.15.0"
  lts: null
  tracked_majors:
    - major: "3.14"
      status: "supported"
      released_at: "2025-10-07"
      eol_at: null
      snapshot_path: null
      migration_url: "https://docs.python.org/3/whatsnew/3.15.html"
fit:
  use_when:
    - statement: "You are building AI/ML workflows, data pipelines, scientific computing tools, automation scripts, or rapid HTTP APIs leveraging PyPI's library ecosystem."
      evidence_ids:
        - "ev-002"
    - statement: "You want concise, readable code that can delegate compute-heavy kernels to C, C++, or Rust extension modules."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You need standalone, zero-dependency static native binaries or low-latency CPU-bound loops written purely in the host language."
      evidence_ids:
        - "ev-002"
    - statement: "Your deployment target is client-side web UIs running directly in end-user browsers without heavy runtime downloads."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Pure-Python CPU execution is substantially slower than compiled languages, pushing hot paths into C/Rust extensions or vectorized libraries."
      evidence_ids:
        - "ev-002"
    - statement: "Optional type annotations are ignored by the interpreter at runtime unless enforced via external type checkers and validation libraries."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:uv"
    relation: "works_with"
    source_version_range: ">=3.8"
    target_version_range: ">=0.5"
    conditions: "uv manages Python interpreter installs, virtual environments, lockfiles, and package resolution."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:ruff"
    relation: "works_with"
    source_version_range: ">=3.8"
    target_version_range: ">=0.8"
    conditions: "Ruff lints and formats Python codebases following PEP 8 and modern typing rules."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=3.10"
    target_version_range: ">=0.110"
    conditions: "FastAPI uses Python type hints and ASGI async support for request validation and OpenAPI generation."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "local_runtime_execution"
  trust_notes: "Avoid pickle.loads(), eval(), and shell=True with untrusted inputs; pin transitive PyPI packages with cryptographic hashes in lockfiles."
evidence:
  - id: "ev-001"
    claim: "CPython is distributed under the PSF License Agreement (SPDX Python-2.0)."
    source_url: "https://github.com/python/cpython/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Python 3 documentation covers dynamic typing, optional type hints, asyncio, C extension API, and the standard library."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Python Packaging User Guide and PEP standards define pyproject.toml workflows used by uv, Ruff, and ASGI frameworks such as FastAPI."
    source_url: "https://packaging.python.org/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Python 3 standard library reference documents bundled modules available without third-party installation."
    source_url: "https://docs.python.org/3/library/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Third-party C-extension wheel availability for newly released 3.15.x builds lags initial interpreter release by package."
spec:
  paradigms:
    - "multi-paradigm"
    - "object-oriented"
    - "imperative"
    - "functional"
  typing_discipline: "dynamic, strong, optional gradual static type hints (PEP 484)"
  memory_model: "reference counting with cyclic garbage collector"
  execution_modes:
    - "bytecode_interpreter"
    - "native_c_rust_extensions"
  standard_body: "Python Steering Council (PEP process)"
  package_ecosystems:
    - "PyPI"
    - "Conda"
  interop_targets:
    - "C/C++ API (ctypes, cffi, Cython)"
    - "Rust (PyO3)"
    - "WebAssembly (Pyodide)"
  edition_or_spec: "Python 3.x (PEP standards)"
---

# Python

## Overview
Python is an interpreted, dynamically typed programming language emphasizing readability, rapid iteration, and native interoperability with C, C++, and Rust extensions. Its standard library and the PyPI package ecosystem make it a primary choice for backend web services, data engineering, scientific computing, DevOps automation, and AI/ML engineering.

## When to use
- Backend APIs, ETL pipelines, and AI/ML services where PyPI libraries (NumPy, PyTorch, Pydantic, SQLAlchemy, FastAPI) shorten delivery time.
- Cross-platform automation scripts, test harnesses, and glue tooling that orchestrate external processes and cloud SDKs.
- Polyglot systems where Python coordinates high-level business logic while native extensions execute numeric or systems kernels.

## When to avoid
- Single-binary CLI distributions where bundling an interpreter complicates end-user installs.
- High-frequency, CPU-bound pure-language loops or multi-threaded compute workloads that cannot be offloaded to native extensions or multiprocessing.

## Installation and setup
Install Python via `uv` or official installers from `python.org`, and isolate every project in a virtual environment:

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate
```

With `uv` for pinned project environments:

```bash
uv python install 3.15
uv init my-service --python 3.15
```

## Configuration and usage
Define project metadata and dependencies in `pyproject.toml`:

```toml
[project]
name = "inventory-service"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
  "httpx>=0.27",
  "pydantic>=2.9",
]
```

Example typed async module:

```python
from dataclasses import dataclass
import asyncio


@dataclass(frozen=True, slots=True)
class HealthReport:
    service: str
    healthy: bool


async def check_service(name: str) -> HealthReport:
    await asyncio.sleep(0.01)
    return HealthReport(service=name, healthy=True)


if __name__ == "__main__":
    print(asyncio.run(check_service("api")))
```

## Limitations and trade-offs
- **Concurrency model:** Traditional CPython builds serialize bytecode execution under the Global Interpreter Lock (GIL); free-threaded builds remain opt-in and require C-extension compatibility checks.
- **Packaging fragmentation:** Historically split across `pip`, `venv`, `poetry`, and `conda`; standardizing on `pyproject.toml` with `uv` removes most environment drift.
- **Runtime typing:** Type annotations improve IDE analysis and static checks (`mypy`, `pyright`), but do not prevent runtime type errors on their own.

## Security and trust
- Never deserialize untrusted data with `pickle`, `marshal`, or `yaml.load()` without `SafeLoader`.
- Avoid `subprocess.run(..., shell=True)` with user-controlled strings; pass argument lists directly.
- Pin dependencies in a hashed lockfile (`uv.lock` or `pip --require-hashes`) and monitor `https://www.python.org/news/security/` plus PyPI OSV advisories.

## Version notes
- Latest verified stable release is `3.15.0` (observed 2026-12-01).
- Check binary wheel availability for scientific and compiled C/Rust dependencies before upgrading production services to a newly shipped `3.x.0` minor release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Python-2.0 (PSF) license | python/cpython LICENSE | 2026-12-01 |
| `ev-002` | Language semantics, typing, asyncio, C API | Official Python 3 docs | 2026-12-01 |
| `ev-003` | pyproject.toml and packaging standards | Python Packaging User Guide | 2026-12-01 |
| `ev-004` | Standard library reference | Python docs library | 2026-12-11 |

**Unknowns:** Third-party C-extension wheel availability for newly released 3.15.x builds lags initial interpreter release by package.
