/**
 * Multi-hop compatibility graph traversal, shortest dependency path lookup,
 * architecture conflict detection, and dependency-aware change impact analysis.
 */

import { satisfiesVersionRange } from "@toolchain-run/catalog-schema/semver";
import type {
  CatalogRecord,
  CollectionManifest,
  Compatibility,
  PlaybookRecord,
} from "@toolchain-run/catalog-schema/types";
import { matchesEcosystem } from "./ecosystems.js";
import { recordEdges } from "./edges.js";
import type { RepoPolicy } from "./policy.js";

export type GraphHop = {
  depth: number;
  direction: "outgoing" | "incoming";
  from_id: string;
  to_id: string;
  relation: Compatibility["relation"];
  status: Compatibility["status"];
  source_version_range: string | null;
  target_version_range: string | null;
  conditions: string | null;
  evidence_ids: string[];
};

export type GraphTraversalResult = {
  root_id: string;
  max_depth: number;
  visited_ids: string[];
  hops: GraphHop[];
};

export type StackConflict = {
  severity: "error" | "warning";
  kind:
    | "explicit_incompatibility"
    | "version_range_mismatch"
    | "missing_required_dependency"
    | "duplicate_subcategory_capability"
    | "deprecated_or_unavailable_resource"
    | "copyleft_license_review"
    | "runtime_target_incompatibility"
    | "ecosystem_mismatch"
    | "policy_violation";
  resource_ids: string[];
  detail: string;
  evidence_ids: string[];
};

export type ChangeEventKind =
  | "version_upgrade"
  | "security_advisory"
  | "deprecation"
  | "ownership_change"
  | "license_change"
  | "mcp_permission_change";

export type ChangeEvent = {
  resource_id: string;
  event_kind: ChangeEventKind;
  from_version?: string | null;
  to_version?: string | null;
  advisory_id?: string | null;
  summary: string;
};

export type LocalChoiceRef = {
  id: string;
  resource_id: string;
  project: string;
};

export type ChangeImpactReport = {
  event: ChangeEvent;
  source_resource_found: boolean;
  affected_resources: {
    id: string;
    name: string;
    hop_depth: number;
    relation: string;
    direction: "outgoing" | "incoming";
    version_range: string | null;
    invalidation_risk: "high" | "medium" | "low";
    reason: string;
  }[];
  affected_edges: GraphHop[];
  affected_collections: { slug: string; title: string; role: string }[];
  affected_playbooks: { slug: string; title: string; domain: string }[];
  affected_choices: LocalChoiceRef[];
  recommended_actions: string[];
};

const COPYLEFT_PREFIXES = ["GPL", "AGPL", "SSPL", "BSL", "EUPL"];

type AdjacencyGraph = {
  outgoing: Map<string, GraphHop[]>;
  incoming: Map<string, GraphHop[]>;
};

const adjacencyCache = new WeakMap<
  CatalogRecord[],
  {
    graph: AdjacencyGraph;
    len: number;
    first: CatalogRecord | undefined;
    last: CatalogRecord | undefined;
  }
>();

function buildAdjacency(records: CatalogRecord[]): AdjacencyGraph {
  const cached = adjacencyCache.get(records);
  if (
    cached &&
    cached.len === records.length &&
    cached.first === records[0] &&
    cached.last === records[records.length - 1]
  ) {
    return cached.graph;
  }
  const outgoing = new Map<string, GraphHop[]>();
  const incoming = new Map<string, GraphHop[]>();
  for (const rec of records) {
    for (const edge of recordEdges(rec)) {
      const outHop: GraphHop = {
        depth: 0,
        direction: "outgoing",
        from_id: rec.id,
        to_id: edge.target_id,
        relation: edge.relation,
        status: edge.status,
        source_version_range: edge.source_version_range ?? edge.version_constraint ?? null,
        target_version_range: edge.target_version_range ?? null,
        conditions: edge.conditions ?? null,
        evidence_ids: edge.evidence_ids ?? [],
      };
      const outList = outgoing.get(rec.id);
      if (outList) outList.push(outHop);
      else outgoing.set(rec.id, [outHop]);

      const inHop: GraphHop = { ...outHop, direction: "incoming" };
      const inList = incoming.get(edge.target_id);
      if (inList) inList.push(inHop);
      else incoming.set(edge.target_id, [inHop]);
    }
  }
  const graph: AdjacencyGraph = { outgoing, incoming };
  adjacencyCache.set(records, {
    graph,
    len: records.length,
    first: records[0],
    last: records[records.length - 1],
  });
  return graph;
}

