---
schema_version: "2.0.0"
id: "tech:deepseek-r1"
record_revision: 1
kind: "ai_model"
name: "DeepSeek-R1"
aliases: ["DeepSeek R1", "deepseek-r1"]
summary: "DeepSeek open-weight reasoning LLM (671B total, 37B active per token) trained with reinforcement learning for math, coding, and logic, with a 131072-token context."
primary_category: "ai-ml"
subcategory: "open-weight-models"
tags: ["open-weights", "llm", "self-hosted", "gpu-inference", "local-inference", "open-source"]
maintainer:
  name: "DeepSeek AI"
  type: "company"
  url: "https://www.deepseek.com"
external_ids:
  github_repo: "deepseek-ai/DeepSeek-R1"
links:
  official_site: "https://huggingface.co/deepseek-ai/DeepSeek-R1"
  documentation: "https://api-docs.deepseek.com"
  repository: "https://github.com/deepseek-ai/DeepSeek-R1"
  changelog: null
  pricing: "https://api-docs.deepseek.com/quick_start/pricing"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed weights downloadable for self-hosting; hosted API access and GPU compute are paid separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Reasoning model family includes distilled dense variants (for example Qwen/Llama distills) alongside the full 671B MoE checkpoint."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.0.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {"statement": "You want strong open-weight reasoning for math, code, and logic that you can self-host under the MIT licence.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need long-context reasoning traces and can budget for verbose chain-of-thought output tokens.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You lack multi-GPU capacity for the full checkpoint and the distilled variants do not meet quality needs.", "evidence_ids": ["ev-001"]}
    - {"statement": "You need low-latency short answers where reasoning-token verbosity would dominate cost.", "evidence_ids": ["ev-001"]}
  tradeoffs:
    - {"statement": "Frontier-class open reasoning and MIT weights trade against large GPU footprint and long, token-heavy reasoning outputs.", "evidence_ids": ["ev-001"]}
relationships:
  - {"target_id": "tech:vllm", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "vLLM serves DeepSeek-R1 checkpoints for self-hosted production inference.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:sglang", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "SGLang serves DeepSeek-R1 checkpoints as an alternative self-hosted inference engine.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:ollama", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Distilled R1 variants run locally through Ollama on smaller hardware.", "status": "conditional", "evidence_ids": ["ev-001"]}
  - {"target_id": "tech:deepseek", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Detailed record for the R1 reasoning checkpoint; the DeepSeek family record also covers R1 alongside V3.", "status": "conditional", "evidence_ids": ["ev-001"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpu_compute", "filesystem_read"]
  trust_notes: "Self-host pinned safetensors weights inside your VPC if residency rules forbid the vendor API; avoid untrusted pickle checkpoints and unreviewed model code."
evidence:
  - {"id": "ev-001", "claim": "DeepSeek-R1 model card describes the RL-trained reasoning model with 128K-class context and MIT-licensed weights on Hugging Face.", "source_url": "https://huggingface.co/deepseek-ai/DeepSeek-R1", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Amazon Bedrock's DeepSeek-R1 model card lists a 128K-token context window and 8K max output tokens for that hosted deployment.", "source_url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-deepseek-deepseek-r1.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:deepseek-r1: versions.latest_stable (source: https://github.com/deepseek-ai/DeepSeek-R1/releases/tag/v1.0.0).'
    source_url: https://github.com/deepseek-ai/DeepSeek-R1/releases/tag/v1.0.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "context_window_tokens is recorded conservatively as 131072 per the checkpoint configuration; hosted deployments may expose 128K (131072-class) limits, so confirm per endpoint."
  - "max_output_tokens is recorded as 8192, matching a documented hosted cap; self-hosted generation limits depend on sampler settings and remaining context."
  - "Exact reasoning quality and latency vary by checkpoint (full vs distilled) and quantization; benchmark on your workload."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  modality_in: ["text"]
  modality_out: ["text"]
  weights_availability: "open_weights"
  context_window_tokens: 131072
  max_output_tokens: 8192
  parameter_count: "671B total, 37B active per token (MoE)"
  tool_calling: null
  structured_outputs: null
  quantization_formats: []
  hosting_providers: ["vllm", "sglang", "ollama (distilled variants)"]
  knowledge_cutoff: null
---

# DeepSeek-R1

## Overview
DeepSeek-R1 is DeepSeek's open-weight reasoning model trained with large-scale reinforcement learning to produce long chain-of-thought before answering math, coding, and logic problems. The full checkpoint is a 671B-parameter Mixture-of-Experts model (37B active per token) released under MIT, with smaller distilled variants for constrained hardware.

## When to use
- Hard reasoning, maths, and code tasks where explicit chain-of-thought improves accuracy and you can self-host.
- Private-VPC reasoning workloads that need long context and MIT-licensed weights.

## When to avoid
- Short factual lookups or chat where reasoning verbosity wastes latency and tokens.
- Single-GPU deployments attempting the full 671B checkpoint without quantization or a distilled variant.

## Installation and setup
Serve the checkpoint with a production inference engine, or run a distilled variant locally:
```bash
# Serve the full checkpoint (multi-GPU): vllm serve deepseek-ai/DeepSeek-R1 --tensor-parallel-size 8
# Or run a distilled variant locally: ollama run deepseek-r1:14b
```

## Configuration and usage
Call a locally served R1 endpoint through any OpenAI-compatible client:
```python
import os
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key=os.environ.get("LOCAL_API_KEY", "local"))
resp = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-R1",
    messages=[{"role": "user", "content": "Prove that the sum of the first n odd numbers is n squared."}],
    temperature=0.6,
)
print(resp.choices[0].message.content)
```

## Limitations and trade-offs
- Reasoning outputs are long: budget context and output tokens for thinking traces, not just final answers.
- Full checkpoint requires a multi-GPU footprint (FP8/BF16); distilled variants trade quality for accessibility.

## Security and trust
- Download safetensors weights pinned to an exact revision and verify hashes before serving.
- Keep chain-of-thought traces containing sensitive inputs inside your boundary; do not log them to third-party analytics unchecked.

## Version notes
- Checkpoint family is unversioned as a product; pin the exact model revision (full R1 or a named distill) at adoption.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DeepSeek-R1 model card | https://huggingface.co/deepseek-ai/DeepSeek-R1 | 2026-12-11 |
| `ev-002` | Bedrock DeepSeek-R1 model card | https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-deepseek-deepseek-r1.html | 2026-12-11 |

**Unknowns:** context_window_tokens is recorded conservatively as 131072 per the checkpoint configuration; hosted deployments may expose 128K (131072-class) limits, so confirm per endpoint. max_output_tokens is recorded as 8192, matching a documented hosted cap; self-hosted generation limits depend on sampler settings and remaining context. Exact reasoning quality and latency vary by checkpoint (full vs distilled) and quantization; benchmark on your workload. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
