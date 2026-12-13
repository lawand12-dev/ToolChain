#!/usr/bin/env node
/**
 * Batch Context.dev research runner for catalog gaps (pricing tiers / docs link).
 *
 * Generalizes the manual 2026-12-13 method (web-answers, fast, official page
 * only, <=30 requests/min) into a sequential, resume-safe batch that writes
 * staging drafts in the leader file's schema. Never mutates the catalog.
 *
 * Transport honesty: no Context.dev REST endpoint shape is verified anywhere
 * in this repo (adapter comments name only MCP tools: web-search, web-answers,
 * web-scrape, brand-retrieve-unified). So this runner builds MCP-shaped
 * payloads and takes an injectable transport; the CLI default is --dry-run
 * (prints planned requests, no network, no file write). --execute fails
 * closed until a caller injects a verified transport via runBatch().
 *
 * Usage: npx tsx scripts/research-context-batch.ts [--limit 5] [--rate 30]
 *        [--kind pricing|docs|both] [--date YYYY-MM-DD] [--dry-run|--execute]
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export type ResearchTaskKind = "pricing" | "docs";

export interface ResearchRecordLike {
  id: string;
  name?: string;
  pricing?: { model?: string | null; tiers?: unknown[] | null } | null;
  links?: {
    official_site?: string | null;
    documentation?: string | null;
    pricing?: string | null;
  } | null;
}

export interface ResearchTask {
  record_id: string;
  name: string;
  kind: ResearchTaskKind;
  domain: string;
  official_site: string;
  /** Best-known official page to constrain the query to (may be a hint only). */
  target_url_hint: string;
  collections: number;
  gaps: string[];
}

export interface TierDraft {
  name: string;
  price_usd_month: number | null;
  summary: string;
}

export interface BatchDraft {
  record_id: string;
  task_kind: ResearchTaskKind;
  pricing_model_current?: string | null;
  confidence: string;
  source_url: string;
  context_request_id?: string;
  tiers_draft: TierDraft[];
  docs_url_draft?: string | null;
  review_note: string;
}

/** MCP-shaped request handed to the injected transport (tool name verified in repo; field shape is ours to adapt). */
export interface McpShapedRequest {
  tool: "web-answers";
  arguments: {
    query: string;
    urls: string[];
    mode: "fast";
    schema_name: string;
    schema: Record<string, unknown>;
  };
}

export type ContextDevTransport = (request: McpShapedRequest) => Promise<unknown>;

/** Paid models needing tiers, mirroring scripts/report-perfect.ts classifyRecord (420 records repo-wide). */
export const PAID_MODELS = ["paid", "freemium", "usage_based", "enterprise"] as const;

export function pricingTiersMissing(record: ResearchRecordLike): boolean {
  const model = record.pricing?.model ?? "";
  return (
    (PAID_MODELS as readonly string[]).includes(model) && !(record.pricing?.tiers ?? []).length
  );
}

export function docsLinkMissing(record: ResearchRecordLike): boolean {
  return !record.links?.documentation;
}

export function domainOf(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "") || null;
  } catch {
    return null;
  }
}

