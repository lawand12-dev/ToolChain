import { Tabs } from "@base-ui/react/tabs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { Braces, Check, Copy, FileText } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { formatKindLabel, formatPricingModel, getRecordVersion } from "../../data";
import { RevealSection, SPRING_EASE } from "./MotionPrimitives";

type FilterBucket = "all" | "frontend" | "data" | "systems";

type CuratedExampleMeta = {
  id: string;
  bucket: Exclude<FilterBucket, "all">;
  role: string;
};

export const TEN_EXAMPLE_SPECS: readonly CuratedExampleMeta[] = [
  { id: "tech:nextjs", bucket: "frontend", role: "Full-stack React framework" },
  { id: "tech:postgresql", bucket: "data", role: "Relational database" },
  { id: "tech:drizzle-orm", bucket: "data", role: "TypeScript SQL ORM" },
  { id: "tech:prisma", bucket: "data", role: "Schema-first ORM" },
  { id: "tech:react", bucket: "frontend", role: "UI component runtime" },
  { id: "tech:base-ui", bucket: "frontend", role: "Accessible UI primitives" },
  { id: "tech:motion", bucket: "frontend", role: "React animation engine" },
  { id: "tech:tailwindcss", bucket: "frontend", role: "Utility CSS compiler" },
  { id: "tech:rust", bucket: "systems", role: "Systems language" },
  { id: "mcp:github-mcp-server", bucket: "systems", role: "Official MCP server" },
];

type ShowcaseExamplesSectionProps = {
  byId: Map<string, CatalogRecord>;
  totalRecords: number;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
};

