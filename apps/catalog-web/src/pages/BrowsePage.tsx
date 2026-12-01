import type { ScoredRecord } from "@toolchain/catalog-core";
import { CANONICAL_KINDS_V2 } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import type { CategoriesIndexPayload } from "../data";
import { fetchCategoriesIndex, formatKindLabel, getRecordVersion, repo } from "../data";

export function BrowsePage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = params.get("query") ?? "";
  const category = params.get("category") ?? "";
  const kind = params.get("kind") ?? "";

  const [taxonomy, setTaxonomy] = useState<CategoriesIndexPayload | null>(null);
  const [results, setResults] = useState<ScoredRecord[]>([]);
  const [selectedCompare, setSelectedCompare] = useState<string[]>([]);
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
        kind: kind ? [kind as never] : undefined,
        limit: 100,
      })
      .then(setResults)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, [query, category, kind]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Browse catalog</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Deterministic hard filters first, explainable match reasons, no unexplained score.
          </p>
        </div>
        <p className="font-mono text-xs text-[var(--color-text-muted)]">
          {loading ? "Loading..." : `${results.length} matching records`}
        </p>
      </div>

      {/* Filters bar */}
      <div className="grid gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <label htmlFor="browse-query" className="mb-1 block text-xs font-medium">
            Search
          </label>
          <input
            id="browse-query"
            type="search"
            value={query}
            onChange={(e) => updateParam("query", e.target.value)}
            placeholder="Name, task, capability, or tag..."
            className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
          />
        </div>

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

        <div className="flex items-end">
          <Button
            variant="ghost"
            onClick={() => setParams(new URLSearchParams())}
            disabled={!query && !category && !kind}
          >
            Clear filters
          </Button>
        </div>
      </div>

      {/* Compare tray when items selected */}
      {selectedCompare.length > 0 && (
        <section
          aria-label="Comparison selection"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-action)] bg-[var(--color-surface)] p-3"
        >
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">Selected ({selectedCompare.length}/4):</span>
            {selectedCompare.map((id) => (
              <span
                key={id}
                className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-xs"
              >
                {id}
              </span>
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
              Compare selected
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

      {!loading && !error && results.length === 0 && (
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
          No records match the active filters. Clear one filter or search a broader term.
        </div>
      )}

      {/* Dense readable editorial rows */}
      <ul className="divide-y divide-[var(--color-border)] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        {results.map(({ record: r, fit }) => {
          const isPicked = selectedCompare.includes(r.id);
          return (
            <li key={r.id} className="p-4 transition-colors hover:bg-[var(--color-surface-subtle)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <Link
                      to={`/resources/${encodeURIComponent(r.id)}`}
                      className="text-base font-semibold text-[var(--color-action)] hover:underline"
                    >
                      {r.name}
                    </Link>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">{r.id}</span>
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-xs">
                      {formatKindLabel(r.kind)}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-text-muted)]">
                      {getRecordVersion(r)}
                    </span>
                  </div>

                  <p className="max-w-[78ch] text-sm text-[var(--color-text)]">{r.summary}</p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
                    <span>
                      Category: <span className="font-mono">{r.primary_category}</span>
                      {r.subcategory ? ` / ${r.subcategory}` : ""}
                    </span>
                    <span>
                      License: <span className="font-mono">{r.license?.spdx ?? "unknown"}</span>
                    </span>
                    <span>Price: {r.pricing?.model ?? "unknown"}</span>
                    <span>
                      Checked:{" "}
                      <span className="font-mono">
                        {r.verification?.last_verified_at ?? r.lifecycle.checked_at}
                      </span>
                    </span>
                  </div>

                  {fit.matched.length > 0 && (
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Matched: {fit.matched.join("; ")}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    variant={isPicked ? "default" : "ghost"}
                    onClick={() => toggleCompare(r.id)}
                    aria-pressed={isPicked}
                  >
                    {isPicked ? "In compare" : "Add to compare"}
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
