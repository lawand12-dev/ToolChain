import type { ScoredRecord } from "@toolchain-run/catalog-core";
import { CANONICAL_KINDS_V2 } from "@toolchain-run/catalog-schema/kinds";
import { Button } from "@toolchain-run/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { ResourceIcon } from "../components/ResourceIcon";
import { StatusBadge } from "../components/StatusBadge";
import type { CategoriesIndexPayload } from "../data";
import {
  fetchCategoriesIndex,
  formatKindLabel,
  formatPricingModel,
  getRecordVersion,
  repo,
} from "../data";

const PRICING_MODELS = [
  "open_source_free",
  "free",
  "freemium",
  "usage_based",
  "paid",
  "enterprise",
] as const;

type SortMode = "relevance" | "name" | "verified";

export function BrowsePage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = params.get("query") ?? "";
  const category = params.get("category") ?? "";
  const subcategory = params.get("subcategory") ?? "";
  const kind = params.get("kind") ?? "";
  const tag = params.get("tag") ?? "";
  const pricing = params.get("pricing") ?? "";
  const openSourceOnly = params.get("oss") === "1";
  const selfHostableOnly = params.get("selfhost") === "1";
  const sortMode = (params.get("sort") as SortMode) || "relevance";

  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [results, setResults] = useState<ScoredRecord[]>([]);
  const [selectedCompare, setSelectedCompare] = useState<string[]>([]);
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCategoriesIndex()
      .then(setTaxonomy)
      .catch(() => null);
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    repo
      .search({
        query: query || undefined,
        category: category || undefined,
        subcategory: subcategory || undefined,
        kind: kind ? [kind as never] : undefined,
        tags: tag ? [tag] : undefined,
        pricingModel: pricing || undefined,
        openSource: openSourceOnly ? true : undefined,
        selfHostable: selfHostableOnly ? true : undefined,
        limit: 200,
      })
      .then(setResults)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, [query, category, subcategory, kind, tag, pricing, openSourceOnly, selfHostableOnly]);

  const subcategoriesForSelected = useMemo(() => {
    if (!category || !taxonomy) return [];
    return taxonomy.categories.find((c) => c.slug === category)?.subcategories ?? [];
  }, [category, taxonomy]);

  const sortedResults = useMemo(() => {
    const copy = [...results];
    if (sortMode === "name") {
      copy.sort((a, b) => a.record.name.localeCompare(b.record.name));
    } else if (sortMode === "verified") {
      copy.sort((a, b) =>
        (b.record.verification?.last_verified_at ?? b.record.lifecycle.checked_at).localeCompare(
          a.record.verification?.last_verified_at ?? a.record.lifecycle.checked_at,
        ),
      );
    }
    return copy;
  }, [results, sortMode]);

  const activeFilterCount = [
    query,
    category,
    subcategory,
    kind,
    tag,
    pricing,
    openSourceOnly ? "1" : "",
    selfHostableOnly ? "1" : "",
  ].filter(Boolean).length;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === "category") next.delete("subcategory");
    setParams(next);
  };

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  return (
    <section className="space-y-5 pb-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Browse catalog</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Deterministic hard filters first, explainable match reasons, no unexplained score.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-mono text-xs text-[var(--color-text-muted)]">
            {loading ? "Loading..." : `${sortedResults.length} matching records`}
          </p>
          <button
            type="button"
            aria-expanded={filtersOpenMobile}
            onClick={() => setFiltersOpenMobile((o) => !o)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] md:hidden"
          >
            <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
          </button>
        </div>
      </div>

      {/* Search + Filters Workbench */}
      <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="grid gap-3 md:grid-cols-[1.5fr_auto]">
          <div>
            <label htmlFor="browse-query" className="mb-1 block text-xs font-medium">
              Search query
            </label>
            <input
              id="browse-query"
              type="search"
              value={query}
              onChange={(e) => updateParam("query", e.target.value)}
              placeholder="Name, task, capability, tag, or language (e.g. vector, python, edge)..."
              className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
            />
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-1 md:w-44">
              <label htmlFor="browse-sort" className="mb-1 block text-xs font-medium">
                Sort by
              </label>
              <select
                id="browse-sort"
                value={sortMode}
                onChange={(e) =>
                  updateParam("sort", e.target.value === "relevance" ? "" : e.target.value)
                }
                className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
              >
                <option value="relevance">Match relevance</option>
                <option value="name">Name (A-Z)</option>
                <option value="verified">Recently verified</option>
              </select>
            </div>
            <Button
              variant="ghost"
              onClick={() => setParams(new URLSearchParams())}
              disabled={activeFilterCount === 0}
            >
              Clear
            </Button>
          </div>
        </div>

        <div className={`${filtersOpenMobile ? "block" : "hidden"} space-y-3 md:block`}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="browse-category" className="mb-1 block text-xs font-medium">
                Category
              </label>
              <select
                id="browse-category"
                value={category}
                onChange={(e) => updateParam("category", e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
              >
                <option value="">All 9 categories</option>
                {(taxonomy?.categories ?? []).map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label} ({c.count})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="browse-subcategory" className="mb-1 block text-xs font-medium">
                Subcategory
              </label>
              <select
                id="browse-subcategory"
                value={subcategory}
                onChange={(e) => updateParam("subcategory", e.target.value)}
                disabled={!category}
                className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] disabled:opacity-50"
              >
                <option value="">
                  {category ? "All subcategories" : "Select a category first"}
                </option>
                {subcategoriesForSelected.map((sub) => (
                  <option key={sub.slug} value={sub.slug}>
                    {sub.label} ({sub.count})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="browse-kind" className="mb-1 block text-xs font-medium">
                Resource kind
              </label>
              <select
                id="browse-kind"
                value={kind}
                onChange={(e) => updateParam("kind", e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
              >
                <option value="">All 12 kinds</option>
                {CANONICAL_KINDS_V2.map((k) => (
                  <option key={k} value={k}>
                    {formatKindLabel(k)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="browse-pricing" className="mb-1 block text-xs font-medium">
                Pricing model
              </label>
              <select
                id="browse-pricing"
                value={pricing}
                onChange={(e) => updateParam("pricing", e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
              >
                <option value="">Any pricing</option>
                {PRICING_MODELS.map((m) => (
                  <option key={m} value={m}>
                    {formatPricingModel(m)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-3">
            <button
              type="button"
              aria-pressed={openSourceOnly}
              onClick={() => updateParam("oss", openSourceOnly ? "" : "1")}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                openSourceOnly
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
              }`}
            >
              Verified open-source only
            </button>
            <button
              type="button"
              aria-pressed={selfHostableOnly}
              onClick={() => updateParam("selfhost", selfHostableOnly ? "" : "1")}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                selfHostableOnly
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
              }`}
            >
              Self-hostable only
            </button>
            {tag && (
              <button
                type="button"
                onClick={() => updateParam("tag", "")}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--color-action)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--color-on-action)]"
              >
                <span>Tag: {tag}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Compare tray when items selected */}
      {selectedCompare.length > 0 && (
        <section
          aria-label="Comparison selection"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-action)] bg-[var(--color-surface)] p-3.5"
        >
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">Selected ({selectedCompare.length}/5):</span>
            {selectedCompare.map((id) => (
              <button
                key={id}
                type="button"
                aria-label={`Remove ${id} from compare selection`}
                onClick={() => toggleCompare(id)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--color-text)] hover:bg-[var(--color-surface)]"
              >
                <span>{id}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setSelectedCompare([])}>
              Clear
            </Button>
            <Button
              disabled={selectedCompare.length < 2}
              onClick={() =>
                navigate(`/compare?ids=${encodeURIComponent(selectedCompare.join(","))}`)
              }
            >
              Compare ({selectedCompare.length})
            </Button>
          </div>
        </section>
      )}

      {/* States */}
      {loading && (
        <p className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-muted)]">
          Loading catalog records...
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--color-danger)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-danger)]"
        >
          Failed to search catalog: {error}
        </div>
      )}

      {!loading && !error && sortedResults.length === 0 && (
        <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
          <p className="font-medium text-[var(--color-text)]">
            No catalog records match the active filters.
          </p>
          <p>Broaden your search term or clear one of the active hard filters.</p>
          <Button variant="ghost" onClick={() => setParams(new URLSearchParams())}>
            Reset all filters
          </Button>
        </div>
      )}

      {/* Dense readable editorial rows */}
      {sortedResults.length > 0 && (
        <ul className="divide-y divide-[var(--color-border)] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          {sortedResults.map(({ record: r, fit }) => {
            const isPicked = selectedCompare.includes(r.id);
            return (
              <li
                key={r.id}
                className="p-4 transition-colors hover:bg-[var(--color-surface-subtle)]"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <ResourceIcon
                        name={r.name}
                        iconUrl={r._icon_url}
                        iconMode={r._icon_mode}
                        size="sm"
                      />
                      <Link
                        to={`/resources/${encodeURIComponent(r.id)}`}
                        className="text-base font-semibold text-[var(--color-action)] hover:underline"
                      >
                        {r.name}
                      </Link>
                      <span className="font-mono text-xs text-[var(--color-text-muted)]">
                        {r.id}
                      </span>
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-xs">
                        {formatKindLabel(r.kind)}
                      </span>
                      <span className="font-mono text-xs font-medium text-[var(--color-text)]">
                        v{getRecordVersion(r)}
                      </span>
                      <StatusBadge status={r.verification?.status} />
                    </div>

                    <p className="max-w-[80ch] text-sm text-[var(--color-text)]">{r.summary}</p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
                      <span>
                        Category:{" "}
                        <button
                          type="button"
                          onClick={() => updateParam("category", r.primary_category ?? "")}
                          className="font-mono text-[var(--color-action)] hover:underline"
                        >
                          {r.primary_category}
                        </button>
                        {r.subcategory ? ` / ${r.subcategory}` : ""}
                      </span>
                      <span>
                        License:{" "}
                        <span className="font-mono text-[var(--color-text)]">
                          {r.license?.spdx ?? "unknown"}
                        </span>
                      </span>
                      <span>Pricing: {formatPricingModel(r.pricing?.model)}</span>
                      <span>
                        Checked:{" "}
                        <span className="font-mono">
                          {r.verification?.last_verified_at ?? r.lifecycle.checked_at}
                        </span>
                      </span>
                    </div>

                    {(r.tags ?? []).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {(r.tags ?? []).slice(0, 6).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => updateParam("tag", t)}
                            className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-text-muted)] hover:border-[var(--color-action)] hover:text-[var(--color-action)]"
                          >
                            #{t}
                          </button>
                        ))}
                      </div>
                    )}

                    {fit.matched.length > 0 && (
                      <p className="text-xs text-[var(--color-text-muted)]">
                        Matched: {fit.matched.slice(0, 4).join("; ")}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {r.links.documentation && (
                      <a
                        href={r.links.documentation}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                      >
                        Docs
                      </a>
                    )}
                    {r.links.repository && (
                      <a
                        href={r.links.repository}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                      >
                        Repo
                      </a>
                    )}
                    <Button
                      variant={isPicked ? "default" : "ghost"}
                      onClick={() => toggleCompare(r.id)}
                      aria-pressed={isPicked}
                      disabled={!isPicked && selectedCompare.length >= 5}
                    >
                      {isPicked ? "In compare" : "Add to compare"}
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
