import { Tabs } from "@base-ui/react/tabs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { getRecordVersion } from "../../data";

type ScenarioId = "orm" | "audit" | "ui";
type ResolutionMode = "with" | "without";

type ScenarioSpec = {
  id: ScenarioId;
  tabLabel: string;
  prompt: string;
  mcpTool: string;
  mcpArgs: string;
  primaryRecordId: string;
  secondaryRecordId: string;
  measuredTokens: string;
  gates: readonly [string, string, string];
  fallbackPrimary: {
    name: string;
    version: string;
    license: string;
    sources: number;
    note: string;
    unknown: string;
  };
  fallbackSecondary: {
    name: string;
    version: string;
    license: string;
  };
  withoutFailure: {
    headline: string;
    guessedSpec: string;
    issues: readonly [string, string, string];
  };
};

const SCENARIOS: readonly ScenarioSpec[] = [
  {
    id: "orm",
    tabLabel: "ORM",
    prompt: "Pick a TypeScript Postgres ORM with permissive license and edge support.",
    mcpTool: "compare_resources",
    mcpArgs: 'ids: ["tech:drizzle-orm", "tech:prisma"]',
    primaryRecordId: "tech:drizzle-orm",
    secondaryRecordId: "tech:prisma",
    measuredTokens: "~644 tokens",
    gates: ["Version pin", "SPDX check", "Trade-off diff"],
    fallbackPrimary: {
      name: "Drizzle ORM",
      version: "0.45.4",
      license: "Apache-2.0",
      sources: 6,
      note: "SQL-first TypeScript queries with zero native binary for edge runtimes.",
      unknown: "Exact stable 1.0.0 GA release date is unverified in this revision.",
    },
    fallbackSecondary: {
      name: "Prisma ORM",
      version: "7.10.1",
      license: "Apache-2.0",
    },
    withoutFailure: {
      headline: "Stale training guess without trade-off checks",
      guessedSpec: "drizzle-orm@0.29.x / prisma@5.x",
      issues: [
        "Installs an outdated major version with deprecated driver config.",
        "Skips comparing schema-first migrations vs SQL query builders.",
        "Hides explicit unknowns behind a fabricated confident answer.",
      ],
    },
  },
  {
    id: "audit",
    tabLabel: "Firewall",
    prompt: "Check license policy and latest stable pins before installing UI packages.",
    mcpTool: "check_dependencies",
    mcpArgs: 'proposals: ["@base-ui/react", "motion"], license_policy: "permissive-only"',
    primaryRecordId: "tech:base-ui",
    secondaryRecordId: "tech:motion",
    measuredTokens: "~737 tokens",
    gates: ["License policy", "EOL check", "Pinned release"],
    fallbackPrimary: {
      name: "Base UI",
      version: "1.9.0",
      license: "MIT",
      sources: 4,
      note: "Unstyled accessible React primitives with keyboard and ARIA behavior included.",
      unknown: "Check upstream release notes for exact patch cadence.",
    },
    fallbackSecondary: {
      name: "Motion",
      version: "15.0.2",
      license: "MIT",
    },
    withoutFailure: {
      headline: "Unvetted npm install from memory",
      guessedSpec: "framer-motion@10.x + unpinned alpha primitives",
      issues: [
        "Pulls legacy package names or unmaintained majors into package.json.",
        "No license check before dependencies enter CI or production.",
        "Fails typecheck or React 19 peer dependency rules after editing code.",
      ],
    },
  },
  {
    id: "ui",
    tabLabel: "Database",
    prompt: "Verify database release line and official GitHub MCP server before setup.",
    mcpTool: "get_resource",
    mcpArgs: 'id: "tech:postgresql", detail: "summary"',
    primaryRecordId: "tech:postgresql",
    secondaryRecordId: "mcp:github-mcp-server",
    measuredTokens: "~688 tokens",
    gates: ["Primary URLs", "Compat edges", "Explicit unknowns"],
    fallbackPrimary: {
      name: "PostgreSQL",
      version: "19.x",
      license: "PostgreSQL",
      sources: 4,
      note: "ACID object-relational database with MVCC concurrency, JSONB, and extensions.",
      unknown: "Managed cloud provider GA rollout timelines vary by vendor.",
    },
    fallbackSecondary: {
      name: "GitHub MCP Server",
      version: "2.3.0",
      license: "MIT",
    },
    withoutFailure: {
      headline: "Hallucinated versions and broken MCP config",
      guessedSpec: "postgres:14 + unofficial community MCP wrapper",
      issues: [
        "Suggests an older database release and omits compatibility notes.",
        "Points agents at third-party MCP forks instead of verified repositories.",
        "No primary-source URLs to audit before granting tool access.",
      ],
    },
  },
];

