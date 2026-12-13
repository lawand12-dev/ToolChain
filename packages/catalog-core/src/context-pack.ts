/**
 * Budgeted context pack: a compact Markdown brief for an agent starting a
 * task, assembled from deterministic catalog facts in priority order
 * (never-use, intent when supplied, pins, compatibility, pitfalls, unknowns).
 * Whole sections are included while the byte-estimated token cost fits the
 * budget; the first section that does not fit — and every lower section after
 * it — is omitted and reported. Factual claims come only from
 * records/playbooks; nothing is invented to fill space.
 *
 * The optional intent section echoes caller-supplied requirements and
 * acceptance criteria so the agent can check its work against them. The
 * optional budget tally compares an estimate of this pack plus a
 * caller-carried `tokens_used` against a caller-carried `token_budget`; the
 * estimate is UTF-8 bytes / 4 of the whole returned result and is not
 * billing data.
 */
import type { CollectionManifest, PlaybookRecord } from "@toolchain-run/catalog-schema/types";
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
  /** Per-pack maximum estimated whole-result tokens; truncates whole sections. */
  budgetTokens?: number;
  licensePolicy?: LicensePolicy;
  /** Optional task title echoed in the intent section; falls back to `task`. */
  task_title?: string;
  /** Requirements echoed in the intent section as a checklist. */
  requirements?: string[];
  /** Acceptance criteria echoed in the intent section as a checklist. */
  acceptance_criteria?: string[];
  /** Caller-carried budget across calls. Never truncates this pack. */
  token_budget?: number;
  /** Tokens the caller reports already spent before this pack. */
  tokens_used?: number;
};

export type ContextPackBudget = {
  /** Estimated tokens of the whole returned result (UTF-8 bytes / 4, ceil). */
  estimated_tokens: number;
  /** Marginal whole-result cost of each included section. */
  section_tokens: Record<string, number>;
  /** Fixed cost of the non-section fields; section_tokens + overhead = estimated_tokens. */
  overhead_tokens: number;
  token_budget: number | null;
  tokens_used: number;
  /** Budget left after `tokens_used` and this pack; negative when over. */
  remaining: number | null;
  over_budget: boolean;
  /** Estimate-based over-budget warning; never exact billing. */
  warning: string | null;
};

export type ContextPackResult = {
  pack_markdown: string;
  tokens_est: number;
  budget_tokens: number;
  included_sections: string[];
  omitted_sections: string[];
  /** Sections dropped because the per-pack token budget was exhausted. */
  truncated_sections: string[];
  selected_ids: string[];
  unknowns: string[];
  budget: ContextPackBudget;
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

const DEFAULT_MAX_TOKENS = 1500;
const MAX_INTENT_ITEMS = 8;
const MAX_INTENT_ITEM_CHARS = 240;
const MAX_TASK_TITLE_CHARS = 120;

function toNonNegativeInt(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.trunc(value));
}

function optionalNonNegativeInt(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return Math.max(0, Math.trunc(value));
}

function singleLine(value: string): string {
  let stripped = "";
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    stripped += code < 32 || code === 127 ? " " : char;
  }
  return stripped.replace(/\s+/g, " ").trim();
}

function sanitizeIntentLine(value: unknown, maxChars: number): string {
  if (typeof value !== "string") return "";
  const line = singleLine(value);
  if (line.length <= maxChars) return line;
  return `${line.slice(0, maxChars - 1)}…`;
}

function sanitizeIntentList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    const line = sanitizeIntentLine(item, MAX_INTENT_ITEM_CHARS);
    if (!line || seen.has(line)) continue;
    seen.add(line);
    out.push(line);
    if (out.length >= MAX_INTENT_ITEMS) break;
  }
  return out;
}

/**
 * Intent section: task title plus sanitized requirement/criteria checklists.
 * Returns null when no intent input was supplied, so old calls produce the
 * same pack as before. Each input collapses to one trimmed line (control
 * characters become spaces), is capped at 240 characters, and at most 8
 * unique items per list are kept. `task_title` falls back to `task`.
 */
