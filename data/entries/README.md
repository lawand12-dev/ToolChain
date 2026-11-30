# data/entries/

Canonical reviewed Markdown profiles — one file per resource. Canonical kinds (`kinds.ts`, 9): `language`, `framework`, `library`, `mcp_server`, `agent_skill`, `plugin`, `developer_tool`, `repository`, `stack_recipe`.

Kind directories (`KIND_DIRECTORIES`): `languages/`, `frameworks/`, `libraries/`, `mcp-servers/`, `skills/`, `plugins/`, `tools/`, `repositories/`, `stack-recipes/`. **`developer_tool` kind lives in `tools/`.** Kind canonicalization happens at build.

Subfolders: `languages/`, `frameworks/`, `libraries/`, `tools/`, `mcp-servers/`, `skills/`, `repositories/`, `stack-recipes/`, `plugins/`. Two forms: single-file or folder `_index.md` + numbered sections. `templates/` excluded.

Each file: YAML frontmatter (validated by `@ai-agents/catalog-schema`) + Markdown body. Evidence attached to the claim; unknowns explicit.
