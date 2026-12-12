/**
 * Budgeted context pack: a compact Markdown brief for an agent starting a
 * task, assembled from deterministic catalog facts in priority order
 * (never-use, pins, compatibility, pitfalls, unknowns). Whole sections are
 * included while the byte-estimated token cost fits the budget; the first
 * section that does not fit — and every lower section after it — is omitted
 * and reported. Factual claims come only from records/playbooks; nothing is
 * invented to fill space.
 */
import type { CollectionManifest, PlaybookRecord } from "@toolchain/catalog-schema/types";
import { selectStack } from "./decide.js";
import { evaluateDependencyProposals, type LicensePolicy } from "./firewall.js";
import { traverseCompatibilityGraph } from "./impact.js";
import { neverUseFor } from "./pin.js";
import { containsQueryTerm, tokenizeQuery } from "./tokenize.js";
import type { CatalogRecord } from "./types.js";

export type LockPinEntry = {
  id: string;
  version?: string | null;
  pinned_version?: string | null;
  pin?: string | null;
};

export type LockPinsInput = Record<string, string> | Array<string | LockPinEntry>;

export type ContextPackOptions = {
  records: CatalogRecord[];
  playbooks: PlaybookRecord[];
  task: string;
  collections?: CollectionManifest[];
  stackIds?: string[];
  lockPins?: LockPinsInput;
  budgetTokens?: number;
  licensePolicy?: LicensePolicy;
};

export type ContextPackResult = {
  pack_markdown: string;
  tokens_est: number;
  budget_tokens: number;
  included_sections: string[];
  omitted_sections: string[];
  selected_ids: string[];
  unknowns: string[];
};

type SelectedPin = {
  id: string;
  pin: string | null;
  license_spdx: string | null;
};

function pinnedVersionOf(record: CatalogRecord): string | null {
  return record.versions?.recommended_version || record.versions?.latest_stable || null;
}

function estimateTokens(text: string): number {
  if (!text) return 0;
  const bytes = new TextEncoder().encode(text).length;
  return Math.ceil(bytes / 4);
}

function normalizeLockPins(
  records: CatalogRecord[],
  lockPins: LockPinsInput | undefined,
): SelectedPin[] | null {
  if (!lockPins) return null;
  const entries: LockPinEntry[] = [];
  if (Array.isArray(lockPins)) {
    for (const item of lockPins) {
      if (typeof item === "string") entries.push({ id: item });
      else if (item?.id) entries.push(item);
    }
  } else {
    for (const [id, version] of Object.entries(lockPins)) {
      entries.push({ id, version });
    }
  }
  if (entries.length === 0) return null;
  const byId = new Map(records.map((r) => [r.id, r]));
  const seen = new Set<string>();
  const out: SelectedPin[] = [];
  for (const entry of entries) {
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    const record = byId.get(entry.id);
    const pin =
      entry.pinned_version?.trim() ||
      entry.pin?.trim() ||
      entry.version?.trim() ||
      (record ? pinnedVersionOf(record) : null);
    out.push({
      id: entry.id,
      pin: pin || null,
      license_spdx: record?.license?.spdx ?? null,
    });
  }
  return out;
}

function selectPins(opts: ContextPackOptions): SelectedPin[] {
  const locked = normalizeLockPins(opts.records, opts.lockPins);
  if (locked) return locked;
  const stack = selectStack(opts.records, opts.collections ?? [], {
    description: opts.task,
  });
  return stack.selected.map((item) => ({
    id: item.id,
    pin: item.recommended_version || item.latest_stable,
    license_spdx: item.license_spdx,
  }));
}

function neverUseSection(opts: ContextPackOptions): string {
  const { items } = neverUseFor(opts.records, { stackIds: opts.stackIds, limit: 5 });
  const lines = ["## Never use"];
  if (items.length === 0) {
    lines.push("- No never-use records found for this stack.");
  } else {
    for (const item of items) {
      const latest = item.latest_stable ? ` (latest ${item.latest_stable})` : "";
      lines.push(`- ${item.name} (${item.id})${latest}: ${item.reason_codes.join(", ")}`);
    }
  }
  return lines.join("\n");
}

function pinsSection(opts: ContextPackOptions, selected: SelectedPin[]): string {
  const lines = ["## Pins"];
  if (selected.length === 0) {
    lines.push("- No pins selected.");
    return lines.join("\n");
  }
  let blocks = new Map<string, string[]>();
  if (opts.licensePolicy) {
    const checks = evaluateDependencyProposals(
      opts.records,
      selected.map((s) => ({ name: s.id, id: s.id, version: s.pin })),
      { licensePolicy: opts.licensePolicy },
    );
    blocks = new Map(
      checks
        .filter((c) => c.verdict === "block" && c.record_id)
        .map((c) => [c.record_id as string, c.reason_codes]),
    );
  }
  const byId = new Map(opts.records.map((r) => [r.id, r]));
  for (const item of selected) {
    const blocked = blocks.get(item.id);
    const suffix = blocked ? ` [firewall block: ${blocked.join(", ")}]` : "";
    const record = byId.get(item.id);
    const context7Id = record?.external_ids?.context7_id ?? null;
    const docsUrl = record?.links?.documentation ?? null;
    const docs = context7Id ? ` [query-docs ${context7Id}]` : docsUrl ? ` [docs: ${docsUrl}]` : "";
    lines.push(
      `- ${item.id}@${item.pin ?? "unknown"} — ${item.license_spdx ?? "unknown"}${suffix}${docs}`,
    );
  }
  return lines.join("\n");
}

