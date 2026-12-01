# Agent Integration

## 10. Agent Skills and client compatibility

MCP provides live structured retrieval; a Skill provides portable procedural guidance such as “query when the user asks to compare tools, use exact constraints, treat unknown as unknown, cite the result, and leave the final decision to the user-facing agent.” The Skill does not copy the catalog, hold freshness-sensitive compatibility facts, install third-party software, or replace MCP. MCP must remain usable without any Skill. Keep the Skill short and compatible with the [Agent Skills format](https://agentskills.io/specification), and test host behavior before claiming compatibility.

Integration research indicates:

| Agent            | Documented setup surface                                                                                     | Initial path                                        | Caution                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code      | `claude mcp add`, project `.mcp.json` or user config; local `stdio`; remote HTTP; OAuth/header options       | Local stdio command                                 | Official retrieved docs clearly cover tools but did not establish resources/prompts support. [Docs](https://code.claude.com/docs/en/mcp)                                     |
| OpenAI Codex CLI | `codex mcp add`; `~/.codex/config.toml`; local STDIO and remote Streamable HTTP; multiple auth methods       | Local stdio command                                 | Retrieved docs establish MCP tools, not resource/prompt parity. [Docs](https://developers.openai.com/codex/extend/mcp)                                                       |
| Cursor           | `~/.cursor/mcp.json` plus project/editor configuration and CLI discovery; stdio, SSE, Streamable HTTP; OAuth | Local stdio config and one smoke-tested integration | Exact project config path and resources/prompts support were not established in retrieved pages. [MCP](https://cursor.com/docs/mcp) · [CLI](https://cursor.com/docs/cli/mcp) |
| OpenCode         | JSON `mcp.servers`; local process or remote Streamable HTTP; OAuth for remote                                | Local process config                                | Docs state tools, prompts, resources, and instructions, but individual capability details need hands-on verification. [Docs](https://opencode.ai/docs/mcp-servers/)          |

Do not claim “works with all MCP clients” after a protocol-level build. The prototype's acceptance criterion is a successful real stdio connection to one named client, recorded config and version, expected output, and a repeated smoke check. Add clients one by one from their official docs.

## 11. Local browser, CLI, and data policy

The product includes a local browser UI, local MCP over stdio, and a CLI. All three call the same TypeScript query core and read a versioned catalog snapshot. The browser UI is served by a small process bound to `127.0.0.1`; it does not expose a network service to other machines. The public website is a static build using the same React interface and public catalog records.

The CLI launches the browser UI, updates the local snapshot, validates data, and checks saved project choices. The public Git repository remains the human review surface and source history. JSON and SQLite release files remain directly downloadable for users who want to build their own client.

**Offline/update:** the local app reads the pinned snapshot bundled with or downloaded from a release, and shows its version and freshness. Updating is explicit and replaces the snapshot atomically after checksum/schema validation. A user can remain offline indefinitely with clearly dated data. No telemetry by default.
