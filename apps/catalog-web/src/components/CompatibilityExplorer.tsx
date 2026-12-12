import type { CatalogRecord, Compatibility } from "@toolchain-run/catalog-schema/types";
import { ArrowRight, GitBranch, Route } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import type { RelationshipsGraph } from "../data";

type HopStep = {
  depth: number;
  direction: "outgoing" | "incoming";
  from_id: string;
  to_id: string;
  relation: string;
  version_scope: string;
  conditions: string | null;
};

type CompatibilityExplorerProps = {
  rootId: string;
  allRecords: CatalogRecord[];
  graph: RelationshipsGraph | null;
};

const RELATION_FILTERS = [
  "all",
  "works_with",
  "integrates_with",
  "requires",
  "alternative_to",
  "supersedes",
  "incompatible_with",
] as const;

function getNeighbors(
  graph: RelationshipsGraph,
  nodeId: string,
  relationFilter: string,
): { nextId: string; step: Omit<HopStep, "depth"> }[] {
  const entry = graph[nodeId];
  if (!entry) return [];
  const out: { nextId: string; step: Omit<HopStep, "depth"> }[] = [];
  for (const e of entry.outgoing) {
    if (relationFilter !== "all" && e.relation !== relationFilter) continue;
    out.push({
      nextId: e.target_id,
      step: {
        direction: "outgoing",
        from_id: nodeId,
        to_id: e.target_id,
        relation: e.relation,
        version_scope: e.target_version_range ?? e.version_constraint ?? "any",
        conditions: e.conditions ?? null,
      },
    });
  }
  for (const e of entry.incoming) {
    if (relationFilter !== "all" && e.relation !== relationFilter) continue;
    const srcId = e.source_id ?? "";
    if (!srcId) continue;
    out.push({
      nextId: srcId,
      step: {
        direction: "incoming",
        from_id: srcId,
        to_id: nodeId,
        relation: e.relation,
        version_scope: e.source_version_range ?? e.version_constraint ?? "any",
        conditions: e.conditions ?? null,
      },
    });
  }
  return out;
}

function bfsHops(
  graph: RelationshipsGraph,
  rootId: string,
  maxDepth: number,
  relationFilter: string,
): HopStep[] {
  const visited = new Set<string>([rootId]);
  const queue: { id: string; depth: number }[] = [{ id: rootId, depth: 0 }];
  const hops: HopStep[] = [];
  const seenEdge = new Set<string>();

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.depth >= maxDepth) continue;
    for (const { nextId, step } of getNeighbors(graph, cur.id, relationFilter)) {
      const key = `${step.from_id}|${step.relation}|${step.to_id}`;
      if (!seenEdge.has(key)) {
        seenEdge.add(key);
        hops.push({ ...step, depth: cur.depth + 1 });
      }
      if (!visited.has(nextId)) {
        visited.add(nextId);
        queue.push({ id: nextId, depth: cur.depth + 1 });
      }
    }
  }
  return hops;
}

function shortestPath(
  graph: RelationshipsGraph,
  fromId: string,
  toId: string,
  maxDepth = 4,
): HopStep[] | null {
  if (fromId === toId) return [];
  const visited = new Set<string>([fromId]);
  const queue: { id: string; path: HopStep[] }[] = [{ id: fromId, path: [] }];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.path.length >= maxDepth) continue;
    for (const { nextId, step } of getNeighbors(graph, cur.id, "all")) {
      const nextPath = [...cur.path, { ...step, depth: cur.path.length + 1 }];
      if (nextId === toId) return nextPath;
      if (!visited.has(nextId)) {
        visited.add(nextId);
        queue.push({ id: nextId, path: nextPath });
      }
    }
  }
  return null;
}

