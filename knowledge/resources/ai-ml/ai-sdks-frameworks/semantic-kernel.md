---
schema_version: 2.0.0
id: tech:semantic-kernel
record_revision: 1
kind: library
name: Semantic Kernel
aliases:
- semantic-kernel (Python)
summary: Microsoft's enterprise SDK for integrating LLM services, plugins, and planning into .NET and Python applications via a kernel abstraction.
primary_category: ai-ml
subcategory: ai-sdks-frameworks
tags:
- open-source
- llm-sdk
- python
- agent-framework
maintainer:
  name: Microsoft
  type: company
  url: https://microsoft.github.io/semantic-kernel
external_ids:
  pypi_package: semantic-kernel
  purl: pkg:pypi/semantic-kernel
  github_repo: microsoft/semantic-kernel
  context7_id: /microsoft/semantic-kernel
links:
  official_site: https://learn.microsoft.com/en-us/semantic-kernel/
  documentation: https://learn.microsoft.com/en-us/semantic-kernel/overview/
  repository: https://github.com/microsoft/semantic-kernel
  changelog: https://github.com/microsoft/semantic-kernel/releases
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source SDK; model providers such as Azure OpenAI/OpenAI are billed separately.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Python
- C#
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by Microsoft; Python 1.48.0 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.48.0
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: '2026-12-08'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build enterprise .NET/Python apps and want one kernel abstraction over model providers, plugins, and memory.
    evidence_ids:
    - ev-002
  - statement: You need Microsoft-oriented integration (Azure OpenAI, Microsoft 365 Copilot-adjacent patterns) with typed service registration.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a lightweight single-provider agent loop; the OpenAI Agents SDK or smolagents install less machinery.
    evidence_ids:
    - ev-002
  - statement: Your stack is TypeScript-only; Semantic Kernel's first-class SDKs are Python and .NET.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Enterprise-grade provider abstraction and governance hooks, traded against heavier concepts (kernel, services, planners) to learn.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: '>=1.48'
  target_version_range: null
  conditions: The pinned record covers the Python semantic-kernel package on PyPI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:openai-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Semantic Kernel connects to OpenAI/Azure OpenAI chat services through its connector packages.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: LangGraph is the alternative when explicit durable state graphs matter more than provider-pluggable kernels.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - outbound_network
  - workspace_read_write
  trust_notes: Semantic Kernel sends prompts to configured model providers; keep API keys in environment/secrets stores, review plugin functions as local code, and pin connector packages with the kernel.
evidence:
- id: ev-001
  claim: Semantic Kernel python-1.48.0 is published on GitHub by Microsoft under the MIT License.
  source_url: https://github.com/microsoft/semantic-kernel/releases/tag/python-1.48.0
  source_tier: tier1_official_primary
  version_scope: 1.48.0 (Python)
  observed_at: '2026-12-11'
- id: ev-002
  claim: Semantic Kernel documentation describes a kernel-based SDK for adding AI services, planners, and functions to .NET and Python applications.
  source_url: https://microsoft.github.io/semantic-kernel/
  source_tier: tier1_official_primary
  version_scope: 1.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the microsoft/semantic-kernel repository is the MIT License text.
  source_url: https://github.com/microsoft/semantic-kernel/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 1.48.0
  observed_at: '2026-12-11'
unknowns:
- The Python 1.48.0 line and the .NET release line version independently from the same repository; confirm which track your deployment pins before upgrading.
spec:
  package_ecosystem: PyPI
  package_name: semantic-kernel
  install_command: pip install semantic-kernel==1.48.0
  module_formats:
  - sdist
  - wheel
  runtime_requirements: Python 3.10+; provider connector packages as needed (for example Azure/OpenAI connectors)
  tree_shakeable: false
  typescript_types: none
  zero_dependencies: false
---


# Semantic Kernel

## Overview
Semantic Kernel is Microsoft's MIT-licensed SDK for embedding AI capabilities into enterprise applications. A `Kernel` registers AI services (chat completion, embeddings, text-to-image) from providers such as Azure OpenAI or OpenAI, and exposes pluggable functions and plugins that the kernel can invoke. This record pins the Python package line (1.48.0); the .NET packages version independently from the same repository.

## When to use
- Enterprise Python/.NET applications standardizing on Microsoft AI services behind a provider abstraction.
- Teams wanting governed plugin/functioncalling with service registration instead of ad-hoc SDK calls per provider.
- Internal copilots and document workflows inside Microsoft-centric estates.

## When to avoid
- Small TypeScript/Node agents where Vercel AI SDK or Mastra-style tooling installs lighter.
- Research prototypes that need raw provider APIs and no kernel/planner concepts.

## Installation and setup
Install the pinned Python package (add provider connector packages as needed):

```bash
pip install semantic-kernel==1.48.0
```

## Configuration and usage
Register a chat service on the kernel and invoke a prompt function; keep the API key in the environment:

```python
import asyncio
import os

from semantic_kernel import Kernel
from semantic_kernel.connectors.ai.open_ai import OpenAIChatCompletion


async def main() -> None:
    kernel = Kernel()
    kernel.add_service(
        OpenAIChatCompletion(
            service_id="default",
            api_key=os.environ["OPENAI_API_KEY"],
        )
    )

    result = await kernel.invoke(prompt="Summarize why kernel abstractions help in one sentence.")
    print(str(result))


if __name__ == "__main__":
    asyncio.run(main())
```
Surface kernel functions as importable plugins for agent workflows:
```python
from semantic_kernel import Kernel
from semantic_kernel.functions import kernel_function

class TimePlugin:
    @kernel_function(name="now", description="Get the current UTC time as text")
    def now(self) -> str:
        from datetime import datetime, timezone
        return datetime.now(timezone.utc).isoformat()
```

## Limitations and trade-offs
- Kernel, service, plugin, and planner concepts are a real learning curve for simple chat calls.
- Python and .NET release lines diverge in version numbers from one tag stream; pin the track you deploy.
- Connector coverage varies by provider capability (embeddings, streaming, tool calling), so verify per service.

## Security and trust
- Plugins are local Python code invoked by the model: audit every `@kernel_function` like any tool an LLM can call.
- Prompts and retrieved content leave to the configured provider; keep secrets and regulated data out of prompts by policy.

## Version notes
- `python-1.48.0` is the latest verified Python release as of 2026-12-11 (published 2026-12-08).
- Pin `semantic-kernel` and its connector packages together in your lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Semantic Kernel python-1.48.0 is published on GitHub by Microsoft under the MIT License. | https://github.com/microsoft/semantic-kernel/releases/tag/python-1.48.0 | 2026-12-11 |
| `ev-002` | Semantic Kernel documentation describes a kernel-based SDK for adding AI services, planners, and functions to .NET and Python applications. | https://microsoft.github.io/semantic-kernel/ | 2026-12-11 |
| `ev-003` | The LICENSE file in the microsoft/semantic-kernel repository is the MIT License text. | https://github.com/microsoft/semantic-kernel/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** The Python 1.48.0 line and the .NET release line version independently from the same repository; confirm which track your deployment pins before upgrading.
