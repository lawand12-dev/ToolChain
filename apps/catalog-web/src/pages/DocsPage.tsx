import { Button } from "@toolchain-run/catalog-ui";
import { useState } from "react";
import { Link } from "react-router";
import { BrandLogo } from "../components/BrandLogo";

const MCP_TOOLS = [
  {
    name: "list_taxonomy",
    args: '{ "category": "data-systems" }',
    purpose: "Inspect the 12 top-level categories, 112 subcategories, record counts, and 12 kinds.",
  },
  {
    name: "search_resources",
    args: '{ "query": "postgres", "limit": 5 }',
    purpose: "Apply hard filters first, then deterministic ranking with explainable match reasons.",
  },
  {
    name: "get_resource",
    args: '{ "id": "tech:react-router", "detail": "summary", "installed_version": "6.28.0" }',
    purpose:
      "Progressive fetch (summary, section, full) with redirect resolution, version snapshots, and EOL advisories.",
  },
  {
    name: "compare_resources",
    args: '{ "ids": ["tech:drizzle-orm", "tech:prisma"] }',
    purpose: "Compare 2 to 5 resources across factual dimensions without declaring a winner.",
  },
  {
    name: "get_compatibility",
    args: '{ "id": "tech:postgresql", "depth": 2 }',
    purpose:
      "Traverse verified outgoing/incoming compatibility edges, multi-hop graph (`depth`), shortest path (`path_to`), or change-impact blast radius (`impact_event`).",
  },
  {
    name: "get_collection",
    args: '{ "slug": "multi-tenant-saas-blueprint" }',
    purpose: "List curated stacks or hydrate one reference stack by slug.",
  },
  {
    name: "prepare_project_blueprint",
    args: '{ "description": "Multi-tenant SaaS with auth and Stripe billing", "languages": ["TypeScript"] }',
    purpose:
      "Deterministic, zero-LLM project preparation blueprint across architecture layers, stack conflicts, skills, MCP servers, and open decisions.",
  },
  {
    name: "get_playbook",
    args: '{ "slug": "multi-tenant-rls" }',
    purpose:
      "Fetch canonical engineering problem playbooks (pitfalls, SQL/code patterns, and checklists) before choosing libraries.",
  },
  {
    name: "resolve_entity",
    args: '{ "query": "tanstack.com" }',
    purpose:
      "Resolve a name, alias, domain, PURL, GitHub repo, or legacy ID to its canonical record without unsafe merging on ambiguity.",
  },
  {
    name: "audit_project_manifest",
    args: '{ "filename": "package.json", "content": "{\\"dependencies\\":{\\"react-router\\":\\"^6.28.0\\"}}" }',
    purpose:
      "Audit package.json, pyproject.toml, Cargo.toml, or go.mod for EOL versions, SemVer conflicts, copyleft licenses, matching playbooks, and CycloneDX 1.6 SBOM components.",
  },
  {
    name: "get_resources",
    args: '{ "ids": ["tech:postgresql", "tech:react"] }',
    purpose: "Up to 10 resource summaries in one call; unknown IDs land in missing_ids.",
  },
  {
    name: "select_stack",
    args: '{ "description": "Multi-tenant SaaS", "languages": ["TypeScript"] }',
    purpose: "One-per-layer stack under stated constraints.",
  },
  {
    name: "upgrade_plan",
    args: '{ "id": "tech:react-router", "from": "6.28.0", "to": "7.0.0" }',
    purpose: "Ordered upgrade steps, breaking changes, and edges to re-check.",
  },
  {
    name: "changes_since",
    args: '{ "since": "2026-01-01" }',
    purpose: "Diff a cached catalog snapshot: unchanged, or changed and added IDs.",
  },
  {
    name: "check_compatibility",
    args: '{ "a_id": "tech:postgresql", "b_id": "tech:prisma" }',
    purpose: "Pair verdict: compatible yes/no/unknown (null = no edge).",
  },
  {
    name: "get_version_delta",
    args: '{ "id": "tech:nextjs", "from": "14.2.0", "to": "15.0.0" }',
    purpose: "Majors crossed between two versions, with migration links and delta excerpts.",
  },
  {
    name: "get_docs_handoff",
    args: '{ "ids": ["tech:react"] }',
    purpose: "Context7 handoff: context7_id, version_for_context7, docs URL, next_call.",
  },
  {
    name: "check_dependencies",
    args: '{ "proposals": [{ "name": "react", "version": "19.0.0" }] }',
    purpose: "Firewall verdicts for proposed dependencies: pass/block/unknown, pins, vetting.",
  },
  {
    name: "pin_for",
    args: '{ "id": "tech:postgresql" }',
    purpose: "Catalog pin + manifest snippet for one record, firewall-gated.",
  },
  {
    name: "never_use_for",
    args: '{ "category": "data-systems" }',
    purpose: "Deprecated/EOL/critical-CVSS records to avoid in a pool.",
  },
  {
    name: "context_pack",
    args: '{ "task": "Add auth to the API" }',
    purpose: "Budgeted Markdown brief: never-use, pins, compat, pitfalls.",
  },
  {
    name: "vet_mcp",
    args: '{ "name": "example-mcp" }',
    purpose:
      "Static vetting for one MCP server: publisher match, tool-name collisions, schema-drift pins.",
  },
  {
    name: "verify_completion",
    args: '{ "claims": ["Tests pass"] }',
    purpose: "Check an agent's done-claims against lock/policy/audit/checks evidence.",
  },
  {
    name: "audit_mcp_configs",
    args: '{ "configs": [{ "path": "opencode.json", "content": "{}" }] }',
    purpose:
      "Audit MCP client config contents for plaintext secrets, shell commands, unpinned servers.",
  },
];

