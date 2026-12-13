# Distribution inside agent harnesses — research (2026-12-13)

Research only. Nothing in this document authorises publishing. Repo rule
(`AGENTS.md`): do not publish the npm packages or register ToolChain in the
official MCP Registry until the product is reliable and explicit approval is
given. Every external source below was fetched on 2026-12-13 unless a
different date is stated. Claims not verified against a primary source are
labelled **UNVERIFIED**.

## Bottom line

1. **npm is already live; the ROADMAP gate text is stale.** `npm view`
   (checked 2026-12-13) shows `@toolchain-run/mcp-server@2.1.0` and
   `@toolchain-run/catalog-cli@2.1.0`, last modified
   `2026-12-12T17:30:48Z`, maintainer `lawand11`. `docs/plans/ROADMAP.md`
   still says "blocked on `NPM_TOKEN` and ownership of the npm scope".
   No `v*` git tag exists in this clone, so the tag gate is still open even
   though the packages shipped.
2. **The official MCP Registry publish path as wired will likely fail for
   the current name.** `server.json` is named `run.toolchain/catalog`
   (reverse-DNS of `toolchain.run`). Per the primary registry auth docs,
   GitHub authentication (including the `github-oidc` flow used in
   `.github/workflows/publish.yml`) only grants `io.github.<user|org>/*`
   namespaces; a domain namespace requires DNS-auth (apex TXT record) or
   HTTP-auth (`/.well-known/mcp-registry-auth`). Neither exists today:
   no MCPv1 TXT record on `toolchain.run` and the well-known file 404s
   (both checked 2026-12-13). Registry search API returns 0 servers for
   `run.toolchain/catalog`.
3. **No harness marketplace accepts ToolChain today because no plugin
   package exists** — no `.claude-plugin/`, `.cursor-plugin/`,
   `.codex-plugin/`, `.agents/plugins/marketplace.json`, root
   `plugin.json`/`mcp.json`, `glama.json`, or `smithery.yaml` in the repo
   (verified by directory listing, 2026-12-13). The transport layer is
   ready everywhere (no-auth remote HTTP + npx stdio); the missing work
   is packaging and submissions, not server code.
4. **"Default" placement is not self-serve in any primary doc found.**
   Official/curated marketplaces are review-gated. The realistic 2026
   ladder is: no-auth remote endpoint → official MCP Registry listing →
   own-marketplace plugin (one command to install) → curated-directory
   submission (Anthropic, OpenAI, Cursor) → `npx skills add` skill →
   one-click deeplinks from `toolchain.run`. No primary source describes
   paid or partner default-bundling; treat any such claim as UNVERIFIED.

## What ToolChain already supports (verified in repo, 2026-12-13)