export function buildCollectionCounts(
  collections: { members: { id: string }[] }[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const collection of collections) {
    for (const id of new Set(collection.members.map((m) => m.id))) {
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }
  return counts;
}

/** Resume key: one record may still need the other task kind after a pricing draft exists. */
export function resumeKey(recordId: string, kind: ResearchTaskKind): string {
  return `${recordId}:${kind}`;
}

/** Dedupe key: same official domain + same task kind is researched once per batch. */
export function dedupeKey(task: ResearchTask): string {
  return `${task.domain}:${task.kind}`;
}

export function dedupeTasks(tasks: ResearchTask[]): ResearchTask[] {
  const seen = new Set<string>();
  return tasks.filter((task) => {
    const key = dedupeKey(task);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export interface ExistingDraftIndex {
  ids: Set<string>;
  taskKeys: Set<string>;
}

interface ExistingDraftShape {
  record_id?: string;
  task_kind?: string;
  tiers_draft?: unknown;
  docs_url_draft?: unknown;
}

/** Index already-drafted ids/tasks from staging file contents (leader schema: tiers_draft implies pricing). */
export function collectExistingDrafts(contents: string[]): ExistingDraftIndex {
  const ids = new Set<string>();
  const taskKeys = new Set<string>();
  for (const content of contents) {
    let parsed: { drafts?: ExistingDraftShape[] };
    try {
      parsed = JSON.parse(content) as { drafts?: ExistingDraftShape[] };
    } catch {
      continue;
    }
    for (const draft of parsed.drafts ?? []) {
      if (!draft.record_id) continue;
      // Resume-done only with real content: transport-error drafts
      // (tiers_draft [] / docs_url_draft null) must be retried, not skipped.
      const pricingDone = Array.isArray(draft.tiers_draft) && draft.tiers_draft.length > 0;
      const docsDone =
        typeof draft.docs_url_draft === "string" && draft.docs_url_draft.trim() !== "";
      const kinds: ResearchTaskKind[] = [];
      if (draft.task_kind === "pricing") {
        if (pricingDone) kinds.push("pricing");
      } else if (draft.task_kind === "docs") {
        if (docsDone) kinds.push("docs");
      } else {
        if (pricingDone) kinds.push("pricing");
        if (docsDone) kinds.push("docs");
      }
      if (kinds.length === 0) continue;
      ids.add(draft.record_id);
      for (const kind of kinds) taskKeys.add(resumeKey(draft.record_id, kind));
    }
  }
  return { ids, taskKeys };
}

/** Load the resume index from a staging dir; a missing dir (fresh clone) yields an empty index. */
export function loadExistingDrafts(dir: string): ExistingDraftIndex {
  if (!existsSync(dir)) return { ids: new Set<string>(), taskKeys: new Set<string>() };
  const contents = readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => readFileSync(join(dir, name), "utf8"));
  return collectExistingDrafts(contents);
}

export interface SelectOptions {
  limit?: number;
  kind?: ResearchTaskKind | "both";
  existing?: ExistingDraftIndex;
  /** Block every task for these ids regardless of kind (stronger than existing.taskKeys). */
  existingIds?: Set<string>;
}

/**
 * Ranked targets: gap-bearing records with a parseable official_site,
 * collections desc then id asc; resume-skip and domain+kind dedupe applied.
 */
export function selectTargets(
  records: ResearchRecordLike[],
  collections: { members: { id: string }[] }[],
  options: SelectOptions = {},
): ResearchTask[] {
  const counts = buildCollectionCounts(collections);
  const wantKind = options.kind ?? "both";
  const tasks: ResearchTask[] = [];
  for (const record of records) {
    const officialSite = record.links?.official_site?.trim();
    if (!officialSite) continue;
    const domain = domainOf(officialSite);
    if (!domain) continue;
    const gaps: string[] = [];
    if (pricingTiersMissing(record)) gaps.push("pricing_missing_tiers");
    if (docsLinkMissing(record)) gaps.push("missing_docs_link");
    if (gaps.length === 0) continue;
    const origin = new URL(officialSite).origin;
    const push = (kind: ResearchTaskKind, hint: string) => {
      if (wantKind !== "both" && wantKind !== kind) return;
      if (options.existingIds?.has(record.id)) return;
      if (options.existing?.taskKeys.has(resumeKey(record.id, kind))) return;
      tasks.push({
        record_id: record.id,
        name: record.name ?? record.id,
        kind,
        domain,
        official_site: officialSite,
        target_url_hint: hint,
        collections: counts.get(record.id) ?? 0,
        gaps,
      });
    };
    if (gaps.includes("pricing_missing_tiers")) {
      push("pricing", record.links?.pricing?.trim() || `${origin}/pricing`);
    }
    if (gaps.includes("missing_docs_link")) push("docs", officialSite);
  }
  tasks.sort(
    (a, b) =>
      b.collections - a.collections ||
      (a.record_id < b.record_id ? -1 : a.record_id > b.record_id ? 1 : 0) ||
      (a.kind < b.kind ? -1 : a.kind > b.kind ? 1 : 0),
  );
  const deduped = dedupeTasks(tasks);
  return options.limit === undefined ? deduped : deduped.slice(0, Math.max(0, options.limit));
}

export const PRICING_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: {
    source_url: { type: "string" },
    tiers: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          price_usd_month: { type: ["number", "null"] },
          summary: { type: ["string", "null"] },
        },
        required: ["name", "price_usd_month", "summary"],
        additionalProperties: false,
      },
    },
  },
  required: ["source_url", "tiers"],
  additionalProperties: false,
};

