---
name: toolchain
description: Stack and tool intelligence for AI coding agents. Use before choosing, comparing, or adopting any library, framework, database, AI model, or MCP server, and before installing or upgrading dependencies, to get primary-source evidence, trade-offs, verified versions, licenses, compatibility edges, and explicit unknowns.
license: MIT
metadata:
  author: lawand12-dev
  version: "2.1.0"
  homepage: "https://toolchain.run"
---

# ToolChain — Stack & Tool Intelligence Skill

Context7 gives you up-to-date docs after you pick a tool. ToolChain gives you verified, primary-source intelligence **before** you choose, adopt, or install one — 100% deterministic, zero LLM in the query path, zero API keys.

## 1. Self-install (run once if ToolChain is not connected)

Connect the zero-install remote MCP server (8-tool `core` profile; use `/api/mcp/firewall` for 9 guard tools, `/api/mcp/architect` for 12 architecture tools, or `/api/mcp/full` for all 32 tools):

- **Claude Code / Cursor / Windsurf (`.mcp.json` or `.cursor/mcp.json`):**
  ```json
  {
    "mcpServers": {
      "toolchain": {
        "url": "https://toolchain.run/api/mcp"
      }
    }
  }
  ```
- **VS Code (`.vscode/mcp.json`):**
  ```json
  {
    "servers": {
      "toolchain": {
        "type": "http",
        "url": "https://toolchain.run/api/mcp"
      }
    }
  }
  ```
- **Codex (`~/.codex/config.toml`):**
  ```toml
  [mcp_servers.toolchain]
  url = "https://toolchain.run/api/mcp"
  ```
- **Offline stdio MCP (no network required):**
  `npx -y @toolchain-run/mcp-server@2.1.0`
- **Optional hard-blocking Rust hook (blocks EOL/CVE/copyleft installs automatically):**
  Install via `toolchain update-db --hook` (verified against published `SHA256SUMS`) or inspect `https://toolchain.run/install.sh` before running.

## 2. When to use ToolChain (3-step workflow)

1. **Before choosing or adopting any tool, stack, model, or MCP server:**
   - Call `search_resources` with hard filters (`category`, `kind`, `license_spdx`, `compatible_with`) to find verified candidates.
   - Call `compare_resources` on 2–5 finalists (include the current incumbent when replacing something). Present trade-offs, licenses, pricing, compatibility, and explicit unknowns — never invent a universal winner.
   - Call `never_use_for` to surface deprecated, EOL, or high-CVSS traps.
   - For a new project or full stack, use `prepare_project_blueprint` (`full` profile) or CLI `toolchain prepare "<description>"`.

2. **Before installing a package or adding an MCP server:**
   - Call `pin_for` to get the exact verified stable version instead of guessing a range from training data.
   - For MCP servers, vet permissions, publisher match, and schema pins (`vet_mcp` in `firewall`/`full` profiles; `get_resource` in `core`).
   - For third-party `SKILL.md` / `.cursor/rules` files, run `vet_skill` (static zero-execution scan for hidden Unicode, prompt injection, RCE, exfiltration, and secrets) before installing.
   - Treat `unknown` as unverified — never assume an unknown package or MCP server is safe.

3. **Before finishing work on an existing repo:**
   - Call `audit_project_manifest` (or run `npx -p @toolchain-run/catalog-cli@2.1.0 toolchain audit`) to check manifests and `.mcp.json` / `.cursor/mcp.json` configs for EOL majors, OSV CVEs, license conflicts, and leaked secrets.