| Artifact                  | Status                                                                                                                                                                                                                                             | Evidence                                                                                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `server.json` (repo root) | Exists, v2.1.0, schema `2025-12-11`, name `run.toolchain/catalog`, 86-char description, npm stdio package + `https://toolchain.run/api/mcp` remote                                                                                                 | Repo read; live copy at `https://toolchain.run/server.json` matches                                                                                                                              |
| `.well-known` server card | Build-generated, not a static source file: `scripts/build-web-public.mjs` writes `/.well-known/mcp/server-card.json` and `/.well-known/mcp.json` (SEP-1649 hybrid, protocol `2026-07-28`, advertises the `catalog-research` skill install command) | Script lines 162–237; live endpoint returned HTTP 200 on 2026-12-13                                                                                                                              |
| Remote HTTP MCP           | Live Streamable HTTP at `https://toolchain.run/api/mcp`, no authentication, CORS-enabled (Vercel headers)                                                                                                                                          | `vercel.json`; endpoint responds (405 to HEAD, as expected for JSON-RPC POST)                                                                                                                    |
| npm stdio package         | `@toolchain-run/mcp-server@2.1.0` published, `mcpName: run.toolchain/catalog` set, bin `toolchain-mcp`, bundles `dist/catalog.sqlite` + `SHA256SUMS`                                                                                               | `apps/mcp-server/package.json`; `npm view` 2026-12-13                                                                                                                                            |
| npm CLI package           | `@toolchain-run/catalog-cli@2.1.0` published                                                                                                                                                                                                       | `npm view` 2026-12-13                                                                                                                                                                            |
| MCPB bundle builder       | `scripts/build-mcpb.mjs` assembles `dist-mcpb/toolchain.mcpb` (manifest_version 0.3) after `npm run build:mcp`                                                                                                                                     | Script exists; artifact is build output, not committed. Note Anthropic's directory no longer accepts MCPB/desktop-extension listings (see Claude section)                                        |
| Agent Skill               | `skills/catalog-research/SKILL.md` exists (179 lines, `name: catalog-research`, remote-first); also served as MCP resource `toolchain://skill/catalog-research`                                                                                    | Repo read                                                                                                                                                                                        |
| Repo-local client configs | `.mcp.json` (stdio, `TOOLCHAIN_PROFILE=full`) and `opencode.json` for dogfooding this repo only                                                                                                                                                    | Repo read. `opencode.json` uses the pre-V2 shape (`mcp.toolchain` directly); current OpenCode docs use `mcp.servers.<name>` — example needs updating (see OpenCode)                              |
| Registry publish workflow | `.github/workflows/publish.yml`: tag-triggered, trusted npm publishing (`--provenance`, no token), gated registry step behind repo variable `ENABLE_MCP_REGISTRY_PUBLISH=true`                                                                     | Repo read. Gaps: uses `github-oidc` (namespace mismatch, above) and downloads unpinned `releases/latest` `mcp-publisher` without the Sigstore/cosign verification the primary docs now recommend |

## Per-harness surfaces

### 1. Claude Code (and claude.ai / Cowork)

Primary sources fetched 2026-12-13: `code.claude.com/docs/en/plugins/overview`,
`.../plugins/publish`, `.../mcp`, `claude.com/docs/directory/publish`.

Install surfaces, in order of user effort:

- **Remote MCP, no plugin:** Claude Code docs document adding a remote HTTP
  server via `claude mcp add` (Option 1 on the MCP page) and stdio servers
  by command — so both `https://toolchain.run/api/mcp` and
  `npx -y @toolchain-run/mcp-server` are installable today with zero new
  artifacts. (Exact flag syntax was in the truncated portion of the fetched
  page; re-verify at implementation time.)
- **Own marketplace plugin (no submission form):** a plugin is a directory
  with `.claude-plugin/plugin.json`, optionally `.mcp.json` at the plugin
  root or inline `mcpServers` in `plugin.json`, plus `skills/`. Publishing
  through your own marketplace means committing
  `.claude-plugin/marketplace.json` to any git repo (entry `source: "./"`
  for same-repo). Users run
  `claude plugin marketplace add lawand12-dev/ToolChain` then
  `claude plugin install <name>@<marketplace>`, or the one-command
  `--marketplace` form (newer CLI versions). Validate with
  `claude plugin validate --strict`. Plugin `name` is permanent — renaming
  breaks existing installs.
- **Anthropic directory (curated):** submit at `claude.ai/directory/manage`
  from a paid plan (Pro/Max/Ultra, or Team/Enterprise Owner). Two separate
  submissions are recommended when you own the remote server: an **MCP
  connector** (remote URL only, no repo) and a **plugin bundle** (public
  GitHub repo; skills + MCP reference). One listing reaches claude.ai,
  Cowork, and Claude Code (as `<name>@synced`). Every plugin version gets
  automated validation + security scan and human review of new listings;
  connectors are scanned and listed as Community by default, possibly
  escalated to Verified review. The official marketplace
  (`claude-plugins-official`) does **not** take portal submissions.
  Desktop-extension/MCPB listings are deprecated and no longer accepted —
  a local server must ship inside a plugin bundle instead.

Gaps for ToolChain: no `.claude-plugin/plugin.json`, no `.mcp.json` plugin
config, no marketplace file; no paid-plan account designated as listing
owner; connector pre-submission details (exact listing URLs required) were
not fetched in full (**UNVERIFIED** which support/privacy/terms URLs the
connector checklist demands — the OpenAI equivalent is in the Codex
section). Effort: own-marketplace plugin **low** (half day incl.
validation); directory submissions **low–medium** plus review wait.