const STATIC_EXPORTS = [
  {
    path: "/api/mcp",
    desc: "Streamable HTTP MCP endpoint (POST JSON-RPC; GET is refused with 405)",
  },
  {
    path: "/.well-known/mcp/server-card.json",
    desc: "Hybrid SEP-1649 MCP Server Card for agent auto-discovery",
  },
  { path: "/.well-known/mcp.json", desc: "Alias for hybrid MCP Server Card discovery" },
  { path: "/server.json", desc: "Official MCP Registry server manifest" },
  { path: "/llms.txt", desc: "AnswerDotAI llms.txt compact index for agents and crawlers" },
  {
    path: "/llms-full.txt",
    desc: "Full expanded Markdown catalog feed for offline/long-context ingestion",
  },
  {
    path: "/opensearch.xml",
    desc: "Browser OpenSearch description for instant address-bar lookup",
  },
  { path: "/sitemap.xml", desc: "Pre-rendered XML sitemap for all routes and resource profiles" },
  { path: "/catalog.json", desc: "Normalized v2.0.0 catalog JSON array" },
  { path: "/indexes/catalog-index.json", desc: "Layer 1 compact discovery index" },
  {
    path: "/indexes/categories.json",
    desc: "12-category / 112-subcategory taxonomy with live counts",
  },
  { path: "/indexes/collections.json", desc: "Hydrated reference stacks and workflow kits" },
  { path: "/indexes/playbooks.json", desc: "Canonical engineering problem playbooks index" },
  { path: "/indexes/relationships.json", desc: "Outgoing and incoming compatibility edge graph" },
  {
    path: "https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.sqlite",
    desc: "Offline SQLite + FTS5 catalog database snapshot",
  },
  {
    path: "/schemas/v2.0.0/resource.base.schema.json",
    desc: "JSON Schema Draft 2020-12 base contract",
  },
];

