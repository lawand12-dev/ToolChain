---
schema_version: "2.0.0"
id: "tech:uv"
record_revision: 1
kind: "runtime_toolchain"
name: "uv"
aliases:
  - "Astral uv"
summary: "Fast Rust-based Python package and project manager replacing pip, pip-tools, pipx, pyenv, and virtualenv with universal cross-platform lockfiles and managed Python installs."
primary_category: "foundations"
subcategory: "package-managers"
tags:
  - "open-source"
  - "package-manager"
  - "python"
  - "rust"
  - "cli-first"
maintainer:
  name: "Astral"
  type: "company"
  url: "https://astral.sh"
external_ids:
  context7_id: "/astral-sh/uv"
  crates_crate: "uv"
  purl: "pkg:pypi/uv"
  github_repo: "astral-sh/uv"
  pypi_package: "uv"
links:
  official_site: null
  documentation: "https://docs.astral.sh/uv/"
  repository: "https://github.com/astral-sh/uv"
  changelog: "https://github.com/astral-sh/uv/releases"
  security_advisories: "https://github.com/astral-sh/uv/security/advisories"
license:
  spdx: "MIT OR Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "Dual-licensed under MIT and Apache-2.0; free standalone CLI binary."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cross-platform"
languages:
  - "Rust"
  - "Python"
software_status:
  state: "active"
  replaced_by: null
  note: "Pre-1.0 SemVer with rapid release cadence and broad production adoption across Python projects."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.13.6"
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2024-02-15"}]
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": "2024-02-15"}]
fit:
  use_when:
    - statement: "You want one fast, deterministic CLI to install Python versions, resolve dependencies, maintain cross-platform uv.lock files, and run isolated project environments."
      evidence_ids:
        - "ev-002"
    - statement: "You want to cut CI install times and replace fragmented pip, venv, pyenv, pipx, and poetry scripts with standard pyproject.toml workflows."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your environment depends on Conda-only non-Python system binary packages (CUDA toolkits, GDAL system libs) managed exclusively via Conda channels."
      evidence_ids:
        - "ev-002"
    - statement: "Your organization requires strictly frozen 1.0+ SemVer guarantees before adopting new developer tooling."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Pre-1.0 versioning means minor releases occasionally refine CLI defaults or lockfile schema details, so CI should pin an exact uv version."
      evidence_ids:
        - "ev-001"
    - statement: "Strict PEP 508 and PEP 621 metadata validation can reject malformed legacy setup.py distributions that pip previously tolerated."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: ">=3.8"
    conditions: "uv downloads managed CPython builds and creates isolated virtual environments for Python projects."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:ruff"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: ">=0.8"
    conditions: "uvx ruff and uv run ruff execute Ruff inside pinned Python projects without global environment conflicts."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=0.5"
    target_version_range: ">=0.110"
    conditions: "uv manages FastAPI dependencies, lockfiles, and Docker production sync for ASGI deployments."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "filesystem_read_write"
    - "network_outbound"
  trust_notes: "Commit uv.lock with cryptographic artifact hashes, run uv sync --locked in CI, and avoid unverified third-party package indexes."
evidence:
  - id: "ev-001"
    claim: "uv is dual-licensed under MIT and Apache-2.0 in astral-sh/uv on GitHub."
    source_url: "https://github.com/astral-sh/uv/blob/main/LICENSE-MIT"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Astral uv documentation covers Python version management, universal uv.lock resolution, workspaces, uvx tools, and pip-compatible commands."
    source_url: "https://docs.astral.sh/uv/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "uv tool execution (uvx / uv run) runs standalone Python CLI tools such as Ruff in isolated cached environments."
    source_url: "https://docs.astral.sh/uv/guides/tools/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official uv feature guide lists package installation, resolving, running, and tool management capabilities."
    source_url: "https://docs.astral.sh/uv/getting-started/features/"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/uv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-006
    claim: "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/uv/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - "Exact timeline for a 1.0.0 stability milestone has not been announced in this revision."