function intentSection(opts: ContextPackOptions): string | null {
  const title = sanitizeIntentLine(opts.task_title, MAX_TASK_TITLE_CHARS);
  const requirements = sanitizeIntentList(opts.requirements);
  const criteria = sanitizeIntentList(opts.acceptance_criteria);
  if (!title && requirements.length === 0 && criteria.length === 0) return null;
  const taskLine =
    title || sanitizeIntentLine(opts.task, MAX_INTENT_ITEM_CHARS) || "(task not stated)";
  const lines = ["## Intent", `- Task: ${taskLine}`];
  if (requirements.length > 0) {
    lines.push("- Requirements:");
    for (const requirement of requirements) lines.push(`  - [ ] ${requirement}`);
  }
  if (criteria.length > 0) {
    lines.push("- Acceptance criteria:");
    for (const criterion of criteria) lines.push(`  - [ ] ${criterion}`);
  }
  lines.push(
    "- Drift guard: before finishing, quote the requirement or acceptance criterion you satisfied; if none applies, say so.",
  );
  return lines.join("\n");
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
 * Section priority: never-use, intent (only when `task_title`, `requirements`,
 * or `acceptance_criteria` is supplied), pins, compatibility, pitfalls,
 * unknowns. Sections are included whole while the estimated cost of the
 * whole returned result (UTF-8 bytes / 4, ceil) fits `budgetTokens` (default
 * 1500); inclusion stops at the first section that does not fit. When the
 * budget cannot cover even the fixed result fields, the pack is empty and
 * `tokens_est` honestly reports that overhead cost. Dropped sections are
 * listed in both `omitted_sections` and `truncated_sections`.
 *
 * `token_budget` / `tokens_used` form a caller-carried tally and never
 * truncate this pack. The returned `budget.warning` appears only when
 * `tokens_used + estimated_tokens > token_budget`; all counts are estimates,
 * not exact billing.
 */
export function contextPack(opts: ContextPackOptions): ContextPackResult {
  const maxTokens = toNonNegativeInt(opts.budgetTokens, DEFAULT_MAX_TOKENS);
  const selected = selectPins(opts);
  const selectedIds = selected.map((s) => s.id);
  const unknowns = unknownsFor(opts.records, selectedIds);
  const intent = intentSection(opts);

  const sections: Array<{ name: string; markdown: string }> = [
    { name: "never-use", markdown: neverUseSection(opts) },
  ];
  if (intent) sections.push({ name: "intent", markdown: intent });
  sections.push(
    { name: "pins", markdown: pinsSection(opts, selected) },
    {
      name: "compatibility",
      markdown: compatibilitySection(opts.records, selectedIds),
    },
    { name: "pitfalls", markdown: pitfallsSection(opts.playbooks ?? [], opts.task) },
    { name: "unknowns", markdown: unknownsSection(unknowns) },
  );

  const tokenBudget = optionalNonNegativeInt(opts.token_budget);
  const tokensUsed = toNonNegativeInt(opts.tokens_used, 0);

  // The budget caps the whole returned result, not just the markdown: the
  // structured fields (selected_ids, unknowns, budget, section lists) ride
  // along on the wire and were previously outside both budget and estimate.
  const buildResult = (
    markdown: string,
    inc: string[],
    omit: string[],
    trunc: string[],
    sectionTokensFor: Record<string, number>,
    estimatedTokens: number,
  ): ContextPackResult => {
    const remaining = tokenBudget === null ? null : tokenBudget - tokensUsed - estimatedTokens;
    const overBudget = remaining !== null && remaining < 0;
    return {
      pack_markdown: markdown,
      tokens_est: estimatedTokens,
      budget_tokens: maxTokens,
      included_sections: inc,
      omitted_sections: omit,
      truncated_sections: trunc,
      selected_ids: selectedIds,
      unknowns,
      budget: {
        estimated_tokens: estimatedTokens,
        section_tokens: sectionTokensFor,
        overhead_tokens: Math.max(
          0,
          estimatedTokens - Object.values(sectionTokensFor).reduce((sum, value) => sum + value, 0),
        ),
        token_budget: tokenBudget,
        tokens_used: tokensUsed,
        remaining,
        over_budget: overBudget,
        warning: overBudget
          ? `Estimated ${estimatedTokens} tokens for this pack plus ${tokensUsed} already used exceeds the ${tokenBudget}-token budget by ${Math.abs(remaining)}; token counts are estimates (UTF-8 bytes / 4), not exact billing.`
          : null,
      },
    };
  };

  // Converged whole-result estimate: rebuild with the measured estimate
  // until the estimate embedded in the result stops moving the byte count.
  const estimateWhole = (
    markdown: string,
    inc: string[],
    omit: string[],
    trunc: string[],
    sectionTokensFor: Record<string, number>,
  ): number => {
    let estimated = estimateTokens(markdown);
    for (let pass = 0; pass < 4; pass++) {
      const next = estimateTokens(
        JSON.stringify(buildResult(markdown, inc, omit, trunc, sectionTokensFor, estimated)),
      );
      if (next === estimated) break;
      estimated = next;
    }
    return estimated;
  };

  const allNames = sections.map((section) => section.name);
  const skeletonTokens = estimateWhole("", [], allNames, allNames, {});

  const included: string[] = [];
  const omitted: string[] = [];
  const truncated: string[] = [];
  const sectionTokens: Record<string, number> = {};
  let pack = "";
  let stopped = false;
  let previousWhole = skeletonTokens;
  for (let index = 0; index < sections.length; index++) {
    const section = sections[index] as (typeof sections)[number];
    if (stopped) {
      omitted.push(section.name);
      truncated.push(section.name);
      continue;
    }
    const candidate = pack ? `${pack}\n\n${section.markdown}` : section.markdown;
    const candidateIncluded = [...included, section.name];
    const laterNames = sections.slice(index + 1).map((later) => later.name);
    // The section's own marginal entry changes the byte count being
    // measured, so iterate the estimate until marginal and whole agree.
    const candidateTokens: Record<string, number> = { ...sectionTokens, [section.name]: 0 };
    let whole = estimateWhole(
      candidate,
      candidateIncluded,
      laterNames,
      laterNames,
      candidateTokens,
    );
    for (let pass = 0; pass < 4; pass++) {
      candidateTokens[section.name] = Math.max(0, whole - previousWhole);
      const next = estimateWhole(
        candidate,
        candidateIncluded,
        laterNames,
        laterNames,
        candidateTokens,
      );
      if (next === whole) break;
      whole = next;
    }
    candidateTokens[section.name] = Math.max(0, whole - previousWhole);
    if (whole <= maxTokens) {
      pack = candidate;
      included.push(section.name);
      sectionTokens[section.name] = candidateTokens[section.name] as number;
      previousWhole = whole;
    } else {
      omitted.push(section.name);
      truncated.push(section.name);
      stopped = true;
    }
  }

  const estimatedTokens = estimateWhole(pack, included, omitted, truncated, sectionTokens);
  return buildResult(pack, included, omitted, truncated, sectionTokens, estimatedTokens);
}