export const DOCS_SCHEMA: Record<string, unknown> = {
  type: "object",
  properties: {
    source_url: { type: "string" },
    documentation_url: { type: "string" },
    summary: { type: "string" },
  },
  required: ["source_url", "documentation_url", "summary"],
  additionalProperties: false,
};

/** Build the MCP-shaped web-answers request for one task (fast mode, official page only). */
export function buildMcpRequest(task: ResearchTask): McpShapedRequest {
  const query =
    task.kind === "pricing"
      ? `Using only the official pricing page of ${task.name} (${task.official_site}), extract every pricing tier. For each tier give name, fixed monthly USD price (null if usage-based or custom, never guess), and a one-sentence summary. Return JSON matching the schema; summary must not be null.`
      : `Using only the official site of ${task.name} (${task.official_site}), find the official documentation/home page URL for this product. Return JSON matching the schema with the exact documentation URL and a one-sentence summary.`;
  return {
    tool: "web-answers",
    arguments: {
      query,
      urls: [task.target_url_hint],
      mode: "fast",
      schema_name: task.kind === "pricing" ? "pricing_tiers" : "documentation_link",
      schema: task.kind === "pricing" ? PRICING_SCHEMA : DOCS_SCHEMA,
    },
  };
}

export interface Clock {
  now(): number;
}
export interface Sleeper {
  sleep(ms: number): Promise<void>;
}

const realClock: Clock = { now: () => Date.now() };
const realSleeper: Sleeper = {
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
};

/**
 * Token bucket: capacity = one minute's budget, continuous refill, starts
 * empty so the first rolling minute never exceeds the rate (no startup
 * burst of `ratePerMinute` free requests). Injectable clock/sleep for tests.
 */
export class TokenBucketLimiter {
  private tokens: number;
  private lastRefillMs: number;

  constructor(
    private readonly ratePerMinute: number,
    private readonly clock: Clock = realClock,
    private readonly sleepFn: Sleeper = realSleeper,
  ) {
    // Integer >= 1 only: a fractional rate (< 1) caps the bucket below one
    // token, so acquire() could never reach a whole token and would deadlock.
    if (!Number.isInteger(ratePerMinute) || ratePerMinute < 1) {
      throw new RangeError(`ratePerMinute must be an integer >= 1, got ${ratePerMinute}`);
    }
    this.tokens = 0;
    this.lastRefillMs = clock.now();
  }

  private refill(): void {
    const now = this.clock.now();
    const elapsed = Math.max(0, now - this.lastRefillMs);
    this.lastRefillMs = now;
    this.tokens = Math.min(
      this.ratePerMinute,
      this.tokens + (elapsed * this.ratePerMinute) / 60000,
    );
  }