spec:
  role: "package_manager"
  target_languages:
    - "Python"
  install_methods:
    - "standalone_script"
    - "homebrew"
    - "pypi"
    - "cargo"
    - "docker"
  lockfile_formats:
    - "uv.lock"
    - "requirements.txt"
  supported_specs:
    - "PEP 508"
    - "PEP 621 (pyproject.toml)"
    - "PEP 723 (inline script metadata)"
    - "PEP 735 (dependency-groups)"
  native_targets:
    - "linux-x64"
    - "linux-arm64"
    - "darwin-arm64"
    - "darwin-x64"
    - "win-x64"
---

# uv

## Overview
uv is a single-binary Python package, environment, and project manager written in Rust by Astral. It consolidates the roles of `pip`, `pip-tools`, `pipx`, `virtualenv`, and `pyenv` into one high-speed resolver with a global wheel cache, Cargo-style workspaces, and cross-platform `uv.lock` lockfiles.

## When to use
- New or existing Python services, data pipelines, and monorepos seeking deterministic, fast dependency resolution across macOS, Linux, and Windows.
- Docker and CI builds where cold dependency installs previously took minutes under `pip`.
- Running ephemeral Python CLI tools (`uvx ruff check`) or single-file PEP 723 scripts with inline dependency headers.

## When to avoid
- Environments whose core native dependencies are only packaged as Conda binaries rather than PyPI wheels (compare Pixi or Conda).
- Air-gapped corporate environments that cannot yet adopt a pre-1.0 binary toolchain without internal packaging approval.

## Installation and setup
Install the standalone binary without requiring a pre-existing Python installation:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv --version
```

Initialize a project, add dependencies, and generate `uv.lock`:

```bash
uv init api-service --python 3.13
cd api-service
uv add fastapi uvicorn pydantic
uv add --dev pytest ruff
```

## Configuration and usage
Configure standard `pyproject.toml` metadata, dependency groups, and workspace members:

```toml
[project]
name = "api-service"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
  "fastapi>=0.117.0",
  "uvicorn>=0.32.0",
]

[dependency-groups]
dev = [
  "pytest>=8.3",
  "ruff>=0.8",
]

[tool.uv]
default-groups = ["dev"]
```

Deterministic production Docker install using `uv sync --locked --no-dev`:

```dockerfile
FROM ghcr.io/astral-sh/uv:0.13.6-python3.13-bookworm-slim
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project
COPY src ./src
CMD ["uv", "run", "--no-sync", "uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Limitations and trade-offs
- **Pre-1.0 cadence:** Minor `0.x` releases arrive frequently; pin `uv` in Dockerfiles and CI workflows to guarantee identical resolution behavior.
- **Strict standards enforcement:** Legacy packages with invalid wheel metadata or dynamic `setup.py` side effects can fail resolution until fixed or overridden via `[tool.uv.override-dependencies]`.
- **PyPI focus:** uv targets Python wheels and sdists rather than general non-Python OS package channels.

## Security and trust
- `uv.lock` records SHA-256 hashes for every resolved wheel and source distribution; enforce `uv sync --locked` (or `--frozen`) in CI and production container builds.
- Restrict private indexes explicitly with `explicit = true` in `[[tool.uv.index]]` to prevent dependency confusion attacks across public PyPI and internal registries.
- Monitor advisories at `https://github.com/astral-sh/uv/security/advisories`.

## Version notes
- Latest verified stable release is `0.13.6` (observed 2026-12-01).
- Review changelog entries when upgrading minor `0.x` versions in monorepos using `[tool.uv.workspace]`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT OR Apache-2.0 dual license | astral-sh/uv LICENSE-MIT | 2026-12-01 |
| `ev-002` | Universal lockfile, Python manager, workspaces | docs.astral.sh/uv | 2026-12-01 |
| `ev-003` | Isolated CLI tool execution (`uvx`) | Astral uv tools guide | 2026-12-01 |
| `ev-004` | Installer and tool features list | uv features guide | 2026-12-11 |

**Unknowns:** Exact timeline for a 1.0.0 stability milestone has not been announced in this revision.
