import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";
import { Button } from "@toolchain-run/catalog-ui";
import { useState } from "react";
import { Link } from "react-router";

type TabId = "remote-mcp" | "stdio-mcp" | "cli" | "skill" | "downloads";

const SNIPPETS: Record<TabId, { label: string; title: string; note: string; code: string }> = {
  "remote-mcp": {
    label: "Remote MCP",
    title: "Zero-install Streamable HTTP MCP (toolchain.run)",
    note: `Paste into Claude Code, Cursor, Codex, OpenCode, or VS Code MCP config. Read-only endpoint serving all ${MCP_TOOL_NAMES.length} catalog and blueprint tools.`,
    code: `{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}`,
  },
  "stdio-mcp": {
    label: "Local stdio MCP",
    title: "100% offline stdio MCP over compiled SQLite + FTS5",
    note: "Runs locally with zero outbound network calls during queries.",
    code: `{
  "mcpServers": {
    "toolchain": {
      "command": "node",
      "args": ["/path/to/ToolChain/apps/mcp-server/dist/index.js"],
      "env": {
        "CATALOG_DB": "/path/to/ToolChain/generated/catalog.sqlite"
      }
    }
  }
}`,
  },
  cli: {
    label: "CLI",
    title: "Search, version audit, compare, and project blueprints from your terminal",
    note: "Reads the exact same compiled catalog snapshot used by the Web UI and MCP server.",
    code: `npm run catalog -- search "postgres" --format human
npm run catalog -- version tech:react-router --installed 6.28.0
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- prepare "Multi-tenant SaaS with auth and Stripe billing" --lang TypeScript`,
  },
  skill: {
    label: "Agent Skill",
    title: "Install the thin progressive-disclosure SKILL.md",
    note: "Guides compatible coding agents on querying ToolChain MCP and honoring explicit unknowns without duplicating catalog records.",
    code: `npx skills add lawand12-dev/ToolChain --skill catalog-research`,
  },
  downloads: {
    label: "Static Exports",
    title: "Direct machine-readable artifacts on toolchain.run",
    note: "Regenerated automatically from canonical Markdown records on every build.",
    code: `https://toolchain.run/api/mcp
https://toolchain.run/server.json
https://toolchain.run/llms.txt
https://toolchain.run/catalog.json
https://toolchain.run/indexes/catalog-index.json
https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.sqlite
https://toolchain.run/schemas/v2.0.0/resource.base.schema.json`,
  },
};

const TAB_IDS: TabId[] = ["remote-mcp", "stdio-mcp", "cli", "skill", "downloads"];

export function ConnectAgentSection() {
  const [active, setActive] = useState<TabId>("remote-mcp");
  const [copied, setCopied] = useState(false);
  const current = SNIPPETS[active];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
            04 / AGENT &amp; CLI DISTRIBUTION
          </p>
          <h2
            id="connect-heading"
            className="mt-1 text-lg font-medium tracking-[-0.02em] text-[var(--color-text)]"
          >
            Connect your coding agent, terminal, or local SQLite snapshot
          </h2>
          <p className="mt-1 max-w-[68ch] text-sm text-[var(--color-text-muted)]">
            Your existing coding agent handles reasoning and editing. ToolChain serves{" "}
            {MCP_TOOL_NAMES.length} read-only MCP tools: {MCP_TOOL_NAMES.join(", ")}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/docs"
            className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] bg-transparent px-3.5 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
          >
            Open MCP tester &amp; docs
          </Link>
          <a
            href="/llms.txt"
            className="inline-flex min-h-[44px] items-center font-mono text-xs font-medium text-[var(--color-text)] underline underline-offset-4"
          >
            /llms.txt
          </a>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Connection methods"
        className="mb-4 flex flex-wrap gap-1.5 border-b border-[var(--color-border)] pb-3"
      >
        {TAB_IDS.map((tab) => {
          const isSelected = active === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActive(tab);
                setCopied(false);
              }}
              className={`min-h-[44px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                isSelected
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:border-[var(--color-border-control)]"
              }`}
            >
              {SNIPPETS[tab].label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-medium text-[var(--color-text)]">{current.title}</h3>
            <p className="text-xs text-[var(--color-text-muted)]">{current.note}</p>
          </div>
          <Button variant="ghost" onClick={handleCopy} aria-live="polite">
            {copied ? "Copied" : "Copy snippet"}
          </Button>
        </div>
        <pre className="overflow-x-auto rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--color-text)]">
          <code>{current.code}</code>
        </pre>
      </div>
    </section>
  );
}
