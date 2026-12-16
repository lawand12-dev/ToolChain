import { Tabs } from "@base-ui/react/tabs";
import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";
import { useState } from "react";
import { Link } from "react-router";

type ClientTabId = "claude" | "cursor" | "codex" | "opencode" | "vscode" | "cli";

type ClientConfig = {
  id: ClientTabId;
  label: string;
  fileHint: string;
  summary: string;
  code: string;
};

const CLIENT_CONFIGS: readonly ClientConfig[] = [
  {
    id: "claude",
    label: "Claude Code",
    fileHint: ".mcp.json (Streamable HTTP)",
    summary:
      "Add the zero-install remote endpoint to Claude Code. No local build or API key required.",
    code: `{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}`,
  },
  {
    id: "cursor",
    label: "Cursor",
    fileHint: ".cursor/mcp.json",
    summary:
      "Connect Cursor agents to all read-only catalog search, version pin, and dependency firewall tools.",
    code: `{
  "mcpServers": {
    "toolchain": {
      "url": "https://toolchain.run/api/mcp"
    }
  }
}`,
  },
  {
    id: "codex",
    label: "Codex",
    fileHint: "~/.codex/config.toml",
    summary: "Register ToolChain as a remote Streamable HTTP MCP server in Codex CLI.",
    code: `[mcp_servers.toolchain]
url = "https://toolchain.run/api/mcp"`,
  },
  {
    id: "opencode",
    label: "OpenCode",
    fileHint: "opencode.json",
    summary: "Point OpenCode at the remote read-only endpoint or local offline stdio binary.",
    code: `{
  "mcp": {
    "toolchain": {
      "type": "remote",
      "url": "https://toolchain.run/api/mcp"
    }
  }
}`,
  },
  {
    id: "vscode",
    label: "VS Code",
    fileHint: ".vscode/mcp.json",
    summary: "Enable ToolChain inside VS Code Copilot Agent mode via Streamable HTTP.",
    code: `{
  "servers": {
    "toolchain": {
      "type": "http",
      "url": "https://toolchain.run/api/mcp"
    }
  }
}`,
  },
  {
    id: "cli",
    label: "CLI & Offline",
    fileHint: "Local SQLite + FTS5 (100% offline)",
    summary:
      "Clone once and query the exact same compiled catalog from your terminal or offline stdio MCP.",
    code: `git clone https://github.com/lawand12-dev/ToolChain.git && cd ToolChain
npm install && npm run build

# Query from your terminal
npm run catalog -- search "postgres orm" --format human
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- version tech:react-router --installed 6.28.0

# Or start 100% offline stdio MCP over generated/catalog.sqlite
node apps/mcp-server/dist/index.js`,
  },
];

export function InstallHubSection() {
  const [activeTab, setActiveTab] = useState<ClientTabId>("claude");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const current = CLIENT_CONFIGS.find((c) => c.id === activeTab) ?? CLIENT_CONFIGS[0]!;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="install" aria-labelledby="install-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
            03 / CONNECT IN 30 SECONDS
          </p>
          <h2 id="install-heading" className="section-heading text-[var(--color-text)]">
            One remote endpoint. Or 100% offline SQLite.
          </h2>
          <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--color-text-muted)]">
            Connect any Streamable HTTP MCP client to{" "}
            <code className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-text)]">
              https://toolchain.run/api/mcp
            </code>{" "}
            for read-only access to all {MCP_TOOL_NAMES.length} tools. No accounts, no tokens, no
            telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/docs"
            className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
          >
            Open live MCP tester &amp; docs
          </Link>
          <a
            href="/llms.txt"
            className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 font-mono text-xs text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
          >
            /llms.txt
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <Tabs.Root
          value={activeTab}
          onValueChange={(value) => {
            if (
              value === "claude" ||
              value === "cursor" ||
              value === "codex" ||
              value === "opencode" ||
              value === "vscode" ||
              value === "cli"
            ) {
              setActiveTab(value);
            }
          }}
        >
          <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 sm:px-4">
            <Tabs.List
              aria-label="MCP client and CLI setup options"
              className="relative flex flex-wrap items-center gap-1"
            >
              {CLIENT_CONFIGS.map((client) => (
                <Tabs.Tab
                  key={client.id}
                  value={client.id}
                  className="relative z-10 inline-flex min-h-[44px] items-center rounded-md px-3.5 py-2 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] data-[active]:text-[var(--color-text)]"
                >
                  {client.label}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator className="absolute top-0 left-0 z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-md bg-[var(--color-bg)] ring-1 ring-[var(--color-border-control)]/60 transition-[transform,width,height] duration-200 ease-out" />
            </Tabs.List>
          </div>

          {CLIENT_CONFIGS.map((client) => (
            <Tabs.Panel key={client.id} value={client.id} className="space-y-4 p-4 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[var(--color-accent)]">{client.fileHint}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{client.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(client.code, client.id)}
                  aria-live="polite"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[var(--color-action)] px-4 py-2 text-xs font-medium text-[var(--color-on-action)] transition-opacity hover:opacity-90"
                >
                  {copiedKey === client.id ? "Copied snippet" : "Copy config"}
                </button>
              </div>

              <pre className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--color-text)]">
                <code>{client.code}</code>
              </pre>
            </Tabs.Panel>
          ))}
        </Tabs.Root>

        {/* Bottom strip: direct agent skill & static exports */}
        <div className="flex flex-col gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
              OPTIONAL AGENT SKILL (PROGRESSIVE DISCLOSURE)
            </p>
            <code className="mt-0.5 block truncate font-mono text-xs text-[var(--color-text)]">
              npx skills add lawand12-dev/ToolChain --skill catalog-research
            </code>
          </div>
          <button
            type="button"
            onClick={() =>
              handleCopy(
                "npx skills add lawand12-dev/ToolChain --skill catalog-research",
                "skill-cmd",
              )
            }
            aria-live="polite"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)]"
          >
            {copiedKey === "skill-cmd" ? "Copied command" : "Copy skill install"}
          </button>
        </div>
      </div>

      {/* Try a prompt after connecting */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4">
        <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
          FIRST PROMPT TO TEST AFTER CONNECTING ({current.label})
        </p>
        <p className="mt-1.5 text-sm text-[var(--color-text)]">
          Find a TypeScript Postgres ORM with a permissive license, check its latest stable version,
          and compare trade-offs before installing.
        </p>
      </div>
    </section>
  );
}
