# apps/mcp-server

Read-only MCP server over local stdio.

## Tools exposed

| Tool                | Description                         |
| ------------------- | ----------------------------------- |
| `search_resources`  | Search and filter catalog resources |
| `get_resource`      | Fetch full profile for one resource |
| `compare_resources` | Compare 2-5 known candidates        |

## Constraints

- Read-only — no writes, no outbound calls during a user query
- Never executes cataloged code
- Never inspects project files
- Returns at most 5 summaries by default from search
- `compare_resources` accepts at most 5 IDs

## Development

```bash
cd apps/mcp-server
npm install
npm run dev
```

The server uses `packages/catalog-core` for search, filtering, and ranking.
No business logic lives in this package — MCP lifecycle and tool registration only.
