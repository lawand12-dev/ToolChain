---
schema_version: "2.0.0"
id: "resource:wmt"
record_revision: 1
kind: "engineering_resource"
name: "WMT (Workshop on Machine Translation)"
aliases: ["WMT", "Workshop on Machine Translation", "WMT shared tasks"]
summary: "Annual machine-translation evaluation campaign and shared-task benchmark: parallel test sets across language pairs, scored with automatic metrics on held-out data."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "reference"]
maintainer: {name: "WMT workshop organisers", type: "foundation", url: "https://www.statmt.org/wmt23/"}
external_ids: {}
links: {official_site: "https://www.statmt.org/wmt23/", documentation: null, repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "WMT runs annually; each edition defines its own language pairs, test sets and metrics, so cite edition and pair with any score."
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
    - {statement: "You compare machine-translation systems on a fixed held-out test set for a named language pair and WMT edition.", evidence_ids: ["ev-001"]}
    - {statement: "You need a public, reproducible translation benchmark with reference translations and published system outputs.", evidence_ids: ["ev-001", "ev-002"]}
  avoid_when:
    - {statement: "Your language pair or domain was not covered by the edition you cite, or you need live human evaluation instead of automatic metrics.", evidence_ids: ["ev-001"]}
    - {statement: "You cannot pin the metric and version (for example BLEU versus chrF), which changes rankings between systems.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Widely trusted MT comparisons traded against per-edition variation in pairs, domains, metrics and data terms.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", status: "conditional", conditions: "PyTorch-based MT training consumes the downloaded parallel text files; scoring is done separately with a pinned metric tool.", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Download only from the official workshop site; treat corpora and scoring scripts as untrusted data and scan before execution."
evidence:
  - {id: "ev-001", claim: "Official WMT site describes the annual workshop shared tasks, test sets and evaluation for machine translation across language pairs.", source_url: "https://www.statmt.org/wmt23/", source_tier: "tier1_official_primary", version_scope: "WMT23 edition", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "sacreBLEU provides a standardised BLEU implementation and dataset signatures so MT scores are comparable across papers and systems.", source_url: "https://github.com/mjpost/sacreBLEU", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://www2.statmt.org/wmt23/mtdata/). Official WMT23 MTData recipes page provides instructions for downloading WMT23 General MT task datasets via mtdata get-…","source_url":"https://www2.statmt.org/wmt23/mtdata/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "Data terms vary by edition, language pair and source corpus, so no single SPDX expression was pinned; check the edition page before reuse."
  - "Exact edition, language pair, test set and metric version were not pinned beyond the WMT23 example; cite them with any score."
spec:
  resource_subtype: "benchmark"
  format: "parallel text corpora (plain-text source/target lines per language pair, year and task)"
  intended_audience: "NLP researchers and MT engineers evaluating translation systems"
  standard_body: "WMT workshop (statmt.org)"
  spec_version: "WMT23 example edition"
  last_major_update: null
pricing:
  model: open_source_free
  summary: WMT shared-task datasets are released for download via official mtdata recipes on statmt.org; two listed datasets (CsEng2.0, CCMT) require login.
  status: verified
  evidence_ids:
    - ev-003
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Datasets downloadable via official WMT23 mtdata recipes; login-required exceptions noted on that page.
---

# WMT (Workshop on Machine Translation)

## Overview
WMT is the annual Workshop on Machine Translation shared-task campaign. Each edition publishes parallel training data where applicable and held-out test sets for named language pairs, with reference translations used to score submitted systems by automatic metrics such as BLEU and chrF. Because editions differ in pairs, domains and metrics, a WMT score is only meaningful together with its edition, pair and metric version.

## When to use
- You compare machine-translation systems on a fixed held-out test set for a named language pair and WMT edition.
- You need a public, reproducible translation benchmark with reference translations and published system outputs.

## When to avoid
- Your language pair or domain was not covered by the edition you cite, or you need live human evaluation instead of automatic metrics.
- You cannot pin the metric and version (for example BLEU versus chrF), which changes rankings between systems.

## Installation and setup
There is no package to install for the data. Download the test set for your edition and language pair from the official workshop site, and install a pinned scoring tool separately:

```bash
# 1. Download the edition test set from https://www.statmt.org/wmt23/ (example edition)
#    e.g. test.src / test.ref files for your language pair
# 2. Pin a scorer for reproducible metrics:
pip install sacrebleu
```

Never train on the test set you report scores for.

## Configuration and usage
Score a hypothesis file against the reference with a pinned metric and record its signature:

```bash
sacrebleu data/wmt/test.ref.en -i data/wmt/hyp.en --metrics bleu chrf
# Report the printed signature (dataset, metric version, tokenisation) with the score
```

Or read the parallel files line-by-line in Python for alignment checks:

```python
from pathlib import Path
src = Path("data/wmt/test.src.txt").read_text(encoding="utf-8").splitlines()
ref = Path("data/wmt/test.ref.txt").read_text(encoding="utf-8").splitlines()
assert len(src) == len(ref), "parallel files must stay line-aligned"
print(len(src), "sentence pairs")
```

## Limitations and trade-offs
- Widely trusted MT comparisons traded against per-edition variation in pairs, domains, metrics and data terms.
- Automatic metrics are proxies: BLEU/chrF rankings can diverge from human adequacy judgements.
- Test-set news and web domains may not represent production translation domains.

## Security and trust
- Download only from the official workshop site; treat corpora and scoring scripts as untrusted data and scan before execution.
- Verify parallel files stay line-aligned before scoring; misaligned references silently corrupt metrics.
- Keep test references out of training and prompt-tuning data.

## Version notes
- No numbered latest_stable release is recorded (null per policy); cite the edition (for example WMT23), language pair, test set and metric version used.
- Licence expression was not pinned in this record; terms vary by edition and source corpus.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WMT shared tasks, test sets and evaluation | statmt.org | 2026-12-11 |
| `ev-002` | sacreBLEU standardised scoring and signatures | github.com/mjpost/sacreBLEU | 2026-12-11 |

**Unknowns:** Data terms vary by edition, language pair and source corpus, so no single SPDX expression was pinned; check the edition page before reuse. Exact edition, language pair, test set and metric version were not pinned beyond the WMT23 example; cite them with any score.
