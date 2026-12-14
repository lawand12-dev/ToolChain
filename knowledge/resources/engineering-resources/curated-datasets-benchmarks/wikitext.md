---
schema_version: "2.0.0"
id: "resource:wikitext"
record_revision: 1
kind: "engineering_resource"
name: "WikiText"
aliases: ["WikiText-2", "WikiText-103"]
summary: "Language-modeling benchmark dataset of over 100 million tokens from verified Good/Featured Wikipedia articles in WikiText-2 and WikiText-103 variants (raw and tokenized), used for perplexity and long-context evaluation."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm"]
maintainer: {name: "Salesforce AI Research", type: "company", url: "https://huggingface.co/datasets/Salesforce/wikitext"}
links: {official_site: "https://blog.einstein.ai/the-wikitext-long-term-dependency-language-modeling-dataset/", documentation: "https://huggingface.co/datasets/Salesforce/wikitext", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "WikiText dataset is publicly downloadable from the Salesforce/wikitext Hugging Face page under Creative Commons Attribution-ShareAlike terms (card states CC BY-SA 4.0; header tags conflict as cc-by-sa-3.0/gfdl)."
  status: "unknown"
  evidence_ids: ["ev-001","ev-003"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Public dataset download under CC BY-SA terms per the Salesforce/wikitext dataset card; header tag conflict (cc-by-sa-3.0/gfdl vs card CC BY-SA 4.0) noted.
platforms: ["cross-platform"]
languages: ["English"]
software_status:
  state: "active"
  replaced_by: null
  note: "Static benchmark dataset versions (wikitext-2/-103, raw and processed); cite subset and raw/processed variant with every score."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You evaluate language-model perplexity or long-context modelling on full Wikipedia articles that retain case, punctuation, and numbers.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need a small (WikiText-2) smoke-test corpus or the larger WikiText-103 corpus with matched train/validation/test splits.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need instruction-following, chat, or multi-task capability evaluation; WikiText is a language-modelling text corpus, not an instruction benchmark.", evidence_ids: ["ev-001"]}
    - {statement: "You plan to redistribute the dataset or derivatives and cannot resolve its conflicting CC/GFDL license tags first.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Long, natural Wikipedia articles suit long-term-dependency evaluation, traded against English-only text and share-alike licensing constraints.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", status: "conditional", conditions: "PyTorch language-model training/evaluation consumes the WikiText text splits with your own tokenizer and perplexity harness.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:huggingface", relation: "works_with", status: "conditional", conditions: "Hugging Face hosts Salesforce/wikitext with dataset-card splits/variants loadable via the datasets library.", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Text is Wikipedia-derived: resolve the CC/GFDL tag conflict and keep attribution/share-alike obligations before redistribution; treat corpus text as untrusted data in prompts."
evidence:
  - {id: "ev-001", claim: "Hugging Face Salesforce/wikitext dataset card summarises over 100M tokens from verified Good/Featured Wikipedia articles, WikiText-2/103 raw and non-raw variants, and lists CC BY-SA in licensing info.", source_url: "https://huggingface.co/datasets/Salesforce/wikitext", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The dataset card cites Merity et al. Pointer Sentinel Mixture Models (arXiv:1609.07843) and notes WikiText retains original case, punctuation, and numbers unlike PTB.", source_url: "https://arxiv.org/abs/1609.07843", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://huggingface.co/datasets/Salesforce/wikitext). Record's official_site blog.einstein.ai returns WEBSITE_NOT_FOUND this session, so pricing is based on th…","source_url":"https://huggingface.co/datasets/Salesforce/wikitext","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "SPDX is null: the Hugging Face header metadata lists cc-by-sa-3.0 and gfdl, while the dataset card states CC BY-SA 4.0; confirm canonical terms before redistribution."
  - "Recommended subset/variant for a new eval is not pinned here; cite wikitext-2 vs 103, raw vs processed, dataset version, tokenizer, and harness with every score."
spec:
  resource_subtype: "benchmark"
  format: "Text dataset: wikitext-2 and wikitext-103 in raw and processed variants, with train/validation/test splits of Wikipedia articles (text field)"
  intended_audience: "Language-modeling researchers and ML engineers evaluating perplexity and long-context modelling"
  standard_body: "Salesforce AI Research (dataset authors); hosted as Salesforce/wikitext on Hugging Face"
  spec_version: null
  last_major_update: null
---

# WikiText
## Overview
WikiText is a language-modeling benchmark dataset of over 100 million tokens extracted from verified Good and Featured Wikipedia articles. It ships as WikiText-2 and WikiText-103, each in raw (character-level) and processed tokenized variants with train, validation, and test splits, retaining original case, punctuation, and numbers.
## When to use
- Evaluating language-model perplexity or long-context modelling on full Wikipedia articles.
- Needing a small WikiText-2 smoke corpus or larger WikiText-103 corpus with matched splits.
## When to avoid
- Instruction-following, chat, or multi-task evaluation; WikiText is a text corpus, not an instruction benchmark.
- Redistributing the dataset or derivatives before resolving its conflicting license tags (ev-001).
## Installation and setup
Load it from Hugging Face with the datasets library:
```bash
pip install datasets
```
```python
from datasets import load_dataset
ds = load_dataset("Salesforce/wikitext", "wikitext-103-raw-v1")
print(ds["test"][0]["text"][:200])
```
## Configuration and usage
Reproducible language-model evaluation needs an explicit subset, variant, tokenizer, and scoring harness — report all four with every score:
```python
from datasets import load_dataset
for subset in ("wikitext-2-raw-v1", "wikitext-103-v1"):
    ds = load_dataset("Salesforce/wikitext", subset)
    print(subset, {split: len(ds[split]) for split in ds})
```
## Limitations and trade-offs
- English Wikipedia text only: results do not transfer automatically to other languages or domains.
- Raw vs processed variants change tokenization/unknown handling; mixing them invalidates comparisons.
- Share-alike (and possibly GFDL) obligations restrict redistribution; see Unknowns.
## Security and trust
- Treat corpus text as untrusted data when it enters training data or prompts.
- License claim is disputed within the source page itself (ev-001): header tags say cc-by-sa-3.0/GFDL, the card says CC BY-SA 4.0 — confirm before redistribution.
## Version notes
- No numbered latest_stable is recorded here (null per policy); the dataset ships wikitext-2/-103 raw and processed configurations.
- Pin subset, variant, and dataset revision for comparable perplexity numbers.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | 100M+ tokens, Good/Featured articles, 2/103 raw+processed, CC BY-SA note | huggingface.co | 2026-12-11 |
| `ev-002` | Citing paper arXiv:1609.07843; retains case/punctuation/numbers | arxiv.org | 2026-12-11 |

**Unknowns:** SPDX is null: the Hugging Face header metadata lists cc-by-sa-3.0 and gfdl, while the dataset card states CC BY-SA 4.0; confirm canonical terms before redistribution. Recommended subset/variant for a new eval is not pinned here; cite wikitext-2 vs 103, raw vs processed, dataset version, tokenizer, and harness with every score.