function compatibilitySection(records: CatalogRecord[], selectedIds: string[]): string {
  const lines = ["## Compatibility"];
  const selectedSet = new Set(selectedIds);
  const seen = new Set<string>();
  const edges: string[] = [];
  for (const id of selectedIds) {
    const traversal = traverseCompatibilityGraph(records, id, { maxDepth: 1 });
    for (const hop of traversal.hops) {
      if (!selectedSet.has(hop.from_id) || !selectedSet.has(hop.to_id)) continue;
      if (hop.from_id === hop.to_id) continue;
      const key = `${hop.from_id}|${hop.relation}|${hop.to_id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push(
        `- ${hop.from_id} ${hop.relation} ${hop.to_id} (${hop.status})${hop.conditions ? `: ${hop.conditions}` : ""}`,
      );
    }
  }
  edges.sort();
  if (edges.length === 0) lines.push("- No compatibility edges among selected records.");
  else lines.push(...edges);
  return lines.join("\n");
}

function matchingPlaybooks(playbooks: PlaybookRecord[], task: string): PlaybookRecord[] {
  const tokens = tokenizeQuery(task);
  if (tokens.length === 0) return [];
  const scored = playbooks.map((pb) => {
    const hay = [
      pb.slug,
      pb.title,
      pb.domain,
      pb.summary,
      ...pb.symptoms,
      ...pb.pitfalls.map((p) => `${p.title} ${p.detail}`),
      ...pb.recommended_patterns,
      ...pb.related_resource_ids,
    ]
      .join(" ")
      .toLowerCase();
    const score = tokens.filter((t) => containsQueryTerm(hay, t)).length;
    return { pb, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.pb.slug.localeCompare(b.pb.slug))
    .slice(0, 2)
    .map((s) => s.pb);
}

function pitfallsSection(playbooks: PlaybookRecord[], task: string): string {
  const lines = ["## Pitfalls"];
  const matched = matchingPlaybooks(playbooks, task);
  if (matched.length === 0) {
    lines.push("- No matching playbooks for this task.");
    return lines.join("\n");
  }
  for (const pb of matched) {
    const titles = pb.pitfalls.slice(0, 3).map((p) => p.title);
    lines.push(
      `- ${pb.title} (${pb.slug}): ${titles.length > 0 ? titles.join("; ") : "no pitfall titles recorded"}`,
    );
  }
  return lines.join("\n");
}

function unknownsFor(records: CatalogRecord[], selectedIds: string[]): string[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const out: string[] = [];
  for (const id of selectedIds) {
    const record = byId.get(id);
    if (!record) continue;
    for (const unknown of [...(record.unknowns ?? []), ...(record.profile?.unknowns ?? [])]) {
      if (!out.includes(unknown)) out.push(unknown);
      if (out.length >= 5) return out;
    }
  }
  return out;
}

function unknownsSection(unknowns: string[]): string {
  const lines = ["## Unknowns"];
  if (unknowns.length === 0) lines.push("- No explicit unknowns recorded for selected records.");
  else for (const u of unknowns) lines.push(`- ${u}`);
  return lines.join("\n");
}

/**
 * Assemble a budgeted context pack. Selection: `lockPins` when given,
 * otherwise the primaries of `selectStack(records, …, { description: task })`.
 * Sections are included whole in priority order while the estimated cost
 * (UTF-8 bytes / 4,ceil) fits `budgetTokens` (default 1500); inclusion stops
 * at the first section that does not fit.
 */
export function contextPack(opts: ContextPackOptions): ContextPackResult {
  const budget = Math.max(0, Math.trunc(opts.budgetTokens ?? 1500));
  const selected = selectPins(opts);
  const selectedIds = selected.map((s) => s.id);
  const unknowns = unknownsFor(opts.records, selectedIds);

  const sections: Array<{ name: string; markdown: string }> = [
    { name: "never-use", markdown: neverUseSection(opts) },
    { name: "pins", markdown: pinsSection(opts, selected) },
    {
      name: "compatibility",
      markdown: compatibilitySection(opts.records, selectedIds),
    },
    { name: "pitfalls", markdown: pitfallsSection(opts.playbooks ?? [], opts.task) },
    { name: "unknowns", markdown: unknownsSection(unknowns) },
  ];

  const included: string[] = [];
  const omitted: string[] = [];
  let pack = "";
  let stopped = false;
  for (const section of sections) {
    if (stopped) {
      omitted.push(section.name);
      continue;
    }
    const candidate = pack ? `${pack}\n\n${section.markdown}` : section.markdown;
    if (estimateTokens(candidate) <= budget) {
      pack = candidate;
      included.push(section.name);
    } else {
      omitted.push(section.name);
      stopped = true;
    }
  }

  return {
    pack_markdown: pack,
    tokens_est: estimateTokens(pack),
    budget_tokens: budget,
    included_sections: included,
    omitted_sections: omitted,
    selected_ids: selectedIds,
    unknowns,
  };
}