const SCENARIO_ORDER: readonly ScenarioId[] = ["orm", "audit", "ui"];

type HeroResolutionEngineProps = {
  byId: Map<string, CatalogRecord>;
  recordCount: number;
  edgeCount: number;
};

export function HeroResolutionEngine({ byId, recordCount, edgeCount }: HeroResolutionEngineProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState<ScenarioId>("orm");
  const [mode, setMode] = useState<ResolutionMode>("with");
  const [isPlaying, setIsPlaying] = useState(true);

  const activeAutoPlay = isPlaying && !prefersReducedMotion;

  useEffect(() => {
    if (!activeAutoPlay) return;
    const timer = window.setInterval(() => {
      setScenarioId((current) => {
        const idx = SCENARIO_ORDER.indexOf(current);
        return SCENARIO_ORDER[(idx + 1) % SCENARIO_ORDER.length] ?? "orm";
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeAutoPlay]);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]!;
  const livePrimary = byId.get(scenario.primaryRecordId);
  const liveSecondary = byId.get(scenario.secondaryRecordId);

  const primaryName = livePrimary?.name ?? scenario.fallbackPrimary.name;
  const primaryVersion = livePrimary
    ? getRecordVersion(livePrimary)
    : scenario.fallbackPrimary.version;
  const primaryLicense = livePrimary?.license?.spdx ?? scenario.fallbackPrimary.license;
  const primarySources = livePrimary?.evidence?.length ?? scenario.fallbackPrimary.sources;
  const primaryNote = livePrimary?.fit?.use_when?.[0]?.statement ?? scenario.fallbackPrimary.note;
  const primaryUnknown =
    (livePrimary?.unknowns ?? livePrimary?.profile?.unknowns ?? [])[0] ??
    scenario.fallbackPrimary.unknown;

  const secondaryName = liveSecondary?.name ?? scenario.fallbackSecondary.name;
  const secondaryVersion = liveSecondary
    ? getRecordVersion(liveSecondary)
    : scenario.fallbackSecondary.version;
  const secondaryLicense = liveSecondary?.license?.spdx ?? scenario.fallbackSecondary.license;

  const isWith = mode === "with";

  return (
    <section
      aria-label="Interactive pre-coding verification flow"
      className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      {/* Top control bar: scenario tabs, mode toggle, and pause control (R-39) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 sm:px-4">
        <Tabs.Root
          value={scenarioId}
          onValueChange={(val) => {
            if (val === "orm" || val === "audit" || val === "ui") {
              setScenarioId(val);
            }
          }}
        >
          <Tabs.List
            aria-label="Verification scenarios"
            className="relative inline-flex items-center gap-0.5 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] p-0.5"
          >
            {SCENARIOS.map((item) => (
              <Tabs.Tab
                key={item.id}
                value={item.id}
                className="relative z-10 inline-flex min-h-[44px] items-center whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] data-[active]:text-[var(--color-text)] sm:px-3"
              >
                {item.tabLabel}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator className="absolute top-0 left-0 z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded bg-[var(--color-surface-elevated)] ring-1 ring-[var(--color-border-control)]/50 transition-[transform,width,height] duration-200 ease-out" />
          </Tabs.List>
        </Tabs.Root>

        <div className="flex items-center gap-1.5">
          <fieldset className="inline-flex rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] p-0.5">
            <legend className="sr-only">Compare with and without ToolChain</legend>
            <button
              type="button"
              aria-pressed={isWith}
              onClick={() => setMode("with")}
              className={`min-h-[44px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isWith
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              With ToolChain
            </button>
            <button
              type="button"
              aria-pressed={!isWith}
              onClick={() => setMode("without")}
              className={`min-h-[44px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                !isWith
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              Without
            </button>
          </fieldset>

          <button
            type="button"
            aria-pressed={!activeAutoPlay}
            aria-label={activeAutoPlay ? "Pause scenario animation" : "Play scenario animation"}
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 text-xs text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
          >
            {activeAutoPlay ? (
              <svg
                aria-hidden="true"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <rect x="2" y="2" width="2.5" height="8" rx="0.5" />
                <rect x="7.5" y="2" width="2.5" height="8" rx="0.5" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <path d="M3 2.2v7.6L10 6 3 2.2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Architectural stage */}
      <div className="space-y-4 p-4 sm:p-5">
        {/* Stage 1: Incoming agent task */}
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
              01 / AGENT TASK
            </span>
            <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
              {isWith ? "Pre-coding gate active" : "Direct LLM guess"}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={scenario.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1.5 text-sm font-medium text-[var(--color-text)]"
            >
              {scenario.prompt}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Stage 2: Animated deterministic resolution conduit */}
        <div className="relative py-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 560 76"
            className="block h-[66px] w-full overflow-visible sm:h-[76px]"
            preserveAspectRatio="none"
          >
            {/* Base architectural rail lines */}
            <path
              d="M 280 0 L 280 22 M 280 22 L 96 22 L 96 54 M 280 22 L 280 54 M 280 22 L 464 22 L 464 54 M 96 54 L 96 64 L 280 64 M 464 54 L 464 64 L 280 64 M 280 54 L 280 76"
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {isWith ? (
              <>
                <motion.path
                  key={`beam-left-${scenario.id}`}
                  d="M 280 0 L 280 22 L 96 22 L 96 64 L 280 64 L 280 76"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  key={`beam-center-${scenario.id}`}
                  d="M 280 0 L 280 76"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  key={`beam-right-${scenario.id}`}
                  d="M 280 0 L 280 22 L 464 22 L 464 64 L 280 64 L 280 76"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
              </>
            ) : (
              <motion.path
                key={`bypass-${scenario.id}`}
                d="M 280 0 L 280 76"
                fill="none"
                stroke="var(--color-warning)"
                strokeWidth="1.75"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            )}
          </svg>

          {/* Gate labels seated over the three architectural rails */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 grid-cols-3 gap-2 px-1">
            {scenario.gates.map((gate, index) => (
              <motion.div
                key={`${scenario.id}-${gate}`}
                initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: index * 0.08 }}
                className={`rounded border px-2 py-1 text-center font-mono text-[11px] ${
                  isWith
                    ? "border-[var(--color-accent-border)] bg-[var(--color-bg)] text-[var(--color-text)]"
                    : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] line-through opacity-70"
                }`}
              >
                {gate}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stage 3: Deterministic payload vs unverified guess */}
        <AnimatePresence mode="wait">
          {isWith ? (
            <motion.div
              key={`with-${scenario.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5 rounded-lg border border-[var(--color-accent-border)] bg-[var(--color-bg)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-2.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[var(--color-accent)]">
                    02 / MCP CALL: {scenario.mcpTool}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--color-text-muted)]">
                    {scenario.mcpArgs}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--color-success)]">
                  <svg
                    aria-hidden="true"
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path
                      d="M2.2 6.3 4.8 8.9 9.8 3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  VERIFIED · {scenario.measuredTokens}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {primaryName}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-[var(--color-text)]">
                      v{primaryVersion}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[var(--color-text-muted)]">
                    {primaryLicense} · {primarySources} primary sources
                  </p>
                </div>

                <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {secondaryName}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-[var(--color-text)]">
                      v{secondaryVersion}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[var(--color-text-muted)]">
                    {secondaryLicense} · compared side by side
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                <span className="font-mono text-[var(--color-text)]">Fit: </span>
                {primaryNote}
              </p>

              <p className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-text-muted)]">
                <span className="font-mono text-[var(--color-warning)]">Explicit unknown: </span>
                {primaryUnknown}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 font-mono text-[11px] text-[var(--color-text-muted)]">
                <span>
                  Resolved from {recordCount.toLocaleString()} records ·{" "}
                  {edgeCount.toLocaleString()} edges
                </span>
                <span>Zero LLM in query path</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`without-${scenario.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-bg)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-2.5">
                <p className="font-mono text-[11px] text-[var(--color-warning)]">
                  BYPASSED VERIFICATION · TRAINING CUTOFF GUESS
                </p>
                <span className="inline-flex items-center gap-1.5 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--color-danger)]">
                  <svg
                    aria-hidden="true"
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M6 2.5v4.2M6 9.3h.01" strokeLinecap="round" />
                  </svg>
                  UNVERIFIED
                </span>
              </div>

              <div>
                <p className="text-sm font-medium text-[var(--color-text)]">
                  {scenario.withoutFailure.headline}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--color-text-muted)]">
                  Guessed install: {scenario.withoutFailure.guessedSpec}
                </p>
              </div>

              <ul className="space-y-1.5 text-xs text-[var(--color-text-muted)]">
                {scenario.withoutFailure.issues.map((issue) => (
                  <li key={issue} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-danger)]"
                    />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setMode("with")}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
                >
                  Switch back to verified output
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