export function ShowcaseExamplesSection({
  byId,
  totalRecords,
  loading,
  error,
  onRetry,
}: ShowcaseExamplesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [bucket, setBucket] = useState<FilterBucket>("all");
  const [selectedId, setSelectedId] = useState<string>(TEN_EXAMPLE_SPECS[2]!.id);
  const [payloadView, setPayloadView] = useState<"structured" | "json">("structured");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const examples = useMemo(() => {
    return TEN_EXAMPLE_SPECS.map((spec) => ({
      spec,
      record: byId.get(spec.id) ?? null,
    })).filter((item): item is { spec: CuratedExampleMeta; record: CatalogRecord } =>
      Boolean(item.record),
    );
  }, [byId]);

  const filteredExamples = useMemo(() => {
    if (bucket === "all") return examples;
    return examples.filter((item) => item.spec.bucket === bucket);
  }, [bucket, examples]);

  const activeExample =
    filteredExamples.find((item) => item.spec.id === selectedId) ?? filteredExamples[0] ?? null;

  const activeJsonPreview = useMemo(() => {
    if (!activeExample) return "";
    const r = activeExample.record;
    return JSON.stringify(
      {
        id: r.id,
        name: r.name,
        kind: r.kind,
        latest_stable: getRecordVersion(r),
        license_spdx: r.license?.spdx ?? "unknown",
        pricing_model: r.pricing?.model ?? "unknown",
        verified_at: r.verification?.last_verified_at ?? r.lifecycle.checked_at,
        primary_sources: r.evidence.length,
        use_when: r.fit?.use_when?.[0]?.statement ?? r.summary,
        avoid_when: r.fit?.avoid_when?.[0]?.statement ?? null,
        unknowns: (r.unknowns ?? r.profile?.unknowns ?? []).slice(0, 1),
      },
      null,
      2,
    );
  }, [activeExample]);

  const handleCopyCommand = async (id: string) => {
    const cmd = `npm run catalog -- show ${id}`;
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <RevealSection>
      <section id="examples" aria-labelledby="examples-heading" className="space-y-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="section-index font-mono text-sm font-medium text-[var(--color-accent)]">
              02 / Ten live firewall &amp; trade-off records
            </p>
            <h2 id="examples-heading" className="section-heading text-[var(--color-text)]">
              Evidence-backed verdicts, fit rules, and never_use_for warnings.
            </h2>
            <p className="max-w-[66ch] text-base leading-relaxed text-[var(--color-text-muted)]">
              Unlike raw doc indexes, every ToolChain record pairs verified release pins and SPDX
              licenses with explicit avoid-when warnings and unknowns. Click any of these 10 live
              records (from {totalRecords > 0 ? totalRecords.toLocaleString() : "3,226"} total) to
              inspect what your agent receives.
            </p>
          </div>

          <Tabs.Root
            value={bucket}
            className="shrink-0"
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "frontend" ||
                value === "data" ||
                value === "systems"
              ) {
                setBucket(value);
              }
            }}
          >
            <Tabs.List
              aria-label="Filter showcase examples"
              className="relative inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-1 sm:flex-nowrap"
            >
              {(
                [
                  { id: "all", label: "All 10" },
                  { id: "frontend", label: "Frontend & UI" },
                  { id: "data", label: "Data & ORMs" },
                  { id: "systems", label: "MCP & Systems" },
                ] as const
              ).map((tab) => (
                <Tabs.Tab
                  key={tab.id}
                  value={tab.id}
                  className="relative z-10 inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] data-[active]:text-[var(--color-text)]"
                >
                  {tab.label}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator className="absolute top-0 left-0 z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-md bg-[var(--color-surface-elevated)] ring-1 ring-[var(--color-border-control)]/70 transition-[transform,width,height] duration-200 ease-out" />
            </Tabs.List>
          </Tabs.Root>
        </div>

        {/* Explicit Loading / Error / Empty states (R-27) */}
        {loading ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-base text-[var(--color-text-muted)]"
          >
            Loading 10 verified canonical records from /indexes/catalog-lite.json...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-control)] bg-[var(--color-surface)] p-6 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="text-base font-medium text-[var(--color-danger)]">
                Could not load live catalog examples
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">{error}</p>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)]"
            >
              Retry catalog fetch
            </button>
          </div>
        ) : filteredExamples.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:flex-row sm:items-center">
            <p className="text-base text-[var(--color-text-muted)]">
              No curated records matched the active category filter.
            </p>
            <button
              type="button"
              onClick={() => setBucket("all")}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
            >
              Show all 10 examples
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.22fr)_minmax(0,0.88fr)] xl:items-start">
            {/* Dense Context7-style table (desktop) + stacked rows (mobile, zero horizontal overflow) */}
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1.35fr)_92px_124px_80px] gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-3.5 font-mono text-xs font-medium text-[var(--color-text-muted)] md:grid">
                <span>Resource</span>
                <span>Canonical ID</span>
                <span>Version</span>
                <span>License</span>
                <span className="text-right">Sources</span>
              </div>

              <ul
                className="divide-y divide-[var(--color-border)]"
                aria-label="10 curated examples"
              >
                {filteredExamples.map(({ spec, record }) => {
                  const isSelected = activeExample?.spec.id === spec.id;
                  const version = getRecordVersion(record);
                  const license = record.license?.spdx ?? "unknown";

                  return (
                    <li key={spec.id}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(spec.id)}
                        className={`group flex w-full flex-col gap-2 border-l-2 px-5 py-4 text-left transition-colors md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.35fr)_92px_124px_80px] md:items-center md:gap-3 ${
                          isSelected
                            ? "border-l-[var(--color-accent)] bg-[var(--color-accent-subtle)]"
                            : "border-l-transparent hover:bg-[var(--color-surface-subtle)]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block truncate text-base font-medium text-[var(--color-text)]">
                            {record.name}
                          </span>
                          <p className="truncate text-sm text-[var(--color-text-muted)]">
                            {spec.role}
                          </p>
                        </div>

                        <div className="hidden truncate font-mono text-sm text-[var(--color-text-muted)] md:block">
                          {record.id}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm md:contents">
                          <span className="tabular-nums font-medium text-[var(--color-text)]">
                            v{version}
                          </span>
                          <span className="truncate text-[var(--color-text-muted)]">{license}</span>
                          <span className="tabular-nums text-[var(--color-text-muted)] md:text-right">
                            {record.evidence.length} docs
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-3.5 text-sm text-[var(--color-text-muted)]">
                <span>
                  Showing {filteredExamples.length} of{" "}
                  {totalRecords > 0 ? totalRecords.toLocaleString() : "3,226"} verified records.
                </span>
                <a
                  href="#install"
                  className="font-mono text-sm font-medium text-[var(--color-text)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                >
                  Query all via MCP or CLI
                </a>
              </div>
            </div>

            {/* Selected Record Evidence Inspector */}
            {activeExample && (
              <aside
                aria-label="Selected record payload preview"
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] xl:sticky xl:top-20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-5 py-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-medium text-[var(--color-accent)]">
                      LIVE RECORD PAYLOAD
                    </p>
                    <h3 className="mt-0.5 truncate text-base font-semibold text-[var(--color-text)]">
                      {activeExample.record.name}{" "}
                      <span className="font-mono text-sm font-normal text-[var(--color-text-muted)]">
                        ({activeExample.record.id})
                      </span>
                    </h3>
                  </div>

                  <fieldset className="inline-flex rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-0.5">
                    <legend className="sr-only">Payload display format</legend>
                    <button
                      type="button"
                      aria-pressed={payloadView === "structured"}
                      onClick={() => setPayloadView("structured")}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3.5 text-sm font-medium transition-colors ${
                        payloadView === "structured"
                          ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      }`}
                    >
                      <FileText aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Summary</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={payloadView === "json"}
                      onClick={() => setPayloadView("json")}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3.5 font-mono text-sm font-medium transition-colors ${
                        payloadView === "json"
                          ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      }`}
                    >
                      <Braces aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>MCP JSON</span>
                    </button>
                  </fieldset>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeExample.spec.id}-${payloadView}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: SPRING_EASE }}
                    className="space-y-5 p-5 sm:p-6"
                  >
                    {payloadView === "structured" ? (
                      <>
                        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {activeExample.record.summary}
                        </p>

                        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] text-sm">
                          <div className="bg-[var(--color-bg)] p-3">
                            <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                              Kind
                            </dt>
                            <dd className="mt-1 font-mono text-[var(--color-text)]">
                              {formatKindLabel(activeExample.record.kind)}
                            </dd>
                          </div>
                          <div className="bg-[var(--color-bg)] p-3">
                            <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                              Pricing
                            </dt>
                            <dd className="mt-1 text-[var(--color-text)]">
                              {formatPricingModel(activeExample.record.pricing?.model)}
                            </dd>
                          </div>
                          <div className="bg-[var(--color-bg)] p-3">
                            <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                              Latest stable
                            </dt>
                            <dd className="tabular-nums mt-1 font-mono font-medium text-[var(--color-text)]">
                              v{getRecordVersion(activeExample.record)}
                            </dd>
                          </div>
                          <div className="bg-[var(--color-bg)] p-3">
                            <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                              Verified
                            </dt>
                            <dd className="tabular-nums mt-1 font-mono text-[var(--color-text)]">
                              {activeExample.record.verification?.last_verified_at ??
                                activeExample.record.lifecycle.checked_at}
                            </dd>
                          </div>
                        </dl>

                        {activeExample.record.fit?.use_when?.[0]?.statement && (
                          <div className="space-y-1.5 text-sm">
                            <p className="font-mono text-xs font-medium text-[var(--color-success)]">
                              USE WHEN
                            </p>
                            <p className="leading-relaxed text-[var(--color-text-muted)]">
                              {activeExample.record.fit.use_when[0].statement}
                            </p>
                          </div>
                        )}

                        {activeExample.record.fit?.avoid_when?.[0]?.statement && (
                          <div className="space-y-1.5 text-sm">
                            <p className="font-mono text-xs font-medium text-[var(--color-danger)]">
                              AVOID WHEN
                            </p>
                            <p className="leading-relaxed text-[var(--color-text-muted)]">
                              {activeExample.record.fit.avoid_when[0].statement}
                            </p>
                          </div>
                        )}

                        {(activeExample.record.unknowns ??
                          activeExample.record.profile?.unknowns ??
                          [])[0] && (
                          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5 text-sm">
                            <p className="font-mono text-xs font-medium text-[var(--color-warning)]">
                              EXPLICIT UNKNOWN
                            </p>
                            <p className="mt-1 leading-relaxed text-[var(--color-text-muted)]">
                              {
                                (activeExample.record.unknowns ??
                                  activeExample.record.profile?.unknowns ??
                                  [])[0]
                              }
                            </p>
                          </div>
                        )}
                      </>
                    ) : (
                      <pre className="max-h-[380px] overflow-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4 font-mono text-sm leading-relaxed text-[var(--color-text)]">
                        <code>{activeJsonPreview}</code>
                      </pre>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-4">
                      <code className="truncate font-mono text-sm text-[var(--color-text-muted)]">
                        npm run catalog -- show {activeExample.record.id}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyCommand(activeExample.record.id)}
                        aria-live="polite"
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-bg)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
                      >
                        {copiedId === activeExample.record.id ? (
                          <Check
                            aria-hidden="true"
                            className="h-4 w-4 text-[var(--color-success)]"
                            strokeWidth={2}
                          />
                        ) : (
                          <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                        )}
                        <span>
                          {copiedId === activeExample.record.id
                            ? "Copied CLI command"
                            : "Copy CLI command"}
                        </span>
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </aside>
            )}
          </div>
        )}
      </section>
    </RevealSection>
  );
}
