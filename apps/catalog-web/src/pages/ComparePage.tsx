import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { Button } from "@toolchain-run/catalog-ui";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { StatusBadge } from "../components/StatusBadge";
import { formatKindLabel, formatPricingModel, getRecordVersion, repo } from "../data";

const PRESETS: { label: string; ids: string[] }[] = [
  { label: "Drizzle vs Prisma", ids: ["tech:drizzle-orm", "tech:prisma"] },
  {
    label: "PostgreSQL vs SQLite vs DuckDB",
    ids: ["tech:postgresql", "tech:sqlite", "tech:duckdb"],
  },
  { label: "FastAPI vs Hono", ids: ["tech:fastapi", "tech:hono"] },
  { label: "LangGraph vs PydanticAI", ids: ["tech:langgraph", "tech:pydantic-ai"] },
  { label: "context.dev vs Firecrawl", ids: ["tech:context-dev", "tech:firecrawl"] },
  { label: "Ollama vs vLLM", ids: ["tech:ollama", "tech:vllm"] },
];

export function ComparePage() {
  const [params, setParams] = useSearchParams();
  const ids = useMemo(
    () => (params.get("ids") ?? "").split(",").filter(Boolean).slice(0, 5),
    [params],
  );
  const [all, setAll] = useState<CatalogRecord[]>([]);
  const [pickerId, setPickerId] = useState("");
  const [diffOnly, setDiffOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    repo
      .list()
      .then(setAll)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setLoading(false));
  }, []);

  const byId = useMemo(() => new Map(all.map((r) => [r.id, r])), [all]);

  const selected = useMemo(
    () => ids.map((id) => byId.get(id)).filter((r): r is CatalogRecord => Boolean(r)),
    [byId, ids],
  );

  const availablePresets = useMemo(
    () => PRESETS.filter((p) => p.ids.every((id) => byId.has(id))),
    [byId],
  );

  const setIds = (nextIds: string[]) => {
    const next = new URLSearchParams(params);
    if (nextIds.length > 0) next.set("ids", nextIds.join(","));
    else next.delete("ids");
    setParams(next);
  };

  const addSelected = () => {
    if (!pickerId || ids.includes(pickerId) || ids.length >= 5) return;
    setIds([...ids, pickerId]);
    setPickerId("");
  };

  const rows: { label: string; mono?: boolean; render: (r: CatalogRecord) => string }[] = [
    { label: "Canonical ID", mono: true, render: (r) => r.id },
    { label: "Kind", mono: true, render: (r) => formatKindLabel(r.kind) },
    {
      label: "Category",
      mono: true,
      render: (r) =>
        `${r.primary_category ?? "unknown"}${r.subcategory ? ` / ${r.subcategory}` : ""}`,
    },
    { label: "Latest stable", mono: true, render: (r) => getRecordVersion(r) },
    {
      label: "License (SPDX)",
      mono: true,
      render: (r) => `${r.license?.spdx ?? "unknown"} (${r.license?.status ?? "unknown"})`,
    },
    {
      label: "Pricing model",
      render: (r) => formatPricingModel(r.pricing?.model),
    },
    {
      label: "Pricing notes",
      render: (r) => r.pricing?.summary ?? "Price not verified",
    },
    {
      label: "Platforms",
      mono: true,
      render: (r) => (r.profile?.platforms ?? []).join(", ") || "Not specified",
    },
    {
      label: "Languages",
      mono: true,
      render: (r) => (r.profile?.languages ?? []).join(", ") || "Not specified",
    },
    {
      label: "Execution model",
      mono: true,
      render: (r) => r.security?.execution_model ?? "unknown",
    },
    {
      label: "Last verified",
      mono: true,
      render: (r) => r.verification?.last_verified_at ?? r.lifecycle.checked_at,
    },
    {
      label: "When to use",
      render: (r) => (r.fit?.use_when ?? []).map((u) => u.statement).join(" • ") || "Not specified",
    },
    {
      label: "When to avoid",
      render: (r) =>
        (r.fit?.avoid_when ?? []).map((a) => a.statement).join(" • ") || "Not specified",
    },
    {
      label: "Trade-offs",
      render: (r) =>
        (r.fit?.tradeoffs ?? []).map((t) => t.statement).join(" • ") || "None recorded",
    },
    {
      label: "Explicit unknowns",
      render: (r) => (r.unknowns ?? []).join(" • ") || "None recorded",
    },
  ];

  const visibleRows = useMemo(() => {
    if (!diffOnly || selected.length < 2) return rows;
    return rows.filter((row) => new Set(selected.map((r) => row.render(r))).size > 1);
  }, [diffOnly, selected]);

  return (
    <section className="space-y-5 pb-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Compare resources</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Inspect 2 to 5 records side by side across sourced dimensions. No winner is declared.
          </p>
        </div>
        {selected.length >= 2 && (
          <button
            type="button"
            aria-pressed={diffOnly}
            onClick={() => setDiffOnly((d) => !d)}
            className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              diffOnly
                ? "bg-[var(--color-action)] text-[var(--color-on-action)]"
                : "border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            }`}
          >
            {diffOnly ? "Showing differences only" : "Highlight differences only"}
          </button>
        )}
      </div>

      {/* Interactive Picker */}
      <div className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="compare-picker" className="mb-1 block text-xs font-medium">
            Add resource ({ids.length}/5 selected)
          </label>
          <select
            id="compare-picker"
            value={pickerId}
            onChange={(e) => setPickerId(e.target.value)}
            disabled={ids.length >= 5}
            className="min-h-[44px] w-full rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)]"
          >
            <option value="">Choose a record...</option>
            {all
              .filter((r) => !ids.includes(r.id))
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.id})
                </option>
              ))}
          </select>
        </div>
        <Button onClick={addSelected} disabled={!pickerId || ids.length >= 5}>
          Add to table
        </Button>
        <Button variant="ghost" onClick={() => setIds([])} disabled={ids.length === 0}>
          Clear all
        </Button>
      </div>

      {/* Quick preset pairs */}
      {availablePresets.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="font-medium">Presets:</span>
          {availablePresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setIds(preset.ids)}
              className="min-h-[44px] rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-1.5 text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="text-sm text-[var(--color-text-muted)]">Loading catalog...</p>}
      {error && (
        <p role="alert" className="text-sm text-[var(--color-danger)]">
          {error}
        </p>
      )}

      {!loading && selected.length === 1 && (
        <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-text-muted)]">
          Selected <strong>{selected[0]!.name}</strong>. Pick at least one more resource above to
          start the side-by-side comparison.
        </p>
      )}

      {!loading && selected.length >= 2 && (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-44 border-r border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-xs font-semibold text-[var(--color-text-muted)]"
                >
                  Dimension
                </th>
                {selected.map((r) => (
                  <th key={r.id} scope="col" className="px-4 py-3 font-semibold">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <Link
                          to={`/resources/${encodeURIComponent(r.id)}`}
                          className="text-[var(--color-action)] hover:underline"
                        >
                          {r.name}
                        </Link>
                        <div>
                          <StatusBadge status={r.verification?.status} />
                        </div>
                      </div>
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
              {visibleRows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 align-top font-medium text-[var(--color-text-muted)]"
                  >
                    {row.label}
                  </th>
                  {selected.map((r) => (
                    <td
                      key={r.id}
                      className={`px-4 py-3 align-top ${row.mono ? "font-mono text-xs" : ""}`}
                    >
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
                  Official links
                </th>
                {selected.map((r) => (
                  <td key={r.id} className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-3 text-xs">
                      {r.links.documentation && (
                        <a
                          href={r.links.documentation}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--color-action)] underline"
                        >
                          Docs
                        </a>
                      )}
                      {r.links.repository && (
                        <a
                          href={r.links.repository}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[var(--color-action)] underline"
                        >
                          Repo
                        </a>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 align-top font-medium text-[var(--color-text-muted)]"
                >
                  Primary evidence
                </th>
                {selected.map((r) => (
                  <td key={r.id} className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-2">
                      {r.evidence.map((ev) => (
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