  async acquire(): Promise<void> {
    for (;;) {
      this.refill();
      if (this.tokens >= 1 - 1e-9) {
        this.tokens = Math.max(0, this.tokens - 1);
        return;
      }
      const deficit = 1 - this.tokens;
      const waitMs = Math.ceil((deficit * 60000) / this.ratePerMinute - 1e-9);
      await this.sleepFn.sleep(Math.max(1, waitMs));
    }
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function pickRequestId(raw: Record<string, unknown>): string | undefined {
  for (const key of ["context_request_id", "request_id", "requestId"]) {
    const value = raw[key];
    if (typeof value === "string" && value) return value;
  }
  return undefined;
}

function extractPayload(raw: unknown): Record<string, unknown> {
  const top = asRecord(raw) ?? {};
  for (const key of ["answer", "data", "result", "output"]) {
    const nested = asRecord(top[key]);
    if (nested && ("tiers" in nested || "documentation_url" in nested)) return nested;
  }
  return top;
}

function normalizePrice(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }
  return null;
}

/** Max tiers persisted per draft; transport output beyond this is truncated and flagged. */
export const MAX_TIERS_PER_DRAFT = 50;
/** Max chars persisted per tier name/summary; longer text is truncated and flagged. */
export const MAX_TIER_TEXT_CHARS = 500;

/**
 * Validate a transport-output URL before it is persisted: http(s) only and
 * credentialed URLs (userinfo present) are rejected outright — never
 * stripped-and-persisted — so no credential can reach a staging draft.
 * Returns the canonical href, or `null` when invalid.
 */
export function validateHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/** True when `url`'s host equals `domain` (www-insensitive) or is a subdomain of it. */
export function urlHostMatchesDomain(url: string, domain: string): boolean {
  const expected = domain
    .trim()
    .toLowerCase()
    .replace(/^www\./, "");
  if (!expected) return false;
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return host === expected || host.endsWith(`.${expected}`);
  } catch {
    return false;
  }
}

function capTierText(value: string): { text: string; truncated: boolean } {
  return value.length > MAX_TIER_TEXT_CHARS
    ? { text: value.slice(0, MAX_TIER_TEXT_CHARS), truncated: true }
    : { text: value, truncated: false };
}

/** Normalize a raw transport reply into a staging draft; incomplete tiers are dropped and confidence capped at low. */
export function normalizeDraft(
  task: ResearchTask,
  raw: unknown,
  pricingModelCurrent?: string | null,
): BatchDraft {
  const payload = extractPayload(raw);
  const top = asRecord(raw) ?? {};
  const requestId = pickRequestId(payload) ?? pickRequestId(top);
  const sourceCandidate = payload["source_url"];
  const validatedSourceRaw = validateHttpUrl(sourceCandidate);
  const validatedSource =
    validatedSourceRaw && urlHostMatchesDomain(validatedSourceRaw, task.domain)
      ? validatedSourceRaw
      : null;
  const fallbackRaw = validateHttpUrl(task.target_url_hint);
  const fallbackSource =
    fallbackRaw && urlHostMatchesDomain(fallbackRaw, task.domain) ? fallbackRaw : null;
  const sourceUrl = validatedSource ?? fallbackSource ?? "";
  // Invalid, credentialed, or off-domain (host != task.domain/subdomain) source URLs are rejected.
  const invalidSourceUrl =
    sourceUrl === "" ||
    (typeof sourceCandidate === "string" &&
      sourceCandidate.trim() !== "" &&
      validatedSource === null);

  const dropped: string[] = [];
  const tiers: TierDraft[] = [];
  let truncated = false;
  const rawTiersAll = Array.isArray(payload["tiers"]) ? payload["tiers"] : [];
  if (rawTiersAll.length > MAX_TIERS_PER_DRAFT) truncated = true;
  const rawTiers = truncated ? rawTiersAll.slice(0, MAX_TIERS_PER_DRAFT) : rawTiersAll;
  for (const entry of rawTiers) {
    const tier = asRecord(entry);
    const cappedName = capTierText(typeof tier?.["name"] === "string" ? tier["name"].trim() : "");
    const cappedSummary = capTierText(
      typeof tier?.["summary"] === "string" ? tier["summary"].trim() : "",
    );
    if (cappedName.truncated || cappedSummary.truncated) truncated = true;
    const { text: name } = cappedName;
    const { text: summary } = cappedSummary;
    if (!name || !summary) {
      dropped.push(name || "(unnamed)");
      continue;
    }
    tiers.push({ name, price_usd_month: normalizePrice(tier?.["price_usd_month"]), summary });
  }

  let docsUrl: string | null = null;
  let invalidDocsUrl = false;
  if (task.kind === "docs" && typeof payload["documentation_url"] === "string") {
    const candidate = payload["documentation_url"];
    const validatedDocs = validateHttpUrl(candidate);
    docsUrl =
      validatedDocs && urlHostMatchesDomain(validatedDocs, task.domain) ? validatedDocs : null;
    invalidDocsUrl = docsUrl === null && candidate.trim() !== "";
  }
  const docsMissing = task.kind === "docs" && docsUrl === null;
  const provided = typeof payload["confidence"] === "string" ? payload["confidence"] : null;
  const incomplete =
    dropped.length > 0 ||
    truncated ||
    invalidSourceUrl ||
    invalidDocsUrl ||
    docsMissing ||
    (task.kind === "pricing" && tiers.length === 0);
  const confidence = incomplete ? "low" : (provided ?? "low");
  const notes: string[] = [
    "Draft only — verify against the official page before applying to the catalog record.",
  ];
  if (dropped.length > 0) {
    notes.push(`Dropped incomplete tier(s) with null/missing summary: ${dropped.join(", ")}.`);
  }
  if (task.kind === "pricing" && tiers.length === 0) {
    notes.push("No complete tiers returned; re-research before applying.");
  }
  if (truncated) {
    notes.push(
      `Truncated transport output to caps (max ${MAX_TIERS_PER_DRAFT} tiers, max ${MAX_TIER_TEXT_CHARS} chars per tier name/summary).`,
    );
  }
  if (invalidSourceUrl) {
    notes.push(
      "Rejected invalid, non-http(s), credentialed, or off-domain source URL from transport output; fell back to the task URL hint.",
    );
  }
  if (invalidDocsUrl) {
    notes.push(
      "Rejected invalid, non-http(s), credentialed, or off-domain documentation URL from transport output.",
    );
  } else if (docsMissing) {
    notes.push("No documentation URL returned; re-research before applying.");
  }

  return {
    record_id: task.record_id,
    task_kind: task.kind,
    ...(pricingModelCurrent !== undefined ? { pricing_model_current: pricingModelCurrent } : {}),
    confidence,
    source_url: sourceUrl,
    ...(requestId ? { context_request_id: requestId } : {}),
    tiers_draft: tiers,
    ...(task.kind === "docs" ? { docs_url_draft: docsUrl } : {}),
    review_note: notes.join(" "),
  };
}

