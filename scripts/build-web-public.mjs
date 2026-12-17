#!/usr/bin/env node
import { createHash, createPrivateKey, sign } from "node:crypto";
/**
 * Copies generated catalog artifacts, minified web indexes, per-resource JSON files,
 * schemas, llms.txt, latest downloads, and ToolChain brand assets into apps/catalog-web/public/.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const PUBLIC = "apps/catalog-web/public";

mkdirSync(PUBLIC, { recursive: true });

if (existsSync("generated/catalog.json")) {
  // Minified: the pretty source catalog is ~42 MB at 3k records; every
  // deployment stores a full copy, so ship the compact form (same JSON).
  writeFileSync(
    join(PUBLIC, "catalog.json"),
    JSON.stringify(JSON.parse(readFileSync("generated/catalog.json", "utf8"))),
  );
}

if (existsSync("generated/indexes")) {
  const pubIndexes = join(PUBLIC, "indexes");
  rmSync(pubIndexes, { recursive: true, force: true });
  mkdirSync(pubIndexes, { recursive: true });
  for (const file of readdirSync("generated/indexes")) {
    const src = join("generated/indexes", file);
    const dst = join(pubIndexes, file);
    if (file.endsWith(".json")) {
      const minified = JSON.stringify(JSON.parse(readFileSync(src, "utf8")));
      writeFileSync(dst, `${minified}\n`);
    } else {
      cpSync(src, dst);
    }
  }
}

if (existsSync("generated/resources")) {
  const pubResources = join(PUBLIC, "resources-data");
  rmSync(pubResources, { recursive: true, force: true });
  cpSync("generated/resources", pubResources, { recursive: true });
}

if (existsSync("site-data/llms.txt")) {
  cpSync("site-data/llms.txt", join(PUBLIC, "llms.txt"));
}
if (existsSync("site-data/llms-full.txt")) {
  cpSync("site-data/llms-full.txt", join(PUBLIC, "llms-full.txt"));
}
if (existsSync("scripts/install-hook.sh")) {
  cpSync("scripts/install-hook.sh", join(PUBLIC, "install.sh"));
}
if (existsSync("skills/toolchain/SKILL.md")) {
  cpSync("skills/toolchain/SKILL.md", join(PUBLIC, "SKILL.md"));
}

// OpenSearch XML for browser address-bar catalog search
writeFileSync(
  join(PUBLIC, "opensearch.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>ToolChain</ShortName>
  <Description>Search ToolChain verified engineering tools, versions, MCP servers, and playbooks.</Description>
  <InputEncoding>UTF-8</InputEncoding>
  <Url type="text/html" template="https://toolchain.run/browse?q={searchTerms}" />
  <Image height="32" width="32" type="image/png">https://toolchain.run/favicon-32x32.png</Image>
</OpenSearchDescription>
`,
);

// Embeddable monochrome SVG verification badges for open-source maintainers
if (existsSync("generated/catalog.json")) {
  const badgesDir = join(PUBLIC, "badges");
  rmSync(badgesDir, { recursive: true, force: true });
  mkdirSync(badgesDir, { recursive: true });
  const catalogRecords = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
  const escXml = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  for (const r of catalogRecords) {
    const slug = r.id.replace(/:/g, "--");
    const ver = r.versions?.latest_stable ?? "verified";
    const rightText = `v${ver} · ${r.verification?.status ?? "verified"}`;
    const leftW = 76;
    const rightW = Math.max(76, rightText.length * 6.5 + 16);
    const totalW = Math.round(leftW + rightW);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="20" role="img" aria-label="ToolChain: ${escXml(rightText)}"><title>ToolChain: ${escXml(r.name)} (${escXml(rightText)})</title><rect width="${leftW}" height="20" rx="3" fill="#0f1011"/><rect x="${leftW}" width="${Math.round(rightW)}" height="20" rx="3" fill="#232629"/><rect x="${leftW}" width="4" height="20" fill="#232629"/><g fill="#f7f8f8" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11"><text x="${leftW / 2}" y="14">ToolChain</text><text x="${Math.round(leftW + rightW / 2)}" y="14">${escXml(rightText)}</text></g></svg>\n`;
    writeFileSync(join(badgesDir, `${slug}.svg`), svg);
  }
}

if (existsSync("knowledge/schemas")) {
  rmSync(join(PUBLIC, "schemas"), { recursive: true, force: true });
  cpSync("knowledge/schemas", join(PUBLIC, "schemas/v2.0.0"), { recursive: true });
}

if (existsSync("assets/brand")) {
  rmSync(join(PUBLIC, "brand"), { recursive: true, force: true });
  cpSync("assets/brand", join(PUBLIC, "brand"), { recursive: true });
  for (const rootFile of [
    "favicon.ico",
    "favicon-16x16.png",
    "favicon-32x32.png",
    "apple-touch-icon.png",
    "icon-192.png",
    "icon-512.png",
    "og-image.png",
    "site.webmanifest",
  ]) {
    const src = join("assets/brand", rootFile);
    if (existsSync(src)) cpSync(src, join(PUBLIC, rootFile));
  }
}

// Big downloadable artifacts (catalog.sqlite, catalog.json copies) are NOT
// deployed to Vercel: metered egress burned the free bandwidth budget.
// They ship via the rolling GitHub Release `catalog-latest` instead
// (scripts/publish-catalog-release.mjs). Only the tiny redirects.json
// stays here because the web UI fetches it at runtime.
const downloadsLatest = join(PUBLIC, "downloads/latest");
rmSync(downloadsLatest, { recursive: true, force: true });
mkdirSync(downloadsLatest, { recursive: true });
const copied = [];
for (const [src, dst] of [["knowledge/redirects.json", "redirects.json"]]) {
  if (existsSync(src)) {
    cpSync(src, join(downloadsLatest, dst));
    copied.push(dst);
  }
}
const checksums = Object.fromEntries(
  copied.map((file) => [
    file,
    createHash("sha256")
      .update(readFileSync(join(downloadsLatest, file)))
      .digest("hex"),
  ]),
);
writeFileSync(
  join(downloadsLatest, "manifest.json"),
  `${JSON.stringify({ domain: "https://toolchain.run", schema_version: "2.0.0", files: copied, checksums }, null, 2)}\n`,
);
const sumsPath = join(downloadsLatest, "SHA256SUMS");
writeFileSync(sumsPath, `${copied.map((file) => `${checksums[file]}  ${file}`).join("\n")}\n`);

const signingKeyPem = process.env["TOOLCHAIN_SIGNING_PRIVATE_KEY"];
if (signingKeyPem) {
  const pem =
    signingKeyPem.includes("\\n") && !signingKeyPem.includes("\n")
      ? signingKeyPem.replace(/\\n/g, "\n")
      : signingKeyPem;
  const sig = sign(null, readFileSync(sumsPath), createPrivateKey(pem));
  writeFileSync(join(downloadsLatest, "SHA256SUMS.sig"), `${sig.toString("base64")}\n`);
  process.stdout.write(`Signed ${sumsPath} -> SHA256SUMS.sig (Ed25519)\n`);
}

if (existsSync("server.json")) {
  cpSync("server.json", join(PUBLIC, "server.json"));
  const reg = JSON.parse(readFileSync("server.json", "utf8"));
  const serverCard = {
    $schema: reg.$schema,
    name: reg.name,
    title: reg.title,
    description: reg.description,
    version: reg.version,
    websiteUrl: reg.websiteUrl,
    repository: reg.repository,
    packages: reg.packages,
    remotes: reg.remotes,
    protocolVersion: "2026-07-28",
    supportedProtocolVersions: ["2025-11-25", "2026-07-28"],
    serverInfo: {
      name: "toolchain-catalog",
      title: reg.title,
      version: reg.version,
    },
    iconUrl: "https://toolchain.run/icon-192.png",
    documentationUrl: "https://toolchain.run/docs",
    transport: {
      type: "streamable-http",
      endpoint: "/api/mcp",
      url: "https://toolchain.run/api/mcp",
      stateless: true,
    },
    authentication: { required: false, schemes: [] },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
      completions: {},
    },
    cacheHints: { ttlMs: 300_000, cacheScope: "public" },
    tools: [
      "list_taxonomy",
      "search_resources",
      "get_resource",
      "get_resources",
      "select_stack",
      "upgrade_plan",
      "compare_resources",
      "get_compatibility",
      "get_collection",
      "prepare_project_blueprint",
      "get_playbook",
      "resolve_entity",
      "audit_project_manifest",
      "changes_since",
      "check_compatibility",
      "get_version_delta",
      "get_docs_handoff",
      "check_dependencies",
      "pin_for",
      "never_use_for",
      "context_pack",
      "vet_mcp",
      "verify_completion",
      "audit_mcp_configs",
      "get_ecosystem",
      "estimate_stack_cost",
      "plan_migration",
      "generate_adr",
      "get_stack_recipe",
      "analyze_stack_health",
      "preflight",
    ],
    profiles: {
      core: "https://toolchain.run/api/mcp",
      firewall: "https://toolchain.run/api/mcp/firewall",
      architect: "https://toolchain.run/api/mcp/architect",
      full: "https://toolchain.run/api/mcp/full",
    },
    prompts: ["audit-stack", "prepare-project", "compare-candidates"],
    resources: [
      "toolchain://taxonomy",
      "toolchain://resource/{id}",
      "toolchain://resource/{id}/section/{section}",
      "toolchain://collection/{slug}",
      "toolchain://playbook/{slug}",
      "toolchain://skill/catalog-research",
      "toolchain://contract",
    ],
    skills: [
      {
        name: "toolchain",
        url: "https://toolchain.run/SKILL.md",
        install: "npx skills add lawand12-dev/ToolChain --skill toolchain",
      },
      {
        name: "catalog-research",
        uri: "toolchain://skill/catalog-research",
        install: "npx skills add lawand12-dev/ToolChain --skill catalog-research",
      },
    ],
  };
  const wellKnownMcp = join(PUBLIC, ".well-known/mcp");
  mkdirSync(wellKnownMcp, { recursive: true });
  const serializedCard = `${JSON.stringify(serverCard, null, 2)}\n`;
  writeFileSync(join(wellKnownMcp, "server-card.json"), serializedCard);
  writeFileSync(join(PUBLIC, ".well-known/mcp.json"), serializedCard);

  // OpenAPI 3.1 contract for /api/v1/* (ChatGPT Actions, LangGraph, Vercel AI SDK, curl)
  const openApi = {
    openapi: "3.1.0",
    info: {
      title: "ToolChain REST API",
      version: serverCard.version ?? "2.1.0",
      description:
        "Deterministic, read-only engineering knowledge, dependency firewall, and stack audit API.",
    },
    servers: [{ url: "https://toolchain.run" }],
    paths: {
      "/api/v1/search": {
        get: {
          operationId: "searchResources",
          summary: "Search verified engineering tools with hard filters",
          parameters: [
            { name: "q", in: "query", schema: { type: "string" } },
            { name: "category", in: "query", schema: { type: "string" } },
            { name: "ecosystem", in: "query", schema: { type: "string" } },
            { name: "license_spdx", in: "query", schema: { type: "string" } },
            { name: "limit", in: "query", schema: { type: "integer", default: 5 } },
          ],
          responses: { 200: { description: "Ranked search results with metadata" } },
        },
      },
      "/api/v1/resource/{id}": {
        get: {
          operationId: "getResource",
          summary: "Fetch a canonical resource record (summary, decision, or full)",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } },
            { name: "detail", in: "query", schema: { type: "string", default: "summary" } },
            { name: "installed_version", in: "query", schema: { type: "string" } },
          ],
          responses: {
            200: { description: "Canonical resource payload" },
            404: { description: "Resource not found" },
          },
        },
      },
      "/api/v1/pin/{id}": {
        get: {
          operationId: "pinFor",
          summary: "Get verified version pin and manifest snippet",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } },
            {
              name: "license_policy",
              in: "query",
              schema: { type: "string", default: "no-copyleft" },
            },
            { name: "desired_version", in: "query", schema: { type: "string" } },
          ],
          responses: { 200: { description: "Firewall-gated pin verdict" } },
        },
      },
      "/api/v1/ecosystem/{slug}": {
        get: {
          operationId: "getEcosystem",
          summary: "List ecosystem-scoped tools grouped by layer",
          parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Ecosystem map" } },
        },
      },
      "/api/v1/recipes": {
        get: {
          operationId: "listStackRecipes",
          summary: "List stage-aware full-stack recipes",
          responses: { 200: { description: "Recipe catalog" } },
        },
      },
      "/api/v1/compare": {
        get: {
          operationId: "compareResources",
          summary: "Compare 2-5 technologies side-by-side without declaring a winner",
          parameters: [
            { name: "ids", in: "query", required: true, schema: { type: "string" } },
            { name: "format", in: "query", schema: { type: "string", enum: ["json", "human"] } },
          ],
          responses: { 200: { description: "Factual comparison matrix" } },
        },
      },
      "/api/v1/compat/{id}": {
        get: {
          operationId: "getCompatibility",
          summary: "Inspect verified compatibility and incompatibility edges",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "Compatibility edges" } },
        },
      },
      "/api/v1/mcp-health": {
        get: {
          operationId: "getMcpHealth",
          summary:
            "Inspect live canary health status and rug-pull definition hashes for MCP servers",
          responses: { 200: { description: "MCP server health summary" } },
        },
      },
      "/api/v1/preflight": {
        post: {
          operationId: "preflightTask",
          summary:
            "One-call preflight: manifest audit, stack pins, traps, conflicts, Context7 handoff",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["task"],
                  properties: {
                    task: { type: "string" },
                    ecosystem: { type: "string" },
                    runtime_target: { type: "string" },
                    manifest_filename: { type: "string" },
                    manifest_content: { type: "string" },
                    stack_ids: { type: "array", items: { type: "string" } },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "One-call preflight dossier" } },
        },
      },
      "/api/v1/cost": {
        post: {
          operationId: "estimateStackCost",
          summary: "Forecast monthly stack TCO and pricing cliffs",
          responses: { 200: { description: "TCO forecast" } },
        },
      },
      "/api/v1/migrate": {
        post: {
          operationId: "planMigration",
          summary: "Build cross-tool exit and migration plan",
          responses: { 200: { description: "Migration plan" } },
        },
      },
      "/api/v1/health": {
        post: {
          operationId: "analyzeStackHealth",
          summary: "Audit stack EOL, CVE, copyleft, MCP gaps, and concentration",
          responses: { 200: { description: "Stack health report" } },
        },
      },
      "/api/v1/check": {
        post: {
          operationId: "checkDependencies",
          summary: "Run deterministic dependency firewall verdicts on proposed packages",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["proposals"],
                  properties: {
                    proposals: { type: "array", items: { type: "object" } },
                    license_policy: { type: "string" },
                    max_cvss_block: { type: "number" },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "Firewall verdicts" } },
        },
      },
      "/api/v1/audit": {
        post: {
          operationId: "auditProjectManifest",
          summary:
            "Audit package.json/pyproject.toml/Cargo.toml/go.mod for EOL, CVEs, and licenses",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    filename: { type: "string" },
                    content: { type: "string" },
                    dependencies: { type: "object" },
                    only: { type: "string", enum: ["all", "problems"] },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "Manifest audit report" } },
        },
      },
    },
  };
  writeFileSync(join(PUBLIC, ".well-known/openapi.json"), `${JSON.stringify(openApi, null, 2)}\n`);

  // SEP-2127 AI Catalog discovery document
  const aiCatalog = {
    schema_version: "1.0.0",
    name: "ToolChain",
    description:
      "Evidence-first engineering knowledge catalog, dependency firewall, and stack decision infrastructure.",
    homepage: "https://toolchain.run",
    interfaces: {
      mcp: {
        default: "https://toolchain.run/api/mcp",
        profiles: serverCard.profiles,
        server_card: "https://toolchain.run/.well-known/mcp/server-card.json",
      },
      rest: {
        base_url: "https://toolchain.run/api/v1",
        openapi: "https://toolchain.run/.well-known/openapi.json",
      },
      cli: {
        npm: "@toolchain-run/catalog-cli",
        command: "npx @toolchain-run/catalog-cli",
      },
      offline_snapshot: {
        sqlite: "https://toolchain.run/downloads/latest/catalog.sqlite",
        llms_txt: "https://toolchain.run/llms.txt",
      },
      skills: serverCard.skills,
    },
  };
  writeFileSync(
    join(PUBLIC, ".well-known/ai-catalog.json"),
    `${JSON.stringify(aiCatalog, null, 2)}\n`,
  );
}

process.stdout.write(
  `Synced public web bundle -> ${PUBLIC}/ (${copied.length} download artifacts + minified indexes + per-resource JSON + brand assets)\n`,
);
