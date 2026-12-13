---
schema_version: "2.0.0"
id: "tech:e2b"
record_revision: 1
kind: "cloud_service"
name: "E2B"
aliases:
  - "E2B Sandbox"
  - "e2b-code-interpreter"
summary: "Open-source Firecracker microVM cloud sandbox platform and SDK for safely executing untrusted AI-generated code, shell commands, and filesystem workflows."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags:
  - "open-source"
  - "sandbox"
  - "self-hosted"
  - "managed-saas"
  - "free-tier"
  - "api-first"
  - "python"
  - "typescript"
  - "security"
maintainer:
  name: "E2B (FoundryLabs, Inc.)"
  type: "company"
  url: "https://e2b.dev"
external_ids:
  context7_id: "/e2b-dev/code-interpreter"
  purl: "pkg:pypi/e2b-code-interpreter"
  github_repo: "e2b-dev/code-interpreter"
  pypi_package: "e2b-code-interpreter"
links:
  official_site: "https://e2b.dev"
  documentation: "https://docs.e2b.dev/"
  repository: "https://github.com/e2b-dev/code-interpreter"
  changelog: "https://github.com/e2b-dev/code-interpreter/releases"
  pricing: "https://e2b.dev/pricing"
  security_advisories: "https://github.com/e2b-dev/code-interpreter/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "Apache-2.0 SDKs and self-hostable infrastructure; E2B managed cloud offers a Hobby tier with starter credits and usage-based per-second vCPU/RAM billing."
  status: "verified"
  evidence_ids:
    - "ev-001"
    - "ev-002"
    - "ev-005"
  tiers:
    - name: "Hobby"
      price_usd_month: 0
      summary: "Free tier with $100 one-time usage credit and 10 concurrent sandboxes, usage billed per second."
    - name: "Pro"
      price_usd_month: 150
      summary: "$150 per month plus usage costs, 100 concurrent sandboxes included."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom deployment and billing via sales contact."
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Python"
  - "TypeScript"
  - "JavaScript"
software_status:
  state: "active"
  replaced_by: null
  note: "v1.0.0 stable Code Interpreter SDK and managed Firecracker microVM sandbox API."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.0.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "Your AI agents execute untrusted LLM-generated Python, JavaScript, or shell commands and need hardware-virtualized Firecracker microVM isolation instead of shared host containers."
      evidence_ids:
        - "ev-002"
    - statement: "You need fast sub-second sandbox startup with persistent stateful Jupyter-like execution, file upload/download, and custom Dockerfile templates."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You are executing trusted first-party application code where standard Docker containers or serverless functions add lower cost and latency."
      evidence_ids:
        - "ev-002"
    - statement: "You need GPU-accelerated training or heavy multi-GPU CUDA workloads inside ephemeral sandboxes."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Self-hosting E2B requires bare-metal Linux hosts with KVM virtualization support (such as AWS bare-metal or GCP nested virtualization), raising ops complexity vs E2B Cloud."
      evidence_ids:
        - "ev-002"
    - statement: "Ephemeral sandboxes terminate after their configured timeout unless explicitly paused or persisted, so outputs must be exported before teardown."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=3.9"
    conditions: "Official e2b-code-interpreter Python SDK manages sandbox lifecycles, stateful code execution, and file I/O."
    status: "verified"
    evidence_ids:
      - "ev-001"
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=5.0"
    conditions: "Official @e2b/code-interpreter TypeScript/Node.js SDK provides async sandbox control and stdout/stderr streaming."
    status: "verified"
    evidence_ids:
      - "ev-001"
      - "ev-002"
  - target_id: "tech:langgraph"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=1.0"
    conditions: "Commonly bound as an isolated code-execution tool node inside LangGraph coding and data-analysis agents."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required:
    - "e2b_api_key"
    - "outbound_https"
  trust_notes: "Never inject long-lived production secrets or database root credentials into a sandbox running LLM-generated code; enforce strict timeouts, egress controls, and explicit sandbox.kill() cleanup."
evidence:
  - id: "ev-001"
    claim: "E2B Code Interpreter is Apache-2.0 licensed on GitHub with verified stable release 1.0.0."
    source_url: "https://github.com/e2b-dev/code-interpreter"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.0"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official E2B documentation confirms Firecracker microVM isolation, stateful code execution, custom Dockerfile templates, Python/TypeScript SDKs, and self-hosting."
    source_url: "https://docs.e2b.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official changelog or releases page for E2B lists versioned releases and changes."
    source_url: "https://github.com/e2b-dev/code-interpreter/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for E2B describes the product, its features, and intended use."
    source_url: "https://e2b.dev"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official E2B pricing page lists Hobby free with usage credits, Pro at $150 per month plus usage, and custom Enterprise."
    source_url: "https://e2b.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:e2b: PyPI requires_dist of e2b-code-interpreter@2.11.14: httpx<1.0.0,>=0.20.0 (source: https://pypi.org/pypi/e2b-code-interpreter/json).'
    source_url: https://pypi.org/pypi/e2b-code-interpreter/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:e2b: PyPI requires_dist of e2b-code-interpreter@2.11.14: attrs>=21.3.0 (source: https://pypi.org/pypi/e2b-code-interpreter/json).'
    source_url: https://pypi.org/pypi/e2b-code-interpreter/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact E2B Cloud per-second vCPU/RAM pricing, maximum session durations, and enterprise SOC 2 / BYOC terms should be verified on e2b.dev/pricing."
