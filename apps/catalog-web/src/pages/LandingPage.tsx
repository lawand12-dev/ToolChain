import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ConnectAgentSection } from "../components/ConnectAgentSection";
import { StatusBadge } from "../components/StatusBadge";
import type { CategoriesIndexPayload, HydratedCollection, RelationshipsGraph } from "../data";
import {
  fetchCategoriesIndex,
  fetchCollectionsIndex,
  fetchRelationshipsIndex,
  formatKindLabel,
  formatPricingModel,
  getRecordVersion,
  repo,
} from "../data";

const ANATOMY_IDS = [
  "tech:postgresql",
  "tech:nextjs",
  "tech:rust",
  "tech:vercel-ai-sdk",
  "mcp:microsoft-playwright",
];

const COMPARE_PAIRS: { label: string; ids: [string, string] }[] = [
  { label: "Drizzle vs Prisma", ids: ["tech:drizzle-orm", "tech:prisma"] },
  { label: "PostgreSQL vs SQLite", ids: ["tech:postgresql", "tech:sqlite"] },
  { label: "DuckDB vs ClickHouse", ids: ["tech:duckdb", "tech:clickhouse"] },
  { label: "FastAPI vs Hono", ids: ["tech:fastapi", "tech:hono"] },
  { label: "context.dev vs Firecrawl", ids: ["tech:context-dev", "tech:firecrawl"] },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [collections, setCollections] = useState<HydratedCollection[]>([]);
  const [relationships, setRelationships] = useState<RelationshipsGraph>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quickQuery, setQuickQuery] = useState("");
  const [anatomyId, setAnatomyId] = useState(ANATOMY_IDS[0]!);
  const [activeCatSlug, setActiveCatSlug] = useState("data-systems");
  const [pairIdx, setPairIdx] = useState(0);

  useEffect(() => {
    Promise.all([
      repo.list(),
      fetchCategoriesIndex(),
      fetchCollectionsIndex(),
      fetchRelationshipsIndex(),
    ])
      .then(([recs, tax, cols, rels]) => {
        setRecords(recs);
        setTaxonomy(tax);
        setCollections(cols);
        setRelationships(rels);
        const firstNonEmpty = tax.categories.find((c) => c.count > 0);
        if (firstNonEmpty) setActiveCatSlug(firstNonEmpty.slug);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const byId = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);

  const anatomyCandidates = useMemo(() => {
    const found = ANATOMY_IDS.map((id) => byId.get(id)).filter((r): r is CatalogRecord =>
      Boolean(r),
    );
    return found.length > 0 ? found : records.slice(0, 5);
  }, [byId, records]);

  const sampleRecord = byId.get(anatomyId) ?? anatomyCandidates[0] ?? null;

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return records
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          (r.tags ?? []).some((t) => t.toLowerCase().includes(q)) ||
          r.categories.some((c) => c.toLowerCase().includes(q)),
      )
      .slice(0, 6);
  }, [quickQuery, records]);

  const totalSubcategories = useMemo(
    () => (taxonomy?.categories ?? []).reduce((sum, c) => sum + c.subcategories.length, 0),
    [taxonomy],
  );

  const totalVerifiedEdges = useMemo(
    () => Object.values(relationships).reduce((sum, node) => sum + (node.outgoing?.length ?? 0), 0),
    [relationships],
  );

  const activeCategory = useMemo(
    () =>
      taxonomy?.categories.find((c) => c.slug === activeCatSlug) ?? taxonomy?.categories[0] ?? null,
    [taxonomy, activeCatSlug],
  );

  const activeCategoryRecords = useMemo(() => {
    if (!activeCategory) return [];
    return records
      .filter((r) => r.primary_category === activeCategory.slug)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [records, activeCategory]);

  const availablePairs = useMemo(
    () => COMPARE_PAIRS.filter((p) => byId.has(p.ids[0]) && byId.has(p.ids[1])),
    [byId],
  );
  const activePair = availablePairs[pairIdx] ?? availablePairs[0] ?? null;
  const leftRec = activePair ? byId.get(activePair.ids[0]) : undefined;
  const rightRec = activePair ? byId.get(activePair.ids[1]) : undefined;

  return (
    <div className="space-y-12 pb-10 sm:space-y-16">
      {/* 01 / Asymmetric Editorial Split Hero + Interactive Live Anatomy Inspector */}
      <section className="grid gap-8 border-b border-[var(--color-border)] pb-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start">
        <div className="space-y-5">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            toolchain.run · Schema v2.0.0 · MIT code / CC-BY-4.0 data · Zero accounts
          </p>
          <h1 className="hero-display font-semibold text-[var(--color-text)]">
            Sourced engineering facts for developers and coding agents.
          </h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--color-text-muted)]">
            One canonical Markdown profile per tool across 9 technical categories. Every record
            pairs live release versions, SPDX licenses, pricing models, compatibility edges, and
            primary-source URLs with explicit unknowns instead of opaque ratings.
          </p>

          <search aria-label="Search the ToolChain catalog">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = quickQuery.trim();
                navigate(trimmed ? `/browse?query=${encodeURIComponent(trimmed)}` : "/browse");
              }}
              className="flex flex-col gap-2 sm:flex-row"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search engineering tools, frameworks, MCP servers, or capabilities
              </label>
              <input
                id="hero-search"
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search tools, capabilities, or licenses (e.g. duckdb, mcp, auth, rust)..."
                className="min-h-[44px] flex-1 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
              />
              <Button type="submit">Search catalog</Button>
            </form>
          </search>

          {quickQuery.trim() !== "" && (
            <div className="rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] p-3">
              {quickMatches.length === 0 ? (
                <p className="text-sm text-[var(--color-text-muted)]">
                  No direct matches for &ldquo;{quickQuery}&rdquo;. Press Search catalog to run full
                  document filtering.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {quickMatches.map((m) => (
                    <li key={m.id} className="py-2 first:pt-0 last:pb-0">
                      <Link
                        to={`/resources/${encodeURIComponent(m.id)}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm hover:underline"
                      >
                        <span className="font-semibold text-[var(--color-action)]">{m.name}</span>
                        <span className="font-mono text-xs text-[var(--color-text-muted)]">
                          {m.id} · v{getRecordVersion(m)} · {m.license?.spdx ?? "unknown"}
                        </span>
                      </Link>
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{m.summary}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/browse"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              Browse {records.length > 0 ? `${records.length} ` : ""}records
            </Link>
            <a
              href="#connect"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              Connect MCP server
            </a>
            <Link
              to="/collections"
              className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
            >
              View curated reference stacks
            </Link>
          </div>
        </div>

        {/* Interactive Live Record Anatomy Inspector */}
        <aside
          aria-label="Live canonical record anatomy"
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
            <p className="font-mono text-xs font-semibold text-[var(--color-text-muted)]">
              LIVE RECORD ANATOMY
            </p>
            <fieldset className="flex flex-wrap gap-1.5 border-0 p-0">
              <legend className="sr-only">Sample records</legend>
              {anatomyCandidates.map((cand) => {
                const active = sampleRecord?.id === cand.id;
                return (
                  <button
                    key={cand.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAnatomyId(cand.id)}
                    className={`min-h-[34px] rounded px-2 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                        : "border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                    }`}
                  >
                    {cand.name}
                  </button>
                );
              })}
            </fieldset>
          </div>

          {loading ? (
            <p className="py-6 text-sm text-[var(--color-text-muted)]">
              Loading live catalog record...
            </p>
          ) : error ? (
            <p role="alert" className="text-sm text-[var(--color-danger)]">
              Could not load catalog data: {error}
            </p>
          ) : sampleRecord ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(sampleRecord.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {sampleRecord.name}
                    </Link>
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[var(--color-text-muted)]">
                    {sampleRecord.id} · {formatKindLabel(sampleRecord.kind)} · v
                    {getRecordVersion(sampleRecord)}
                  </p>
                </div>
                <StatusBadge status={sampleRecord.verification?.status} />
              </div>

              <p className="text-sm text-[var(--color-text)]">{sampleRecord.summary}</p>

              <dl className="grid grid-cols-2 gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 text-xs">
                <div>
                  <dt className="text-[var(--color-text-muted)]">License (SPDX)</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[var(--color-text)]">
                    {sampleRecord.license?.spdx ?? "unknown"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-text-muted)]">Pricing model</dt>
                  <dd className="mt-0.5 font-medium text-[var(--color-text)]">
                    {formatPricingModel(sampleRecord.pricing?.model)}
                  </dd>
                </div>
              </dl>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                  <h3 className="text-xs font-semibold text-[var(--color-success)]">Use when</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text)]">
                    {sampleRecord.fit?.use_when?.[0]?.statement ?? "Documented in full profile."}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                  <h3 className="text-xs font-semibold text-[var(--color-warning)]">Avoid when</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text)]">
                    {sampleRecord.fit?.avoid_when?.[0]?.statement ?? "Documented in full profile."}
                  </p>
                </div>
              </div>

              {sampleRecord.evidence[0] && (
                <div className="space-y-1 border-t border-[var(--color-border)] pt-3 text-xs">
                  <p className="font-medium text-[var(--color-text)]">
                    Primary source verified{" "}
                    <span className="font-mono">
                      {sampleRecord.verification?.last_verified_at ??
                        sampleRecord.lifecycle.checked_at}
                    </span>
                  </p>
                  <p className="text-[var(--color-text-muted)]">
                    <a
                      href={sampleRecord.evidence[0].source_url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[var(--color-action)] underline"
                    >
                      {sampleRecord.evidence[0].id}
                    </a>
                    : {sampleRecord.evidence[0].claim}
                  </p>
                </div>
              )}

              {(sampleRecord.unknowns ?? []).length > 0 && (
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs">
                  <span className="font-semibold text-[var(--color-warning)]">
                    Explicit unknown:{" "}
                  </span>
                  <span className="text-[var(--color-text-muted)]">
                    {sampleRecord.unknowns?.[0]}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <Link
                  to={`/resources/${encodeURIComponent(sampleRecord.id)}`}
                  className="font-medium text-[var(--color-action)] underline underline-offset-4"
                >
                  Open full profile &amp; code examples
                </Link>
                <span className="font-mono text-[var(--color-text-muted)]">
                  {sampleRecord.evidence.length} cited sources
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--color-text-muted)]">No records found in catalog.</p>
          )}
        </aside>
      </section>

      {/* 01b / Live Computed Ledger Strip (strictly computed from loaded catalog data) */}
      {!loading && !error && (
        <section
          aria-label="Live catalog inventory"
          className="border-b border-[var(--color-border)] pb-8"
        >
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5">
              <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                Canonical records
              </dt>
              <dd className="section-index mt-1 font-mono text-2xl font-semibold text-[var(--color-text)]">
                {records.length}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5">
              <dt className="font-mono text-xs text-[var(--color-text-muted)]">Taxonomy slots</dt>
              <dd className="section-index mt-1 font-mono text-2xl font-semibold text-[var(--color-text)]">
                {taxonomy?.categories.length ?? 0} / {totalSubcategories}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5">
              <dt className="font-mono text-xs text-[var(--color-text-muted)]">
                Compatibility edges
              </dt>
              <dd className="section-index mt-1 font-mono text-2xl font-semibold text-[var(--color-text)]">
                {totalVerifiedEdges}
              </dd>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5">
              <dt className="font-mono text-xs text-[var(--color-text-muted)]">Curated stacks</dt>
              <dd className="section-index mt-1 font-mono text-2xl font-semibold text-[var(--color-text)]">
                {collections.length}
              </dd>
            </div>
          </dl>
        </section>
      )}

      {/* 02 / Interactive Two-Panel Taxonomy Directory */}
      <section aria-labelledby="taxonomy-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
              02 / STRUCTURED TAXONOMY
            </p>
            <h2
              id="taxonomy-heading"
              className="mt-1 text-xl font-semibold text-[var(--color-text)]"
            >
              Browse by engineering domain
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Every resource belongs to one canonical category and one Markdown file, with zero
              duplicate entries.
            </p>
          </div>
          <Link
            to="/browse"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
          >
            Open full filterable directory
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          {/* Category selector list */}
          <div
            role="tablist"
            aria-label="Engineering categories"
            className="divide-y divide-[var(--color-border)] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            {(taxonomy?.categories ?? []).map((cat) => {
              const selected = activeCategory?.slug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCatSlug(cat.slug)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors ${
                    selected
                      ? "bg-[var(--color-surface-subtle)] font-semibold text-[var(--color-action)]"
                      : "text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="section-index font-mono text-xs text-[var(--color-text-muted)]">
                    {cat.count} live · {cat.subcategories.length} sub
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected category detail panel */}
          {activeCategory && (
            <div
              role="tabpanel"
              className="flex flex-col justify-between space-y-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-text)]">
                      {activeCategory.label}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--color-text-muted)]">
                      {activeCategory.description}
                    </p>
                  </div>
                  <Link
                    to={`/browse?category=${encodeURIComponent(activeCategory.slug)}`}
                    className="inline-flex min-h-[44px] items-center text-xs font-medium text-[var(--color-action)] underline underline-offset-4"
                  >
                    Filter category ({activeCategory.count})
                  </Link>
                </div>

                <div>
                  <p className="mb-2 font-mono text-xs text-[var(--color-text-muted)]">
                    Subcategories
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCategory.subcategories.map((sub) => (
                      <Link
                        key={sub.slug}
                        to={`/browse?category=${encodeURIComponent(activeCategory.slug)}&subcategory=${encodeURIComponent(sub.slug)}`}
                        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded border px-2.5 py-1 text-xs transition-colors ${
                          sub.count > 0
                            ? "border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] font-medium text-[var(--color-text)] hover:text-[var(--color-action)]"
                            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-subtle)]"
                        }`}
                      >
                        <span>{sub.label}</span>
                        <span className="font-mono text-[11px] opacity-80">{sub.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-mono text-xs text-[var(--color-text-muted)]">
                    Verified records in {activeCategory.label}
                  </p>
                  {activeCategoryRecords.length === 0 ? (
                    <p className="text-sm text-[var(--color-text-muted)]">
                      No canonical records published in this category yet.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)]">
                      {activeCategoryRecords.slice(0, 6).map((r) => (
                        <li key={r.id} className="px-3.5 py-2.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <Link
                              to={`/resources/${encodeURIComponent(r.id)}`}
                              className="text-sm font-semibold text-[var(--color-action)] hover:underline"
                            >
                              {r.name}
                            </Link>
                            <span className="font-mono text-xs text-[var(--color-text-muted)]">
                              v{getRecordVersion(r)} · {r.license?.spdx ?? "unknown"}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                            {r.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 03 / Side-by-Side Comparison Studio */}
      <section aria-labelledby="compare-preview-heading" className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
              03 / FACTUAL COMPARISON
            </p>
            <h2
              id="compare-preview-heading"
              className="mt-1 text-xl font-semibold text-[var(--color-text)]"
            >
              Side-by-side tradeoffs without fake scores
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              No aggregate rating and no declared winner. Compare concrete dimensions and decide for
              your stack.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {availablePairs.map((pair, idx) => (
              <button
                key={pair.label}
                type="button"
                aria-pressed={pairIdx === idx}
                onClick={() => setPairIdx(idx)}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                  pairIdx === idx
                    ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                    : "border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                }`}
              >
                {pair.label}
              </button>
            ))}
          </div>
        </div>

        {leftRec && rightRec && (
          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <table className="w-full min-w-[580px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                  <th className="w-44 px-4 py-3 text-xs font-semibold text-[var(--color-text-muted)]">
                    Dimension
                  </th>
                  <th className="px-4 py-3 font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(leftRec.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {leftRec.name}
                    </Link>
                    <span className="ml-2 font-mono text-xs font-normal text-[var(--color-text-muted)]">
                      {leftRec.id}
                    </span>
                  </th>
                  <th className="px-4 py-3 font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(rightRec.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {rightRec.name}
                    </Link>
                    <span className="ml-2 font-mono text-xs font-normal text-[var(--color-text-muted)]">
                      {rightRec.id}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-xs sm:text-sm">
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">
                    Latest release
                  </td>
                  <td className="px-4 py-3 font-mono">{getRecordVersion(leftRec)}</td>
                  <td className="px-4 py-3 font-mono">{getRecordVersion(rightRec)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">
                    License (SPDX)
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {leftRec.license?.spdx ?? "unknown"} ({leftRec.license?.status ?? "unknown"})
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {rightRec.license?.spdx ?? "unknown"} ({rightRec.license?.status ?? "unknown"})
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">
                    Pricing model
                  </td>
                  <td className="px-4 py-3">{formatPricingModel(leftRec.pricing?.model)}</td>
                  <td className="px-4 py-3">{formatPricingModel(rightRec.pricing?.model)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">
                    Execution model
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {leftRec.security?.execution_model ?? "unknown"}
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {rightRec.security?.execution_model ?? "unknown"}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">Use when</td>
                  <td className="px-4 py-3">
                    {leftRec.fit?.use_when?.[0]?.statement ?? "unknown"}
                  </td>
                  <td className="px-4 py-3">
                    {rightRec.fit?.use_when?.[0]?.statement ?? "unknown"}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-[var(--color-text-muted)]">
                    Avoid when
                  </td>
                  <td className="px-4 py-3">
                    {leftRec.fit?.avoid_when?.[0]?.statement ?? "unknown"}
                  </td>
                  <td className="px-4 py-3">
                    {rightRec.fit?.avoid_when?.[0]?.statement ?? "unknown"}
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3">
              <span className="font-mono text-xs text-[var(--color-text-muted)]">
                Sources verified{" "}
                {leftRec.verification?.last_verified_at ?? leftRec.lifecycle.checked_at}
              </span>
              <Link
                to={`/compare?ids=${encodeURIComponent(`${leftRec.id},${rightRec.id}`)}`}
                className="text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
              >
                Open full comparison with unknowns &amp; evidence
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 04 / Connect Agent Section */}
      <ConnectAgentSection />

      {/* 05 / Curated Reference Stacks */}
      {collections.length > 0 && (
        <section aria-labelledby="collections-heading" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
                05 / CURATED STACKS &amp; WORKFLOW KITS
              </p>
              <h2
                id="collections-heading"
                className="mt-1 text-xl font-semibold text-[var(--color-text)]"
              >
                Curated reference stacks ({collections.length})
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                Thin ID-only stack blueprints hydrated directly from canonical Markdown records.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
            >
              Inspect all {collections.length} stacks
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {collections.slice(0, 4).map((col) => {
              const compareIds = col.resolved_members
                .slice(0, 4)
                .map((m) => m.id)
                .join(",");
              return (
                <article
                  key={col.slug}
                  className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[var(--color-text)]">
                        <Link
                          to={`/collections#${col.slug}`}
                          className="hover:text-[var(--color-action)] hover:underline"
                        >
                          {col.title}
                        </Link>
                      </h3>
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--color-text-muted)]">
                        {formatKindLabel(col.collection_type)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">{col.summary}</p>
                    <ul className="mt-3 space-y-1.5 text-xs">
                      {col.resolved_members.map((m) => (
                        <li key={m.id} className="flex flex-wrap gap-1.5">
                          <Link
                            to={`/resources/${encodeURIComponent(m.id)}`}
                            className="font-mono font-medium text-[var(--color-action)] hover:underline"
                          >
                            {m.name ?? m.id}
                          </Link>
                          <span className="text-[var(--color-text-muted)]">{m.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-xs">
                    <span className="font-mono text-[var(--color-text-muted)]">
                      {col.resolved_members.length} members · reviewed {col.last_reviewed_at}
                    </span>
                    <Link
                      to={`/compare?ids=${encodeURIComponent(compareIds)}`}
                      className="font-medium text-[var(--color-action)] hover:underline"
                    >
                      Compare members
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
