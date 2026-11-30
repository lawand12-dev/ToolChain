# Tool entry format

Every catalog tool/resource is **one Markdown entry**. Two forms are supported and produce identical, schema-validated output.

## Form A — single file (simple)

```
data/entries/<kind>/<slug>.md
```

YAML frontmatter + Markdown body in one file. Best for short entries.

## Form B — folder-per-tool, per-section markdown (recommended)

```
data/entries/<kind>/<slug>/
├── _index.md              # YAML frontmatter (schema fields) only
├── 01-overview.md         # What is <Tool>?
├── 02-why.md              # Fit signals + when to avoid
├── 03-capabilities.md
├── 04-quickstart.md       # multi-language code
├── 05-configuration.md
├── 06-error-handling.md
├── 07-pricing.md
├── 08-setup.md
├── 09-limitations.md      # known limitations + unknowns
├── 10-evidence.md
├── 11-related.md
├── 12-version-history.md
├── 13-maintenance.md
├── 14-next-steps.md
├── evidence/              # optional shared evidence
├── examples/              # optional runnable examples
└── CONTRIBUTING.md        # optional per-tool contributor notes
```

- `_index.md` carries **only** the validated YAML frontmatter.
- Section files use a **numeric prefix** (`01-`, `02-`, …) to fix order.
- Section `name` = filename without numeric prefix and `.md` (e.g. `01-overview.md` → `overview`).
- `CONTRIBUTING.md`, `README.md`, `_index.md` are excluded from sections.
- Copy `data/entries/templates/folder-template/` to start.

## Why folder-per-tool

- Readable git diffs; edit one section without touching others.
- No merge conflicts on a 400+ line file.
- Contributors can own a single section (e.g. pricing) per PR.
- Per-section freshness + per-section output for agents (`get_resource` can return just `error-handling`).
- Kind-specific sections can be added per tool.

## Build

```bash
node scripts/build-catalog.js
```

Reads both Form A and Form B, validates every record against
`packages/catalog-schema/resource.schema.json`, and emits:

- `generated/catalog/<kind>/<slug>.md` — normalized single markdown
- `generated/catalog.json` — machine-readable records incl. `_body`, `_sections`, `_form`

Generated output goes to `generated/` and is never hand-edited.

## Validate a single entry

```bash
node scripts/validate-entry.js data/entries/<kind>/<slug>.md      # single file
node scripts/validate-entry.js data/entries/<kind>/<slug>/_index.md  # folder _index
```

## Required fields

All entries require the schema fields in `_index.md` (or frontmatter). Unknowns are explicit; no unexplained scores; every factual claim needs an evidence ID. See `data/entries/templates/TEMPLATE.md` and `docs/system/catalog/categories.md`.