/** Traverse the typed compatibility graph from startId up to maxDepth hops. */
export function traverseCompatibilityGraph(
  records: CatalogRecord[],
  startId: string,
  opts: {
    maxDepth?: number;
    direction?: "outgoing" | "incoming" | "both";
    relations?: string[];
  } = {},
): GraphTraversalResult {
  const maxDepth = Math.min(Math.max(opts.maxDepth ?? 2, 1), 4);
  const direction = opts.direction ?? "both";
  const allowed = opts.relations?.length ? new Set(opts.relations) : null;
  const { outgoing, incoming } = buildAdjacency(records);

  const visited = new Set<string>([startId]);
  const queue: { id: string; depth: number }[] = [{ id: startId, depth: 0 }];
  const hops: GraphHop[] = [];
  const seenEdgeKeys = new Set<string>();

  let head = 0;
  while (head < queue.length) {
    const current = queue[head++]!;
    if (current.depth >= maxDepth) continue;
    const nextDepth = current.depth + 1;
    const candidates: GraphHop[] = [
      ...(direction === "outgoing" || direction === "both" ? (outgoing.get(current.id) ?? []) : []),
      ...(direction === "incoming" || direction === "both" ? (incoming.get(current.id) ?? []) : []),
    ];

    for (const edge of candidates) {
      if (allowed && !allowed.has(edge.relation)) continue;
      const edgeKey = `${edge.from_id}|${edge.relation}|${edge.to_id}|${edge.direction}`;
      if (seenEdgeKeys.has(edgeKey)) continue;
      seenEdgeKeys.add(edgeKey);
      hops.push({ ...edge, depth: nextDepth });
      const neighbor = edge.direction === "outgoing" ? edge.to_id : edge.from_id;
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push({ id: neighbor, depth: nextDepth });
      }
    }
  }

  return { root_id: startId, max_depth: maxDepth, visited_ids: [...visited], hops };
}

/** Find the shortest typed path between two resources across compatibility edges. */
export function findDependencyPath(
  records: CatalogRecord[],
  fromId: string,
  toId: string,
  maxDepth = 4,
): GraphHop[] | null {
  if (fromId === toId) return [];
  const { outgoing, incoming } = buildAdjacency(records);
  const visited = new Set<string>([fromId]);
  const parent = new Map<string, { prev: string; edge: GraphHop }>();
  const queue: { id: string; depth: number }[] = [{ id: fromId, depth: 0 }];
  let head = 0;

  while (head < queue.length) {
    const current = queue[head++]!;
    if (current.depth >= maxDepth) continue;
    const nextDepth = current.depth + 1;
    const outEdges = outgoing.get(current.id) ?? [];
    const inEdges = incoming.get(current.id) ?? [];
    for (let group = 0; group < 2; group += 1) {
      const edges = group === 0 ? outEdges : inEdges;
      for (const edge of edges) {
        const nextId = edge.direction === "outgoing" ? edge.to_id : edge.from_id;
        if (nextId === toId) {
          const path: GraphHop[] = [{ ...edge, depth: nextDepth }];
          let cur = current.id;
          while (cur !== fromId) {
            const p = parent.get(cur);
            if (!p) break;
            path.push(p.edge);
            cur = p.prev;
          }
          path.reverse();
          return path;
        }
        if (!visited.has(nextId)) {
          visited.add(nextId);
          parent.set(nextId, { prev: current.id, edge: { ...edge, depth: nextDepth } });
          queue.push({ id: nextId, depth: nextDepth });
        }
      }
    }
  }
  return null;
}

const EDGE_RUNTIMES = new Set(["cloudflare-workers", "vercel-edge", "wasm", "browser"]);

