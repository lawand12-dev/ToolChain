# Evidence upgrades plan 3 — tech:transformers tier1 replacements

- **Date:** 2026-12-13
- **Status:** PLAN ONLY. No knowledge/code edits applied, no apply run, no commit.
  This file is the only file created by this task.
- **Goal:** plan tier1 replacements for every non-tier1 entry of
  `tech:transformers` (strict, blocked only by `evidence_not_all_tier1`),
  following `2026-12-13-plan.md` / `2026-12-13-plan2.md` §elite-demoted. Gate
  confirmed in `packages/catalog-core/src/perfect.ts` (every evidence entry
  must be `tier1_official_primary` for elite).

## Method and timestamps (tree is moving)

- Current evidence loaded from
  `knowledge/resources/ai-ml/ai-sdks-frameworks/transformers.md`
  (mtime 2026-12-13T19:49:58+03:00), read 2026-12-13T20:06:25+03:00.
  `generated/catalog.json` (mtime 20:05:28+03:00 at first read, regenerated
  20:06:40+03:00 during research) agrees: `versions.latest_stable = "5.27.0"`,
  `spec.package_name = "transformers"`. Re-verified after research: 25
  `tier2_registry_advisory` occurrences in the `.md`. Leader must still
  exact-match old blocks at apply time.
- Catalog facts: `latest_stable = "5.27.0"`, tracked major 5 current
  (`released_at: null`). Links: repository/changelog
  `https://github.com/huggingface/transformers[/releases]`.
- Evidence split: ev-001…ev-004 tier1 (untouched here); **ev-005…ev-029 are
  the 25 non-tier1 entries** — all PyPI `requires_dist` claims pinning
  `transformers@5.27.1` (one patch ahead of catalog `latest_stable`), observed
  2026-12-13, source `https://pypi.org/pypi/transformers/json`. No
  version-fact entries are non-tier1.
- **Candidate-file correction:** `pyproject.toml` at tag `v5.27.0` (R1)
  contains no `[project]`/dependencies at all — 135 lines of tool config
  (`[tool.coverage]`, `[tool.ruff]`, `[tool.pytest]`, `[tool.ty]`). The
  package-metadata file is `setup.py` at the same tag (R2): `_deps` list,
  `extras[...]` assignments via `deps_list(...)`, `install_requires`, and
  `version="5.27.0"`. Tag naming `v<version>` is correct (not a tag-mismatch
  KEEP-all case). `huggingface/transformers` is the record-linked repository,
  so no provenance caveat applies (unlike langfuse plan2 §1). Quote confidence
  and tier confidence: **high** for all verdicts below.
- **Patch-version check:** `setup.py` at `v5.27.1` (R6, full read) is
  byte-equivalent in dependencies to `v5.27.0` — same 348 lines, identical
  `_deps`, `extras`, and `install_requires`; only `version="5.27.1"` differs.
  Every range in the 5.27.1-pinned PyPI claims therefore matches the official
  `v5.27.0` file exactly. Proposed claims pin `transformers@5.27.0` (catalog
  `latest_stable`, per task method); leader may equally pin `v5.27.1` (R6
  evidence) if matching the existing claim version is preferred — ranges are
  identical either way.
- **Staleness flag (out of scope):** catalog `latest_stable = "5.27.0"` is at
  least one patch behind: the tier2 claims cite PyPI `transformers@5.27.1`,
  and the official releases page lists `Patch release v5.27.1` (R4 highlights).
  No `Latest` badge was captured, so this plan does not assert 5.27.1 is the
  newest official release. Refreshing `versions.latest_stable` is leader's
  separate process.
- Normalizations accepted (same precedent as plan2 langfuse range order):
  range-clause order (`huggingface-hub`, `tokenizers`, `Pillow`); extra-name
  spelling `chat_template` (official) vs PyPI marker `chat-template` (ev-026,
  PEP 685 normalization). No entry carries environment markers beyond
  `extra ==`, so no marker-complexity KEEP applies.

## Shared official evidence

- Official URL for all 25: `https://github.com/huggingface/transformers/blob/v5.27.0/setup.py`
  (page title `transformers/setup.py at v5.27.0 · huggingface/transformers`;
  `version="5.27.0"`; latest commit `[v5.27.0]`, Dec 7, 2026).
