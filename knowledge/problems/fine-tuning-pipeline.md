---
schema_version: "1.0.0"
slug: "fine-tuning-pipeline"
title: "Fine-Tuning Pipelines That Reproduce"
domain: "ai-engineering"
summary: "Pin dataset, base model, and training config; train with PEFT/LoRA via TRL or Axolotl on PyTorch; and gate promotion with held-out evals, not vibes from a few samples."
symptoms:
  - "A fine-tune looks great on three examples and regresses silently on real traffic."
  - "Nobody can rebuild last month's checkpoint because the dataset changed in place."
  - "Training runs OOM or crawl because batch, context, and precision were guessed."
  - "The adapter and tokenizer versions in production no longer match."
pitfalls:
  - title: "Evaluating on training data"
    detail: "Held-in examples measure memorization. Keep a frozen held-out set the training job never sees, and score every candidate on it."
  - title: "Unpinned data and base model"
    detail: "Datasets edited in place and floating model tags make runs irreproducible. Hash the dataset file and pin the base revision."
  - title: "Full fine-tune by default"
    detail: "Most style/behavior adaptations fit PEFT/LoRA adapters at a fraction of memory and storage. Reserve full fine-tuning for capability gaps adapters cannot close."
  - title: "No tokenizer/config parity check"
    detail: "Serving an adapter with a different tokenizer or chat template than training produces confident garbage that unit tests miss."
recommended_patterns:
  - "Version the dataset as an immutable file with a content hash recorded in the run config."
  - "Start with LoRA/QLoRA via PEFT with TRL, Axolotl, or LLaMA Factory and only escalate if evals demand it."
  - "Log base revision, adapter config, seed, and hardware; checkpoint adapters, not just final merges."
  - "Promote only when held-out evals beat the current production model by the agreed margin."
related_resource_ids:
  - "tech:pytorch"
  - "tech:transformers"
  - "tech:peft"
  - "tech:trl"
  - "tech:axolotl"
  - "tech:unsloth"
  - "tech:llamafactory"
  - "tech:deepspeed"
  - "tech:accelerate"
verification_checklist:
  - "Rebuilding from the recorded config and dataset hash reproduces the eval scores within tolerance."
  - "Held-out eval set is disjoint from training data and unchanged between candidates."
  - "Adapter loads in the serving engine with the pinned tokenizer and chat template."
  - "Rollback to the previous production checkpoint is one config change."
sources:
  - label: "Hugging Face PEFT documentation"
    url: "https://huggingface.co/docs/peft/"
  - label: "Hugging Face TRL documentation"
    url: "https://huggingface.co/docs/trl/"
  - label: "PyTorch documentation"
    url: "https://pytorch.org/docs/"
last_reviewed_at: "2026-12-11"
---

# Fine-Tuning Pipelines That Reproduce

## Pin the inputs

A training run is defined by three immutable inputs: the base model revision, the dataset file (hash it), and the training configuration. Record all three plus the seed in the run metadata. If any input can change silently, the run cannot be audited or reproduced.

## Start with adapters

PEFT methods such as LoRA adapt behavior while training a small fraction of parameters, cutting memory, checkpoint size, and forgetting risk. TRL, Axolotl, Unsloth, and LLaMA Factory all drive this loop on PyTorch; escalate to full fine-tuning (with DeepSpeed/Accelerate for sharding) only when held-out evals show adapters cannot close the gap.

## Evaluate held-out, promote on evidence

Keep a frozen eval set out of training. Score every candidate checkpoint on it and compare against the production baseline before promotion. Three cherry-picked samples are marketing, not evidence; the eval delta is the promote/rollback signal.

## Match serving to training

Ship the adapter with its exact tokenizer, chat template, and generation defaults from training. Most "the fine-tune broke in prod" incidents are template or tokenizer mismatches, detectable by a load-and-smoke test in the serving engine before rollout.

## Review questions

- Can last month's production checkpoint be rebuilt bit-for-bit from recorded inputs?
- What is the eval delta between the candidate and production, on data neither trained on?
- Which parameters actually changed, and how large is the shipped artifact?
- How fast is rollback if post-deploy evals regress?
