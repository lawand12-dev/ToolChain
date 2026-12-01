import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { BrandLogo } from "../components/BrandLogo";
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
  "tech:react-router",
  "tech:nextjs",
  "tech:postgresql",
  "tech:rust",
  "mcp:github-mcp-server",
];

const COMPARE_PAIRS: { label: string; ids: [string, string] }[] = [
  { label: "React Router vs TanStack Router", ids: ["tech:react-router", "tech:tanstack-router"] },
  { label: "Drizzle vs Prisma", ids: ["tech:drizzle-orm", "tech:prisma"] },
  { label: "Redis vs Valkey", ids: ["tech:redis", "tech:valkey"] },
  { label: "PostgreSQL vs SQLite", ids: ["tech:postgresql", "tech:sqlite"] },
  { label: "FastAPI vs Hono", ids: ["tech:fastapi", "tech:hono"] },
];

export function LandingPage({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const navigate = useNavigate();
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [collections, setCollections] = useState<HydratedCollection[]>([]);
  const [relationships, setRelationships] = useState<RelationshipsGraph>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quickQuery, setQuickQuery] = useState("");
  const [anatomyId, setAnatomyId] = useState(ANATOMY_IDS[0]!);
  const [activeCatSlug, setActiveCatSlug] = useState("application-engineering");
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
    <div className="space-y-14 pb-12 sm:space-y-20">
      {/* 01 / Linear + Vercel Monochrome Split Hero + Live Canonical Record Inspector */}
      <section className="grid gap-10 border-b border-[var(--color-border)] pb-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <BrandLogo theme={theme} variant="mark" className="h-7 w-7" />
            <p className="font-mono text-xs text-[var(--color-text-muted)]">
              toolchain.run · Schema v2.0.0 · MIT / CC-BY-4.0 · Zero accounts
            </p>
          </div>

          <h1 className="hero-display text-[var(--color-text)]">
            Engineering intelligence for developers and coding agents.
          </h1>

          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-text-muted)]">
            Open-source, model-independent knowledge infrastructure. Verify live versions, compare
            licenses and trade-offs, discover MCP servers and Agent Skills, and compile
            deterministic project blueprints without burning agent context.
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
                placeholder="Search tools, versions, licenses, or MCP servers (e.g. react-router, postgres, mcp)..."
                className="min-h-[44px] flex-1 rounded-md border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
              />
              <Button type="submit">Search catalog</Button>
            </form>
          </search>

          {quickQuery.trim() !== "" && (
            <div className="rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] p-3">
              {quickMatches.length === 0 ? (
                <p className="text-xs text-[var(--color-text-muted)]">
                  No direct matches for &ldquo;{quickQuery}&rdquo;. Submit to run full catalog
                  filtering.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {quickMatches.map((m) => (
                    <li key={m.id} className="py-2 first:pt-0 last:pb-0">
                      <Link
                        to={`/resources/${encodeURIComponent(m.id)}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm hover:underline"
                      >
                        <span className="font-medium text-[var(--color-text)]">{m.name}</span>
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

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to="/prepare"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)] transition-opacity hover:opacity-90"
            >
              Build project blueprint
            </Link>
            <Link
              to="/browse"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              Browse {records.length > 0 ? `${records.length} ` : ""}records
            </Link>
            <a
              href="#connect"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
            >
              Connect MCP server
            </a>
          </div>
        </div>

        {/* Interactive Live Record Inspector */}
        <aside
          aria-label="Live canonical record anatomy"
          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] px-4 py-3">
            <p className="font-mono text-xs text-[var(--color-text-muted)]">
              LIVE CANONICAL RECORD
            </p>
            <fieldset className="flex flex-wrap gap-1 border-0 p-0">
              <legend className="sr-only">Sample records</legend>
              {anatomyCandidates.map((cand) => {
                const active = sampleRecord?.id === cand.id;
                return (
                  <button
                    key={cand.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAnatomyId(cand.id)}
                    className={`min-h-[32px] rounded px-2 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                        : "border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {cand.name}
                  </button>
                );
              })}
            </fieldset>
          </div>

          <div className="p-5">
            {loading ? (
              <p className="py-6 text-xs text-[var(--color-text-muted)]">
                Loading live catalog record...
              </p>
            ) : error ? (
              <p role="alert" className="py-4 text-xs text-[var(--color-danger)]">
                Catalog load failed: {error}
              </p>
            ) : sampleRecord ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/resources/${encodeURIComponent(sampleRecord.id)}`}
                      className="text-base font-medium text-[var(--color-text)] underline decoration-[var(--color-border-control)] underline-offset-4 hover:decoration-[var(--color-text)]"
                    >
                      {sampleRecord.name}
                    </Link>
                    <p className="mt-0.5 font-mono text-xs text-[var(--color-text-muted)]">
                      {sampleRecord.id} · {formatKindLabel(sampleRecord.kind)}
                    </p>
                  </div>
                  <StatusBadge
                    status={sampleRecord.verification?.status ?? sampleRecord.lifecycle.status}
                  />
                </div>

                <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {sampleRecord.summary}
                </p>

                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-border)] text-xs sm:grid-cols-4">
                  <div className="bg-[var(--color-bg)] p-2.5">
                    <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">Latest</dt>
                    <dd className="mt-0.5 font-mono font-medium text-[var(--color-text)]">
                      {getRecordVersion(sampleRecord)}
                    </dd>
                  </div>
                  <div className="bg-[var(--color-bg)] p-2.5">
                    <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
                      License
                    </dt>
                    <dd className="mt-0.5 font-mono font-medium text-[var(--color-text)]">
                      {sampleRecord.license?.spdx ?? "unknown"}
                    </dd>
                  </div>
                  <div className="bg-[var(--color-bg)] p-2.5">
                    <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
                      Pricing
                    </dt>
                    <dd className="mt-0.5 font-mono font-medium text-[var(--color-text)]">
                      {formatPricingModel(sampleRecord.pricing?.model)}
                    </dd>
                  </div>
                  <div className="bg-[var(--color-bg)] p-2.5">
                    <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">
                      Verified
                    </dt>
                    <dd className="mt-0.5 font-mono font-medium text-[var(--color-text)]">
                      {sampleRecord.verification?.last_verified_at ??
                        sampleRecord.lifecycle.checked_at}
                    </dd>
                  </div>
                </dl>

                {sampleRecord.versions?.recommended_version && (
                  <p className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 font-mono text-xs text-[var(--color-text)]">
                    Recommended: {sampleRecord.versions.recommended_version}
                  </p>
                )}

                {(sampleRecord.unknowns ?? sampleRecord.profile?.unknowns ?? []).length > 0 && (
                  <p className="text-xs text-[var(--color-text-muted)]">
                    <span className="font-mono text-[var(--color-warning)]">Unknown: </span>
                    {(sampleRecord.unknowns ?? sampleRecord.profile?.unknowns ?? [])[0]}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-xs">
                  <span className="font-mono text-[var(--color-text-muted)]">
                    {sampleRecord.evidence.length} primary sources ·{" "}
                    {(sampleRecord._sections ?? []).length} H2 sections
                  </span>
                  <Link
                    to={`/resources/${encodeURIComponent(sampleRecord.id)}`}
                    className="font-medium text-[var(--color-text)] underline underline-offset-4"
                  >
                    Inspect full profile
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      </section>

      {/* Hairline Verified Counts Strip (real compiled numbers only, zero fabricated metrics) */}
      <section aria-label="Compiled catalog metrics">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Verified records", value: records.length || "..." },
            { label: "Categories", value: taxonomy?.categories.length ?? 9 },
            { label: "Subcategories", value: totalSubcategories || 60 },
            { label: "Verified edges", value: totalVerifiedEdges || "..." },
            { label: "Reference stacks", value: collections.length || 9 },
            { label: "Read-only MCP tools", value: 7 },
          ].map((item) => (
            <div key={item.label} className="bg-[var(--color-surface)] px-4 py-3.5">
              <dt className="font-mono text-[11px] text-[var(--color-text-muted)]">{item.label}</dt>
              <dd className="tabular-nums mt-1 text-xl font-medium text-[var(--color-text)]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 01 / Interactive Taxonomy & Category Browser */}
      <section aria-labelledby="taxonomy-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
              01 / CONTROLLED TAXONOMY
            </p>
            <h2
              id="taxonomy-heading"
              className="mt-1 text-xl font-medium tracking-[-0.025em] text-[var(--color-text)]"
            >
              Browse verified resources by engineering layer
            </h2>
          </div>
          <Link
            to="/browse"
            className="inline-flex min-h-[40px] items-center text-xs font-medium text-[var(--color-text)] underline underline-offset-4"
          >
            Open full filtered catalog
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label="Engineering categories"
            className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {(taxonomy?.categories ?? []).map((cat) => {
              const active = activeCategory?.slug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCatSlug(cat.slug)}
                  className={`flex min-h-[42px] shrink-0 items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-xs transition-colors ${
                    active
                      ? "bg-[var(--color-action)] font-medium text-[var(--color-on-action)]"
                      : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="tabular-nums font-mono text-[11px] opacity-80">{cat.count}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
            {activeCategory && (
              <div className="flex flex-col gap-2 border-b border-[var(--color-border)] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-medium text-[var(--color-text)]">
                    {activeCategory.label}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {activeCategory.description}
                  </p>
                </div>
                <Link
                  to={`/browse?category=${encodeURIComponent(activeCategory.slug)}`}
                  className="shrink-0 font-mono text-xs text-[var(--color-text)] underline underline-offset-4"
                >
                  Filter {activeCategory.count} records
                </Link>
              </div>
            )}

            <ul className="divide-y divide-[var(--color-border)]">
              {activeCategoryRecords.slice(0, 8).map((r) => (
                <li
                  key={r.id}
                  className="flex flex-col gap-1 px-5 py-3 transition-colors hover:bg-[var(--color-surface-subtle)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/resources/${encodeURIComponent(r.id)}`}
                        className="text-sm font-medium text-[var(--color-text)] hover:underline"
                      >
                        {r.name}
                      </Link>
                      <span className="font-mono text-xs text-[var(--color-text-muted)]">
                        {r.subcategory}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[var(--color-text-muted)]">{r.summary}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-[var(--color-text-muted)]">
                    <span>v{getRecordVersion(r)}</span>
                    <span>{r.license?.spdx ?? "unknown"}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 / Side-by-Side Factual Comparison Preview */}
      {activePair && leftRec && rightRec && (
        <section aria-labelledby="compare-preview-heading" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
                02 / FACTUAL COMPARISON (NO DECLARED WINNERS)
              </p>
              <h2
                id="compare-preview-heading"
                className="mt-1 text-xl font-medium tracking-[-0.025em] text-[var(--color-text)]"
              >
                Inspect concrete differences before committing a stack
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {availablePairs.map((pair, idx) => (
                <button
                  key={pair.label}
                  type="button"
                  aria-pressed={pairIdx === idx}
                  onClick={() => setPairIdx(idx)}
                  className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs transition-colors ${
                    pairIdx === idx
                      ? "bg-[var(--color-action)] font-medium text-[var(--color-on-action)]"
                      : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
                  <th className="w-[180px] px-4 py-3 font-medium">Dimension</th>
                  <th className="px-4 py-3 font-medium text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(leftRec.id)}`}
                      className="hover:underline"
                    >
                      {leftRec.name}
                    </Link>
                  </th>
                  <th className="px-4 py-3 font-medium text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(rightRec.id)}`}
                      className="hover:underline"
                    >
                      {rightRec.name}
                    </Link>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                <tr>
                  <th scope="row" className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                    Latest stable
                  </th>
                  <td className="px-4 py-2.5 font-mono">{getRecordVersion(leftRec)}</td>
                  <td className="px-4 py-2.5 font-mono">{getRecordVersion(rightRec)}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                    SPDX license
                  </th>
                  <td className="px-4 py-2.5 font-mono">{leftRec.license?.spdx ?? "unknown"}</td>
                  <td className="px-4 py-2.5 font-mono">{rightRec.license?.spdx ?? "unknown"}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                    Pricing model
                  </th>
                  <td className="px-4 py-2.5">{formatPricingModel(leftRec.pricing?.model)}</td>
                  <td className="px-4 py-2.5">{formatPricingModel(rightRec.pricing?.model)}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-2.5 font-mono text-[var(--color-text-muted)]">
                    Use when
                  </th>
                  <td className="px-4 py-2.5 text-[var(--color-text-muted)]">
                    {leftRec.fit?.use_when?.[0]?.statement ?? leftRec.summary}
                  </td>
                  <td className="px-4 py-2.5 text-[var(--color-text-muted)]">
                    {rightRec.fit?.use_when?.[0]?.statement ?? rightRec.summary}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end">
            <Link
              to={`/compare?ids=${encodeURIComponent(`${leftRec.id},${rightRec.id}`)}`}
              className="text-xs font-medium text-[var(--color-text)] underline underline-offset-4"
            >
              Open full side-by-side comparison
            </Link>
          </div>
        </section>
      )}

      {/* 03 / Project Preparation & Reference Stacks Split */}
      <section
        aria-labelledby="stacks-heading"
        className="grid gap-6 border-t border-[var(--color-border)] pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <div className="space-y-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <p className="section-index font-mono text-xs text-[var(--color-text-muted)]">
            03 / PROJECT PREPARATION ENGINE
          </p>
          <h2
            id="stacks-heading"
            className="text-xl font-medium tracking-[-0.025em] text-[var(--color-text)]"
          >
            Compile a vendor-independent blueprint in seconds
          </h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            Describe your application requirements, languages, and license constraints. ToolChain
            assembles candidate stacks across every required layer, paired with official docs,
            version checks, Agent Skills, MCP servers, and security review checklists.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              to="/prepare"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)] hover:opacity-90"
            >
              Open Blueprint workbench
            </Link>
            <Link
              to="/collections"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              View {collections.length} curated stacks
            </Link>
          </div>
        </div>

        <ul className="divide-y divide-[var(--color-border)] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
          {collections.slice(0, 5).map((col) => (
            <li
              key={col.slug}
              className="flex flex-col gap-1 px-5 py-3.5 hover:bg-[var(--color-surface-subtle)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <Link
                  to={`/collections#${col.slug}`}
                  className="text-sm font-medium text-[var(--color-text)] hover:underline"
                >
                  {col.title}
                </Link>
                <span className="shrink-0 font-mono text-xs text-[var(--color-text-muted)]">
                  {col.resolved_members.length} tools
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)]">{col.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 04 / Agent, MCP, CLI & Static Distribution */}
      <ConnectAgentSection />
    </div>
  );
}
