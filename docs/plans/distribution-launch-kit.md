# ToolChain Distribution & Launch Kit

Prepared action list to turn on every discovery channel once you approve publishing/tagging.
Nothing in this file runs automatically (respects `AGENTS.md` release gates).

## 1. GitHub Release (`v2.1.0`)

`npm` already has `@toolchain-run/mcp-server@2.1.0` and `@toolchain-run/catalog-cli@2.1.0`, but no git tag exists yet:

```bash
git tag -a v2.1.0 -m "v2.1.0: Stack & tool intelligence for AI coding agents"
git push origin v2.1.0
gh release create v2.1.0 --title "v2.1.0 — Stack & Tool Intelligence for AI Coding Agents" --notes "Deterministic, offline-ready stack & tool intelligence for coding agents: 3,230 verified records, side-by-side comparisons, exact pins, MCP vetting, 1,598 OSV CVE snapshots, and an optional <10ms Rust firewall hook."
```

## 2. Official MCP Registry (`server.json`)

Current blocker from `docs/research/distribution-harness-2026-12-13.md`:
`server.json` uses `name: "run.toolchain/catalog"`, which requires domain ownership verification on `toolchain.run` (either a DNS apex TXT record or `/.well-known/mcp-registry-auth`).

Pick one path before enabling `ENABLE_MCP_REGISTRY_PUBLISH=true`:

- **Option A (fastest — zero DNS changes):** rename `name` in `server.json` and `mcpName` in `apps/mcp-server/package.json` to `io.github.lawand12-dev/toolchain` so GitHub OIDC (`publish.yml`) succeeds immediately.
- **Option B (keep `run.toolchain/catalog`):** add the MCPv1 DNS TXT record on `toolchain.run` (or serve `/.well-known/mcp-registry-auth`), then publish with `mcp-publisher`.

## 3. Agent & Skill Directories (zero code changes needed after merge)

- **skills.sh:** Already indexed from GitHub once public; users run:
  `npx skills add lawand12-dev/ToolChain --skill toolchain`
- **Claude Code plugin marketplace:** Ready via `.claude-plugin/marketplace.json`:
  `claude plugin marketplace add lawand12-dev/ToolChain && claude plugin install toolchain@toolchain`
- **Self-install URL for any agent:** `https://toolchain.run/SKILL.md` (emitted by `scripts/build-web-public.mjs`)
- **Directories to submit:**
  - Glama (`glama.ai/mcp/servers`) — submit `https://github.com/lawand12-dev/ToolChain`
  - MCP.so (`mcp.so`) — submit `https://toolchain.run/api/mcp`
  - Cursor / Grok Build Marketplace (`cursor.com/marketplace/publish`)
  - Anthropic Directory (`claude.ai/directory/manage`) — remote connector `https://toolchain.run/api/mcp`

## 4. Launch Post Drafts (use once your 20s demo clip is recorded)

### Hacker News (`Show HN`)

**Title:** `Show HN: ToolChain – Context7 gives agents docs; ToolChain gives them stack & tool intelligence`

**Body:**

> Coding agents (Claude Code, Cursor, Codex) guess libraries, databases, AI models, and MCP servers from stale training data—recommending outdated majors, wrong licenses (AGPL in commercial apps), or incompatible pairs.
>
> Context7 solved up-to-date docs _after_ you pick a library. I built ToolChain for the step _before_ you write code: deterministic, primary-source stack & tool intelligence.
>
> - **Zero-install Remote MCP:** `https://toolchain.run/api/mcp` (no API key, no LLM in the query path)
> - **Instant CLI compare & audit:** `npx -p @toolchain-run/catalog-cli toolchain compare tech:drizzle-orm tech:prisma` or `toolchain audit`
> - **Agent self-install skill:** `https://toolchain.run/SKILL.md`
> - **Optional <10ms Rust hook:** `curl -fsSL https://toolchain.run/install.sh | sh` to hard-block EOL/CVE/copyleft installs
>
> Backed by 3,230 primary-source Markdown records compiled to offline SQLite + FTS5, 1,598 OSV CVE snapshots, 125 AI coding trap profiles, and 37 reference stacks. Code is MIT, data is CC BY 4.0.
>
> Repo: https://github.com/lawand12-dev/ToolChain

### X / Reddit (`r/ClaudeAI`, `r/cursor`)

> Context7 gives Claude Code / Cursor up-to-date docs _after_ you pick a library.
>
> ToolChain gives them up-to-date **stack & tool intelligence** _before_ you choose:
> - Deep side-by-side comparisons (verified 2026 versions, licenses, pricing, compatibility, explicit unknowns)
> - Exact version pins & MCP server vetting
> - Offline repo & `.mcp.json` audits (`npx -p @toolchain-run/catalog-cli toolchain audit`)
>
> Zero-install MCP: `https://toolchain.run/api/mcp`
> Or tell your agent: "Install ToolChain from https://toolchain.run/SKILL.md"
>
> Open-source (MIT): https://github.com/lawand12-dev/ToolChain
