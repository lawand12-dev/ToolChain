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

Requirements: Node.js ≥ 22.13 and npm ≥ 10.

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

Each resource is **one canonical Markdown file** at `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`.
See [`knowledge/taxonomy/categories.yaml`](knowledge/taxonomy/categories.yaml) for the 9 categories and 60 subcategories, and [`docs/architecture/knowledge-repository-architecture.md`](docs/architecture/knowledge-repository-architecture.md) for full rules.

1. Scaffold a v2.0.0 canonical Markdown profile from `templates/resource-template.md`:

   ```bash
   npm run new-entry -- tech:my-tool data-systems caching-kv database_engine "My Tool"
   ```

   Or copy the template manually:

   ```bash
   cp templates/resource-template.md knowledge/resources/<category>/<subcategory>/<slug>.md
   ```

2. Fill in the YAML frontmatter (`schema_version: "2.0.0"`, immutable `id: "<namespace>:<slug>"`, `primary_category`, `subcategory`, controlled `tags` from `knowledge/taxonomy/tags.yaml`, `versions`, `software_status`, `verification`, `fit`, `evidence`, `unknowns`, and `kind`-specific `spec`).

3. Cite every factual claim with an `ev-NNN` evidence ID pointing to a primary source URL and `observed_at` date. List unverified facts explicitly in `unknowns`.

4. Keep the body under 400 lines (hard CI cap 600 lines) using the 9 required `##` headings: `Overview`, `When to use`, `When to avoid`, `Installation and setup`, `Configuration and usage`, `Limitations and trade-offs`, `Security and trust`, `Version notes`, and `Sources and unknowns`.

5. Never hand-edit generated outputs (`CATALOG.md`, category `README.md`, `generated/`, `site-data/`).

### Validate and build

```bash
npm run validate
npm run lint
npm run typecheck
npm test
npm run build
```

## Version delta snapshots

A version delta snapshot documents one superseded major: what breaks versus its successor, whether
it is still supported, and how to migrate off it. Snapshots are not catalog entries and carry no
evidence IDs.

Store each snapshot at `knowledge/versions/tech-<slug>/<major>.md`, following
[`knowledge/versions/tech-react/18.md`](knowledge/versions/tech-react/18.md) and
[`knowledge/versions/tech-vue/2.md`](knowledge/versions/tech-vue/2.md). Start from this frontmatter
(all fields required):

```yaml
---
resource_id: "tech:<slug>"
applies_to_major: "<major>"
status: "maintenance" # supported | maintenance | eol — mirror the tracked major's status
superseded_by_major: "<next major>"
migration_url: "<official migration guide or changelog for the successor>"
last_verified_at: "YYYY-MM-DD"
---
```

Rules:

- Verify every breaking change against the official migration guide, upgrade guide, or changelog
  only. Do not infer deltas from release version numbers.
- Source any EOL date from the vendor's official statement. Never invent dates; omit an unknown
  date rather than guessing.
- Link the snapshot from the resource's `versions.tracked_majors` entry for that superseded major
  only (`snapshot_path` on the superseded major; the current major keeps `snapshot_path: null`).
- Run `npm run validate` after adding or editing a snapshot.

## Add a taxonomy category or controlled tag

Categories and subcategories are defined in [`knowledge/taxonomy/categories.yaml`](knowledge/taxonomy/categories.yaml) and controlled tags live in [`knowledge/taxonomy/tags.yaml`](knowledge/taxonomy/tags.yaml).

Rules:

- Keep top-level categories stable (9 canonical domains) and add subcategories only when multiple verifiable resources belong there.
- Every tag used in a resource frontmatter must exist in `knowledge/taxonomy/tags.yaml`.
- Run `npm run validate` after editing taxonomy or tag files to confirm schema compliance.

## Commit convention

Use [Conventional Commits](COMMIT_CONVENTION.md):

```bash
git add .
git commit -m "feat(data): add vitest canonical record"
```

Allowed types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

## Pull request checklist

- [ ] Entry is at `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`
- [ ] Frontmatter validates against `knowledge/schemas/resource.base.schema.json` and `knowledge/schemas/kinds/<kind>.schema.json`
- [ ] Every factual claim cites a real `ev-NNN` primary source URL and `observed_at` date
- [ ] Unknowns are explicitly listed in `unknowns[]`
- [ ] All 9 required `##` sections are present and free of prompt-injection patterns
- [ ] Controlled tags exist in `knowledge/taxonomy/tags.yaml`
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
