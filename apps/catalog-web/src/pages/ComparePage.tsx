import type { CatalogRecord } from "@toolchain/catalog-schema";
import { Button } from "@toolchain/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { formatKindLabel, getRecordVersion, repo } from "../data";

export function ComparePage() {
  const [params, setParams] = useSearchParams();
  const ids = useMemo(
    () => (params.get("ids") ?? "").split(",").filter(Boolean).slice(0, 4),
    [params],
  );
  const [all, setAll] = useState<CatalogRecord[]>([]);
  const [pickerId, setPickerId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    repo
      .list()
      .then(setAll)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const selected = useMemo(() => {
    const byId = new Map(all.map((r) => [r.id, r]));
    return ids.map((id) => byId.get(id)).filter((r): r is CatalogRecord => Boolean(r));
  }, [all, ids]);

  const setIds = (nextIds: string[]) => {
    const next = new URLSearchParams(params);
    if (nextIds.length > 0) next.set("ids", nextIds.join(","));
    else next.delete("ids");
    setParams(next);
  };

  const addSelected = () => {
    if (!pickerId || ids.includes(pickerId) || ids.length >= 4) return;
    setIds([...ids, pickerId]);
    setPickerId("");
  };

  const rows: { label: string; render: (r: CatalogRecord) => string }[] = [
    { label: "Canonical ID", render: (r) => r.id },
    { label: "Kind", render: (r) => formatKindLabel(r.kind) },
    {
      label: "Category",
      render: (r) =>
        `${r.primary_category ?? "unknown"}${r.subcategory ? ` / ${r.subcategory}` : ""}`,
    },
    { label: "Latest release", render: (r) => getRecordVersion(r) },
    {
      label: "License (SPDX)",
      render: (r) => `${r.license?.spdx ?? "unknown"} (${r.license?.status ?? "unknown"})`,
    },
    {
      label: "Pricing model",
      render: (r) => `${r.pricing?.model ?? "unknown"}`,
    },
    {
      label: "Status",
      render: (r) =>
        `${r.software_status?.state ?? r.lifecycle.status} · ${r.verification?.status ?? "unknown"}`,
    },
    {
      label: "Last verified",
      render: (r) => r.verification?.last_verified_at ?? r.lifecycle.checked_at,
    },
    {
      label: "Use when",
      render: (r) => r.fit?.use_when?.[0]?.statement ?? "Not specified",
    },
    {
      label: "Avoid when",
      render: (r) => r.fit?.avoid_when?.[0]?.statement ?? "Not specified",
    },
    {
      label: "Explicit unknowns",
      render: (r) => (r.unknowns ?? []).join(" | ") || "None recorded",
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Compare resources</h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Select 2 to 4 records to inspect concrete dimensions side by side. No winner is crowned.
        </p>
      </div>

      {/* Interactive Picker */}
      <div className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="compare-picker" className="mb-1 block text-xs font-medium">
            Add resource ({ids.length}/4 selected)
          </label>
          <select
            id="compare-picker"
            value={pickerId}
            onChange={(e) => setPickerId(e.target.value)}
            disabled={ids.length >= 4}
            className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          >
            <option value="">Choose a record...</option>
            {all
              .filter((r) => !ids.includes(r.id))
              .map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.id})
                </option>
              ))}
          </select>
        </div>
        <Button onClick={addSelected} disabled={!pickerId || ids.length >= 4}>
          Add to table
        </Button>
        <Button variant="ghost" onClick={() => setIds([])} disabled={ids.length === 0}>
          Clear all
        </Button>
      </div>

      {/* Quick preset pairs */}
      {selected.length < 2 && !loading && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <span>Quick comparisons:</span>
          <button
            type="button"
            onClick={() => setIds(["tech:drizzle-orm", "tech:prisma"])}
            className="min-h-[44px] rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
          >
            Drizzle ORM vs Prisma ORM
          </button>
          <button
            type="button"
            onClick={() => setIds(["tech:postgresql", "tech:sqlite", "tech:qdrant"])}
            className="min-h-[44px] rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
          >
            PostgreSQL vs SQLite vs Qdrant
          </button>
          <button
            type="button"
            onClick={() => setIds(["tech:context-dev", "tech:firecrawl"])}
            className="min-h-[44px] rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
          >
            context.dev vs Firecrawl
          </button>
        </div>
      )}

      {loading && <p className="text-sm text-[var(--color-text-muted)]">Loading catalog...</p>}
      {error && (
        <p role="alert" className="text-sm text-[var(--color-danger)]">
          {error}
        </p>
      )}

      {!loading && selected.length >= 2 && (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-40 border-r border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-xs font-semibold text-[var(--color-text-muted)]"
                >
                  Dimension
                </th>
                {selected.map((r) => (
                  <th key={r.id} scope="col" className="px-4 py-3 font-semibold">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/resources/${encodeURIComponent(r.id)}`}
                        className="text-[var(--color-action)] hover:underline"
                      >
                        {r.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${r.name} from comparison`}
                        onClick={() => setIds(ids.filter((x) => x !== r.id))}
                        className="min-h-[44px] min-w-[44px] rounded px-2 text-xs text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-surface)]"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)] text-xs sm:text-sm">
              {rows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 align-top font-medium text-[var(--color-text-muted)]"
                  >
                    {row.label}
                  </th>
                  {selected.map((r) => (
                    <td key={r.id} className="px-4 py-3 align-top">
                      {row.render(r)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 align-top font-medium text-[var(--color-text-muted)]"
                >
                  Primary sources
                </th>
                {selected.map((r) => (
                  <td key={r.id} className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-2">
                      {r.evidence.slice(0, 3).map((ev) => (
                        <a
                          key={ev.id}
                          href={ev.source_url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs text-[var(--color-action)] underline"
                        >
                          {ev.id}
                        </a>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
