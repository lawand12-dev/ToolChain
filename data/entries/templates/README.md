# data/entries/templates/

Entry templates for catalog profiles.

## `TEMPLATE.md`

Master template for every catalog entry. Copy this file into the appropriate kind folder
(`languages/`, `frameworks/`, `libraries/`, `tools/`, `mcp-servers/`, `skills/`, `repositories/`,
`stack-recipes/`) and replace every `<placeholder>` with real values.

### Rules

1. **Every field is required unless marked optional.** If you don't know a value, write `null`
   for strings/numbers or `[]` for arrays — do not leave it blank.
2. **`categories` must reference slugs from `data/categories/registry.json`.** A record may
   belong to multiple categories; `primary_category` picks the badge color and sort group.
3. **Every factual claim needs an evidence ID** linking to an item in the `evidence` array.
4. **Unknowns are explicit.** List them in `profile.unknowns` and in the Markdown body's
   Unknowns section. Never hide uncertainty as empty space.
5. **No unexplained scores.** Do not invent quality ratings, match percentages, or "best"
   badges. Categories are factual tags only.

## `EXAMPLE-supabase.md`

A fully filled entry for Supabase showing the complete structure. Use it as a reference
when writing new entries.

## Validation

Entries are validated against `packages/catalog-schema/resource.schema.json` using Ajv in CI.