### 2. Cursor — now documented as "Grok Build" (2026 rebrand)

Primary sources fetched 2026-12-13: `cursor.com/docs/mcp`, which now
describes the Grok Build Agents Window, and
`docs.grok.com/build/agents-window/reference/plugins`. The rebrand itself
is observable only through these pages; underlying corporate details are
**UNVERIFIED** and irrelevant to packaging.

Install surfaces:

- **Direct config:** `.cursor/mcp.json` (project) or `~/.cursor/mcp.json`
  (global) with either a remote `url` or a stdio `command`/`args`. No-auth
  remote works with no OAuth fields.
- **Official marketplace:** `cursor.com/marketplace` entries have one-click
  "Add to Grok Build" install from Customize/Profile; community servers at
  the community-run `cursor.directory` have similar Add buttons. Team
  admins can also distribute via Dashboard → Plugins & MCPs (org-internal,
  not public discovery).
- **Plugin submission:** `cursor.com/marketplace/publish` (signed-in
  account), manual review. Manifest is either root `plugin.json` (Agent
  Plugins open standard, skills + MCP only) or `.cursor-plugin/plugin.json`
  (full component set: skills, MCP, rules, agents, commands, hooks,
  variables). Checklist from primary docs: kebab-case unique `name`,
  description, valid component files/frontmatter, logo committed in repo
  and referenced by relative path (recommended), `README.md`, all paths
  relative, tested locally; multi-plugin repos use
  `.cursor-plugin/marketplace.json` at repo root. A public git repo is
  required.

Gaps: no plugin manifest of either format, no committed logo reference for
a plugin, no marketplace submission. Effort: **low–medium** (the portable
Agent Plugins root `plugin.json` + `mcp.json` variant is shared with Codex
and VS Code — see cross-cutting note).

### 3. Codex / ChatGPT plugins (OpenAI)

Primary sources fetched 2026-12-13: `developers.openai.com/codex/mcp`,
`.../codex/build-plugins`, `.../plugins/build/plugins`,
`.../plugins/deploy/submission`.

Install surfaces:

- **Direct config (available today):** Codex CLI, desktop app, and IDE
  share `~/.codex/config.toml` (`[mcp_servers.<name>]` with `command`/`args`
  for stdio or `url` for Streamable HTTP) or trusted-project
  `.codex/config.toml`. An `instructions` field returned at `initialize`
  is used as server-wide guidance (first 512 chars should be
  self-contained) — worth checking ToolChain's server instructions satisfy
  this (**UNVERIFIED** current content).
- **Plugin package:** portable format is root `plugin.json` (Agent Plugins
  schema `agent-plugins.org/schemas/1.0.0`) + root `mcp.json`
  (`type: "streamable-http"`, `extensions.com.openai.auth.type: "none"`
  for a no-auth server) + `skills/`; legacy fallback is
  `.codex-plugin/plugin.json` + `.mcp.json`. Repo/personal marketplaces:
  `.agents/plugins/marketplace.json` (desktop app also reads a legacy
  `.claude-plugin/marketplace.json`), installable via
  `codex plugin marketplace add owner/repo`.
- **Public directory (universal ChatGPT + Codex directory):** upload a ZIP
  at `platform.openai.com/plugins`. Requirements verified in primary docs:
  organisation/project ownership with Apps Management Write plus completed
  individual/business verification; exactly one connected remote MCP
  server; **domain-verification challenge** — host the portal-issued token
  as plain text at `https://<host>/.well-known/openai-apps-challenge`;
  listing metadata `displayName` (≤30 chars), `shortDescription` (≤30),
  `longDescription`, `developerName`, `category`, `capabilities`, and for
  MCP review all of `websiteURL`, `supportURL`, `privacyPolicyURL`,
  `termsOfServiceURL`; square icon/logo ≥48px (`composerIcon` + `logo`
  required for Codex format); review pack of **5 positive + 3 negative
  test cases**, a **video walkthrough URL**, and release notes (can be
  embedded in `plugin.json` under `extensions.com.openai.review`);
  automated metadata/skill/MCP scans must pass, then human review, then
  manual publish. Hosted tool changes are rescanned daily after approval.
  Packages containing app references (`.app.json`) or lifecycle hooks
  cannot currently be submitted publicly. Public submissions do not
  support API keys/fixed bearer tokens — ToolChain's no-auth model fits
  `auth.type: "none"` cleanly.

