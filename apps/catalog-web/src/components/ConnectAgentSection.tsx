import { Button } from "@toolchain/catalog-ui";
import { useState } from "react";

type TabId = "remote-mcp" | "stdio-mcp" | "cli" | "skill" | "downloads";

const SNIPPETS: Record<TabId, { label: string; title: string; note: string; code: string }> = {
  "remote-mcp": {
    label: "Remote MCP",
    title: "Zero-install Streamable HTTP MCP (toolchain.run)",
    note: "Paste into Claude Code, Cursor, Codex, or OpenCode MCP config. Read-only endpoint exposing 6 progressive tools.",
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
    title: "100% offline stdio MCP over generated SQLite + FTS5",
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
    title: "Deterministic search, section reads, and comparisons in your terminal",
    note: "Reads the same compiled catalog snapshot used by the Web UI and MCP server.",
    code: `npm run catalog -- search "postgres"
npm run catalog -- get tech:postgresql
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- sections tech:nextjs`,
  },
  skill: {
    label: "Agent Skill",
    title: "Install the thin progressive-disclosure SKILL.md",
    note: "Teaches compatible agents when to query ToolChain MCP and how to respect unknowns without duplicating catalog records.",
    code: `npx skills add lawand12-dev/ToolChain --skill catalog-research`,
  },
  downloads: {
    label: "Raw Files",
    title: "Direct static machine exports on toolchain.run",
    note: "All artifacts are regenerated on merge from canonical Markdown files.",
    code: `https://toolchain.run/llms.txt
https://toolchain.run/catalog.json
https://toolchain.run/indexes/catalog-index.json
https://toolchain.run/downloads/latest/catalog.sqlite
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
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="connect-heading" className="text-lg font-semibold text-[var(--color-text)]">
            Connect your coding agent or terminal
          </h2>
          <p className="mt-1 max-w-[68ch] text-sm text-[var(--color-text-muted)]">
            Your existing agent does the reasoning and editing. ToolChain supplies sourced records
            across 6 read-only tools: list_taxonomy, search_resources, get_resource,
            compare_resources, get_compatibility, and get_collection.
          </p>
        </div>
        <a
          href="/llms.txt"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
        >
          Read /llms.txt
        </a>
      </div>

      <div
        role="tablist"
        aria-label="Connection methods"
        className="mb-4 flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-3"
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
              className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                isSelected
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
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
            <h3 className="text-sm font-semibold text-[var(--color-text)]">{current.title}</h3>
            <p className="text-xs text-[var(--color-text-muted)]">{current.note}</p>
          </div>
          <Button variant="ghost" onClick={handleCopy} aria-live="polite">
            {copied ? "Copied to clipboard" : "Copy snippet"}
          </Button>
        </div>
        <pre className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--color-text)]">
          <code>{current.code}</code>
        </pre>
      </div>
    </section>
  );
}
