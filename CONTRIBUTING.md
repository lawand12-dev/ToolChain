# Contributing to ToolChain

Thanks for helping build an evidence-first catalog. Every record must be backed by sources, and
every claim must be traceable. Contributions that add claims without evidence are not merged.

By participating, you agree to follow [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## Ways to contribute

- Add a reviewed catalog entry.
- Add or correct evidence for an existing entry.
- Improve the schema, build pipeline, web UI, MCP server, or CLI.
- Add evaluation queries and human judgments.
- Report a bug or a security issue (privately — see [`SECURITY.md`](SECURITY.md)).

## Development setup

Requirements: Node.js ≥ 22.12 and npm ≥ 10.

```bash
git clone https://github.com/lawand12-dev/ToolChain.git
cd ToolChain
npm install
npm run build
```

Create a branch:

```bash
git checkout -b feat/short-description
```

## Add or edit a catalog entry

Each resource is one Markdown file in `data/entries/<kind>/`, or a folder with section files. The
kind folders are:

`languages/`, `frameworks/`, `libraries/`, `tools/`, `mcp-servers/`, `skills/`, `repositories/`,
`stack-recipes/`.

1. Copy the template:

   ```bash
   cp data/entries/templates/TEMPLATE.md data/entries/tools/my-tool.md
   ```

2. Fill in the YAML frontmatter. Use `null` for unknown strings/numbers and `[]` for unknown
   arrays. Never leave a field blank.

3. Cite every factual claim with an evidence ID. Each evidence item needs a real source URL, a
   verification state, and an observation date.

4. List unknowns explicitly in `profile.unknowns`. Do not hide uncertainty.

5. Use category slugs from `data/categories/registry.json`. `primary_category` must be one of the
   record's `categories`.

6. Keep the body aligned with the template structure: overview, why, capabilities, quickstart,
   limitations, evidence, and next steps.

### Validate an entry

```bash
npx tsx scripts/validate-entry.ts data/entries/tools/my-tool.md
```

Then run the full checks:

```bash
npm run lint
npm run typecheck
npm run validate
npm test
npm run build
```

## Add a category

Categories are Markdown files in `data/categories/<group>/`; the build generates
`data/categories/registry.json`.

```bash
node scripts/add-category.js          # interactive
node scripts/generate-categories.js   # regenerate the registry
```

Rules:

- One Markdown file per category; `slug` matches the filename.
- A category's `applies_to` must include the record's `kind`.
- Colors come from [`DESIGN.md`](DESIGN.md).
- Maximum 8 categories per kind group and 100 total.

## Commit convention

Use [Conventional Commits](COMMIT_CONVENTION.md):

```bash
git add .
git commit -m "feat(tools): add vitest entry"
```

Allowed types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

If you are an AI agent working in this repository, propose the commit and wait for approval before
running it.

## Pull request checklist

- [ ] Entry is in the correct `data/entries/<kind>/` folder
- [ ] Frontmatter validates against `packages/catalog-schema/resource.schema.json`
- [ ] Every factual claim has an evidence ID
- [ ] Evidence links are real and accessible
- [ ] Unknowns are explicit
- [ ] Categories reference the registry and `primary_category` is valid
- [ ] No unexplained quality scores, "best" badges, or popularity claims
- [ ] No hardcoded secrets
- [ ] `npm run lint`, `npm run typecheck`, `npm run validate`, `npm test`, and `npm run build` pass

## Code contributions

- Follow the immutability rule: create new objects; never mutate shared state.
- Validate input at boundaries (Zod for app input, Ajv for catalog frontmatter).
- No `console.log` in committed application code.
- Keep files under 800 lines, functions under 50 lines, and nesting at ≤ 4 levels.
- Add tests for new behavior. Target 80%+ coverage on shared packages.
- Do not add an LLM, repository analyzer, third-party installer, or execution sandbox. See
  `docs/system/overview.md` for the product boundary.

## Review and evidence standard

Reviewers check suitability, compatibility claims, pricing, licensing, and source quality. A
record is published only when its evidence bar is met. Discovery alone does not make a record
reviewed.

## License

By contributing code, you agree that your contribution is licensed under the [MIT License](LICENSE).
By contributing catalog records, you agree that they are licensed under
[CC BY 4.0](LICENSE-DATA).

## Questions

Open an issue or start a discussion. Include the record ID or file path when reporting a problem.