Gaps: everything in the public-submission list above; most expensive is
the review pack (test cases + video) and the four listing URLs (ToolChain
has `SECURITY.md` and docs, but no dedicated privacy/terms/support pages
were found in the repo). Effort: **medium–high**, dominated by review-pack
production and review turnaround, not code.

### 4. OpenCode

Primary source fetched 2026-12-13: `opencode.ai/docs/mcp-servers/`.

- **Install:** `opencode mcp add <name> --url https://toolchain.run/api/mcp`
  (remote) or `opencode mcp add <name> -- npx -y @toolchain-run/mcp-server`
  (local), `--global` for all projects. Hand-written config now nests
  servers under `mcp.servers.<name>` with `type: "local"|"remote"`;
  `disabled: true` replaces the old `enabled` field. The repo's own
  `opencode.json` still uses the old flat shape — update the dogfood
  example and any docs snippets (whether legacy shape still works is
  **UNVERIFIED**).
- **OAuth default:** remote servers default to OAuth on. ToolChain is
  no-auth; docs say set `"oauth": false` when the server uses only a
  header credential/no auth path — the recommended published snippet
  should include `"oauth": false` and be smoke-tested, since behaviour
  against a no-auth server without the flag is **UNVERIFIED**.
- **Marketplace:** no central OpenCode plugin/skill marketplace submission
  flow appears in the fetched MCP docs (**UNVERIFIED** whether a 2026
  plugin directory exists elsewhere on opencode.ai). The practical
  distribution path today is the config snippet/CLI command plus the
  skills.sh skill (skills CLI lists OpenCode among supported agents).

Gaps: snippet/docs refresh only. Effort: **trivial**.

### 5. VS Code (Copilot)

Primary sources fetched 2026-12-13: `code.visualstudio.com/docs/agent-customization/mcp-servers`,
`.../agent-plugins`, `.../agents/reference/mcp-configuration` (page dated
12/9/2026).

Two config generations coexist — this is the main trap:

- **Copilot harness (current):** portable `mcpServers` format in
  `~/.copilot/mcp-config.json` (global) or workspace-root `.mcp.json`
  (`type: "http"|"stdio"`, `tools: ["*"]`). Guided flow: Chat: Open
  Customizations → MCP Servers → Add Server.
- **Editor-managed (legacy Local harness):** `.vscode/mcp.json` with
  top-level `servers` + `inputs`. The Local harness is deprecated and
  "will be removed in February 2027"; eligible editor configs can be
  forwarded to Copilot sessions but are not read directly. New docs should
  target the Copilot formats and mention `.vscode/mcp.json` only for
  legacy users.

Discovery and one-click install:

- **Customization Marketplace (Preview):** Chat: Open Customizations →
  Browse → GitHub Feed, search `@type:mcp`; experimental, harness- and
  policy-dependent. No publisher submission form for the GitHub Feed was
  found in the fetched docs (**UNVERIFIED** how a server enters that feed;
  likely via the official MCP Registry / GitHub ingestion — confirm before
  promising it).
- **Agent plugins + marketplaces:** VS Code supports the Agent Plugins
  open standard (`plugin.json`, skills, MCP servers) plus Copilot/Claude/
  legacy formats. Marketplaces are git repos (e.g. `github/copilot-plugins`,
  `github/awesome-copilot` are named as discoverable sources); adding a
  marketplace does not install anything.
- **Deeplinks (verified format):**
  `vscode://chat-plugin/install?source=<url-encoded owner/repo>&plugin=<manifest-name>`
  registers the marketplace and installs the named plugin after explicit
  user confirmation; `vscode://chat-plugin/add-marketplace?ref=<source>`
  only registers the marketplace. For web pages/badges use the HTTPS
  wrapper `https://vscode.dev/redirect?url=<double-encoded vscode://…>`.
  Requires `chat.plugins.enabled`. A `vscode:mcp/install?…` server-only
  deeplink is **UNVERIFIED** (not present in fetched docs; the documented
  deeplink installs plugins, not bare servers). `code --add-mcp '{...}'`
  exists but targets editor-managed profile config.

