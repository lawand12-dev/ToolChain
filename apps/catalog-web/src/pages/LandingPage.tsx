import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ConnectAgentSection } from "../components/ConnectAgentSection";
import type { CategoriesIndexPayload, HydratedCollection } from "../data";
import {
  fetchCategoriesIndex,
  fetchCollectionsIndex,
  formatKindLabel,
  getRecordVersion,
  repo,
} from "../data";

const COMPARE_PAIRS: { label: string; ids: [string, string] }[] = [
  { label: "Drizzle ORM vs Prisma ORM", ids: ["tech:drizzle-orm", "tech:prisma"] },
  { label: "PostgreSQL vs SQLite", ids: ["tech:postgresql", "tech:sqlite"] },
  { label: "context.dev vs Firecrawl", ids: ["tech:context-dev", "tech:firecrawl"] },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [collections, setCollections] = useState<HydratedCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quickQuery, setQuickQuery] = useState("");
  const [pairIdx, setPairIdx] = useState(0);

  useEffect(() => {
    Promise.all([repo.list(), fetchCategoriesIndex(), fetchCollectionsIndex()])
      .then(([recs, tax, cols]) => {
        setRecords(recs);
        setTaxonomy(tax);
        setCollections(cols);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const byId = useMemo(() => new Map(records.map((r) => [r.id, r])), [records]);
  const sampleRecord = byId.get("tech:postgresql") ?? records[0] ?? null;

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return records
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.categories.some((c) => c.toLowerCase().includes(q)),
      )
      .slice(0, 5);
  }, [quickQuery, records]);

  const activePair = COMPARE_PAIRS[pairIdx] ?? COMPARE_PAIRS[0]!;
  const leftRec = byId.get(activePair.ids[0]);
  const rightRec = byId.get(activePair.ids[1]);

  return (
    <div className="space-y-10 pb-8 sm:space-y-12">
      {/* Asymmetric Editorial Hero + Real Record Anatomy */}
      <section className="grid gap-8 border-b border-[var(--color-border)] pb-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        <div className="space-y-5">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            toolchain.run · v2.0.0 · {records.length || 26} verified records · 9 categories · MIT /
            CC-BY-4.0
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Sourced engineering facts for developers and coding agents.
          </h1>
          <p className="max-w-[62ch] text-base text-[var(--color-text-muted)]">
            One canonical Markdown file per tool across 9 technical categories, with primary source
            links, live release versions, compatibility edges, and explicit unknowns. Local-first,
            read-only, and free of aggregate quality scores.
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
                placeholder="Search tools, capabilities, licenses (e.g. postgres, mcp, rust)..."
                className="min-h-[44px] flex-1 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
              />
              <Button type="submit">Search catalog</Button>
            </form>
          </search>

          {quickQuery.trim() !== "" && (
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
              {quickMatches.length === 0 ? (
                <p className="text-sm text-[var(--color-text-muted)]">
                  No direct matches for &ldquo;{quickQuery}&rdquo;. Press Search catalog to filter
                  all records.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {quickMatches.map((m) => (
                    <li key={m.id} className="py-2 first:pt-0 last:pb-0">
                      <Link
                        to={`/resources/${encodeURIComponent(m.id)}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm hover:underline"
                      >
                        <span className="font-medium text-[var(--color-action)]">{m.name}</span>
                        <span className="font-mono text-xs text-[var(--color-text-muted)]">
                          {m.id} · v{getRecordVersion(m)}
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
              Browse all {records.length || 26} records
            </Link>
            <a
              href="#connect"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              Connect MCP server
            </a>
            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
            >
              Inspect repository on GitHub
            </a>
          </div>
        </div>

        {/* Real Anatomy Card (shows real data rather than a mockup) */}
        <aside
          aria-label="Live canonical record sample"
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          {loading ? (
            <p className="text-sm text-[var(--color-text-muted)]">Loading catalog sample...</p>
          ) : error ? (
            <p role="alert" className="text-sm text-[var(--color-danger)]">
              Could not load catalog data: {error}
            </p>
          ) : sampleRecord ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                <div>
                  <p className="font-mono text-xs text-[var(--color-text-muted)]">
                    LIVE RECORD ANATOMY · {sampleRecord.id}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(sampleRecord.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {sampleRecord.name}
                    </Link>
                  </h2>
                </div>
                <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-1 font-mono text-xs text-[var(--color-text)]">
                  {getRecordVersion(sampleRecord)} · {sampleRecord.license?.spdx ?? "unknown"}
                </span>
              </div>

              <p className="text-sm text-[var(--color-text)]">{sampleRecord.summary}</p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--color-success)]">
                    Use when
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-text)]">
                    {sampleRecord.fit?.use_when?.[0]?.statement ?? "Verified in full profile."}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--color-warning)]">
                    Avoid when
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-text)]">
                    {sampleRecord.fit?.avoid_when?.[0]?.statement ?? "Verified in full profile."}
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <p className="font-medium text-[var(--color-text)]">
                  Primary source checked{" "}
                  <span className="font-mono">
                    {sampleRecord.verification?.last_verified_at ??
                      sampleRecord.lifecycle.checked_at}
                  </span>
                </p>
                {sampleRecord.evidence[0] && (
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
                )}
              </div>

              {(sampleRecord.unknowns ?? []).length > 0 && (
                <div className="border-t border-[var(--color-border)] pt-3 text-xs">
                  <span className="font-semibold text-[var(--color-warning)]">
                    Explicit unknown:{" "}
                  </span>
                  <span className="text-[var(--color-text-muted)]">
                    {sampleRecord.unknowns?.[0]}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-[var(--color-text-muted)]">No records found in catalog.</p>
          )}
        </aside>
      </section>

      {/* 9-Category Structured Directory Table */}
      <section aria-labelledby="taxonomy-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="taxonomy-heading" className="text-lg font-semibold text-[var(--color-text)]">
              9 engineering categories, 60 subcategories
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Every resource belongs to one canonical category and one canonical Markdown file.
            </p>
          </div>
          <Link
            to="/browse"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-action)] underline underline-offset-4"
          >
            Open full filterable directory
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Subcategories</th>
                <th className="px-4 py-3 font-semibold">Live records</th>
                <th className="px-4 py-3 font-semibold">Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {(taxonomy?.categories ?? []).map((cat) => (
                <tr key={cat.slug} className="hover:bg-[var(--color-surface-subtle)]">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      to={`/browse?category=${encodeURIComponent(cat.slug)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {cat.label}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                    {cat.subcategories.length}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--color-text)]">
                    {cat.count}
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">
                    {cat.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Live Side-by-Side Comparison Preview */}
      <section aria-labelledby="compare-preview-heading" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="compare-preview-heading"
              className="text-lg font-semibold text-[var(--color-text)]"
            >
              Side-by-side comparison without fake scores
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              No aggregate rating and no declared winner. Inspect concrete dimensions and decide.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {COMPARE_PAIRS.map((pair, idx) => (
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
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                  <th className="w-40 px-4 py-3 text-xs font-semibold text-[var(--color-text-muted)]">
                    Dimension
                  </th>
                  <th className="px-4 py-3 font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(leftRec.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {leftRec.name}
                    </Link>
                  </th>
                  <th className="px-4 py-3 font-semibold text-[var(--color-text)]">
                    <Link
                      to={`/resources/${encodeURIComponent(rightRec.id)}`}
                      className="text-[var(--color-action)] hover:underline"
                    >
                      {rightRec.name}
                    </Link>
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
                  <td className="px-4 py-3">{leftRec.pricing?.model ?? "unknown"}</td>
                  <td className="px-4 py-3">{rightRec.pricing?.model ?? "unknown"}</td>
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
            <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-right">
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

      {/* Connect Agent Section */}
      <ConnectAgentSection />

      {/* Curated Collections */}
      {collections.length > 0 && (
        <section aria-labelledby="collections-heading" className="space-y-4">
          <div>
            <h2 id="collections-heading" className="text-lg font-semibold text-[var(--color-text)]">
              Curated collections ({collections.length})
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Thin ID-only workflow kits and reference stacks that stay automatically synced with
              canonical records.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {collections.map((col) => (
              <article
                key={col.slug}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--color-text)]">{col.title}</h3>
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {formatKindLabel(col.collection_type)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{col.summary}</p>
                <ul className="mt-3 space-y-1.5 text-xs">
                  {col.resolved_members.map((m) => (
                    <li key={m.id} className="flex flex-wrap gap-1.5">
                      <Link
                        to={`/resources/${encodeURIComponent(m.id)}`}
                        className="font-mono font-medium text-[var(--color-action)] hover:underline"
                      >
                        {m.name ?? m.id}
                      </Link>
                      <span className="text-[var(--color-text-muted)]">- {m.role}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
