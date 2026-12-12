# Publishing `@toolchain-run/mcp-server`, `@toolchain-run/catalog-cli`, and Official MCP Registry

Both `@toolchain-run/mcp-server` and `@toolchain-run/catalog-cli` compile into standalone esbuild bundles containing a pre-built offline `dist/catalog.sqlite` snapshot so `npx @toolchain-run/mcp-server` and `npx @toolchain-run/catalog-cli` work in any directory without private workspace dependencies.

## 1. Local pre-publish verification

```bash
npm run validate
npm run build
node scripts/smoke-mcp-stdio.mjs
node scripts/smoke-mcp-http.mjs
npm pack --dry-run --workspace=@toolchain-run/mcp-server
npm pack --dry-run --workspace=@toolchain-run/catalog-cli
```

Confirm each tarball contains `dist/index.*`, `dist/catalog.sqlite`, `package.json`, and `README.md`, and that `dependencies` is `{}` (zero unresolved workspace links).

## 2. Publish to npm

Option A (automated CI on git tag):

1. Add an npm Automation Token as `NPM_TOKEN` in GitHub Repository Secrets.
2. Bump versions in `apps/mcp-server/package.json`, `apps/catalog-cli/package.json`, and `server.json` to match.
3. Push an annotated tag (e.g. `git tag v2.1.0 && git push origin v2.1.0`). `.github/workflows/publish.yml` builds, smoke-tests, and publishes with npm provenance.

Option B (manual publish):

```bash
npm login
npm run build
npm publish --workspace=@toolchain-run/mcp-server --access public
npm publish --workspace=@toolchain-run/catalog-cli --access public
```

## 3. Submit `server.json` to the Official MCP Registry

1. Install the official MCP Publisher CLI (`https://github.com/modelcontextprotocol/registry`).
2. Verify DNS ownership for `run.toolchain` (or GitHub namespace) per MCP Registry documentation.
3. Publish the manifest from the repository root:

```bash
mcp-publisher login dns --domain toolchain.run
mcp-publisher publish
```

Once published, developers can connect either via remote Streamable HTTP (`https://toolchain.run/api/mcp`) or locally in one command:

```bash
npx -y @toolchain-run/mcp-server
```