Gaps: no agent-plugin package to deeplink to; no `.vscode/mcp.json`
example for legacy users (cheap to add to docs, not to ship as config).
Effort: **low** for snippets; **low–medium** once the shared portable
plugin package exists.

### 6. skills.sh / `npx skills` (cross-harness skill distribution)

Primary source fetched 2026-12-13: `github.com/vercel-labs/skills` README
(the CLI behind skills.sh).

Mechanics: there is no submission form in the CLI docs. Skills are
discovered from public GitHub repos containing skill folders
(`skills/<name>/SKILL.md`); users run
`npx skills add <owner/repo> --skill catalog-research -a <agent>`
(`-g` for global), which installs into each agent's skill directory
(Claude Code, Codex, Cursor, OpenCode, Copilot and 75+ more listed) and
records the install in the **consumer project's** `skills-lock.json`.
`npx skills find` searches; skills.sh renders the same repos as a
directory/leaderboard.

ToolChain fit: `skills/catalog-research/SKILL.md` already matches the
layout, and the server card already advertises the install command.
Live check 2026-12-13: `https://skills.sh/lawand12-dev/toolchain/catalog-research`
returns HTTP 200 with `catalog-research` content, but the skills.sh
search API returned 0 results for `lawand12-dev/ToolChain` — listing
exists, search-index visibility is inconsistent (**UNVERIFIED** why;
possibly indexing lag). No `skills-lock.json` should exist in this repo
(it is a consumer-side artifact). Gaps: verify `npx skills add` end-to-end
per agent from a clean directory; add the command to README/docs. Effort:
**trivial**.

### 7. Official MCP Registry (modelcontextprotocol.io)