/** Sequential batch execution: limiter first, then one transport call at a time. Errors become low-confidence drafts. */
export async function runBatch(
  tasks: ResearchTask[],
  transport: ContextDevTransport,
  limiter: TokenBucketLimiter,
  pricingModelById: Map<string, string | null> = new Map(),
): Promise<BatchDraft[]> {
  const drafts: BatchDraft[] = [];
  for (const task of tasks) {
    await limiter.acquire();
    try {
      const raw = await transport(buildMcpRequest(task));
      drafts.push(normalizeDraft(task, raw, pricingModelById.get(task.record_id) ?? null));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const validatedHint = validateHttpUrl(task.target_url_hint);
      const safeHint =
        validatedHint && urlHostMatchesDomain(validatedHint, task.domain) ? validatedHint : "";
      drafts.push({
        record_id: task.record_id,
        task_kind: task.kind,
        pricing_model_current: pricingModelById.get(task.record_id) ?? null,
        confidence: "low",
        source_url: safeHint,
        tiers_draft: [],
        ...(task.kind === "docs" ? { docs_url_draft: null } : {}),
        review_note: `Transport error: ${message.slice(0, 200)}`,
      });
    }
  }
  return drafts;
}

export const MAX_RATE_PER_MINUTE = 30;

export interface CliOptions {
  limit: number;
  rate: number;
  kind: ResearchTaskKind | "both";
  date: string;
  execute: boolean;
  outPath: string | null;
}

