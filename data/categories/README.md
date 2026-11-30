# data/categories/

Master category registry for the catalog.

- `registry.json` — all valid category slugs, labels, groups, colors, and kind applicability.
- Every catalog record references category slugs from here in its `categories` array.
- `primary_category` (optional, in the record frontmatter) selects the badge color and default sort group.

A record may belong to **multiple** categories. See `docs/system/catalog/categories.md` for serving rules and how to add new categories.
