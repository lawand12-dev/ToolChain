#!/usr/bin/env node
/**
 * Draft relationship candidates for records with zero relationships (staging only).
 *
 * 965 catalog records have no `relationships` edges; the core quality tier
 * requires >=1 and elite >=3. This script proposes candidate edges for human
 * review — it never writes to `knowledge/`, `generated/`, or any record.
 *
 * Candidates come only from data already in the repo (no network):
 * - npm dependency: names in `spec.dependencies` (array of names / `{name}`
 *   objects, or an npm-style name->range object) matched against other
 *   records' `external_ids.npm_package` / npm `spec.package_name`. As of
 *   2026-12-13 no generated record carries a `spec.dependencies` field, so
 *   this source yields nothing on today's catalog; the logic is ready if
 *   backfill adds the field.
 * - collection co-membership: other members of the same collection in
 *   `generated/indexes/collections.json`.
 * - eval co-occurrence: other `expected_ids` in the same eval row
 *   (`evals/queries.jsonl`, `evals/tasks.jsonl`).
 *
 * Source strength ranks npm > collection > eval. Candidates dedupe by
 * (record, target) keeping the strongest source, exclude self / existing
 * edges / unknown targets, and cap at 5 per record.
 *
 * Status note: the schema `Compatibility.status` enum is verified /
 * conditional / unknown / stale / disputed — there is no "unverified".
 * Candidates therefore use `status_candidate: "unknown"` (the valid
 * if-applied placeholder) plus `needs_review: true`. Likewise
 * `relation_candidate: "depends_on"` is not a schema `Relation`; a reviewer
 * must map it (e.g. to `requires`) before applying. Collection/eval
 * candidates use the valid relation `works_with`.
 *
 * Records are prioritized by simple popularity: collection memberships,
 * then eval `expected_ids` occurrences, then id.
 *
 * Usage: npx tsx scripts/draft-relationships.ts [--limit N]
 *        [--out PATH] [--as-of YYYY-MM-DD]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export const CATALOG_PATH = "generated/catalog.json";
export const COLLECTIONS_PATH = "generated/indexes/collections.json";
export const EVAL_PATHS = ["evals/queries.jsonl", "evals/tasks.jsonl"];
export const DEFAULT_LIMIT = 100;
export const MAX_CANDIDATES_PER_RECORD = 5;
export const EVIDENCE_NOTE = "candidate — needs human verification";
export const STATUS_CANDIDATE = "unknown";
export const VALID_RELATION_STATUSES = [
  "verified",
  "conditional",
  "unknown",
  "stale",
  "disputed",
] as const;
export const VALID_RELATIONS = [
  "requires",
  "works_with",
  "alternative_to",
  "integrates_with",
  "replaces",
  "incompatible_with",
] as const;

export type RelationshipRecordInput = {
  id: string;
  relationships?: ReadonlyArray<{ target_id: string }> | null;
  profile?: { compatibility?: ReadonlyArray<{ target_id: string }> | null } | null;
  external_ids?: { npm_package?: string | null } | null;
  spec?: Record<string, unknown> | null;
};

export type CollectionInput = {
  slug: string;
  members?: ReadonlyArray<{ id: string; role?: string | null }> | null;
};

export type EvalRowInput = {
  id?: string | null;
  expected_ids?: ReadonlyArray<string> | null;
};

export type CandidateSourceKind = "npm-dependency" | "collection" | "eval-cooccurrence";

export type RelationshipCandidate = {
  record_id: string;
  target_id: string;
  relation_candidate: string;
  source: string;
  evidence_note: typeof EVIDENCE_NOTE;
  status_candidate: typeof STATUS_CANDIDATE;
  needs_review: true;
  detail: string;
};

export type CliArgs = {
  limit: number;
  outPath: string;
  asOf: string;
  help: boolean;
};

const SOURCE_RANK: Record<CandidateSourceKind, number> = {
  "npm-dependency": 0,
  collection: 1,
  "eval-cooccurrence": 2,
};

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Default staging output path for a given as-of date. */
export function defaultOutPath(asOf: string): string {
  return join("staging", "relationship-drafts", `${asOf}.json`);
}

