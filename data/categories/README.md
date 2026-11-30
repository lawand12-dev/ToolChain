# Catalog Categories

This directory holds **one Markdown file per category**, organized by group. These Markdown files are the **human-editable source of truth** for the catalog's category taxonomy.

## Directory Structure

```
data/categories/
├── README.md                      # this file
├── scripts/generate-categories.js # regenerates registry.json from markdown
├── testing-quality/               # group: Testing & Quality
│   ├── test-runner.md
│   ├── linter.md
│   ├── formatter.md
│   ├── ...
├── build-package/                 # group: Build & Package
│   ├── build-tool.md
│   ├── package-manager.md
│   ├── ...
├── database-data/                 # group: Databases & Data
├── api-service/                   # group: API & Integration
├── ai-ml-agents/                  # group: AI, ML & Agents
├── web-frontend/                  # group: Web Frontend
├── web-backend/                   # group: Web Backend
├── full-stack/                    # group: Full-Stack
├── mobile-desktop/                # group: Mobile & Desktop
├── languages-runtimes/            # group: Languages & Runtimes
├── security-identity/             # group: Security & Identity
├── payments-billing/              # group: Payments & Billing
├── observability/                 # group: Observability
├── content-cms/                   # group: Content & CMS
├── communication/                 # group: Communication
├── devops-infrastructure/         # group: DevOps & Infrastructure
├── ecommerce/                     # group: E-commerce
├── business-model/                # group: Business Model
├── registry.json                  # GENERATED — do not hand-edit
└── README.md
```

## How to Add or Edit a Category

### 1. Edit the Markdown file

Create or edit `data/categories/<group>/<slug>.md`:

```markdown
---
slug: test-runner
label: Test Runner
description: "Executes unit, integration, snapshot, and end-to-end test suites."
applies_to: ["tool", "library", "developer_tool", "framework"]
group: testing-quality
color: "#176B54"
examples: ["vitest", "jest", "playwright", "pytest"]
---

# Test Runner

Executes unit, integration, snapshot, and end-to-end test suites.

## Applies To

- tool
- library
- developer_tool
- framework

## Examples

- vitest
- jest
- playwright
- pytest

## Group

- Testing & Quality
```

### Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `slug` | Yes | Unique identifier (kebab-case, matches filename) |
| `label` | Yes | Human-readable display name |
| `description` | Yes | One-sentence definition |
| `applies_to` | Yes | Array of `kind` values this category is valid for |
| `group` | Yes | One of the 18 group directory names |
| `color` | Yes | Badge color from `DESIGN.md` tokens |
| `examples` | Yes | Array of example tool names |

### Valid Groups

`testing-quality`, `build-package`, `database-data`, `api-service`, `ai-ml-agents`,
`web-frontend`, `web-backend`, `full-stack`, `mobile-desktop`, `languages-runtimes`,
`security-identity`, `payments-billing`, `observability`, `content-cms`,
`communication`, `devops-infrastructure`, `ecommerce`, `business-model`

### Valid `applies_to` Kinds

`language`, `framework`, `library`, `mcp_server`, `agent_skill`, `plugin`,
`developer_tool`, `repository`, `stack_recipe`

### 2. Regenerate the JSON registry

```bash
node scripts/generate-categories.js
```

This reads all Markdown files and writes `data/categories/registry.json`,
which is the machine-readable file consumed by the catalog schema validation
and the frontend filter UI.

### 3. Commit

```bash
git add data/categories/
git commit -m "feat: add <category-name> category"
```

## Why Markdown First?

- **Easy to edit**: Developers can edit categories in any text editor
- **Rich descriptions**: Markdown supports links, lists, and formatting
- **Git-friendly**: Diffs are readable; JSON is harder to review
- **Machine-readable output**: `registry.json` is generated for code consumption

## Rules

- One Markdown file per category
- `slug` must match the filename (without `.md`)
- `primary_category` in catalog entries must be one of these slugs
- A category's `applies_to` must include the record's `kind`
- Maximum 8 categories per kind group, maximum 100 total
- Colors must use tokens from `DESIGN.md`