/** Detect version, dependency, capability-overlap, lifecycle, ecosystem, runtime, policy, and license conflicts in a stack. */
export function detectStackConflicts(
  records: CatalogRecord[],
  stackIds: string[],
  installedVersions?: Record<string, string>,
  opts?: { ecosystem?: string; runtimeTarget?: string; policy?: RepoPolicy },
): StackConflict[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const selectedIds = new Set(stackIds);
  const selected = [...selectedIds]
    .map((id) => byId.get(id))
    .filter((r): r is CatalogRecord => Boolean(r));
  const conflicts: StackConflict[] = [];

  const versionFor = (id: string): string | null =>
    installedVersions?.[id] ?? byId.get(id)?.versions?.latest_stable ?? null;

  for (const rec of selected) {
    const state = rec.software_status?.state ?? rec.lifecycle.status;
    if (["deprecated", "archived", "discontinued", "unavailable"].includes(state)) {
      conflicts.push({
        severity: "error",
        kind: "deprecated_or_unavailable_resource",
        resource_ids: [rec.id],
        detail: `${rec.name} (${rec.id}) has software_status="${state}".`,
        evidence_ids: (rec.evidence ?? []).slice(0, 1).map((e) => e.id),
      });
    }

    const spdx = (rec.license?.spdx ?? "").toUpperCase();
    if (COPYLEFT_PREFIXES.some((p) => spdx.includes(p))) {
      conflicts.push({
        severity: "warning",
        kind: "copyleft_license_review",
        resource_ids: [rec.id],
        detail: `${rec.name} uses license "${rec.license?.spdx}"; verify distribution and copyleft obligations.`,
        evidence_ids: rec.license?.evidence_ids ?? [],
      });
    }

    const srcVer = versionFor(rec.id);
    for (const edge of recordEdges(rec)) {
      const srcRange = edge.source_version_range ?? edge.version_constraint ?? null;
      const tgtRange = edge.target_version_range ?? null;
      const tgtVer = versionFor(edge.target_id);

      if (edge.relation === "incompatible_with" && selectedIds.has(edge.target_id)) {
        const srcMatches = srcRange ? satisfiesVersionRange(srcVer, srcRange) : "satisfied";
        const tgtMatches = tgtRange ? satisfiesVersionRange(tgtVer, tgtRange) : "satisfied";
        if (srcMatches !== "violated" && tgtMatches !== "violated") {
          conflicts.push({
            severity: "error",
            kind: "explicit_incompatibility",
            resource_ids: [rec.id, edge.target_id],
            detail: `${rec.id} is marked incompatible_with ${edge.target_id}${edge.conditions ? `: ${edge.conditions}` : "."}`,
            evidence_ids: edge.evidence_ids ?? [],
          });
        }
      }
      if (edge.relation === "requires" && !selectedIds.has(edge.target_id)) {
        conflicts.push({
          severity: "warning",
          kind: "missing_required_dependency",
          resource_ids: [rec.id, edge.target_id],
          detail: `${rec.id} requires ${edge.target_id}, which is not listed in the stack.`,
          evidence_ids: edge.evidence_ids ?? [],
        });
      }
      if (
        selectedIds.has(edge.target_id) &&
        (edge.relation === "requires" ||
          edge.relation === "works_with" ||
          edge.relation === "integrates_with")
      ) {
        if (srcRange && satisfiesVersionRange(srcVer, srcRange) === "violated") {
          conflicts.push({
            severity: edge.relation === "requires" ? "error" : "warning",
            kind: "version_range_mismatch",
            resource_ids: [rec.id, edge.target_id],
            detail: `${rec.id} version "${srcVer}" violates compatibility range "${srcRange}" for ${edge.relation} ${edge.target_id}.`,
            evidence_ids: edge.evidence_ids ?? [],
          });
        }
        if (tgtRange && satisfiesVersionRange(tgtVer, tgtRange) === "violated") {
          conflicts.push({
            severity: edge.relation === "requires" ? "error" : "warning",
            kind: "version_range_mismatch",
            resource_ids: [rec.id, edge.target_id],
            detail: `${edge.target_id} version "${tgtVer}" violates compatibility range "${tgtRange}" required by ${rec.id}.`,
            evidence_ids: edge.evidence_ids ?? [],
          });
        }
      }
    }
  }

  const bySub = new Map<string, string[]>();
  for (const rec of selected) {
    if (!rec.subcategory || rec.kind === "mcp_server" || rec.kind === "agent_skill") continue;
    bySub.set(rec.subcategory, [...(bySub.get(rec.subcategory) ?? []), rec.id]);
  }
  for (const [sub, ids] of bySub.entries()) {
    if (ids.length > 1) {
      conflicts.push({
        severity: "warning",
        kind: "duplicate_subcategory_capability",
        resource_ids: ids.sort(),
        detail: `Multiple candidates selected in subcategory "${sub}" (${ids.join(", ")}); confirm whether dual adoption is intentional.`,
        evidence_ids: [],
      });
    }
  }

  const ecosystemLock = opts?.ecosystem ?? opts?.policy?.ecosystem;
  const runtimeLock = opts?.runtimeTarget ?? opts?.policy?.runtime_target;
  const blocklistSet = new Set(
    (opts?.policy?.blocklist ?? []).map((item) => item.trim().toLowerCase()),
  );
  const rejectedDecisionIds = new Set(
    (opts?.policy?.decisions ?? []).flatMap((d) =>
      (d.rejected_ids ?? []).map((id) => id.trim().toLowerCase()),
    ),
  );

  for (const rec of selected) {
    if (ecosystemLock && !matchesEcosystem(rec, ecosystemLock)) {
      conflicts.push({
        severity: "error",
        kind: "ecosystem_mismatch",
        resource_ids: [rec.id],
        detail: `${rec.name} (${rec.id}) does not serve declared ecosystem "${ecosystemLock}".`,
        evidence_ids: [],
      });
    }
    if (runtimeLock) {
      const target = runtimeLock.toLowerCase();
      const declared = (rec.runtime_targets ?? []).map((t) => t.toLowerCase());
      if (declared.length > 0 && !declared.includes(target)) {
        conflicts.push({
          severity: "error",
          kind: "runtime_target_incompatibility",
          resource_ids: [rec.id],
          detail: `${rec.name} (${rec.id}) supports [${declared.join(", ")}] and is incompatible with runtime_target "${runtimeLock}".`,
          evidence_ids: [],
        });
      } else if (EDGE_RUNTIMES.has(target) && rec.security?.requires_native_build === true) {
        conflicts.push({
          severity: "error",
          kind: "runtime_target_incompatibility",
          resource_ids: [rec.id],
          detail: `${rec.name} (${rec.id}) requires native builds and cannot run on edge/Wasm runtime "${runtimeLock}".`,
          evidence_ids: [],
        });
      }
    }
    if (blocklistSet.has(rec.id.toLowerCase()) || blocklistSet.has(rec.name.toLowerCase())) {
      conflicts.push({
        severity: "error",
        kind: "policy_violation",
        resource_ids: [rec.id],
        detail: `${rec.name} (${rec.id}) is blocked by .toolchain.json blocklist.`,
        evidence_ids: [],
      });
    }
    if (rejectedDecisionIds.has(rec.id.toLowerCase())) {
      conflicts.push({
        severity: "error",
        kind: "policy_violation",
        resource_ids: [rec.id],
        detail: `${rec.name} (${rec.id}) contradicts a locked decision in .toolchain.json decisions[].`,
        evidence_ids: [],
      });
    }
  }

  return conflicts;
}