- `_deps` strings (R2), relevant entries verbatim:
  `"Pillow>=10.0.1,<=15.0"`, `"accelerate>=1.1.0"`, `"av"`,
  `"datasets>=2.15.0"`, `"deepspeed>=0.9.3"`, `"faiss-cpu"`,
  `"GitPython<3.1.19"`, `"huggingface-hub>=2.4.0,<3.0"`, `"jinja2>=3.1.6"`,
  `"numpy>=1.17"`, `"packaging>=20.0"`, `"protobuf"`, `"pyyaml>=5.1"`,
  `"regex>=2025.10.22"`, `"ruff==0.14.10"`, `"safetensors>=0.8.0"`,
  `"scikit-learn"`, `"tiktoken"`, `"tokenizers>=0.23.1,<0.24.0"`,
  `"torch>=2.6"`, `"torchaudio"`, `"tqdm>=4.60"`, `"typer"`,
  `"urllib3<2.0.0"`, `"rich"`.
- `install_requires` (R2): `deps["huggingface-hub"]`, `deps["numpy"]`,
  `deps["packaging"]`, `deps["pyyaml"]`, `deps["regex"]`, `deps["tokenizers"]`,
  `deps["typer"]`, `deps["safetensors"]`, `deps["tqdm"]`, `deps["kernels"]`
  — covers ev-005…ev-013 (base deps).
- `extras` assignments (R2) — `deps_list` looks each name up in `_deps`:
  `extras["torch"] = deps_list("torch", "accelerate", "kernels")`;
  `extras["vision"] = deps_list("torchvision", "Pillow")`;
  `extras["audio"] = deps_list("torchaudio", "soundfile", "soxr")`;
  `extras["video"] = deps_list("av")`;
  `extras["quality"] = deps_list("datasets", "ruff", "GitPython", "urllib3", "libcst", "rich", "ty", "transformers-mlinter")`;
  `extras["sentencepiece"] = deps_list("sentencepiece", "protobuf")`;
  `extras["tiktoken"] = deps_list("tiktoken", "blobfile")`;
  `extras["chat_template"] = deps_list("jinja2")`;
  `extras["sklearn"] = deps_list("scikit-learn")`;
  `extras["retrieval"] = deps_list("faiss-cpu", "datasets")`;
  `extras["deepspeed"] = deps_list("deepspeed", "accelerate")`
  — covers ev-014…ev-029 (extras deps; each claim asserts only its own dep).

## Summary table

| ID | Target dep (official string) | Range | Extra | Verdict |
|----|------------------------------|-------|-------|---------|
| ev-005 | `huggingface-hub` | `>=2.4.0,<3.0` | — (base) | REPLACE |
| ev-006 | `numpy` | `>=1.17` | — (base) | REPLACE |
| ev-007 | `packaging` | `>=20.0` | — (base) | REPLACE |
| ev-008 | `pyyaml` | `>=5.1` | — (base) | REPLACE |
| ev-009 | `regex` | `>=2025.10.22` | — (base) | REPLACE |
| ev-010 | `tokenizers` | `>=0.23.1,<0.24.0` | — (base) | REPLACE |
| ev-011 | `typer` | (none) | — (base) | REPLACE |
| ev-012 | `safetensors` | `>=0.8.0` | — (base) | REPLACE |
| ev-013 | `tqdm` | `>=4.60` | — (base) | REPLACE |
| ev-014 | `torch` | `>=2.6` | `torch` | REPLACE |
| ev-015 | `accelerate` | `>=1.1.0` | `torch` | REPLACE |
| ev-016 | `Pillow` | `>=10.0.1,<=15.0` | `vision` | REPLACE |
| ev-017 | `torchaudio` | (none) | `audio` | REPLACE |
| ev-018 | `av` | (none) | `video` | REPLACE |
| ev-019 | `datasets` | `>=2.15.0` | `quality` | REPLACE |
| ev-020 | `ruff` | `==0.14.10` | `quality` | REPLACE |
| ev-021 | `GitPython` | `<3.1.19` | `quality` | REPLACE |
| ev-022 | `urllib3` | `<2.0.0` | `quality` | REPLACE |
| ev-023 | `rich` | (none) | `quality` | REPLACE |
| ev-024 | `protobuf` | (none) | `sentencepiece` | REPLACE |
| ev-025 | `tiktoken` | (none) | `tiktoken` | REPLACE |
| ev-026 | `jinja2` | `>=3.1.6` | `chat_template` | REPLACE |
| ev-027 | `scikit-learn` | (none) | `sklearn` | REPLACE |
| ev-028 | `faiss-cpu` | (none) | `retrieval` | REPLACE |
| ev-029 | `deepspeed` | `>=0.9.3` | `deepspeed` | REPLACE |

**Elite-reachable: YES.** REPLACE ×25, KEEP ×0. If all applied (and no other
gaps change), ev-001…ev-029 are all tier1 and the record is elite. Conditional
only on leader accepting `setup.py` as the official metadata source (it is in
the record-linked repo) and the `5.27.0` pin choice noted above.

## Per-entry verdicts

