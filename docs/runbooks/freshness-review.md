# Runbook: Freshness Review

## Purpose

Review automated freshness updates and staging changes before they affect canonical catalog data.

## Inputs

- `.github/workflows/weekly-freshness.yml`
- `staging/` (draft/staged updates)
- `scripts/` freshness/check scripts
- Relevant records under `knowledge/resources/`

## Checklist

1. **Inspect the freshness run**
   - Review workflow run logs and generated draft PR/artifacts.
   - Identify which records/sources changed (versions, links, advisories, metadata).

2. **Validate evidence**
   - Confirm primary sources for every proposed change.
   - Do not accept unsupported claims; mark unknowns explicitly.

3. **Apply accepted changes**
   - Update canonical Markdown records in `knowledge/resources/`.
   - Update version snapshots in `knowledge/versions/` if a major migration is relevant.
   - Regenerate artifacts:

     ```bash
     npm run validate
     npm run build
     npm test
     ```

4. **Track the change**
   - Update `CHANGELOG.md` for user-visible catalog/process changes.
   - Add/update plan or RFC if the freshness change exposes a larger gap.
   - Record notable quality movement in [`../metrics/`](../metrics/).
