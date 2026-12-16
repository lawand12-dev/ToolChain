import { MCP_TOOL_NAMES } from "@toolchain-run/catalog-core";

const MEASURED_CALLS = [
  {
    tool: "search_resources (limit=5)",
    tokens: "~737 tokens",
    bytes: "2,946 bytes",
    purpose: "Narrow candidates by category, license, or capability without loading full docs.",
  },
  {
    tool: "get_resource (summary)",
    tokens: "~688 tokens",
    bytes: "2,751 bytes",
    purpose: "Inspect pinned stable version, SPDX license, primary sources, and explicit unknowns.",
  },
  {
    tool: "compare_resources (x2)",
    tokens: "~644 tokens",
    bytes: "2,575 bytes",
    purpose: "Compare factual trade-offs side by side without a hardcoded universal winner.",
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
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="grid grid-cols-1 gap-10 border-y border-[var(--color-border)] py-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 lg:py-16"
    >
      {/* Left editorial narrative */}
      <div className="space-y-5">
        <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
          01 / THE PRE-CODING LAYER
        </p>
        <h2 id="problem-heading" className="section-heading text-[var(--color-text)]">
          Agents know syntax. They guess versions, licenses, and trade-offs.
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          Coding agents read documentation well once you name a library. Before that moment, they
          rely on stale training weights: installing deprecated major versions, missing license
          restrictions, or picking frameworks without checking compatibility edges.
        </p>
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          ToolChain sits ahead of code generation as a deterministic, zero-LLM query layer. It pairs
          with Context7 instead of overlapping it: choose and verify the stack with ToolChain, then
          fetch version-scoped API docs with Context7.
        </p>

        <dl className="grid grid-cols-2 gap-4 border-t border-[var(--color-border)] pt-5 text-xs">
          <div>
            <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
              NO LLM IN QUERY PATH
            </dt>
            <dd className="mt-1 text-[var(--color-text)]">
              SQLite + FTS5 deterministic retrieval over{" "}
              {totalRecords > 0 ? totalRecords.toLocaleString() : "3,226"} Markdown records.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
              OPEN &amp; ACCOUNT-FREE
            </dt>
            <dd className="mt-1 text-[var(--color-text)]">
              MIT code, CC BY 4.0 data, {totalCollections} reference stacks, {totalPlaybooks}{" "}
              playbooks, zero API keys.
            </dd>
          </div>
        </dl>
      </div>

      {/* Right two-layer pipeline + real measured token budgets */}
      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
            HOW THE TWO LAYERS COMPOSE
          </p>

          <ol className="mt-4 space-y-3">
            <li className="rounded-lg border border-[var(--color-accent-border)] bg-[var(--color-bg)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--color-text)]">
                  1. ToolChain (Pre-coding selection and audit)
                </span>
                <span className="font-mono text-[11px] text-[var(--color-accent)]">
                  {MCP_TOOL_NAMES.length} read-only MCP tools
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                Verify latest stable release pins, enforce SPDX license rules, traverse verified
                compatibility edges, and surface explicit unknowns before touching package.json.
              </p>
            </li>

            <li className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--color-text)]">
                  2. Context7 or official docs (Post-choice API syntax)
                </span>
                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  handoff via get_docs_handoff
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                Once the stack is pinned, hand the exact library and version to Context7 or primary
                official documentation so the agent writes accurate code on the first pass.
              </p>
            </li>
          </ol>
        </div>

        {/* Measured token cost ledger (exact numbers from npm run report:tokens) */}
        <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-2.5">
            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
              MEASURED MCP PAYLOAD FOOTPRINT (npm run report:tokens)
            </span>
            <span className="font-mono text-[11px] text-[var(--color-text)]">
              99.99% smaller than full-catalog dump
            </span>
          </div>
          <ul className="divide-y divide-[var(--color-border)]">
            {MEASURED_CALLS.map((call) => (
              <li
                key={call.tool}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-medium text-[var(--color-text)]">
                    {call.tool}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{call.purpose}</p>
                </div>
                <div className="shrink-0 font-mono text-xs text-[var(--color-text)] sm:text-right">
                  <span className="tabular-nums font-medium">{call.tokens}</span>
                  <span className="ml-2 text-[11px] text-[var(--color-text-muted)]">
                    ({call.bytes})
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