export function DocsPage({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const [probeStatus, setProbeStatus] = useState<string | null>(null);
  const [probeOutput, setProbeOutput] = useState<string | null>(null);
  const [probing, setProbing] = useState(false);

  const runLiveProbe = async () => {
    setProbing(true);
    setProbeStatus(null);
    setProbeOutput(null);
    try {
      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {
            protocolVersion: "2025-11-25",
            capabilities: {},
            clientInfo: { name: "docs-probe", version: "1.0.0" },
          },
        }),
      });
      const text = await res.text();
      setProbeStatus(`HTTP ${res.status} ${res.statusText}`);
      try {
        setProbeOutput(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        setProbeOutput(
          "Local Vite static preview does not execute Vercel Serverless Functions (/api/mcp). On Vercel (toolchain.run/api/mcp), POST handles Streamable HTTP JSON-RPC.",
        );
      }
    } catch (e) {
      setProbeStatus("Request failed");
      setProbeOutput(e instanceof Error ? e.message : String(e));
    } finally {
      setProbing(false);
    }
  };

  return (
    <article className="mx-auto max-w-[980px] space-y-10 pb-14">
      <header className="flex flex-col gap-6 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2.5">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            DOCUMENTATION &amp; MACHINE INTERFACES / SCHEMA v2.0.0
          </p>
          <h1 className="text-2xl font-medium tracking-[-0.03em] text-[var(--color-text)] sm:text-3xl">
            Serving ToolChain to developers and coding agents
          </h1>
          <p className="max-w-[66ch] text-sm text-[var(--color-text-muted)]">
            Every surface reads from the same compiled catalog built out of reviewed Markdown files
            in{" "}
            <code className="rounded bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-text)]">
              knowledge/resources/
            </code>
            . Connect over Streamable HTTP MCP, run 100% offline via stdio SQLite, or call the CLI.
          </p>
        </div>
        <BrandLogo theme={theme} variant="full" className="hidden h-24 w-auto sm:block" />
      </header>

      {/* 1. MCP Server Surface & Live Probe */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-medium text-[var(--color-text)]">
              Read-only MCP server (24 tools full profile, 7 core, 3 prompts, Skills-over-MCP)
            </h2>
            <p className="text-xs text-[var(--color-text-muted)]">
              Endpoint:{" "}
              <code className="font-mono text-[var(--color-text)]">
                https://toolchain.run/api/mcp
              </code>{" "}
              (Streamable HTTP) or offline stdio via{" "}
              <code className="font-mono text-[var(--color-text)]">
                apps/mcp-server/dist/index.js
              </code>
              .
            </p>
          </div>
          <Button onClick={runLiveProbe} disabled={probing}>
            {probing ? "Probing /api/mcp..." : "Test live /api/mcp"}
          </Button>
        </div>

        {probeStatus && (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="font-mono text-xs font-medium text-[var(--color-text)]">
              Response: {probeStatus}
            </p>
            {probeOutput && (
              <pre className="mt-2 overflow-x-auto rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] p-3 font-mono text-xs">
                {probeOutput}
              </pre>
            )}
          </div>
        )}

        <div className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[620px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-medium">Tool</th>
                <th className="px-4 py-3 font-medium">Purpose</th>
                <th className="px-4 py-3 font-medium">Example arguments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {MCP_TOOLS.map((tool) => (
                <tr key={tool.name}>
                  <td className="px-4 py-3 font-mono font-medium text-[var(--color-text)]">
                    {tool.name}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-text-muted)]">{tool.purpose}</td>
                  <td className="px-4 py-3 font-mono text-[var(--color-text)]">{tool.args}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. CLI Reference */}
      <section className="space-y-3">
        <h2 className="text-lg font-medium text-[var(--color-text)]">CLI commands (v2.0.0)</h2>
        <pre className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 font-mono text-xs leading-relaxed text-[var(--color-text)]">
          <code>{`npm run catalog -- taxonomy --format human
npm run catalog -- search "router" --category application-engineering --format human
npm run catalog -- version tech:react-router --installed 6.28.0
npm run catalog -- compat tech:postgresql
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- prepare "Multi-tenant SaaS with auth and billing" --lang TypeScript --format md`}</code>
        </pre>
      </section>

      {/* 3. Static Exports & Offline Bundles */}
      <section className="space-y-3">
        <h2 className="text-lg font-medium text-[var(--color-text)]">
          Direct static exports &amp; offline downloads
        </h2>
        <p className="text-xs text-[var(--color-text-muted)]">
          CORS-enabled static files regenerated on every build. Pin a snapshot locally or fetch
          programmatically without API keys.
        </p>
        <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
          {STATIC_EXPORTS.map((item) => (
            <li
              key={item.path}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <a
                href={item.path}
                className="break-all font-mono text-xs font-medium text-[var(--color-text)] underline decoration-[var(--color-border-control)] underline-offset-4 hover:decoration-[var(--color-text)]"
              >
                {item.path}
              </a>
              <span className="text-xs text-[var(--color-text-muted)]">{item.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Contributing & Authoring */}
      <section className="space-y-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h2 className="text-base font-medium text-[var(--color-text)]">
          Authoring &amp; verifying a catalog record
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5 text-xs text-[var(--color-text-muted)]">
          <li>
            Place one Markdown file under{" "}
            <code className="break-all font-mono text-[var(--color-text)]">
              knowledge/resources/&lt;category&gt;/&lt;subcategory&gt;/&lt;slug&gt;.md
            </code>{" "}
            matching the JSON Schema Draft 2020-12 base and kind schemas.
          </li>
          <li>
            Attach a primary-source{" "}
            <code className="font-mono text-[var(--color-text)]">https://</code> URL in{" "}
            <code className="font-mono text-[var(--color-text)]">evidence[]</code> for every
            license, pricing, version, fit, and compatibility claim.
          </li>
          <li>
            Record what was not verified in{" "}
            <code className="font-mono text-[var(--color-text)]">unknowns[]</code> instead of
            omitting gaps.
          </li>
          <li>
            Run{" "}
            <code className="font-mono text-[var(--color-text)]">
              npm run validate &amp;&amp; npm test &amp;&amp; npm run build
            </code>{" "}
            before opening a pull request.
          </li>
        </ol>
        <div className="flex flex-wrap gap-4 pt-2 text-xs">
          <a
            href="https://github.com/lawand12-dev/ToolChain/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--color-text)] underline underline-offset-4"
          >
            Read CONTRIBUTING.md on GitHub
          </a>
          <Link
            to="/prepare"
            className="font-medium text-[var(--color-text)] underline underline-offset-4"
          >
            Open Project Blueprint workbench
          </Link>
          <Link
            to="/browse"
            className="font-medium text-[var(--color-text)] underline underline-offset-4"
          >
            Browse existing records
          </Link>
        </div>
      </section>
    </article>
  );
}