function parseDateOnly(value: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value.trim());
  if (!match) return null;
  const ms = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const date = new Date(ms);
  if (
    date.getUTCFullYear() !== Number(match[1]) ||
    date.getUTCMonth() !== Number(match[2]) - 1 ||
    date.getUTCDate() !== Number(match[3])
  ) {
    return null;
  }
  return value.trim().slice(0, 10);
}

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined || next.startsWith("--")) throw new Error(`${flag} requires a value`);
  return next;
}

export function parseArgs(
  argv: string[],
  defaultAsOf: string = new Date().toISOString().slice(0, 10),
): CliArgs {
  const runningAsOf = parseDateOnly(defaultAsOf) ?? defaultAsOf;
  const args: CliArgs = {
    limit: DEFAULT_LIMIT,
    outPath: "",
    asOf: runningAsOf,
    help: false,
  };
  let outExplicit = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    const take = (): string => {
      const value = flagValue(argv, i, flag, inline);
      if (inline === undefined) i += 1;
      return value;
    };
    if (flag === "--limit") {
      const raw = take();
      const parsed = Number(raw);
      if (!Number.isInteger(parsed) || parsed < 0)
        throw new Error(`--limit must be a non-negative integer (got ${raw})`);
      args.limit = parsed;
    } else if (flag === "--out") {
      args.outPath = take();
      outExplicit = true;
    } else if (flag === "--as-of") {
      const raw = take();
      const parsed = parseDateOnly(raw);
      if (parsed === null) throw new Error(`--as-of must be YYYY-MM-DD (got ${raw})`);
      args.asOf = parsed;
    } else if (flag === "--help" || flag === "-h") args.help = true;
    else throw new Error(`unknown argument: ${arg}`);
  }
  if (!args.outPath) args.outPath = defaultOutPath(args.asOf);
  if (!outExplicit && args.outPath === defaultOutPath(runningAsOf))
    args.outPath = defaultOutPath(args.asOf);
  return args;
}

/** Normalized npm package names a record lists under `spec.dependencies`. */
export function dependencyNames(record: RelationshipRecordInput): string[] {
  const raw = record.spec?.["dependencies"];
  const names = new Set<string>();
  const add = (value: unknown): void => {
    const name = nonEmptyString(value);
    if (!name) return;
    const at = name.indexOf("@", 1);
    names.add(at > 0 ? name.slice(0, at) : name);
  };
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === "string") add(item);
      else if (isRecord(item))
        add(item["name"] ?? item["package_name"] ?? item["package"] ?? item["id"]);
    }
  } else if (isRecord(raw)) {
    const single = nonEmptyString(raw["name"] ?? raw["package_name"] ?? raw["package"]);
    if (single) add(single);
    else for (const key of Object.keys(raw)) add(key);
  }
  return [...names].sort(compareStrings);
}

/** npm package name -> sorted owning record ids (npm records only). */
export function buildNpmIndex(records: readonly RelationshipRecordInput[]): Map<string, string[]> {
  const index = new Map<string, Set<string>>();
  const add = (name: string | null | undefined, id: string): void => {
    const cleaned = nonEmptyString(name);
    if (!cleaned) return;
    const owners = index.get(cleaned) ?? new Set<string>();
    owners.add(id);
    index.set(cleaned, owners);
  };
  for (const record of records) {
    add(record.external_ids?.npm_package, record.id);
    const ecosystem = nonEmptyString(record.spec?.["package_ecosystem"]);
    if (ecosystem?.toLowerCase() === "npm")
      add(nonEmptyString(record.spec?.["package_name"]), record.id);
  }
  return new Map(
    [...index.entries()].map(([name, owners]) => [name, [...owners].sort(compareStrings)]),
  );
}