export function parseCliArgs(argv: string[], defaultDate: string): CliOptions {
  const options: CliOptions = {
    limit: 5,
    rate: MAX_RATE_PER_MINUTE,
    kind: "both",
    date: defaultDate,
    execute: false,
    outPath: null,
  };
  const needValue = (flag: string, value: string | undefined): string => {
    if (!value) throw new Error(`${flag} requires a value`);
    if (value.startsWith("--")) {
      throw new Error(`${flag} value must not start with -- (got ${value})`);
    }
    return value;
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    // Split on the FIRST "=" only, so --out=a=b keeps "a=b" intact.
    const eqIndex = arg.indexOf("=");
    const flag = eqIndex >= 0 ? arg.slice(0, eqIndex) : arg;
    const inline = eqIndex >= 0 ? arg.slice(eqIndex + 1) : undefined;
    const value = (name: string): string => {
      if (inline !== undefined) return needValue(name, inline);
      i += 1;
      return needValue(name, argv[i]);
    };
    switch (flag) {
      case "--dry-run":
        if (inline !== undefined) {
          throw new Error(`--dry-run does not accept a value (got ${inline})`);
        }
        options.execute = false;
        break;
      case "--execute":
        if (inline !== undefined) {
          throw new Error(`--execute does not accept a value (got ${inline})`);
        }
        options.execute = true;
        break;
      case "--limit":
        options.limit = Number(value(flag));
        break;
      case "--rate":
        options.rate = Number(value(flag));
        break;
      case "--kind": {
        const kind = value(flag);
        if (kind !== "pricing" && kind !== "docs" && kind !== "both") {
          throw new Error(`--kind must be pricing|docs|both, got ${kind}`);
        }
        options.kind = kind;
        break;
      }
      case "--date":
        options.date = value(flag);
        break;
      case "--out":
        options.outPath = value(flag);
        break;
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  if (!Number.isInteger(options.limit) || options.limit < 0) {
    throw new Error(`--limit must be a non-negative integer, got ${options.limit}`);
  }
  if (!Number.isInteger(options.rate) || options.rate < 1) {
    throw new Error(`--rate must be an integer >= 1, got ${options.rate}`);
  }
  if (options.rate > MAX_RATE_PER_MINUTE) {
    throw new Error(`--rate ${options.rate} exceeds the ${MAX_RATE_PER_MINUTE}/min budget`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(options.date)) {
    throw new Error(`--date must be YYYY-MM-DD, got ${options.date}`);
  }
  return options;
}

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

async function main(): Promise<void> {
  const options = parseCliArgs(process.argv.slice(2), new Date().toISOString().slice(0, 10));
  const records = readJson<ResearchRecordLike[]>("generated/catalog.json");
  const collections = readJson<{ members: { id: string }[] }[]>(
    "generated/indexes/collections.json",
  );
  const stagingDir = "staging/context-research";
  const existing = loadExistingDrafts(stagingDir);
  const allTasks = selectTargets(records, collections, { kind: options.kind, existing });
  const tasks = selectTargets(records, collections, {
    kind: options.kind,
    existing,
    limit: options.limit,
  });
  const write = (line: string) => process.stdout.write(`${line}\n`);
  write(
    `mode=${options.execute ? "execute" : "dry-run"} rate=${options.rate}/min eligible_tasks=${allTasks.length} planned=${tasks.length} resumed_skipped_ids=${existing.ids.size}`,
  );
  if (!options.execute) {
    for (const task of tasks) {
      const request = buildMcpRequest(task);
      write(
        JSON.stringify({
          record_id: task.record_id,
          kind: task.kind,
          domain: task.domain,
          gaps: task.gaps,
          collections: task.collections,
          tool: request.tool,
          arguments: request.arguments,
        }),
      );
    }
    write("dry-run: no network calls made, no files written");
    return;
  }
  throw new Error(
    "no verified Context.dev transport in repo (REST endpoint shape unverified); " +
      "inject one via runBatch() library API or verify the endpoint first — refusing to guess",
  );
}

export function writeBatchFile(path: string, date: string, drafts: BatchDraft[]): void {
  const body = {
    generated_at: date,
    method:
      "Context.dev web-answers (fast, official page only) via injected transport; drafts only — apply after human review. Rate budget: <=30 requests/min, sequential.",
    drafts,
  };
  writeFileSync(path, `${JSON.stringify(body, null, 2)}\n`);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main().catch((error: unknown) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  });
}
