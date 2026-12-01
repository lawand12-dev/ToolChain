import { Button } from "@toolchain/catalog-ui";
import { useState } from "react";
import { Link } from "react-router";

const MCP_TOOLS = [
  {
    name: "list_taxonomy",
    args: '{ "category": "data-systems" }',
    purpose: "Inspect the 9 top-level categories, 60 subcategories, record counts, and 12 kinds.",
  },
  {
    name: "search_resources",
    args: '{ "query": "postgres", "limit": 5 }',
    purpose: "Apply hard filters first, then deterministic ranking with explainable match reasons.",
  },
  {
    name: "get_resource",
    args: '{ "id": "tech:postgresql", "detail": "summary" }',
    purpose: "Progressive fetch (summary, section, or full) with legacy redirect resolution.",
  },
  {
    name: "compare_resources",
    args: '{ "ids": ["tech:drizzle-orm", "tech:prisma"] }',
    purpose: "Compare 2 to 5 resources across factual dimensions without declaring a winner.",
  },
  {
    name: "get_compatibility",
    args: '{ "id": "tech:postgresql" }',
    purpose: "Traverse verified outgoing and incoming compatibility edges.",
  },
  {
    name: "get_collection",
    args: '{ "slug": "typescript-postgres-web-stack" }',
    purpose: "List curated stacks or hydrate one reference stack by slug.",
  },
];

const STATIC_EXPORTS = [
  { path: "/api/mcp", desc: "Streamable HTTP MCP endpoint (GET metadata, POST JSON-RPC)" },
  { path: "/server.json", desc: "Official MCP Registry server discovery card" },
  { path: "/llms.txt", desc: "AnswerDotAI llms.txt compact index for agents and crawlers" },
  { path: "/catalog.json", desc: "Normalized v2.0.0 catalog JSON array" },
  { path: "/indexes/catalog-index.json", desc: "Layer 1 compact discovery index" },
  {
    path: "/indexes/categories.json",
    desc: "9-category / 60-subcategory taxonomy with live counts",
  },
  { path: "/indexes/collections.json", desc: "Hydrated reference stacks and workflow kits" },
  { path: "/indexes/relationships.json", desc: "Outgoing and incoming compatibility edge graph" },
  {
    path: "/downloads/latest/catalog.sqlite",
    desc: "Offline SQLite + FTS5 catalog database snapshot",
  },
  {
    path: "/schemas/v2.0.0/resource.base.schema.json",
    desc: "JSON Schema Draft 2020-12 base contract",
  },
];

export function DocsPage() {
  const [probeStatus, setProbeStatus] = useState<string | null>(null);
  const [probeOutput, setProbeOutput] = useState<string | null>(null);
  const [probing, setProbing] = useState(false);

  const runLiveProbe = async () => {
    setProbing(true);
    setProbeStatus(null);
    setProbeOutput(null);
    try {
      const res = await fetch("/api/mcp", { method: "GET" });
      const text = await res.text();
      setProbeStatus(`HTTP ${res.status} ${res.statusText}`);
      try {
        setProbeOutput(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        setProbeOutput(
          "Local Vite static preview does not execute Vercel Serverless Functions (/api/mcp). On Vercel (toolchain.run/api/mcp), GET returns live MCP server metadata and POST handles Streamable HTTP JSON-RPC.",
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
    <article className="mx-auto max-w-[960px] space-y-10 pb-12">
      <header className="space-y-3 border-b border-[var(--color-border)] pb-6">
        <p className="font-mono text-xs text-[var(--color-text-muted)]">
          DOCUMENTATION &amp; MACHINE INTERFACES · SCHEMA v2.0.0
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-text)]">
          Serving ToolChain to developers and coding agents
        </h1>
        <p className="max-w-[70ch] text-base text-[var(--color-text-muted)]">
          Every surface reads from the same compiled catalog built out of reviewed Markdown files in{" "}
          <code className="rounded bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-xs">
            knowledge/resources/
          </code>
          . Use the hosted Streamable HTTP MCP endpoint on Vercel, run 100% offline over local
          SQLite, or consume the static JSON and SQLite artifacts directly.
        </p>
      </header>

      {/* 1. MCP Server Surface & Live Probe */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[var(--color-text)]">
              Read-only MCP server (6 progressive tools)
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Endpoint:{" "}
              <code className="font-mono text-xs text-[var(--color-action)]">
                https://toolchain.run/api/mcp
              </code>{" "}
              (Streamable HTTP) or local stdio via{" "}
              <code className="font-mono text-xs">apps/mcp-server/dist/index.js</code>.
            </p>
          </div>
          <Button onClick={runLiveProbe} disabled={probing}>
            {probing ? "Probing /api/mcp..." : "Test live /api/mcp"}
          </Button>
        </div>

        {probeStatus && (
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="font-mono text-xs font-semibold text-[var(--color-action)]">
              Response: {probeStatus}
            </p>
            {probeOutput && (
              <pre className="mt-2 overflow-x-auto rounded-lg bg-[var(--color-surface-subtle)] p-3 font-mono text-xs">
                {probeOutput}
              </pre>
            )}
          </div>
        )}

        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-semibold">Tool</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
                <th className="px-4 py-3 font-semibold">Example arguments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {MCP_TOOLS.map((tool) => (
                <tr key={tool.name}>
                  <td className="px-4 py-3 font-mono font-semibold text-[var(--color-action)]">
                    {tool.name}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-text)]">{tool.purpose}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--color-text-muted)]">
                    {tool.args}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Static Exports & Offline Bundles */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-[var(--color-text)]">
          Direct static exports &amp; offline downloads
        </h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          CORS-enabled static files regenerated on every build. Pin a snapshot locally or fetch
          programmatically without API keys.
        </p>
        <ul className="divide-y divide-[var(--color-border)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          {STATIC_EXPORTS.map((item) => (
            <li
              key={item.path}
              className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <a
                href={item.path}
                className="break-all font-mono text-xs font-semibold text-[var(--color-action)] hover:underline"
              >
                {item.path}
              </a>
              <span className="text-xs text-[var(--color-text-muted)]">{item.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Contributing & Authoring */}
      <section className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">
          Authoring &amp; verifying a catalog record
        </h2>
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-[var(--color-text)]">
          <li>
            Place one Markdown file under{" "}
            <code className="break-all font-mono text-xs">
              knowledge/resources/&lt;category&gt;/&lt;subcategory&gt;/&lt;slug&gt;.md
            </code>{" "}
            matching the JSON Schema Draft 2020-12 base and kind schemas.
          </li>
          <li>
            Attach a primary-source <code className="font-mono text-xs">https://</code> URL in{" "}
            <code className="font-mono text-xs">evidence[]</code> for every license, pricing, fit,
            and compatibility claim.
          </li>
          <li>
            Record what was not verified in <code className="font-mono text-xs">unknowns[]</code>{" "}
            instead of omitting gaps.
          </li>
          <li>
            Run{" "}
            <code className="font-mono text-xs">
              npm run validate &amp;&amp; npm test &amp;&amp; npm run build
            </code>{" "}
            before opening a pull request.
          </li>
        </ol>
        <div className="flex flex-wrap gap-3 pt-2 text-sm">
          <a
            href="https://github.com/lawand12-dev/ToolChain/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--color-action)] underline underline-offset-4"
          >
            Read CONTRIBUTING.md on GitHub
          </a>
          <Link
            to="/browse"
            className="font-medium text-[var(--color-action)] underline underline-offset-4"
          >
            Browse existing records
          </Link>
        </div>
      </section>
    </article>
  );
}
