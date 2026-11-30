# data/

Editable source of truth. These are hand-edited files; the build generates normalized JSON, SQLite /
FTS5, and public site pages from them.

- `entries/` — one Markdown profile per resource, grouped by kind. YAML frontmatter checked against
  the record JSON Schema; Markdown body is the human-readable explanation.
- `sources/` — source manifests and provenance observations.
- `relationships/` — versioned relationship facts (if kept separate from entries).
