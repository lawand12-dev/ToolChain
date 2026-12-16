import { Tabs } from "@base-ui/react/tabs";
import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";
import { BookOpen, Check, Copy, Terminal } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { RevealSection, SPRING_EASE } from "./MotionPrimitives";

type ClientTabId = "claude" | "cursor" | "codex" | "opencode" | "vscode" | "cli";

type ClientConfig = {
  id: ClientTabId;
  label: string;
  logoSrc?: string;
  invertInDark?: boolean;
  fileHint: string;
  summary: string;
  code: string;
};

const CLIENT_CONFIGS: readonly ClientConfig[] = [
  {
    id: "claude",
    label: "Claude Code",
    logoSrc: "/clients/claude.svg",
    fileHint: ".mcp.json (Streamable HTTP)",
    summary:
      "Add the hosted read-only endpoint to Claude Code. Works immediately without a local build or API key.",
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
    logoSrc: "/clients/cursor.svg",
    fileHint: ".cursor/mcp.json",
    summary:
      "Give Cursor agents live access to catalog search, version pinning, and dependency firewall checks.",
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
    logoSrc: "/clients/openai.svg",
    fileHint: "~/.codex/config.toml",
    summary: "Register ToolChain as a remote Streamable HTTP MCP server in Codex CLI.",
    code: `[mcp_servers.toolchain]
url = "https://toolchain.run/api/mcp"`,
  },
  {
    id: "opencode",
    label: "OpenCode",
    logoSrc: "/clients/opencode.svg",
    invertInDark: true,
    fileHint: "opencode.json",
    summary: "Connect OpenCode to the hosted endpoint or run the local offline SQLite binary.",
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
    logoSrc: "/clients/vscode.png",
    fileHint: ".vscode/mcp.json",
    summary: "Enable ToolChain inside VS Code Copilot Agent mode over Streamable HTTP.",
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

function ClientLogoBadge({
  client,
  theme,
  size = "sm",
}: {
  client: ClientConfig;
  theme: "light" | "dark";
  size?: "sm" | "md";
}) {
  const boxClass = size === "md" ? "h-9 w-9 rounded-lg" : "h-6 w-6 rounded-md";
  const imgClass = size === "md" ? "h-5 w-5" : "h-4 w-4";

  if (!client.logoSrc) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text)] ${boxClass}`}
      >
        <Terminal aria-hidden="true" className={imgClass} strokeWidth={1.75} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface-elevated)] ${boxClass}`}
    >
      <img
        src={client.logoSrc}
        alt=""
        width={size === "md" ? 20 : 16}
        height={size === "md" ? 20 : 16}
        className={`${imgClass} object-contain ${
          client.invertInDark && theme === "dark" ? "invert" : ""
        }`}
      />
    </span>
  );
}

export function InstallHubSection({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const prefersReducedMotion = useReducedMotion();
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
    <RevealSection>
      <section id="install" aria-labelledby="install-heading" className="space-y-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="section-index font-mono text-sm font-medium text-[var(--color-accent)]">
              03 / Connect in 30 seconds
            </p>
            <h2 id="install-heading" className="section-heading text-[var(--color-text)]">
              One remote endpoint. Or 100% offline SQLite.
            </h2>
            <p className="max-w-[66ch] text-base leading-relaxed text-[var(--color-text-muted)]">
              Point any Streamable HTTP MCP client at{" "}
              <code className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-sm text-[var(--color-text)]">
                https://toolchain.run/api/mcp
              </code>{" "}
              for read-only access to all {MCP_TOOL_NAMES.length} tools. Open source and ready to
              use without an account or API key.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/docs"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
            >
              <BookOpen aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              <span>Open live MCP tester &amp; docs</span>
            </Link>
            <a
              href="/llms.txt"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 font-mono text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-border-control)]"
            >
              /llms.txt
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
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
            <div className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 sm:px-5">
              <Tabs.List
                aria-label="MCP client and CLI setup options"
                className="relative flex flex-wrap items-center gap-1.5"
              >
                {CLIENT_CONFIGS.map((client) => (
                  <Tabs.Tab
                    key={client.id}
                    value={client.id}
                    className="relative z-10 inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] data-[active]:text-[var(--color-text)]"
                  >
                    <ClientLogoBadge client={client} theme={theme} size="sm" />
                    <span>{client.label}</span>
                  </Tabs.Tab>
                ))}
                <Tabs.Indicator className="absolute top-0 left-0 z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-lg bg-[var(--color-bg)] ring-1 ring-[var(--color-border-control)]/70 transition-[transform,width,height] duration-200 ease-out" />
              </Tabs.List>
            </div>

            {CLIENT_CONFIGS.map((client) => (
              <Tabs.Panel key={client.id} value={client.id} className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={client.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: SPRING_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <ClientLogoBadge client={client} theme={theme} size="md" />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold text-[var(--color-text)]">
                              {client.label}
                            </h3>
                            <span className="font-mono text-xs text-[var(--color-accent)]">
                              {client.fileHint}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                            {client.summary}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(client.code, client.id)}
                        aria-live="polite"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)] transition-opacity hover:opacity-90"
                      >
                        {copiedKey === client.id ? (
                          <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                        ) : (
                          <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                        )}
                        <span>{copiedKey === client.id ? "Copied snippet" : "Copy config"}</span>
                      </button>
                    </div>

                    <pre className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 font-mono text-sm leading-relaxed text-[var(--color-text)]">
                      <code>{client.code}</code>
                    </pre>
                  </motion.div>
                </AnimatePresence>
              </Tabs.Panel>
            ))}
          </Tabs.Root>

          {/* Bottom strip: direct agent skill */}
          <div className="flex flex-col gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--color-text-muted)]">
                <Terminal aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>OPTIONAL AGENT SKILL (PROGRESSIVE DISCLOSURE)</span>
              </p>
              <code className="mt-1 block truncate font-mono text-sm text-[var(--color-text)]">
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
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-bg)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)]"
            >
              {copiedKey === "skill-cmd" ? (
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-success)]"
                  strokeWidth={2}
                />
              ) : (
                <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              )}
              <span>{copiedKey === "skill-cmd" ? "Copied command" : "Copy skill install"}</span>
            </button>
          </div>
        </div>

        {/* Try a prompt after connecting */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-5">
          <p className="font-mono text-xs font-medium text-[var(--color-accent)]">
            TEST THIS PROMPT AFTER CONNECTING ({current.label.toUpperCase()})
          </p>
          <p className="mt-2 text-base text-[var(--color-text)]">
            Find a TypeScript Postgres ORM with a permissive license, verify its latest stable
            version, and compare trade-offs before installing.
          </p>
        </div>
      </section>
    </RevealSection>
  );
}