function classifyInvalidationRisk(
  eventKind: ChangeEventKind,
  hop: GraphHop,
): "high" | "medium" | "low" {
  if (eventKind === "security_advisory" || eventKind === "deprecation") {
    return hop.depth === 1 ? "high" : "medium";
  }
  if (eventKind === "version_upgrade") {
    if (hop.relation === "requires" || hop.relation === "incompatible_with") return "high";
    if (hop.source_version_range || hop.target_version_range) return "medium";
  }
  if (eventKind === "mcp_permission_change") return "high";
  return hop.depth === 1 ? "medium" : "low";
}

/** Analyze downstream resources, edges, stack recipes, playbooks, and choices impacted by a change. */
export function analyzeChangeImpact(
  records: CatalogRecord[],
  collections: CollectionManifest[],
  playbooks: PlaybookRecord[],
  choices: LocalChoiceRef[],
  event: ChangeEvent,
): ChangeImpactReport {
  const byId = new Map(records.map((r) => [r.id, r]));
  const root = byId.get(event.resource_id);
  if (!root) {
    return {
      event,
      source_resource_found: false,
      affected_resources: [],
      affected_edges: [],
      affected_collections: [],
      affected_playbooks: [],
      affected_choices: [],
      recommended_actions: [`Verify canonical resource ID "${event.resource_id}".`],
    };
  }

  const traversal = traverseCompatibilityGraph(records, event.resource_id, {
    maxDepth: 2,
    direction: "both",
  });
  const impactedMap = new Map<string, ChangeImpactReport["affected_resources"][number]>();

  for (const hop of traversal.hops) {
    const otherId = hop.from_id === event.resource_id ? hop.to_id : hop.from_id;
    if (otherId === event.resource_id || impactedMap.has(otherId)) continue;
    const other = byId.get(otherId);
    const range = hop.source_version_range ?? hop.target_version_range ?? null;
    const relevantRange =
      hop.from_id === event.resource_id ? hop.source_version_range : hop.target_version_range;
    const rangeViolated =
      event.event_kind === "version_upgrade" &&
      Boolean(event.to_version) &&
      Boolean(relevantRange) &&
      satisfiesVersionRange(event.to_version, relevantRange) === "violated";
    impactedMap.set(otherId, {
      id: otherId,
      name: other?.name ?? otherId,
      hop_depth: hop.depth,
      relation: hop.relation,
      direction: hop.direction,
      version_range: range,
      invalidation_risk: rangeViolated ? "high" : classifyInvalidationRisk(event.event_kind, hop),
      reason: rangeViolated
        ? `${hop.from_id} --[${hop.relation}]--> ${hop.to_id}: target version ${event.to_version} violates range ${relevantRange}`
        : `${hop.from_id} --[${hop.relation}]--> ${hop.to_id}${range ? ` (${range})` : ""}`,
    });
  }

  const impactedIds = new Set([event.resource_id, ...impactedMap.keys()]);
  const affected_collections = collections
    .filter((c) => c.members.some((m) => impactedIds.has(m.id)))
    .map((c) => {
      const direct = c.members.find((m) => m.id === event.resource_id);
      return {
        slug: c.slug,
        title: c.title,
        role: direct ? direct.role : "Indirectly connected via compatibility graph member",
      };
    });

  const affected_playbooks = playbooks
    .filter((p) => p.related_resource_ids.some((rid) => impactedIds.has(rid)))
    .map((p) => ({ slug: p.slug, title: p.title, domain: p.domain }));

  const affected_choices = choices.filter((ch) => impactedIds.has(ch.resource_id));

  const recommended_actions: string[] = [
    `Review and re-verify canonical record ${event.resource_id} (${event.event_kind}).`,
  ];
  if (traversal.hops.length > 0) {
    recommended_actions.push(
      `Audit ${traversal.hops.length} connected compatibility edge(s) for version-range validity.`,
    );
  }
  if (affected_collections.length > 0) {
    recommended_actions.push(
      `Re-validate ${affected_collections.length} stack recipe(s): ${affected_collections.map((c) => c.slug).join(", ")}.`,
    );
  }
  if (affected_playbooks.length > 0) {
    recommended_actions.push(
      `Check ${affected_playbooks.length} playbook(s) for outdated examples or mitigations: ${affected_playbooks.map((p) => p.slug).join(", ")}.`,
    );
  }
  if (affected_choices.length > 0) {
    recommended_actions.push(
      `Notify ${affected_choices.length} local project choice(s) referencing affected resource(s).`,
    );
  }

  return {
    event,
    source_resource_found: true,
    affected_resources: [...impactedMap.values()],
    affected_edges: traversal.hops,
    affected_collections,
    affected_playbooks,
    affected_choices,
    recommended_actions,
  };
}