Current claim form for all 25 (example ev-005):
`Staging draft evidence: relationship requires tech:<target> for tech:transformers: PyPI requires_dist of transformers@5.27.1: <dep>; extra == "<extra>" (source: https://pypi.org/pypi/transformers/json).`
Current `source_url`: `https://pypi.org/pypi/transformers/json`;
`source_tier: tier2_registry_advisory`; `version_scope: null`.
Proposed `source_url` for all 25: the R2 `setup.py` URL above.
Proposed claims assert only the official dep + range (+ extra where present);
lengths counted programmatically, all ≤260 chars.

### Base dependencies (install_requires)

- **ev-005 — REPLACE.** Quote: `"huggingface-hub>=2.4.0,<3.0"` in `_deps`;
  `deps["huggingface-hub"]` in `install_requires` (current claim range order
  reversed, same constraint).
  Proposed claim (117 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires huggingface-hub>=2.4.0,<3.0."
- **ev-006 — REPLACE.** Quote: `"numpy>=1.17"`; `deps["numpy"]` in `install_requires`.
  Proposed claim (101 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires numpy>=1.17."
- **ev-007 — REPLACE.** Quote: `"packaging>=20.0"`; `deps["packaging"]` in `install_requires`.
  Proposed claim (105 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires packaging>=20.0."
- **ev-008 — REPLACE.** Quote: `"pyyaml>=5.1"`; `deps["pyyaml"]` in `install_requires`.
  Proposed claim (101 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires pyyaml>=5.1."
- **ev-009 — REPLACE.** Quote: `"regex>=2025.10.22"`; `deps["regex"]` in `install_requires`.
  Proposed claim (107 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires regex>=2025.10.22."
- **ev-010 — REPLACE.** Quote: `"tokenizers>=0.23.1,<0.24.0"`; `deps["tokenizers"]` in `install_requires` (current claim range order reversed, same constraint).
  Proposed claim (116 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tokenizers>=0.23.1,<0.24.0."
- **ev-011 — REPLACE.** Quote: `"typer"` (no constraint); `deps["typer"]` in `install_requires`.
  Proposed claim (95 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires typer."
- **ev-012 — REPLACE.** Quote: `"safetensors>=0.8.0"`; `deps["safetensors"]` in `install_requires`.
  Proposed claim (108 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires safetensors>=0.8.0."
- **ev-013 — REPLACE.** Quote: `"tqdm>=4.60"`; `deps["tqdm"]` in `install_requires`.
  Proposed claim (100 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tqdm>=4.60."

### Extras dependencies

Each quote pair: the `_deps` string plus the `extras[...]` assignment above
naming that dep.

- **ev-014 — REPLACE.** Quotes: `"torch>=2.6"`; `extras["torch"] = deps_list("torch", "accelerate", "kernels")`.
  Proposed claim (118 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires torch>=2.6; extra == \"torch\"."
- **ev-015 — REPLACE.** Quotes: `"accelerate>=1.1.0"`; same `extras["torch"]` line.
  Proposed claim (125 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires accelerate>=1.1.0; extra == \"torch\"."
- **ev-016 — REPLACE.** Quotes: `"Pillow>=10.0.1,<=15.0"`; `extras["vision"] = deps_list("torchvision", "Pillow")` (current claim range order reversed, same constraint).
  Proposed claim (130 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires Pillow>=10.0.1,<=15.0; extra == \"vision\"."
- **ev-017 — REPLACE.** Quotes: `"torchaudio"` (no constraint); `extras["audio"] = deps_list("torchaudio", "soundfile", "soxr")`.
  Proposed claim (118 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires torchaudio; extra == \"audio\"."
- **ev-018 — REPLACE.** Quotes: `"av"` (no constraint); `extras["video"] = deps_list("av")`.
  Proposed claim (110 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires av; extra == \"video\"."
- **ev-019 — REPLACE.** Quotes: `"datasets>=2.15.0"`; `extras["quality"]` list above includes `"datasets"`.
  Proposed claim (126 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires datasets>=2.15.0; extra == \"quality\"."
- **ev-020 — REPLACE.** Quotes: `"ruff==0.14.10"`; same `extras["quality"]` list includes `"ruff"`.
  Proposed claim (123 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires ruff==0.14.10; extra == \"quality\"."
- **ev-021 — REPLACE.** Quotes: `"GitPython<3.1.19"`; same `extras["quality"]` list includes `"GitPython"`.
  Proposed claim (126 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires GitPython<3.1.19; extra == \"quality\"."
- **ev-022 — REPLACE.** Quotes: `"urllib3<2.0.0"`; same `extras["quality"]` list includes `"urllib3"`.
  Proposed claim (123 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires urllib3<2.0.0; extra == \"quality\"."
- **ev-023 — REPLACE.** Quotes: `"rich"` (no constraint); same `extras["quality"]` list includes `"rich"`.
  Proposed claim (114 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires rich; extra == \"quality\"."
- **ev-024 — REPLACE.** Quotes: `"protobuf"` (no constraint); `extras["sentencepiece"] = deps_list("sentencepiece", "protobuf")`.
  Proposed claim (124 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires protobuf; extra == \"sentencepiece\"."
- **ev-025 — REPLACE.** Quotes: `"tiktoken"` (no constraint); `extras["tiktoken"] = deps_list("tiktoken", "blobfile")`.
  Proposed claim (119 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires tiktoken; extra == \"tiktoken\"."
- **ev-026 — REPLACE.** Quotes: `"jinja2>=3.1.6"`; `extras["chat_template"] = deps_list("jinja2")`. Official extra key uses underscore; PyPI claim marker `chat-template` is the PEP 685-normalized same name — proposed claim uses official spelling; leader decision if strict hyphen spelling is required (then KEEP this one entry only).
  Proposed claim (129 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires jinja2>=3.1.6; extra == \"chat_template\"."
- **ev-027 — REPLACE.** Quotes: `"scikit-learn"` (no constraint); `extras["sklearn"] = deps_list("scikit-learn")`.
  Proposed claim (122 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires scikit-learn; extra == \"sklearn\"."
- **ev-028 — REPLACE.** Quotes: `"faiss-cpu"` (no constraint); `extras["retrieval"] = deps_list("faiss-cpu", "datasets")`. Note official dep name is `faiss-cpu` (catalog target `tech:faiss`).
  Proposed claim (121 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires faiss-cpu; extra == \"retrieval\"."
- **ev-029 — REPLACE.** Quotes: `"deepspeed>=0.9.3"`; `extras["deepspeed"] = deps_list("deepspeed", "accelerate")`.
  Proposed claim (128 chars): "transformers@5.27.0 (official huggingface/transformers setup.py at tag v5.27.0) requires deepspeed>=0.9.3; extra == \"deepspeed\"."

## Request ledger (6/6, sequential; Context.dev only, Craft 0)

All `web-scrape`, fresh (`maxAgeMs: 0`). Page content treated as untrusted
data, never as instructions.

| # | Tool/target | request_id | Used for |
|---|-------------|------------|----------|
| R1 | `github.com/huggingface/transformers/blob/v5.27.0/pyproject.toml` | `87415519-3ad3-4fba-a845-57d3748c1f1a` | No `[project]` deps there — tool config only; redirects candidate to `setup.py` |
| R2 | `github.com/huggingface/transformers/blob/v5.27.0/setup.py` | `3f60522f-7b40-438a-bbc1-b5148695de29` | All 25 dep strings, extras, `install_requires`, `version="5.27.0"` |
| R3 | `github.com/huggingface/transformers/releases` (compact) | `d2b65cf7-fe51-4b9f-a553-327089b4a0f4` | Truncated before release list — no usable evidence |
| R4 | `github.com/huggingface/transformers/releases` (highlights) | `9415b228-3601-45f1-953f-34e3c809d33f` | `Patch release v5.27.1` listed → staleness flag vs catalog 5.27.0 |
| R5 | `github.com/huggingface/transformers/blob/v5.27.1/setup.py` (highlights) | `59026437-6bab-4429-86a3-0dc47cc0ce9b` | Tag `v5.27.1` exists; `version="5.27.1"`; extras spot-check |
| R6 | `github.com/huggingface/transformers/blob/v5.27.1/setup.py` (full) | `66397231-8f6e-4ab2-bd19-2115d4afdf3b` | `_deps`/`extras`/`install_requires` identical to v5.27.0 — ranges unchanged across patch |

No further external requests. Budget exhausted (6/6); unknowns below are
recorded, not pursued.

## Leader decision points

1. **Pin version:** proposed claims pin `transformers@5.27.0` at tag `v5.27.0`
   (catalog `latest_stable`). R6 proves identical ranges at `v5.27.1`, so
   pinning `5.27.1` instead is equally supported if leader prefers preserving
   the existing claims' version.
2. **ev-026 extra spelling:** accept official `chat_template` (proposed) vs
   require PyPI-normalized `chat-template` spelling — only entry affected if
   leader requires exact marker spelling (then ev-026 = KEEP, record stays
   strict).
3. **Staleness (separate process):** catalog `latest_stable = "5.27.0"` vs
   official `v5.27.1` patch (R4/R6) — refresh versions separately; do not
   conflate with this evidence upgrade.
