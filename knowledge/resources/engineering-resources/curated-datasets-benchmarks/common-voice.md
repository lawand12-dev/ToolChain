---
schema_version: "2.0.0"
id: "resource:common-voice"
record_revision: 2
kind: "engineering_resource"
name: "Common Voice (Mozilla)"
aliases: ["Mozilla Common Voice", "Common Voice corpus"]
summary: "Crowd-sourced multilingual speech dataset of validated voice clips with transcripts, released under CC0-1.0 for training and evaluating speech recognition."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "python", "reference"]
maintainer:
  name: "Mozilla"
  type: "foundation"
  url: "https://commonvoice.mozilla.org/"
external_ids: {}
links:
  official_site: "https://commonvoice.mozilla.org/"
  documentation: null
  repository: null
  changelog: null
license:
  spdx: "CC0-1.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "CC0-1.0 dataset releases from Mozilla Common Voice; download the per-language packs from the official site."
  status: "verified"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Living multilingual speech corpus with periodic versioned releases; clip counts and validated hours are per-language and per-release."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You train or evaluate speech recognition on crowd-sourced clips with sentence transcripts under a permissive CC0 licence.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need speech data in languages beyond English from a single consistent release format (clips plus TSV transcripts).", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need studio-quality or domain-matched audio; Common Voice clips are volunteer recordings with variable microphones and noise.", evidence_ids: ["ev-002"]}
    - {statement: "You assume every clip is validated; validated hours are a subset of total hours and vary sharply by language.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Large multilingual CC0 speech corpus with transcripts, traded against uneven per-language coverage and crowd-recording variability.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:pytorch", relation: "works_with", conditions: "PyTorch torchaudio pipelines load the downloaded MP3/WAV clips and TSV transcripts into training/eval splits you define.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_read", "dataset_download"]
  trust_notes: "Respect the CC0 dataset condition not to use the data to identify speakers; treat downloaded clips and metadata as personal data and handle consent metadata carefully."
evidence:
  - {id: "ev-001", claim: "Mozilla Common Voice distributes crowd-sourced voice clip datasets with transcripts under the Creative Commons Zero (CC0-1.0) licence from commonvoice.mozilla.org.", source_url: "https://commonvoice.mozilla.org/", source_tier: "tier1_official_primary", version_scope: "current dataset releases", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Ardila et al. (arXiv:1912.06670) describe Common Voice as a massively multilingual speech corpus of crowd-sourced recordings with transcripts.", source_url: "https://arxiv.org/abs/1912.06670", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "The Common Voice About page describes Common Voice as a publicly available voice dataset powered by volunteer contributors, crowdsourcing voices to donate and validate clips.", source_url: "https://commonvoice.mozilla.org/en/about", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
  - {id: "ev-004", claim: "The Languages page lists launched languages with recorded hours (e.g. English) and in-progress languages under community development.", source_url: "https://commonvoice.mozilla.org/en/languages", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-16"}
unknowns:
  - "Exact per-language clip counts, hours, and validated hours depend on the release version; cite the release and language pack used with any result."
  - "Optional speaker metadata (age, gender, accent) is contributed only by logged-in speakers; availability and consent scope vary by clip and were not pinned per-release here."
spec:
  resource_subtype: "benchmark"
  format: "speech dataset (MP3/WAV clips with TSV/CSV transcripts and metadata, per-language packs)"
  intended_audience: "Speech-recognition researchers, ASR engineers, low-resource language practitioners"
  standard_body: "Mozilla"
  spec_version: null
  last_major_update: null
---

# Common Voice (Mozilla)
## Overview
Common Voice is Mozilla's crowd-sourced speech corpus: volunteers record themselves reading prompt sentences and validate other contributors' clips, producing audio paired with transcripts. Releases are published per language under CC0-1.0, with clip counts and validated hours varying by language and release. It is a standard training and evaluation source for automatic speech recognition, especially for languages with little other public data.

## When to use
- You train or evaluate speech recognition on crowd-sourced clips with sentence transcripts under a permissive CC0 licence.
- You need speech data in languages beyond English from a single consistent release format (clips plus TSV transcripts).

## When to avoid
- You need studio-quality or domain-matched audio; Common Voice clips are volunteer recordings with variable microphones and noise.
- You assume every clip is validated; validated hours are a subset of total hours and vary sharply by language.

## Installation and setup
There is no package to install; download the language pack for your release from the official site (account sign-in may be required by the current download flow):

```bash
# 1. Open https://commonvoice.mozilla.org/ and go to the Datasets section
# 2. Accept the CC0 terms and download the pack for your language/release
#    (archive contains clips/ plus validated.tsv / train.tsv / test.tsv etc.)
mkdir -p data/common-voice && tar -xf cv-corpus-<version>-<date>-<locale>.tar.gz -C data/common-voice
```
Note the release version and locale in the archive name; cite them with any result.

## Configuration and usage
Load the TSV transcript index and resolve clip paths relative to the clips directory, then define your own train/dev/test split (for example from the provided validated split):

```python
import csv, pathlib

root = pathlib.Path("data/common-voice")
with open(root / "validated.tsv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f, delimiter="\t"))
print(len(rows), rows[0]["path"], rows[0]["sentence"])
```

Filter to validated clips explicitly when reporting validation scores, and report language, release, and validated vs total hours.

## Limitations and trade-offs
- Large multilingual CC0 speech corpus with transcripts, traded against uneven per-language coverage and crowd-recording variability.
- Sentence prompts skew toward read Wikipedia-style text, not spontaneous or conversational speech.
- Some languages have very few validated hours; aggregate multilingual scores can hide weak per-language performance.

## Security and trust
- Respect the CC0 dataset condition not to use the data to identify speakers; treat downloaded clips and metadata as personal data and handle consent metadata carefully.
- Download only from the official Mozilla site and verify the archive contents before loading audio with decoder libraries.
- Keep speaker metadata (age/gender/accent fields) out of exported artefacts unless your use case justifies it.

## Version notes
- No numbered latest_stable release is recorded in this record (null per policy for datasets); cite the exact Common Voice release and language pack you used.
- Dataset licence is CC0-1.0 per the official release terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site: crowd-sourced clips with transcripts under CC0-1.0 | commonvoice.mozilla.org | 2026-12-11 |
| `ev-002` | Ardila et al. (arXiv:1912.06670): massively multilingual speech corpus | arxiv.org | 2026-12-11 |

**Unknowns:** Exact per-language clip counts, hours, and validated hours depend on the release version; cite the release and language pack used with any result. Optional speaker metadata (age, gender, accent) is contributed only by logged-in speakers; availability and consent scope vary by clip and were not pinned per-release here.