spec:
  service_model: "iaas"
  self_hostable: true
  api_styles:
    - "rest_http"
    - "python_sdk"
    - "typescript_sdk"
    - "cli"
  auth_methods:
    - "api_key"
  regions_summary: "E2B managed cloud infrastructure plus self-hosted Firecracker deployment on KVM-enabled Linux hosts"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Hobby tier includes starter cloud credits and limited concurrent sandboxes; paid tiers increase concurrency and timeout ceilings."
  data_portability: "High; sandbox templates are built from standard Dockerfiles and workspace files can be uploaded or downloaded over SDK APIs."
---

# E2B

## Overview
E2B is an Apache-2.0 sandbox cloud and SDK engineered to run untrusted, AI-generated code inside isolated Linux Firecracker microVMs. Each sandbox boots in under a second with its own Linux kernel, filesystem, process table, and stateful Jupyter-compatible code interpreter, giving coding and data-analysis agents a safe execution environment without risking the host operating system or other tenants.

## When to use
- Coding agents, data-analysis copilots, and SWE benchmarks executing untrusted Python, Node.js, or bash scripts produced by an LLM.
- Multi-tenant SaaS products needing stronger kernel-level isolation than standard shared-kernel Docker containers.
- Workflows that require custom pre-baked Python/system package environments defined via standard Dockerfiles (`e2b template build`).

## When to avoid
- Trusted internal batch scripts or CI pipelines where ordinary containers or serverless compute are cheaper and simpler.
- Workloads requiring direct local filesystem access on a developer's laptop or dedicated GPU passthrough for deep-learning training.

## Installation and setup
```bash
# Python SDK
pip install e2b-code-interpreter

# TypeScript / Node.js SDK
npm install @e2b/code-interpreter

# CLI for building custom sandbox templates
npm install -g @e2b/cli
```

Configure the API key via environment variable:

```bash
export E2B_API_KEY="e2b_..."
```

## Configuration and usage
Create a short-lived sandbox, upload input data, run stateful Python code, and ensure teardown via a context manager:

```python
from e2b_code_interpreter import Sandbox

with Sandbox.create(timeout=120) as sandbox:
    sandbox.files.write("/home/user/metrics.csv", "day,errors\n1,4\n2,1\n3,9\n")
    execution = sandbox.run_code("""
import csv
with open('/home/user/metrics.csv') as f:
    rows = list(csv.DictReader(f))
total = sum(int(r['errors']) for r in rows)
print(f"Total errors: {total}")
total
""")
    print("STDOUT:", execution.logs.stdout)
    print("RESULT:", execution.text)
```

TypeScript equivalent with explicit `try / finally` cleanup:

```typescript
import { Sandbox } from "@e2b/code-interpreter";

const sandbox = await Sandbox.create({ timeoutMs: 120_000 });
try {
  const exec = await sandbox.runCode("print(sum(range(100)))");
  console.log(exec.logs.stdout);
} finally {
  await sandbox.kill();
}
```

## Limitations and trade-offs
- **Ephemeral lifecycle:** Sandboxes auto-terminate when their timeout expires; persist generated artifacts (charts, CSVs, patches) back to your application storage before closing.
- **Self-hosting hardware requirement:** Because E2B uses Firecracker microVMs, self-hosting requires bare-metal Linux servers or cloud instances supporting nested KVM virtualization.
- **Network egress risk:** By default, a sandbox may have outbound internet access unless restricted; untrusted code can attempt SSRF or data exfiltration if secrets are placed inside the VM.

## Security and trust
- Treat everything inside the sandbox filesystem and environment variables as visible to untrusted code: never pass production DB credentials or admin API keys into the sandbox.
- Always wrap sandbox creation in `with` / `try...finally` blocks with explicit `timeout` caps so leaked sandboxes cannot accrue runaway cloud charges.
- Restrict outbound network access when executing untrusted code over sensitive customer datasets.
- Track advisories at `https://github.com/e2b-dev/code-interpreter/security/advisories`.

## Version notes
- **v1.0.0 (verified 2026-12-01):** Stable v1 SDK (`e2b-code-interpreter` / `@e2b/code-interpreter`) unifying stateful interpreter execution, filesystem operations, process execution, and sandbox pause/resume APIs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0 license and `1.0.0` SDK release | E2B Code Interpreter GitHub | 2026-12-01 |
| `ev-002` | Firecracker microVMs, templates, SDKs, self-hosting | E2B official docs | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Live E2B Cloud vCPU/RAM per-second rates, concurrency quotas, and compliance certifications should be verified on `https://e2b.dev/pricing`.
