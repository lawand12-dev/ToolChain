import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import type { CategorySummary, HydratedCollection } from "../data";
import {
  fetchCategoriesIndex,
  fetchCollectionsIndex,
  formatKindLabel,
  getRecordVersion,
  repo,
} from "../data";

type JumpItem = {
  id: string;
  label: string;
  meta: string;
  group: "Resources" | "Categories" | "Collections" | "Pages";
  to: string;
};

const STATIC_PAGES: JumpItem[] = [
  {
    id: "page-browse",
    label: "Browse full catalog",
    meta: "/browse",
    group: "Pages",
    to: "/browse",
  },
  {
    id: "page-prepare",
    label: "Prepare engineering project blueprint",
    meta: "/prepare",
    group: "Pages",
    to: "/prepare",
  },
  {
    id: "page-compare",
    label: "Side-by-side comparison",
    meta: "/compare",
    group: "Pages",
    to: "/compare",
  },
  {
    id: "page-collections",
    label: "Curated reference stacks",
    meta: "/collections",
    group: "Pages",
    to: "/collections",
  },
  {
    id: "page-choices",
    label: "Local project choices & ADR export",
    meta: "/choices",
    group: "Pages",
    to: "/choices",
  },
  {
    id: "page-docs",
    label: "Docs, CLI & live MCP tester",
    meta: "/docs",
    group: "Pages",
    to: "/docs",
  },
];

export function QuickJumpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [records, setRecords] = useState<CatalogRecord[]>([]);
  const [categories, setCategories] = useState<CategorySummary[]>([]);
  const [collections, setCollections] = useState<HydratedCollection[]>([]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIdx(0);
    inputRef.current?.focus();
    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onWindowKeyDown);
    Promise.all([repo.list(), fetchCategoriesIndex(), fetchCollectionsIndex()])
      .then(([recs, tax, cols]) => {
        setRecords(recs);
        setCategories(tax.categories);
        setCollections(cols);
      })
      .catch(() => null);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [open, onClose]);

  const items = useMemo<JumpItem[]>(() => {
    const q = query.trim().toLowerCase();
    const resItems: JumpItem[] = records
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          (r.tags ?? []).some((t) => t.toLowerCase().includes(q)) ||
          (r.aliases ?? []).some((a) => a.toLowerCase().includes(q)),
      )
      .slice(0, q ? 10 : 6)
      .map((r) => ({
        id: r.id,
        label: r.name,
        meta: `${r.id} · ${formatKindLabel(r.kind)} · v${getRecordVersion(r)}`,
        group: "Resources",
        to: `/resources/${encodeURIComponent(r.id)}`,
      }));

    const catItems: JumpItem[] = categories
      .filter(
        (c) =>
          !q ||
          c.label.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q),
      )
      .slice(0, q ? 4 : 3)
      .map((c) => ({
        id: `cat:${c.slug}`,
        label: c.label,
        meta: `${c.count} records · ${c.subcategories.length} subcategories`,
        group: "Categories",
        to: `/browse?category=${encodeURIComponent(c.slug)}`,
      }));

    const colItems: JumpItem[] = collections
      .filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q),
      )
      .slice(0, q ? 4 : 2)
      .map((c) => ({
        id: `col:${c.slug}`,
        label: c.title,
        meta: `${c.resolved_members.length} members · ${formatKindLabel(c.collection_type)}`,
        group: "Collections",
        to: `/collections#${c.slug}`,
      }));

    const pageItems = STATIC_PAGES.filter(
      (p) => !q || p.label.toLowerCase().includes(q) || p.meta.toLowerCase().includes(q),
    );

    return [...resItems, ...catItems, ...colItems, ...pageItems];
  }, [query, records, categories, collections]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const choose = (item: JumpItem) => {
    onClose();
    navigate(item.to);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick jump catalog search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--color-border-control)] bg-[var(--color-surface)] shadow-xl">
        <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3">
          <label htmlFor="quick-jump-input" className="sr-only">
            Jump to a resource, category, collection, or page
          </label>
          <input
            ref={inputRef}
            id="quick-jump-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                onClose();
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => (items.length ? (i + 1) % items.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
              } else if (e.key === "Enter" && items[activeIdx]) {
                e.preventDefault();
                choose(items[activeIdx]!);
              }
            }}
            placeholder="Jump to tool, category, stack, or page (e.g. duckdb, mcp, auth)..."
            className="min-h-[44px] flex-1 bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="min-h-[44px] rounded-lg border border-[var(--color-border)] px-2.5 font-mono text-xs text-[var(--color-text-muted)] hover:bg-[var(--color-surface-subtle)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--color-text-muted)]">
              No matches for &ldquo;{query}&rdquo;. Try a broader keyword or open{" "}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/browse?query=${encodeURIComponent(query)}`);
                }}
                className="text-[var(--color-action)] underline"
              >
                full directory search
              </button>
              .
            </p>
          ) : (
            <ul aria-label="Jump results" className="space-y-1">
              {items.map((item, idx) => {
                const selected = idx === activeIdx;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={selected ? "true" : undefined}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => choose(item)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? "bg-[var(--color-surface-subtle)] text-[var(--color-action)]"
                          : "text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
                      }`}
                    >
                      <span className="min-w-0 truncate font-medium">{item.label}</span>
                      <span className="shrink-0 font-mono text-xs text-[var(--color-text-muted)]">
                        {item.meta}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-2 font-mono text-[11px] text-[var(--color-text-muted)]">
          <span>Arrows to move · Enter to open · Esc to close</span>
          <span>Shortcut: / or Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