/** Multi-hop compatibility graph explorer and shortest dependency-path finder. */
export function CompatibilityExplorer({ rootId, allRecords, graph }: CompatibilityExplorerProps) {
  const [depth, setDepth] = useState<1 | 2 | 3>(2);
  const [relation, setRelation] = useState<string>("all");
  const [targetId, setTargetId] = useState<string>("");

  const byId = useMemo(() => new Map(allRecords.map((r) => [r.id, r])), [allRecords]);

  const sortedTargets = useMemo(
    () =>
      allRecords
        .filter((r) => r.id !== rootId)
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name)),
    [allRecords, rootId],
  );

  const hops = useMemo(() => {
    if (!graph) return [];
    return bfsHops(graph, rootId, depth, relation);
  }, [graph, rootId, depth, relation]);

  const pathResult = useMemo(() => {
    if (!graph || !targetId) return undefined;
    return shortestPath(graph, rootId, targetId, 4);
  }, [graph, rootId, targetId]);

  if (!graph) return null;

  const hopsByDepth = [1, 2, 3]
    .filter((d) => d <= depth)
    .map((d) => ({ depth: d, items: hops.filter((h) => h.depth === d) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]">
            <GitBranch aria-hidden="true" className="h-4 w-4 text-[var(--color-text-muted)]" />
            <span>Multi-hop graph &amp; dependency path explorer</span>
          </h3>
          <p className="text-xs text-[var(--color-text-muted)]">
            Traverse transitive compatibility edges across verified catalog records or find the
            shortest verified path to another technology.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-1.5">
            <label htmlFor="graph-depth" className="text-xs text-[var(--color-text-muted)]">
              Depth
            </label>
            <select
              id="graph-depth"
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value) as 1 | 2 | 3)}
              className="min-h-[44px] rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-2.5 text-xs text-[var(--color-text)]"
            >
              <option value={1}>1 hop</option>
              <option value={2}>2 hops</option>
              <option value={3}>3 hops</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="graph-relation" className="text-xs text-[var(--color-text-muted)]">
              Relation
            </label>
            <select
              id="graph-relation"
              value={relation}
              onChange={(e) => setRelation(e.target.value as Compatibility["relation"] | "all")}
              className="min-h-[44px] rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-2.5 text-xs text-[var(--color-text)]"
            >
              {RELATION_FILTERS.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Shortest path finder */}
      <div className="space-y-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="graph-path-target"
            className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--color-text)]"
          >
            <Route aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
            <span>Find path to</span>
          </label>
          <select
            id="graph-path-target"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            className="min-h-[44px] flex-1 rounded-md border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3 text-xs text-[var(--color-text)]"
          >
            <option value="">Select another catalog resource...</option>
            {sortedTargets.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.id})
              </option>
            ))}
          </select>
        </div>

        {targetId && pathResult === null && (
          <p className="text-xs text-[var(--color-text-muted)]">
            No verified compatibility path found within 4 hops between{" "}
            <code className="font-mono">{rootId}</code> and{" "}
            <code className="font-mono">{targetId}</code>.
          </p>
        )}

        {targetId && pathResult && pathResult.length > 0 && (
          <ol className="flex flex-wrap items-center gap-2 text-xs">
            {pathResult.map((step, idx) => (
              <li
                key={`${step.from_id}-${step.to_id}-${idx}`}
                className="flex flex-wrap items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5"
              >
                <Link
                  to={`/resources/${encodeURIComponent(step.from_id)}`}
                  className="font-medium text-[var(--color-action)] hover:underline"
                >
                  {byId.get(step.from_id)?.name ?? step.from_id}
                </Link>
                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  [{step.relation}]
                </span>
                <ArrowRight aria-hidden="true" className="h-3 w-3 text-[var(--color-text-muted)]" />
                <Link
                  to={`/resources/${encodeURIComponent(step.to_id)}`}
                  className="font-medium text-[var(--color-action)] hover:underline"
                >
                  {byId.get(step.to_id)?.name ?? step.to_id}
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Transitive hop groups */}
      {hopsByDepth.length === 0 ? (
        <p className="text-xs text-[var(--color-text-muted)]">
          No edges match the selected relation filter at depth {depth}.
        </p>
      ) : (
        <div className="space-y-3">
          {hopsByDepth.map((group) => (
            <div key={group.depth} className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold text-[var(--color-text-muted)]">
                HOP {group.depth} ({group.items.length} edge{group.items.length === 1 ? "" : "s"})
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {group.items.slice(0, 12).map((h, i) => (
                  <div
                    key={`${h.from_id}-${h.relation}-${h.to_id}-${i}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs"
                  >
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <Link
                        to={`/resources/${encodeURIComponent(h.from_id)}`}
                        className="font-medium text-[var(--color-text)] hover:underline"
                      >
                        {byId.get(h.from_id)?.name ?? h.from_id}
                      </Link>
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)]">
                        {h.relation}
                      </span>
                      <Link
                        to={`/resources/${encodeURIComponent(h.to_id)}`}
                        className="font-medium text-[var(--color-action)] hover:underline"
                      >
                        {byId.get(h.to_id)?.name ?? h.to_id}
                      </Link>
                    </div>
                    {h.version_scope !== "any" && (
                      <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
                        {h.version_scope}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              {group.items.length > 12 && (
                <p className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  Showing 12 of {group.items.length} hop-{group.depth} edges. Filter by relation to
                  narrow results.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