Primary sources fetched 2026-12-13: `.../registry/quickstart`,
`.../registry/authentication`, `.../registry/github-actions`. The docs
still carry a preview warning ("breaking changes or data resets may occur
before general availability").

Mechanics: the registry hosts metadata only. For npm servers: publish the
package first (done, 2026-12-12), ensure `mcpName` in `package.json`
equals `server.json` name (done: `run.toolchain/catalog`), then
`mcp-publisher validate`, authenticate, `mcp-publisher publish`, verify
via `GET /v0.1/servers?search=run.toolchain/catalog`. Description limit
100 chars (ToolChain: 86 ✓). Remote-only listing without a package is
also allowed, but ToolChain has both package and remote.

**The blocker is namespace authentication.** Options:

- **Keep `run.toolchain/catalog` → domain auth.** DNS: generate an
  Ed25519/ECDSA-P384 keypair, publish
  `toolchain.run. IN TXT "v=MCPv1; k=ed25519; p=<base64-pubkey>"` at the
  **apex** (not a selector like `_mcp-auth`), then
  `mcp-publisher login dns --domain toolchain.run --private-key …`.
  HTTP alternative: serve the proof record at
  `/.well-known/mcp-registry-auth` (200, plain text ≤4096 bytes, no
  redirects; the registry fetches it from Google Cloud IPs, so bot/WAF
  rules must not challenge it). In CI: store the private key as an
  environment secret (`MCP_PRIVATE_KEY`) on a protected, tag-restricted
  GitHub Environment and use the DNS login example from the primary docs,
  with pinned `mcp-publisher` version + Sigstore/cosign verification
  (docs example pins `v1.8.1` as fetched).
- **Rename to `io.github.lawand12-dev/catalog` → GitHub auth**, which the
  current `github-oidc` workflow already implements. Cost: new canonical
  name everywhere, a new npm version because `mcpName` is baked into the
  published package, and loss of the domain namespace. Interactive
  `login github` also cannot grant org namespaces (GitHub App token
  limitation, registry issue #1468 per docs) — moot here (personal
  namespace) but relevant if an org is created later.

Recommendation: domain/DNS path. `toolchain.run` DNS is already pointed
at a registrar nameserver with SPF present; adding one apex TXT record is
the smaller, brand-preserving change. Effort: **0.5–1 day** including
propagation, CI secret hardening, and pinning/cosign for `mcp-publisher`.

### 8. Smithery

**UNVERIFIED from primary source.** Direct fetches of `smithery.ai/docs`
and guessed doc URLs returned 404 to this fetcher on 2026-12-13, although
the search index shows a `smithery.ai/docs/build` overview page. Secondary
sources consistently describe: sign in at `smithery.ai/new`, submit a
Server ID plus the public remote URL (or an MCPB bundle), Smithery scans
the live server (tool discovery), listing appears after a successful
scan, with a static server-card fallback if scanning is blocked, and
ownership claimed via the GitHub repo account. One secondary source
mentions an optional `smithery.yaml` in the repo root — presence/required
fields **UNVERIFIED**.

ToolChain status: `https://smithery.ai/servers/run.toolchain/catalog`
returned 404 on 2026-12-13 (not listed under that slug; a different slug
choice at submission time is possible). ToolChain's public server card,
open CORS, and no-auth endpoint are exactly what a scanner needs; residual
risk is a 403/bot-protection false block, which the reported server-card
fallback would cover. Effort: **low** (single web submission + claim),
contingent on re-verifying the flow in a browser first.

### 9. Glama

Primary source fetched 2026-12-13: `glama.ai/mcp/servers` (directory page:
143,463 servers, "Updated 2026-12-13", **Add Server** button, `claimed` /
`official` author attributes, license/quality/maintenance grades).

Mechanics: submission starts from the directory's Add Server flow
(repo and/or remote endpoint). Secondary sources report Glama auto-indexes
public GitHub MCP repos, syncs the official MCP Registry roughly hourly,
tests servers, and grades them; a `glama.json` repo-root file is mentioned
by one third-party automation tool but is **UNVERIFIED** as a requirement.
ToolChain status: no `glama.json`; an author-filtered directory search was
inconclusive (search echo only), so treat ToolChain as unlisted until a
live listing URL is recorded. Effort: **low** — Add Server with repo +
`https://toolchain.run/api/mcp`, then claim as `lawand12-dev`. Listing
after the official Registry publish may happen automatically via sync
(**UNVERIFIED** cadence).

### 10. mcp.so

Listed in `docs/guides/registry-listings.md` as in-scope. No primary
source was fetched in this research; mechanics, fees, and current status
are **UNVERIFIED**. Lowest priority of the directories.

## Cross-cutting: one portable plugin package serves three harnesses

A single **Agent Plugins** package — root `plugin.json` + `mcp.json`
(remote streamable-http entry, `auth.type: "none"`) + `skills/catalog-research/`
— is consumed natively by Codex (portable format), Cursor/Grok Build
(Agent Plugins format), and VS Code/Copilot (agent-plugins.org standard).
Claude Code needs its own thin wrapper (`.claude-plugin/plugin.json` +
`.mcp.json` referencing the same remote URL, marketplace file in
`.claude-plugin/`); Codex desktop additionally reads that Claude-style
marketplace file as a legacy-compatible source. So the packaging work is:
one portable package + one Claude wrapper + two marketplace files, all
pointing at the same no-auth remote endpoint (stdio `npx` entries can be
offered in the direct-config snippets, not inside the submitted plugins).

## Sequenced launch checklist (research only — execute nothing yet)

Respecting `AGENTS.md` (no publish/registry without explicit approval) and
the ROADMAP launch gates:

**Phase 0 — decisions (human, ~1 hour)**

- [ ] Confirm npm `2.1.0` publication was intentional; verify the
      `@toolchain-run/*` packages have npm **trusted publishing**
      configured for `.github/workflows/publish.yml` (otherwise the next
      tag-triggered publish fails or tempts a long-lived token).
      Mechanism used on 2026-12-12 is **UNVERIFIED**.
- [ ] Decide registry namespace: **recommended** keep
      `run.toolchain/catalog` via DNS auth; fallback rename to
      `io.github.lawand12-dev/catalog`.
- [ ] Designate owners: paid claude.ai plan holder (Anthropic directory),
      OpenAI org with completed developer verification (Codex directory),
      Cursor account (marketplace publish), GitHub owner `lawand12-dev`
      (Smithery/Glama claims).
- [ ] Create the missing listing URLs: privacy policy, terms of service,
      support page on `toolchain.run` (required by OpenAI review; likely
      by Anthropic connector review — **UNVERIFIED**).

**Phase 1 — artifacts (code/docs, no publishing)**

- [ ] Portable Agent Plugins package: `plugin.json` + `mcp.json`
      (`auth.type: "none"`, URL `https://toolchain.run/api/mcp`) +
      `skills/catalog-research/` + square logo/icon assets (≥48px; reuse
      `icon-192.png` derivatives).
- [ ] Claude wrapper: `.claude-plugin/plugin.json` + `.mcp.json` +
      `.claude-plugin/marketplace.json`; also serves as Codex legacy
      marketplace. Run `claude plugin validate --strict`.
- [ ] Codex repo marketplace: `.agents/plugins/marketplace.json` pointing
      at the portable package.
- [ ] Refresh snippets: OpenCode V2 shape (`mcp.servers.*`, `oauth:false`
      for the no-auth remote) in `opencode.json` example + docs; VS Code
      Copilot-format (`~/.copilot/mcp-config.json` / workspace
      `.mcp.json`) plus legacy `.vscode/mcp.json` note; `claude mcp add`,
      `codex mcp add`, Cursor `.cursor/mcp.json` one-liners in one
      "Install" docs page.
- [ ] Harden `publish.yml`: pin `mcp-publisher` version + cosign verify
      (per primary docs); replace/augment `github-oidc` login with the
      chosen domain-auth path if Phase 0 so decides.
- [ ] Verify `npx skills add lawand12-dev/ToolChain --skill catalog-research`
      from a clean directory for Claude Code, Codex, Cursor, OpenCode;
      investigate skills.sh search-index invisibility.

**Phase 2 — official MCP Registry (only after explicit approval)**

- [ ] DNS auth: generate keypair, publish apex TXT
      `v=MCPv1; k=ed25519; p=…`, wait for propagation
      (`dig TXT toolchain.run`), store private key as protected
      environment secret; _or_ serve `/.well-known/mcp-registry-auth`
      without redirects/bot challenges.
- [ ] `mcp-publisher validate` → `login dns` (or `http`) →
      `mcp-publisher publish` → verify
      `GET https://registry.modelcontextprotocol.io/v0.1/servers?search=run.toolchain/catalog`
      returns the server; record live URL + date in
      `docs/guides/registry-listings.md`. Note registry is still in
      preview per docs (data-reset risk).

**Phase 3 — directories (after Phase 2)**

- [ ] Glama: Add Server (repo + remote URL) or confirm registry sync;
      claim listing; record URL.
- [ ] Smithery: re-verify primary flow in browser, submit remote URL at
      `smithery.ai/new`, pass scan (server-card fallback if 403), claim
      with GitHub owner; record URL.
- [ ] mcp.so: verify current submission mechanics (**UNVERIFIED**), then
      submit with canonical fields from `server.json`.

**Phase 4 — curated harness directories (parallel, review waits apply)**

- [ ] Anthropic: submit MCP connector (remote URL) **and** plugin bundle
      (public repo) at `claude.ai/directory/manage`; complete connector
      checklist; track review in portal.
- [ ] OpenAI: build submission ZIP (portable format), host
      `/.well-known/openai-apps-challenge` token, write 5 positive +
      3 negative test cases and record the video walkthrough, fill the
      four listing URLs, upload at `platform.openai.com/plugins`,
      resolve automated findings, submit for review, publish on approval.
- [ ] Cursor/Grok: submit repo URL at `cursor.com/marketplace/publish`
      with `.cursor-plugin/plugin.json` (or portable root `plugin.json`),
      logo, README; await manual review.

**Phase 5 — one-click deeplinks from toolchain.run**

- [ ] VS Code: publish `vscode://chat-plugin/install?source=lawand12-dev%2FToolChain&plugin=<name>`
      (and the `https://vscode.dev/redirect?url=…` wrapper) on the docs
      install page — only once a marketplace file exists in the repo.
- [ ] Claude Code / Codex / Cursor: link the marketplace-add commands and
      directory listings; add skills.sh install command next to the MCP
      snippets. (Claude Code has a documented deep-links page —
      `code.claude.com/docs/en/deep-links` — but its install-link format
      was **UNVERIFIED** in this research.)

## UNVERIFIED items

1. Exact `claude mcp add` remote-HTTP flag syntax (docs page section
   headings verified; body truncated in fetch).
2. Anthropic **connector** pre-submission checklist details (required
   listing URLs, auth expectations for a no-auth server).
3. Claude Code launch-link/deep-link install format for plugins.
4. How a server enters VS Code's GitHub Feed / Customization Marketplace,
   and whether a bare-server `vscode:mcp/install` deeplink exists in
   2026 (documented deeplink installs _plugins_).
5. OpenCode: existence of any central plugin directory/submission flow;
   behaviour of a no-auth remote server without `"oauth": false`.
6. Whether OpenCode's legacy flat `mcp.<name>` shape (current repo
   `opencode.json`) still works under current builds.
