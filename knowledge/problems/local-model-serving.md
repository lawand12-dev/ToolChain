---
schema_version: "1.0.0"
slug: "local-model-serving"
title: "Serving Open-Weight Models Locally"
domain: "ai-engineering"
summary: "Pick Ollama, llama.cpp, LM Studio, KoboldCpp, or vLLM by hardware and concurrency; pin model digests and quantization; benchmark on your prompts before pooling GPUs."
symptoms:
  - "The 'same' model answers differently across laptops because quantizations differ."
  - "CPU inference is fast enough for demos and unusable for the team."
  - "A model update changes behavior silently mid-sprint."
  - "GPU memory fills with one long context and every request queues."
pitfalls:
  - title: "Floating model tags"
    detail: "'latest' behind a tag can change weights under you. Pin digests (Ollama digests, HF revisions) in config and review updates deliberately."
  - title: "Demo hardware benchmarks"
    detail: "Apple-silicon unified memory, NVIDIA VRAM limits, and CPU RAM bandwidth produce wildly different tokens/sec. Benchmark on the slowest machine that must run it."
  - title: "One context size for all"
    detail: "Long contexts eat KV cache linearly. Set per-route context caps and measure quality at the cap you will actually serve."
  - title: "No fallback contract"
    detail: "Local-first stacks need an explicit degrade path (smaller local model, then hosted API) with the same request/response schema."
recommended_patterns:
  - "Start with Ollama/LM Studio for developer ergonomics; drop to llama.cpp when you need build-level control."
  - "Pin model digest + quantization + chat template as one reviewed unit."
  - "Benchmark tokens/sec and quality on golden prompts per hardware class; record both."
  - "Scale out to vLLM when concurrency or GPU sharing demands real serving infrastructure."
related_resource_ids:
  - "tech:ollama"
  - "tech:llama-cpp"
  - "tech:lm-studio"
  - "tech:koboldcpp"
  - "tech:jan"
  - "tech:localai"
  - "tech:vllm"
  - "tech:exllamav2"
verification_checklist:
  - "Every machine class reproduces benchmark scores within tolerance from pinned digests."
  - "Context caps enforced and measured at serving values."
  - "Model update drill: bump digest, re-run golden prompts, compare, roll back if worse."
  - "Fallback to hosted API works with identical request schema."
sources:
  - label: "Ollama documentation"
    url: "https://github.com/ollama/ollama"
  - label: "llama.cpp"
    url: "https://github.com/ggml-org/llama.cpp"
  - label: "vLLM documentation"
    url: "https://docs.vllm.ai/"
last_reviewed_at: "2026-12-11"
---

# Serving Open-Weight Models Locally

## Ergonomics first, engines second

Ollama and LM Studio get a team running models today; llama.cpp is the engine underneath when you need exotic hardware, custom samplers, or embedding into your own binary. KoboldCpp and Jan cover single-binary and offline-desktop niches. Engine choice follows the slowest machine that must serve, not the fastest benchmark online.

## Pin the unit that changes behavior

Behavior is a function of weights + quantization + chat template + sampling defaults. Record all four as one reviewed artifact (digest references help). A silent tag update is a production change with no review — treat floating tags accordingly.

## Context is a budget

KV cache grows with context length and concurrency multiplies it. Measure quality at the context cap you will actually serve per route, and make long-context a deliberate, separately-priced tier rather than the accidental default.

## Know when to graduate to vLLM

Local runners optimize single-user latency. The moment multiple services share GPUs, need continuous batching, or require SLOs, move the same pinned models to vLLM (or a hosted equivalent) behind the same OpenAI-compatible interface your code already targets.

## Review questions

- Which digest+quant+template is production running, exactly?
- What are tokens/sec and quality on the slowest supported machine?
- What breaks when context doubles?
- When did a model tag change under us, and how did we notice?
