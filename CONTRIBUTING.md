# Contributing to AI-agents

Thank you for contributing! This is an evidence-first catalog of engineering tools.
Every entry must be backed by sources, and every claim must be traceable.

## How to contribute

### 1. Fork and clone

```bash
git clone git@github.com:lawand12-dev/AI-agents.git
cd AI-agents
git checkout -b feat/your-contribution
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add or edit a catalog entry

Each tool gets one Markdown file in `data/entries/<kind>/`.

1. Copy `data/entries/templates/TEMPLATE.md` to the appropriate kind folder:
   - `languages/`
   - `frameworks/`
   - `libraries/`
   - `tools/`
   - `mcp-servers/`
   - `skills/`
   - `repositories/`
   - `stack-recipes/`

2. Name the file: `<kind>-<slug>.md` (e.g., `tools-vitest.md`, `frameworks-nextjs.md`)

3. Fill in every field. If you don't know a value, write `null` for strings/numbers
   or `[]` for arrays — do not leave it blank.

4. Every factual claim needs an evidence ID linking to the `evidence` array.

5. List unknowns explicitly in `profile.unknowns` — never hide uncertainty.

6. Categories must reference slugs from `data/categories/registry.json`.
   A record may belong to multiple categories; `primary_category` picks the badge.

### 4. Validate locally

```bash
# Format and lint
npm run lint:fix

# Type check
npm run typecheck

# Validate the catalog entry against the JSON schema
node scripts/validate-entry.js data/entries/<kind>/<slug>.md

# Validate commit message (if committing)
npm run commitlint
```


### 5. Commit

Use [Conventional Commits](COMMIT_CONVENTION.md):

```bash
git add .
git commit -m "feat(tools): add vitest entry"
```

Wait — the project rule requires you to propose the commit and wait for approval
before running it if you're an AI agent. Human contributors can commit directly.

### 6. Open a pull request

Push your branch and open a PR against `main`. Include:
- A clear description of what you added or changed
- Which entries you created/modified
- Whether you added new categories
- Test plan (if applicable)

## Entry review checklist

Before a PR is approved, reviewers check:

- [ ] File is in the correct `data/entries/<kind>/` folder
- [ ] Filename matches `<kind>-<slug>.md`
- [ ] YAML frontmatter validates against `packages/catalog-schema/resource.schema.json`
- [ ] `categories` slugs exist in `data/categories/registry.json`
- [ ] `primary_category` is one of the `categories` values
- [ ] Every factual claim has an evidence ID
- [ ] Evidence `source_url` is a real, accessible URL
- [ ] Unknowns are listed explicitly (not hidden as empty space)
- [ ] No unexplained quality scores or "best" badges
- [ ] No hardcoded secrets (API keys, passwords, tokens)
- [ ] Markdown body follows `data/entries/templates/TEMPLATE.md` structure

## Adding a new category

Categories live as individual Markdown files in `data/categories/<group>/`. A build script generates `data/categories/registry.json` from them.

### Option 1: Interactive (recommended)

```bash
node scripts/add-category.js
```

It will prompt you for every field, create the Markdown file, regenerate the JSON, and tell you what to commit.

### Option 2: Manual

1. **Copy the template**
   ```bash
   cp data/categories/TEMPLATE.md data/categories/<group>/<slug>.md
   ```

2. **Edit the frontmatter** — fill in every field:

   | Field | Example | Notes |
   |-------|---------|-------|
   | `slug` | `test-runner` | kebab-case, must match filename |
   | `label` | `Test Runner` | human-readable display name |
   | `description` | `"Runs test suites."` | one sentence, in quotes |
   | `applies_to` | `["tool", "library"]` | array of valid `kind` values |
   | `group` | `testing-quality` | one of the 18 group directories |
   | `color` | `"#176B54"` | hex color from `DESIGN.md` |
   | `examples` | `["vitest", "jest"]` | array of tool names |

3. **Regenerate the JSON registry**
   ```bash
   node scripts/generate-categories.js
   ```

4. **Commit both files**
   ```bash
   git add data/categories/<group>/<slug>.md data/categories/registry.json
   git commit -m "feat(categories): add <slug> category"
   ```

### Valid groups

`testing-quality`, `build-package`, `database-data`, `api-service`, `ai-ml-agents`,
`web-frontend`, `web-backend`, `full-stack`, `mobile-desktop`, `languages-runtimes`,
`security-identity`, `payments-billing`, `observability`, `content-cms`,
`communication`, `devops-infrastructure`, `ecommerce`, `business-model`

### Valid `applies_to` kinds

`language`, `framework`, `library`, `mcp_server`, `agent_skill`, `plugin`,
`developer_tool`, `repository`, `stack_recipe`

### Rules

- One Markdown file per category
- `slug` must match the filename (without `.md`)
- `primary_category` in catalog entries must be one of these slugs
- A category's `applies_to` must include the record's `kind`
- Maximum 8 categories per kind group; maximum 100 total
- Colors must use tokens from `DESIGN.md`


## Code contributions (apps and packages)

- Follow the immutability rule: create new objects, never mutate shared state.
- Validate all user input (Zod at UI boundaries, Ajv for catalog frontmatter).
- No `console.log` statements in committed code.
- Files under 800 lines; functions under 50 lines; nesting ≤ 4 levels.
- Target 80%+ test coverage.

## Questions?

Open an issue or start a discussion. We're glad you're here.