7. Smithery submission mechanics in full (primary docs fetch failed;
   flow above rests on consistent secondary sources), including whether
   `smithery.yaml` is required or optional, and current slug rules.
8. Glama: whether `glama.json` is required; exact Add Server fields;
   registry-sync cadence and auto-listing behaviour.
9. mcp.so submission mechanics, fees, and status.
10. How the 2026-12-12 npm publication was performed and whether npm
    trusted publishing is configured for future tag-triggered releases.
11. Whether ToolChain's MCP `initialize` server `instructions` meet
    Codex's first-512-characters guidance.
12. Cursor/Grok Build corporate/status details behind the 2026 docs
    rebrand (packaging facts themselves were taken from primary docs
    fetched 2026-12-13).
13. Any paid/partner route to default-bundled placement in a harness —
    no primary source found; assumed review-gated only.
14. skills.sh search-index invisibility for `lawand12-dev/ToolChain`
    despite the detail page resolving with content.

## Sources (all fetched 2026-12-13)

- Repo: `server.json`, `docs/plans/ROADMAP.md`,
  `docs/guides/registry-listings.md`, `.github/workflows/publish.yml`,
  `scripts/build-web-public.mjs`, `scripts/build-mcpb.mjs`,
  `skills/catalog-research/SKILL.md`, `apps/mcp-server/package.json`,
  `apps/catalog-cli/package.json`, `vercel.json`, `.mcp.json`,
  `opencode.json`; live checks: `npm view`, `https://toolchain.run/server.json`,
  `https://toolchain.run/.well-known/mcp/server-card.json`, registry
  search API, DNS TXT lookup, skills.sh detail/search, Smithery slug 404.
- Claude: `code.claude.com/docs/en/plugins/overview`,
  `code.claude.com/docs/en/plugins/publish`,
  `code.claude.com/docs/en/mcp`,
  `claude.com/docs/directory/publish`.
- Cursor/Grok Build: `cursor.com/docs/mcp`,
  `docs.grok.com/build/agents-window/reference/plugins`.
- OpenAI: `developers.openai.com/codex/mcp`,
  `developers.openai.com/codex/build-plugins`,
  `developers.openai.com/plugins/build/plugins`,
  `developers.openai.com/plugins/deploy/submission`.
- OpenCode: `opencode.ai/docs/mcp-servers/`.
- VS Code: `code.visualstudio.com/docs/agent-customization/mcp-servers`,
  `.../agent-customization/agent-plugins`,
  `.../agents/reference/mcp-configuration`.
- MCP Registry: `modelcontextprotocol.io/registry/quickstart`,
  `.../registry/authentication`, `.../registry/github-actions`.
- skills.sh: `github.com/vercel-labs/skills` (README).
- Glama: `glama.ai/mcp/servers`.
- Smithery: secondary only (see UNVERIFIED #7); search-indexed
  `smithery.ai/docs/build` could not be fetched directly.
