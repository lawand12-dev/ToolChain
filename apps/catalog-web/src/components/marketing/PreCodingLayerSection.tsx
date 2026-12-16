import { BookOpen, Check, Database, Minus, Scale, ShieldCheck } from "lucide-react";
import { RevealSection } from "./MotionPrimitives";

const COMPARISON_ROWS = [
  {
    job: "Block copyleft licenses, EOL majors, and unvetted MCP servers",
    toolchain: "check_dependencies, audit_project_manifest, vet_mcp",
    docsReader: "Out of scope (serves docs for any library)",
  },
  {
    job: "Decide which stack fits and flag never_use_for traps",
    toolchain: "select_stack, never_use_for, 13,329 compat edges",
    docsReader: "Assumes you already chose the library",
  },
  {
    job: "Map breaking changes between installed and target majors",
    toolchain: "upgrade_plan, get_version_delta (693 tracked deltas)",
    docsReader: "Single-version API reference snippets",
  },
  {
    job: "Warn on production pitfalls (RLS, token revocation, RAG ACLs)",
    toolchain: "get_playbook (31 production failure playbooks)",
    docsReader: "Library syntax only",
  },
  {
    job: "Fetch library API syntax and code examples after choosing",
    toolchain: "Hands off pinned version via get_docs_handoff",
    docsReader: "Context7 primary job (compose both)",
  },
] as const;

const MEASURED_CALLS = [
  {
    tool: "check_dependencies (4 proposals)",
    tokens: "~535 tokens",
    purpose: "Live pass/block/unknown firewall receipt with SPDX and major version checks.",
  },
  {
    tool: "compare_resources (x2)",
    tokens: "~644 tokens",
    purpose: "Factual side-by-side trade-offs, fit rules, and explicit unknowns.",
  },
  {
    tool: "search_resources (limit=5)",
    tokens: "~737 tokens",
    purpose: "99.99% payload reduction vs dumping catalog context into the agent window.",
  },
] as const;

export function PreCodingLayerSection({
  totalRecords,
  totalPlaybooks,
  totalCollections,
}: {
  totalRecords: number;
  totalPlaybooks: number;
  totalCollections: number;
}) {
  return (
    <RevealSection>
      <section
        id="problem"
        aria-labelledby="problem-heading"
        className="space-y-10 border-y border-[var(--color-border)] py-14 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div className="space-y-4">
            <p className="section-index font-mono text-sm font-medium text-[var(--color-accent)]">
              01 / Why a docs reader is not enough
            </p>
            <h2 id="problem-heading" className="section-heading text-[var(--color-text)]">
              Context7 teaches syntax. ToolChain guards architecture, licenses, and production risk.
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--color-text-muted)]">
            A documentation server will happily fetch code snippets for an AGPL dependency your
            company bans, an EOL React major, or an unvetted MCP server. ToolChain runs before
            install and before ship: auditing manifests, traversing verified compatibility edges,
            and surfacing {totalPlaybooks} production failure playbooks, then handing your pinned
            stack to Context7 for API syntax.
          </p>
        </div>

        {/* Side-by-Side Architectural Scope Matrix */}
        <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="hidden grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)_minmax(0,1fr)] gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-6 py-4 text-sm font-semibold md:grid">
            <span className="text-[var(--color-text)]">Engineering job</span>
            <span className="inline-flex items-center gap-2 text-[var(--color-accent)]">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              <span>ToolChain (Firewall &amp; Architect)</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[var(--color-text-muted)]">
              <BookOpen aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              <span>Docs Readers (e.g. Context7)</span>
            </span>
          </div>

          <ul className="divide-y divide-[var(--color-border)]">
            {COMPARISON_ROWS.map((row) => (
              <li
                key={row.job}
                className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-4 md:px-6"
              >
                <p className="text-sm font-medium text-[var(--color-text)]">{row.job}</p>
                <p className="flex items-start gap-2 font-mono text-xs leading-relaxed text-[var(--color-text)] sm:text-sm">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]"
                    strokeWidth={2}
                  />
                  <span>{row.toolchain}</span>
                </p>
                <p className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]">
                  <Minus
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-muted)]"
                    strokeWidth={1.75}
                  />
                  <span>{row.docsReader}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom split: deterministic guarantees + measured token costs */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <dl className="grid grid-cols-1 gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:grid-cols-2">
            <div>
              <dt className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[var(--color-text)]">
                <Database
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-accent)]"
                  strokeWidth={1.75}
                />
                <span>Zero LLM in query path</span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Every firewall receipt and compatibility check resolves deterministically over{" "}
                {totalRecords > 0 ? totalRecords.toLocaleString() : "3,226"} SQLite + FTS5 records.
              </dd>
            </div>
            <div>
              <dt className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[var(--color-text)]">
                <Scale
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-accent)]"
                  strokeWidth={1.75}
                />
                <span>Open source, zero lock-in</span>
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                MIT code, CC BY 4.0 data, {totalCollections} curated reference stacks, and offline
                SQLite support with zero accounts.
              </dd>
            </div>
          </dl>

          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-3">
              <span className="font-mono text-xs font-medium text-[var(--color-text)]">
                MEASURED MCP TOKEN BUDGET
              </span>
              <span className="font-mono text-xs text-[var(--color-success)]">
                99.99% smaller than catalog dump
              </span>
            </div>
            <ul className="divide-y divide-[var(--color-border)]">
              {MEASURED_CALLS.map((call) => (
                <li
                  key={call.tool}
                  className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-medium text-[var(--color-text)]">
                      {call.tool}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">{call.purpose}</p>
                  </div>
                  <span className="tabular-nums shrink-0 font-mono text-sm font-semibold text-[var(--color-text)]">
                    {call.tokens}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
