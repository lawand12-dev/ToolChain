import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ResourceIcon } from "../components/ResourceIcon";
import type { HydratedCollection } from "../data";
import { fetchCollectionsIndex, formatKindLabel } from "../data";

type FilterType = "all" | "reference_stack" | "use_case";

export function CollectionsPage() {
  const [collections, setCollections] = useState<HydratedCollection[]>([]);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCollectionsIndex()
      .then(setCollections)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (filterType === "all") return collections;
    return collections.filter((c) => c.collection_type === filterType);
  }, [collections, filterType]);

  return (
    <section className="space-y-6 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            Curated reference stacks &amp; workflow kits
          </h1>
          <p className="mt-1 max-w-[68ch] text-sm text-[var(--color-text-muted)]">
            Each collection stores only canonical resource IDs and roles in YAML, hydrated at build
            time from the reviewed Markdown profiles.
          </p>
        </div>

        <fieldset className="flex flex-wrap gap-2 border-0 p-0">
          <legend className="sr-only">Filter collection type</legend>
          {(
            [
              ["all", `All (${collections.length})`],
              ["reference_stack", "Reference stacks"],
              ["use_case", "Use-case kits"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={filterType === val}
              onClick={() => setFilterType(val)}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                filterType === val
                  ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                  : "border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
              }`}
            >
              {label}
            </button>
          ))}
        </fieldset>
      </div>

      {loading && (
        <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          Loading curated collections...
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-[var(--color-danger)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-danger)]"
        >
          Failed to load collections: {error}
        </p>
      )}

      {!loading && !error && filtered.length === 0 && (
        <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          No collections match this filter.
        </p>
      )}

      <div className="space-y-5">
        {filtered.map((col) => {
          const compareIds = col.resolved_members
            .slice(0, 4)
            .map((m) => m.id)
            .join(",");
          return (
            <article
              key={col.slug}
              id={col.slug}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-[var(--color-text)]">{col.title}</h2>
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--color-text-muted)]">
                      {formatKindLabel(col.collection_type)}
                    </span>
                  </div>
                  <p className="max-w-[74ch] text-sm text-[var(--color-text-muted)]">
                    {col.summary}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    to={`/compare?ids=${encodeURIComponent(compareIds)}`}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                  >
                    Compare top {Math.min(4, col.resolved_members.length)}
                  </Link>
                </div>
              </div>

              {(col.problem_statement || col.architecture_notes) && (
                <div className="mt-4 grid gap-4 border-b border-[var(--color-border)] pb-4 md:grid-cols-2">
                  {col.problem_statement && (
                    <div className="space-y-1">
                      <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                        PROBLEM THIS STACK SOLVES
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--color-text)]">
                        {col.problem_statement}
                      </p>
                    </div>
                  )}
                  {col.architecture_notes && (
                    <div className="space-y-1">
                      <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                        ARCHITECTURE &amp; INTEGRATION FLOW
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--color-text)]">
                        {col.architecture_notes}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {col.resolved_members.map((m) => (
                  <li
                    key={m.id}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <ResourceIcon
                          name={m.name ?? m.id}
                          iconUrl={m.icon_url}
                          iconMode={m.icon_mode}
                          size="sm"
                        />
                        <Link
                          to={`/resources/${encodeURIComponent(m.id)}`}
                          className="truncate text-sm font-semibold text-[var(--color-action)] hover:underline"
                        >
                          {m.name ?? m.id}
                        </Link>
                      </div>
                      {m.kind && (
                        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                          {formatKindLabel(m.kind)}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--color-text)]">{m.role}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-[var(--color-text-muted)]">
                      {m.id}
                    </p>
                  </li>
                ))}
              </ul>

              {((col.setup_order ?? []).length > 0 || (col.tradeoffs ?? []).length > 0) && (
                <div className="mt-4 grid gap-4 border-t border-[var(--color-border)] pt-4 md:grid-cols-2">
                  {(col.setup_order ?? []).length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                        RECOMMENDED WIRE-UP ORDER
                      </h3>
                      <ol className="list-decimal space-y-1 pl-4 text-xs text-[var(--color-text-muted)]">
                        {(col.setup_order ?? []).map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {(col.tradeoffs ?? []).length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                        KNOWN STACK TRADE-OFFS
                      </h3>
                      <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--color-text-muted)]">
                        {(col.tradeoffs ?? []).map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-4 font-mono text-xs text-[var(--color-text-muted)]">
                Slug: {col.slug} · {col.resolved_members.length} members · reviewed{" "}
                {col.last_reviewed_at}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