/** Collection membership count per record id (deduped within a collection). */
export function computeCollectionCounts(
  collections: readonly CollectionInput[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const collection of collections) {
    for (const id of new Set((collection.members ?? []).map((member) => member.id))) {
      if (id) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

/** Eval `expected_ids` occurrence count per record id (deduped within a row). */
export function computeEvalCounts(evalRows: readonly EvalRowInput[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const row of evalRows) {
    for (const id of new Set(row.expected_ids ?? [])) {
      if (id) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

/** Zero-relationship records, collections first, then evals, then id. */
export function selectZeroRelationshipRecords(
  records: readonly RelationshipRecordInput[],
  collectionCounts: ReadonlyMap<string, number>,
  evalCounts: ReadonlyMap<string, number>,
  limit: number,
): RelationshipRecordInput[] {
  const capped = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULT_LIMIT;
  return records
    .filter((record) => (record.relationships ?? []).length === 0)
    .sort(
      (a, b) =>
        (collectionCounts.get(b.id) ?? 0) - (collectionCounts.get(a.id) ?? 0) ||
        (evalCounts.get(b.id) ?? 0) - (evalCounts.get(a.id) ?? 0) ||
        compareStrings(a.id, b.id),
    )
    .slice(0, capped);
}

type GenerationContext = {
  knownIds: Set<string>;
  npmIndex: Map<string, string[]>;
  collectionsById: Map<
    string,
    { slug: string; memberIds: string[]; roleById: Map<string, string> }[]
  >;
  evalRowsById: Map<string, { rowId: string; ids: string[] }[]>;
  popularity: Map<string, number>;
};

function buildContext(input: {
  records: readonly RelationshipRecordInput[];
  collections: readonly CollectionInput[];
  evalRows: readonly EvalRowInput[];
}): GenerationContext {
  const knownIds = new Set(input.records.map((record) => record.id));
  const collectionsById: GenerationContext["collectionsById"] = new Map();
  for (const collection of input.collections) {
    const memberIds = [...new Set((collection.members ?? []).map((member) => member.id))].filter(
      Boolean,
    );
    const roleById = new Map<string, string>();
    for (const member of collection.members ?? []) {
      if (member.id && !roleById.has(member.id))
        roleById.set(member.id, nonEmptyString(member.role) ?? "");
    }
    for (const id of memberIds) {
      const list = collectionsById.get(id) ?? [];
      list.push({ slug: collection.slug, memberIds, roleById });
      collectionsById.set(id, list);
    }
  }
  const evalRowsById: GenerationContext["evalRowsById"] = new Map();
  for (const row of input.evalRows) {
    const ids = [...new Set(row.expected_ids ?? [])].filter(Boolean);
    if (ids.length < 2) continue;
    const rowId = nonEmptyString(row.id) ?? "unknown-row";
    for (const id of ids) {
      const list = evalRowsById.get(id) ?? [];
      list.push({ rowId, ids });
      evalRowsById.set(id, list);
    }
  }
  const collectionCounts = computeCollectionCounts(input.collections);
  const evalCounts = computeEvalCounts(input.evalRows);
  const popularity = new Map<string, number>();
  for (const id of knownIds)
    popularity.set(id, (collectionCounts.get(id) ?? 0) + (evalCounts.get(id) ?? 0));
  return {
    knownIds,
    npmIndex: buildNpmIndex(input.records),
    collectionsById,
    evalRowsById,
    popularity,
  };
}

type RawCandidate = {
  targetId: string;
  kind: CandidateSourceKind;
  strength: number;
  detail: string;
  source: string;
  relationCandidate: string;
};

/** Candidate edges for one record, strongest first, capped. Pure. */
export function candidatesForRecord(
  record: RelationshipRecordInput,
  ctx: {
    records: readonly RelationshipRecordInput[];
    collections: readonly CollectionInput[];
    evalRows: readonly EvalRowInput[];
  },
  cap = MAX_CANDIDATES_PER_RECORD,
): RelationshipCandidate[] {
  const context = buildContext(ctx);
  return rankCandidates(record, context, cap);
}

function rankCandidates(
  record: RelationshipRecordInput,
  context: GenerationContext,
  cap: number,
): RelationshipCandidate[] {
  const existing = new Set<string>([
    ...(record.relationships ?? []).map((edge) => edge.target_id),
    ...(record.profile?.compatibility ?? []).map((edge) => edge.target_id),
  ]);
  const byTarget = new Map<string, RawCandidate>();
  const consider = (candidate: RawCandidate): void => {
    if (candidate.targetId === record.id) return;
    if (existing.has(candidate.targetId)) return;
    if (!context.knownIds.has(candidate.targetId)) return;
    const current = byTarget.get(candidate.targetId);
    if (!current || SOURCE_RANK[candidate.kind] < SOURCE_RANK[current.kind]) {
      byTarget.set(candidate.targetId, candidate);
    } else if (
      current &&
      candidate.kind === current.kind &&
      candidate.strength > current.strength
    ) {
      byTarget.set(candidate.targetId, candidate);
    }
  };

  for (const name of dependencyNames(record)) {
    for (const ownerId of context.npmIndex.get(name) ?? []) {
      consider({
        targetId: ownerId,
        kind: "npm-dependency",
        strength: 1,
        source: "npm-dependency",
        relationCandidate: "depends_on",
        detail:
          `spec.dependencies lists npm package "${name}" published by ${ownerId}; ` +
          `relation_candidate "depends_on" is not a schema Relation, map before applying`,
      });
    }
  }

  const shared = new Map<
    string,
    { count: number; slug: string; sourceRole: string; targetRole: string }
  >();
  for (const entry of context.collectionsById.get(record.id) ?? []) {
    for (const memberId of entry.memberIds) {
      if (memberId === record.id) continue;
      const prev = shared.get(memberId);
      if (!prev || entry.slug < prev.slug) {
        shared.set(memberId, {
          count: (prev?.count ?? 0) + 1,
          slug: entry.slug,
          sourceRole: entry.roleById.get(record.id) ?? "",
          targetRole: entry.roleById.get(memberId) ?? "",
        });
      } else {
        prev.count += 1;
      }
    }
  }
  for (const [targetId, info] of shared) {
    const roles =
      info.sourceRole || info.targetRole
        ? ` (roles: ${record.id}="${info.sourceRole}", ${targetId}="${info.targetRole}")`
        : "";
    consider({
      targetId,
      kind: "collection",
      strength: info.count,
      source: `collection:${info.slug}`,
      relationCandidate: "works_with",
      detail: `co-members of collection "${info.slug}"${roles}`,
    });
  }

  const cooccurrences = new Map<string, { count: number; rowIds: string[] }>();
  for (const row of context.evalRowsById.get(record.id) ?? []) {
    for (const id of row.ids) {
      if (id === record.id) continue;
      const prev = cooccurrences.get(id) ?? { count: 0, rowIds: [] };
      prev.count += 1;
      prev.rowIds.push(row.rowId);
      cooccurrences.set(id, prev);
    }
  }
  for (const [targetId, info] of cooccurrences) {
    const rowIds = [...new Set(info.rowIds)].sort(compareStrings);
    consider({
      targetId,
      kind: "eval-cooccurrence",
      strength: info.count,
      source: "eval-cooccurrence",
      relationCandidate: "works_with",
      detail: `co-occur in eval row(s) ${rowIds.join(", ")} expected_ids`,
    });
  }

  return [...byTarget.values()]
    .sort(
      (a, b) =>
        SOURCE_RANK[a.kind] - SOURCE_RANK[b.kind] ||
        b.strength - a.strength ||
        (context.popularity.get(b.targetId) ?? 0) - (context.popularity.get(a.targetId) ?? 0) ||
        compareStrings(a.targetId, b.targetId),
    )
    .slice(0, Math.max(0, cap))
    .map((candidate) => ({
      record_id: record.id,
      target_id: candidate.targetId,
      relation_candidate: candidate.relationCandidate,
      source: candidate.source,
      evidence_note: EVIDENCE_NOTE,
      status_candidate: STATUS_CANDIDATE,
      needs_review: true as const,
      detail: candidate.detail,
    }));
}

export type RelationshipDraftSummary = {
  catalog_records: number;
  zero_relationship_records: number;
  selected_records: number;
  records_with_candidates: number;
  candidates_total: number;
  by_source: Record<CandidateSourceKind, number>;
  by_relation: Record<string, number>;
};

export type RelationshipDraftFile = {
  generated_by: string;
  as_of: string;
  limit: number;
  summary: RelationshipDraftSummary;
  candidates: RelationshipCandidate[];
};

/** Build the full staging draft payload. Pure and deterministic. */
export function buildDraftFile(input: {
  records: readonly RelationshipRecordInput[];
  collections: readonly CollectionInput[];
  evalRows: readonly EvalRowInput[];
  limit?: number;
  asOf: string;
}): RelationshipDraftFile {
  const limit = input.limit ?? DEFAULT_LIMIT;
  const collectionCounts = computeCollectionCounts(input.collections);
  const evalCounts = computeEvalCounts(input.evalRows);
  const selected = selectZeroRelationshipRecords(
    input.records,
    collectionCounts,
    evalCounts,
    limit,
  );
  const context = buildContext({
    records: input.records,
    collections: input.collections,
    evalRows: input.evalRows,
  });
  const candidates = selected.flatMap((record) =>
    rankCandidates(record, context, MAX_CANDIDATES_PER_RECORD),
  );
  const bySource: Record<CandidateSourceKind, number> = {
    "npm-dependency": 0,
    collection: 0,
    "eval-cooccurrence": 0,
  };
  const byRelation: Record<string, number> = {};
  for (const candidate of candidates) {
    const kind = candidate.source.startsWith("collection:")
      ? "collection"
      : (candidate.source as CandidateSourceKind);
    bySource[kind] += 1;
    byRelation[candidate.relation_candidate] = (byRelation[candidate.relation_candidate] ?? 0) + 1;
  }
  return {
    generated_by: "scripts/draft-relationships.ts",
    as_of: input.asOf,
    limit,
    summary: {
      catalog_records: input.records.length,
      zero_relationship_records: input.records.filter(
        (record) => (record.relationships ?? []).length === 0,
      ).length,
      selected_records: selected.length,
      records_with_candidates: new Set(candidates.map((c) => c.record_id)).size,
      candidates_total: candidates.length,
      by_source: bySource,
      by_relation: byRelation,
    },
    candidates,
  };
}

/** Recursively sort object keys so output JSON is byte-deterministic. */
export function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort())
      out[key] = sortDeep((value as Record<string, unknown>)[key]);
    return out;
  }
  return value;
}

export function stableStringify(value: unknown): string {
  return `${JSON.stringify(sortDeep(value), null, 2)}\n`;
}

const USAGE = `Usage: npx tsx scripts/draft-relationships.ts [--limit N] [--out PATH] [--as-of YYYY-MM-DD]

Proposes relationship candidates (staging only, never applied) for records
with zero relationships, from spec.dependencies npm-name matches, collection
co-membership, and eval expected_ids co-occurrence. Offline; no network.

Options:
  --limit <N>     Zero-relationship records to process (default ${DEFAULT_LIMIT})
  --out <path>    Output file (default staging/relationship-drafts/<as-of>.json)
  --as-of <date>  Draft date YYYY-MM-DD (default today UTC)
  --help          Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

function readEvalRows(paths: readonly string[]): EvalRowInput[] {
  const rows: EvalRowInput[] = [];
  for (const path of paths) {
    if (!existsSync(path)) continue;
    for (const [index, line] of readFileSync(path, "utf8").split("\n").entries()) {
      if (!line.trim()) continue;
      try {
        rows.push(JSON.parse(line) as EvalRowInput);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`${path}:${index + 1}: invalid JSONL (${message})`);
      }
    }
  }
  return rows;
}

export function main(argv: string[] = process.argv.slice(2)): void {
  const args = parseArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }
  for (const path of [CATALOG_PATH, COLLECTIONS_PATH]) {
    if (!existsSync(path)) throw new Error(`Missing ${path}. Run npm run build:catalog first.`);
  }
  const records = JSON.parse(readFileSync(CATALOG_PATH, "utf8")) as CatalogRecord[];
  const collections = JSON.parse(readFileSync(COLLECTIONS_PATH, "utf8")) as CollectionInput[];
  const draft = buildDraftFile({
    records,
    collections,
    evalRows: readEvalRows(EVAL_PATHS),
    limit: args.limit,
    asOf: args.asOf,
  });
  mkdirSync(dirname(args.outPath), { recursive: true });
  writeFileSync(args.outPath, stableStringify(draft), "utf8");
  const bySource = draft.summary.by_source;
  process.stdout.write(
    `selected ${draft.summary.selected_records}/${draft.summary.zero_relationship_records} ` +
      `zero-relationship records; candidates ${draft.summary.candidates_total} ` +
      `(npm-dependency=${bySource["npm-dependency"]} collection=${bySource.collection} ` +
      `eval-cooccurrence=${bySource["eval-cooccurrence"]}) -> ${args.outPath}\n`,
  );
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  try {
    main();
  } catch (error) {
    process.stderr.write(`error: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
}
