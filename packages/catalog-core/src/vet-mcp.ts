/**
 * MCP server vetting core (`vet_mcp`): deterministic, static-only checks over
 * catalog facts and caller-supplied tool definitions.
 *
 * Semantics and limits:
 * - Static catalog facts only. Live server behavior is NOT verified: no
 *   handshake is performed and tool definitions are taken as supplied by the
 *   caller (for example from a consented, list-only handshake elsewhere).
 * - This library never executes MCP servers. Following mcp-scan's
 *   consent-gated execution principle, spawning a server to list its tools
 *   is the caller's explicit, consented step; `vetMcpServer` only inspects
 *   records and plain data.
 * - Verdicts: "warn" on positive negative evidence (tool-name collisions
 *   involving this server, pinning drift, publisher mismatch); "unknown"
 *   when the catalog cannot vouch (record not found or ambiguous, publisher
 *   unverifiable from record fields) — unknown does NOT mean safe; "pass"
 *   only when a record resolves, its publisher matches the record's
 *   maintainer identity, and no negative signal fires.
 * - Fingerprints are SHA-256 over a canonical JSON form (see
 *   `canonicalToolJson`): object keys sorted recursively, `required[]`
 *   sorted, strings NFC-normalized, volatile `_meta` keys stripped,
 *   `description`/`annotations` normalized absent ≡ null, tools sorted by
 *   name. Description changes count: descriptions are the LLM's
 *   instructions, so a wording-only change is still drift.
 *
 * Description-quality dimensions (TDQS-style, per-dimension only):
 * `checkToolDimensions` rates `description_presence_and_length`,
 * `schema_completeness`, `annotation_hygiene`, and `naming_consistency`
 * as pass/warn/fail with evidence tool names. Dimensions NEVER aggregate
 * into a single score, and they do not feed the verdict/`reasons` above —
 * they are reported alongside so callers compose their own policy.
 *
 * Lock integration: when observed tools are supplied, `vetMcpServer`
 * emits `lock_tool_pins` — one `LockToolPin` per tool (fingerprint, exact
 * version from the resolved record's `recommended_version ??
 * latest_stable`, else null; source = record id / caller identity, else
 * null). Pure `buildLockToolPins` produces the same pins for lock writers;
 * `formatToolchainLockJson` (onboarding.ts) embeds them as `tool_pins`
 * when supplied.
 */
import { canonicalJson } from "@toolchain-run/catalog-schema/security";
import { buildVetting } from "./firewall.js";
import type { CatalogRecord } from "./types.js";

/** JSON-shaped MCP tool definition as returned by a list-tools handshake. */
export type ToolLike = {
  name: string;
  description?: string | null;
  inputSchema?: unknown;
  annotations?: unknown;
  [key: string]: unknown;
};

/**
 * Synchronous string hash returning a hex fingerprint. Inject a platform
 * implementation (for example `node:crypto` in Node-only callers) to replace
 * the built-in pure-TS SHA-256; outputs must be compared only within one
 * hash function.
 */
export type ToolHashFn = (canonical: string) => string;

/**
 * Per-tool pin for a StackLock `tools` array (see header). `fingerprint` is
 * the per-tool canonical fingerprint (`toolFingerprints`). `version` is the
 * exact pinned version when known (record `recommended_version ??
 * latest_stable`, or caller-supplied), else null — never invented; `source`
 * is the provenance identity (resolved record id or caller identity), else
 * null. Both fields are optional only for backward compatibility with pins
 * minted before they existed; `buildLockToolPins` always sets them.
 */
export type LockToolPin = {
  name: string;
  fingerprint: string;
  version?: string | null;
  source?: string | null;
};

export type BuildLockToolPinsOptions = {
  /** Exact pinned version to stamp on every pin; blank/absent becomes null. */
  version?: string | null;
  /** Provenance identity to stamp on every pin; blank/absent becomes null. */
  source?: string | null;
  /** Hash override; defaults to the built-in synchronous SHA-256. */
  hashFn?: ToolHashFn;
};

export type ToolDescriptionDimensionName =
  | "description_presence_and_length"
  | "schema_completeness"
  | "annotation_hygiene"
  | "naming_consistency";

export type ToolDimensionStatus = "pass" | "warn" | "fail";

/**
 * One TDQS-style dimension verdict over caller-supplied tool definitions.
 * `tools` lists offending tool names (empty on pass); `detail` is the
 * human-readable evidence. There is deliberately no score field anywhere.
 */
export type ToolDescriptionDimension = {
  dimension: ToolDescriptionDimensionName;
  status: ToolDimensionStatus;
  detail: string;
  tools: string[];
};

export type ToolPinningFindingCode = "lock-tool-added" | "lock-tool-removed" | "lock-tool-changed";

export type ToolPinningFinding = {
  code: ToolPinningFindingCode;
  tool: string;
  detail: string;
};

export type PublisherVerdict = "match" | "mismatch" | "unknown";

export type PublisherMatch = {
  verdict: PublisherVerdict;
  reasons: string[];
};

/** Server identity plus its advertised tool names, for collision checks. */
export type ToolNameServer = {
  id: string;
  tools: string[];
};

export type ToolCollision = {
  tool: string;
  server_ids: string[];
};

export type VetMcpVerdict = "pass" | "warn" | "unknown";

export type VetMcpServerOptions = {
  /** Exact catalog id; takes precedence over `name`. */
  id?: string | null;
  /** Case-insensitive name/alias/id-suffix lookup when `id` does not resolve. */
  name?: string | null;
  /** Observed tool definitions (from a consented list-tools handshake). */
  configuredTools?: ToolLike[];
  /** Previously pinned per-tool fingerprints to compare `configuredTools` against. */
  pinnedTools?: LockToolPin[];
  /** Other configured servers, for tool-name collision (shadowing) checks. */
  peerServers?: ToolNameServer[];
  /** Hash override; defaults to the built-in synchronous SHA-256. */
  hashFn?: ToolHashFn;
};

export type VetMcpResult = {
  record_id: string | null;
  verdict: VetMcpVerdict;
  reasons: string[];
  publisher: PublisherMatch;
  vetting: Record<string, unknown> | null;
  collisions: ToolCollision[];
  pinning_findings: ToolPinningFinding[];
  /**
   * Per-dimension description-quality results over `configuredTools`, in
   * fixed dimension order. Empty when no tools were supplied (not
   * evaluated). Never aggregated into a score; does not affect `verdict`.
   */
  dimensions: ToolDescriptionDimension[];
  /** Aggregate fingerprint of `configuredTools`; absent when none supplied. */
  fingerprint?: string;
  /** Lock-ready per-tool pins for `configuredTools`; absent when none supplied. */
  lock_tool_pins?: LockToolPin[];
};

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr32(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

/**
 * Synchronous SHA-256 hex digest (FIPS 180-4) over the UTF-8 encoding of
 * `input`. `crypto.subtle` is async and `node:crypto` is unavailable in
 * browser bundles of catalog-core, so the default fingerprint path uses
 * this compact pure-TS implementation; callers may inject `hashFn` to use
 * a platform implementation instead.
 */
export function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLength = bytes.length * 8;
  const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLength);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000));
  view.setUint32(paddedLength - 4, bitLength >>> 0);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let i = 0; i < 16; i += 1) w[i] = view.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i += 1) {
      const w15 = w[i - 15] ?? 0;
      const w2 = w[i - 2] ?? 0;
      const s0 = rotr32(w15, 7) ^ rotr32(w15, 18) ^ (w15 >>> 3);
      const s1 = rotr32(w2, 17) ^ rotr32(w2, 19) ^ (w2 >>> 10);
      w[i] = ((w[i - 16] ?? 0) + s0 + (w[i - 7] ?? 0) + s1) >>> 0;
    }
    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;
    for (let i = 0; i < 64; i += 1) {
      const sum1 = rotr32(e, 6) ^ rotr32(e, 11) ^ rotr32(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + sum1 + ch + (SHA256_K[i] ?? 0) + (w[i] ?? 0)) >>> 0;
      const sum0 = rotr32(a, 2) ^ rotr32(a, 13) ^ rotr32(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (sum0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((part) => (part >>> 0).toString(16).padStart(8, "0"))
    .join("");
}

function cmpStr(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Recursively NFC-normalize strings, sort `required[]`, drop `_meta`/undefined. */
function normalizeForCanonical(value: unknown): unknown {
  if (typeof value === "string") return value.normalize("NFC");
  if (value === undefined || typeof value === "function" || typeof value === "symbol") return null;
  if (typeof value === "bigint") return null;
  if (Array.isArray(value)) return value.map((item) => normalizeForCanonical(item));
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [rawKey, val] of Object.entries(value)) {
      if (val === undefined) continue;
      const key = rawKey.normalize("NFC");
      if (key === "_meta") continue;
      if (key === "required" && Array.isArray(val)) {
        out[key] = val
          .map((item) => normalizeForCanonical(item))
          .sort((x, y) =>
            cmpStr(
              typeof x === "string" ? x : canonicalJson(x),
              typeof y === "string" ? y : canonicalJson(y),
            ),
          );
        continue;
      }
      out[key] = normalizeForCanonical(val);
    }
    return out;
  }
  return value;
}

function normalizeTool(tool: ToolLike): Record<string, unknown> {
  const normalized = normalizeForCanonical(tool) as Record<string, unknown>;
  if (!("description" in normalized)) normalized["description"] = null;
  if (!("annotations" in normalized)) normalized["annotations"] = null;
  return normalized;
}

function toolNameOf(tool: Record<string, unknown>): string {
  return typeof tool["name"] === "string" ? tool["name"] : "";
}

function normalizedSortedTools(tools: ToolLike[]): Record<string, unknown>[] {
  const normalized = tools.map((tool) => normalizeTool(tool));
  normalized.sort(
    (a, b) => cmpStr(toolNameOf(a), toolNameOf(b)) || cmpStr(canonicalJson(a), canonicalJson(b)),
  );
  return normalized;
}

/**
 * Canonical JSON form of a tool list: tools sorted by name, keys sorted
 * recursively (via catalog-schema `canonicalJson`), `required[]` sorted,
 * strings NFC-normalized, `_meta` stripped, undefined dropped, and
 * `description`/`annotations` normalized absent ≡ null. Inputs must be
 * JSON-shaped; non-JSON values normalize to null/dropped.
 */
export function canonicalToolJson(tools: ToolLike[]): string {
  return canonicalJson(normalizedSortedTools(tools));
}

/** SHA-256 hex fingerprint of the canonical tool list (see `canonicalToolJson`). */
export function canonicalToolFingerprint(
  tools: ToolLike[],
  hashFn: ToolHashFn = sha256Hex,
): string {
  return hashFn(canonicalToolJson(tools));
}

/**
 * Per-tool fingerprints keyed by (NFC-normalized) tool name. Each value is
 * the aggregate fingerprint of the single-tool list, so a pinned value can
 * be recomputed with `canonicalToolFingerprint([tool])`. Duplicate tool
 * names in one list are malformed; the canonically last definition wins.
 */
export function toolFingerprints(
  tools: ToolLike[],
  hashFn: ToolHashFn = sha256Hex,
): Map<string, string> {
  const fingerprints = new Map<string, string>();
  for (const tool of normalizedSortedTools(tools)) {
    fingerprints.set(toolNameOf(tool), hashFn(canonicalJson([tool])));
  }
  return fingerprints;
}

function shortFingerprint(fingerprint: string): string {
  return fingerprint.slice(0, 12);
}

/**
 * Compare currently observed tools against pinned per-tool fingerprints.
 * Names are NFC-normalized before comparison; findings are sorted by tool.
 */
export function checkToolPinning(
  currentTools: ToolLike[],
  pinned: LockToolPin[],
  hashFn: ToolHashFn = sha256Hex,
): ToolPinningFinding[] {
  const current = toolFingerprints(currentTools, hashFn);
  const pinnedByName = new Map<string, string>();
  for (const pin of pinned) pinnedByName.set(pin.name.normalize("NFC"), pin.fingerprint);

  const findings: ToolPinningFinding[] = [];
  for (const [name, fingerprint] of pinnedByName) {
    if (!current.has(name)) {
      findings.push({
        code: "lock-tool-removed",
        tool: name,
        detail: `tool "${name}" is pinned (${shortFingerprint(fingerprint)}) but no longer present`,
      });
    }
  }
  for (const [name, fingerprint] of current) {
    const pinnedFingerprint = pinnedByName.get(name);
    if (pinnedFingerprint === undefined) {
      findings.push({
        code: "lock-tool-added",
        tool: name,
        detail: `tool "${name}" is present (${shortFingerprint(fingerprint)}) but not pinned`,
      });
    } else if (pinnedFingerprint !== fingerprint) {
      findings.push({
        code: "lock-tool-changed",
        tool: name,
        detail:
          `tool "${name}" fingerprint changed ` +
          `${shortFingerprint(pinnedFingerprint)} -> ${shortFingerprint(fingerprint)}`,
      });
    }
  }
  findings.sort((a, b) => cmpStr(a.tool, b.tool) || cmpStr(a.code, b.code));
  return findings;
}

/** Tool names advertised by more than one server (tool shadowing risk). */
export function toolNameCollisions(servers: ToolNameServer[]): ToolCollision[] {
  const byTool = new Map<string, Set<string>>();
  for (const server of servers) {
    for (const tool of new Set(server.tools)) {
      const ids = byTool.get(tool) ?? new Set<string>();
      ids.add(server.id);
      byTool.set(tool, ids);
    }
  }
  return [...byTool.entries()]
    .filter(([, ids]) => ids.size > 1)
    .map(([tool, ids]) => ({ tool, server_ids: [...ids].sort(cmpStr) }))
    .sort((a, b) => cmpStr(a.tool, b.tool));
}

/** Minimum trimmed description length for `description_presence_and_length`. */
export const MIN_TOOL_DESCRIPTION_LENGTH = 20;

const DESTRUCTIVE_NAME_TOKENS = new Set([
  "delete",
  "remove",
  "drop",
  "destroy",
  "purge",
  "erase",
  "truncate",
]);

const MUTATING_NAME_TOKENS = new Set([
  "write",
  "update",
  "create",
  "insert",
  "modify",
  "edit",
  "upload",
  "send",
  "execute",
  "put",
  "post",
  "patch",
]);

const READONLY_NAME_TOKENS = new Set([
  "get",
  "list",
  "search",
  "read",
  "find",
  "query",
  "describe",
  "fetch",
  "lookup",
  "check",
  "view",
  "show",
]);

const EXTERNAL_NAME_TOKENS = new Set([
  "fetch",
  "http",
  "https",
  "request",
  "web",
  "browse",
  "download",
  "upload",
  "search",
  "external",
  "url",
  "remote",
  "send",
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** NFC-normalized tool name; non-string names (untyped callers) become "". */
function rawToolName(tool: ToolLike): string {
  const name: unknown = tool?.name;
  return typeof name === "string" ? name.normalize("NFC") : "";
}

/** Split a tool name into lowercase tokens on camelCase and non-alphanumerics. */
function nameTokens(name: string): string[] {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token !== "");
}

function quoted(names: readonly string[]): string {
  return names.map((name) => `"${name}"`).join(", ");
}

/**
 * TDQS-style per-dimension description-quality checks over caller-supplied
 * tool definitions (pure). Each dimension is pass/warn/fail with evidence
 * (`tools` = offending names, `detail` = why); dimensions are NEVER
 * aggregated into a score.
 *
 * - `description_presence_and_length`: warn per tool with a missing/blank
 *   description or one shorter than 20 trimmed chars.
 * - `schema_completeness`: warn per tool with a missing `inputSchema`, no
 *   `properties`, or empty `properties`.
 * - `annotation_hygiene`: warn per tool whose annotations contradict name
 *   hints — destructive-named (delete/remove/…) without `destructiveHint`,
 *   mutating-named (write/update/…) with `readOnlyHint`, read-named
 *   (get/list/search/…) with `destructiveHint`, `openWorldHint` without an
 *   external-facing name token, or `readOnlyHint` + `destructiveHint` both
 *   true. Name hints are heuristics over camelCase-split name tokens.
 * - `naming_consistency`: fail on duplicate (NFC-normalized) names or empty
 *   names; case-distinct names are distinct.
 *
 * An empty tool list vacuously passes every dimension — that means "no
 * offenders found", not a quality endorsement.
 */
export function checkToolDimensions(tools: readonly ToolLike[]): ToolDescriptionDimension[] {
  const names = tools.map((tool) => rawToolName(tool));

  const descOffenders: string[] = [];
  const descParts: string[] = [];
  tools.forEach((tool, i) => {
    const name = names[i] ?? "";
    const raw: unknown = tool?.description;
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    if (trimmed === "") {
      descOffenders.push(name);
      descParts.push(`missing description: "${name}"`);
    } else if (trimmed.length < MIN_TOOL_DESCRIPTION_LENGTH) {
      descOffenders.push(name);
      descParts.push(
        `description too short (${trimmed.length} chars, <${MIN_TOOL_DESCRIPTION_LENGTH}): "${name}"`,
      );
    }
  });

  const schemaOffenders: string[] = [];
  const schemaParts: string[] = [];
  tools.forEach((tool, i) => {
    const name = names[i] ?? "";
    const schema: unknown = tool?.inputSchema;
    if (!isPlainObject(schema)) {
      schemaOffenders.push(name);
      schemaParts.push(`missing inputSchema: "${name}"`);
    } else if (!isPlainObject(schema["properties"])) {
      schemaOffenders.push(name);
      schemaParts.push(`inputSchema has no properties: "${name}"`);
    } else if (Object.keys(schema["properties"]).length === 0) {
      schemaOffenders.push(name);
      schemaParts.push(`inputSchema has empty properties: "${name}"`);
    }
  });

  const annotationOffenders: string[] = [];
  const annotationParts: string[] = [];
  tools.forEach((tool, i) => {
    const name = names[i] ?? "";
    const tokens = nameTokens(name);
    const has = (set: ReadonlySet<string>): boolean => tokens.some((token) => set.has(token));
    const annotations: unknown = tool?.annotations;
    const ann = isPlainObject(annotations) ? annotations : null;
    const readOnly = ann?.["readOnlyHint"] === true;
    const destructive = ann?.["destructiveHint"] === true;
    const openWorld = ann?.["openWorldHint"] === true;
    const parts: string[] = [];
    if (readOnly && destructive) {
      parts.push(
        `contradictory annotations (readOnlyHint and destructiveHint both true): "${name}"`,
      );
    }
    if (has(DESTRUCTIVE_NAME_TOKENS) && !destructive) {
      parts.push(`destructive-named tool without destructiveHint: "${name}"`);
    }
    if (has(MUTATING_NAME_TOKENS) && readOnly) {
      parts.push(`mutating-named tool declares readOnlyHint: "${name}"`);
    }
    if (has(READONLY_NAME_TOKENS) && destructive) {
      parts.push(`read-named tool declares destructiveHint: "${name}"`);
    }
    if (openWorld && !has(EXTERNAL_NAME_TOKENS)) {
      parts.push(`openWorldHint without external-facing name hint: "${name}"`);
    }
    if (parts.length > 0) {
      annotationOffenders.push(name);
      annotationParts.push(...parts);
    }
  });

  const nameCounts = new Map<string, number>();
  let emptyNameCount = 0;
  for (const name of names) {
    if (name.trim() === "") emptyNameCount += 1;
    else nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);
  }
  const namingOffenders: string[] = [];
  const namingParts: string[] = [];
  if (emptyNameCount > 0) {
    namingOffenders.push("(empty name)");
    namingParts.push(`empty tool name (×${emptyNameCount})`);
  }
  for (const name of [...nameCounts.keys()].sort(cmpStr)) {
    const count = nameCounts.get(name) ?? 0;
    if (count > 1) {
      namingOffenders.push(name);
      namingParts.push(`duplicate tool name "${name}" ×${count}`);
    }
  }

  const passDetail = (label: string): string =>
    `${label} ok for ${tools.length} tool(s): ${quoted(names)}`;
  return [
    {
      dimension: "description_presence_and_length",
      status: descOffenders.length > 0 ? "warn" : "pass",
      detail:
        descParts.length > 0
          ? descParts.join("; ")
          : passDetail(`descriptions present and >=${MIN_TOOL_DESCRIPTION_LENGTH} chars`),
      tools: descOffenders,
    },
    {
      dimension: "schema_completeness",
      status: schemaOffenders.length > 0 ? "warn" : "pass",
      detail:
        schemaParts.length > 0 ? schemaParts.join("; ") : passDetail("inputSchema properties"),
      tools: schemaOffenders,
    },
    {
      dimension: "annotation_hygiene",
      status: annotationOffenders.length > 0 ? "warn" : "pass",
      detail:
        annotationParts.length > 0
          ? annotationParts.join("; ")
          : passDetail("annotations consistent with name hints"),
      tools: annotationOffenders,
    },
    {
      dimension: "naming_consistency",
      status: namingParts.length > 0 ? "fail" : "pass",
      detail: namingParts.length > 0 ? namingParts.join("; ") : passDetail("names unique"),
      tools: namingOffenders,
    },
  ];
}

/**
 * Emit one `LockToolPin` per tool, sorted by name: per-tool fingerprint
 * (`toolFingerprints` semantics — for duplicate names the canonically last
 * definition wins; see the `naming_consistency` dimension for flagging
 * that), plus the caller-supplied exact `version` and `source` (null when
 * unknown — honest unknown, never invented).
 */
export function buildLockToolPins(
  tools: readonly ToolLike[],
  opts: BuildLockToolPinsOptions = {},
): LockToolPin[] {
  const version =
    typeof opts.version === "string" && opts.version.trim() ? opts.version.trim() : null;
  const source = typeof opts.source === "string" && opts.source.trim() ? opts.source.trim() : null;
  return [...toolFingerprints([...tools], opts.hashFn ?? sha256Hex).entries()]
    .sort(([a], [b]) => cmpStr(a, b))
    .map(([name, fingerprint]) => ({ name, fingerprint, version, source }));
}

/** Exact pinned version from record facts: recommended, else latest stable. */
function exactRecordVersion(record: CatalogRecord): string | null {
  const version = record.versions?.recommended_version ?? record.versions?.latest_stable;
  return typeof version === "string" && version.trim() ? version.trim() : null;
}

const GENERIC_TOKENS = new Set([
  "mcp",
  "server",
  "servers",
  "client",
  "official",
  "the",
  "a",
  "an",
  "inc",
  "llc",
  "ltd",
  "corp",
  "corporation",
  "co",
  "company",
  "www",
  "gmbh",
  "sro",
  "bv",
  "pty",
  "llp",
  "software",
  "technology",
  "technologies",
  "tech",
  "labs",
  "com",
  "org",
  "net",
  "io",
  "dev",
  "ai",
]);

const HOSTING_DOMAINS = new Set([
  "github.io",
  "gitlab.io",
  "pages.dev",
  "vercel.app",
  "netlify.app",
  "readthedocs.io",
  "npmjs.com",
  "pypi.org",
]);

const MULTI_LABEL_SUFFIXES = new Set(["co.uk", "com.au", "co.nz", "com.br", "co.jp", "co.in"]);

function identityTokens(value: string): string[] {
  return value
    .normalize("NFC")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 2 && !/^\d+$/.test(token) && !GENERIC_TOKENS.has(token));
}

function alnumOnly(value: string): string {
  return value
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function parseUrl(value: string | null | undefined): URL | null {
  const raw = value?.trim();
  if (!raw) return null;
  try {
    return new URL(raw);
  } catch {
    try {
      return new URL(`https://${raw}`);
    } catch {
      return null;
    }
  }
}

function registrableDomain(hostname: string): string {
  const labels = hostname
    .toLowerCase()
    .replace(/\.$/, "")
    .split(".")
    .filter((label) => label !== "");
  if (labels.length <= 2) return labels.join(".");
  const lastTwo = labels.slice(-2).join(".");
  return MULTI_LABEL_SUFFIXES.has(lastTwo) ? labels.slice(-3).join(".") : lastTwo;
}

function domainMainLabel(hostname: string): string | null {
  return registrableDomain(hostname).split(".")[0] ?? null;
}

function firstPathSegment(rawUrl: string): string | null {
  const raw = rawUrl.trim();
  if (!raw) return null;
  if (raw.includes("://")) {
    try {
      return new URL(raw).pathname.split("/").filter((part) => part !== "")[0] ?? null;
    } catch {
      return null;
    }
  }
  const parts = raw.split("/").filter((part) => part !== "");
  const first = parts[0];
  if (!first) return null;
  if (parts.length >= 2 && !first.includes(".")) return first;
  const url = parseUrl(raw);
  return url ? (url.pathname.split("/").filter((part) => part !== "")[0] ?? null) : null;
}

type PublisherSignal = {
  kind: "official_site" | "repository";
  label: string;
  tokens: Set<string>;
};

function publisherSignals(record: CatalogRecord): { signals: PublisherSignal[]; notes: string[] } {
  const signals: PublisherSignal[] = [];
  const notes: string[] = [];

  const siteUrl = parseUrl(record.links?.official_site);
  if (siteUrl) {
    const domain = registrableDomain(siteUrl.hostname);
    if (HOSTING_DOMAINS.has(domain)) {
      notes.push(
        `official_site host "${siteUrl.hostname}" is a shared hosting domain; skipped as publisher signal`,
      );
    } else {
      const label = domainMainLabel(siteUrl.hostname);
      if (label)
        signals.push({ kind: "official_site", label, tokens: new Set(identityTokens(label)) });
    }
  }

  const owner =
    (record.links?.repository ? firstPathSegment(record.links.repository) : null) ??
    (record.external_ids?.github_repo ? firstPathSegment(record.external_ids.github_repo) : null);
  if (owner) {
    signals.push({ kind: "repository", label: owner, tokens: new Set(identityTokens(owner)) });
  }

  return { signals, notes };
}

function signalMatchesPublisher(
  signal: PublisherSignal,
  publisherTokens: Set<string>,
  publisherRaw: string,
): boolean {
  if ([...signal.tokens].some((token) => publisherTokens.has(token))) return true;
  const signalRaw = alnumOnly(signal.label);
  return signalRaw !== "" && signalRaw === publisherRaw;
}

/**
 * Honest publisher heuristic from record fields only: the maintainer name
 * (plus its URL domain label) is the known publisher; `official_site`
 * registrable-domain label and repository owner are the signals compared
 * against it. "match" requires a token overlap; "mismatch" requires a
 * company/foundation maintainer plus at least one signal with zero overlap
 * on every present signal; everything else is "unknown". Shared hosting
 * domains (github.io, vercel.app, …) are not signals. Never guesses.
 */
export function publisherMatch(record: CatalogRecord): PublisherMatch {
  const maintainer = record.maintainer;
  const publisherTokens = new Set<string>(maintainer ? identityTokens(maintainer.name) : []);
  const maintainerUrl = parseUrl(maintainer?.url);
  const maintainerUrlLabel = maintainerUrl ? domainMainLabel(maintainerUrl.hostname) : null;
  if (maintainerUrlLabel) {
    for (const token of identityTokens(maintainerUrlLabel)) publisherTokens.add(token);
    publisherTokens.add(alnumOnly(maintainerUrlLabel));
  }
  publisherTokens.delete("");

  if (!maintainer || publisherTokens.size === 0) {
    return {
      verdict: "unknown",
      reasons: [
        maintainer
          ? "maintainer field yields no usable publisher tokens; publisher cannot be verified"
          : "no maintainer field on record; publisher cannot be verified from catalog facts",
      ],
    };
  }

  const publisherRaw = alnumOnly(maintainer.name);
  const { signals, notes } = publisherSignals(record);
  const maintainerLabel = `"${maintainer.name}"`;

  if (signals.length === 0) {
    return {
      verdict: "unknown",
      reasons: [
        `maintainer ${maintainerLabel} is known but the record has no usable official_site/repository publisher signal`,
        ...notes,
      ],
    };
  }

  const matched = signals.filter((signal) =>
    signalMatchesPublisher(signal, publisherTokens, publisherRaw),
  );
  const unmatched = signals.filter(
    (signal) => !signalMatchesPublisher(signal, publisherTokens, publisherRaw),
  );

  if (matched.length > 0) {
    return {
      verdict: "match",
      reasons: [
        ...matched.map(
          (signal) => `${signal.kind} "${signal.label}" matches maintainer ${maintainerLabel}`,
        ),
        ...unmatched.map(
          (signal) =>
            `${signal.kind} "${signal.label}" does not match maintainer ${maintainerLabel} (other signal matched)`,
        ),
        ...notes,
      ],
    };
  }

  if (maintainer.type !== "company" && maintainer.type !== "foundation") {
    return {
      verdict: "unknown",
      reasons: [
        `maintainer type is ${maintainer.type}; a handle/domain with zero token overlap does not establish a different publisher`,
        ...signals.map(
          (signal) =>
            `${signal.kind} "${signal.label}" has no token overlap with maintainer ${maintainerLabel}`,
        ),
        ...notes,
      ],
    };
  }

  return {
    verdict: "mismatch",
    reasons: [
      ...signals.map(
        (signal) =>
          `${signal.kind} "${signal.label}" has no token overlap with maintainer ${maintainerLabel}`,
      ),
      ...notes,
    ],
  };
}

function normKey(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function idSuffix(id: string): string {
  const idx = id.indexOf(":");
  return idx >= 0 ? id.slice(idx + 1) : id;
}

type VetResolution =
  | { kind: "resolved"; record: CatalogRecord }
  | { kind: "ambiguous"; label: string }
  | { kind: "not-found"; label: string };

/** Exact id first, then case-insensitive name/alias/id/id-suffix (like firewall.ts). */
function resolveMcpRecord(
  records: readonly CatalogRecord[],
  opts: VetMcpServerOptions,
): VetResolution {
  const label = opts.id?.trim() ? opts.id.trim() : (opts.name?.trim() ?? "");
  if (opts.id) {
    const byId = records.find((record) => record.id === opts.id);
    if (byId) return { kind: "resolved", record: byId };
  }
  const key = normKey(opts.name ?? opts.id);
  if (!key) return { kind: "not-found", label: label || "(unspecified)" };
  const distinct = new Map<string, CatalogRecord>();
  for (const record of records) {
    const keys = [record.name, ...(record.aliases ?? []), record.id, idSuffix(record.id)];
    if (keys.some((candidate) => normKey(candidate) === key) && !distinct.has(record.id)) {
      distinct.set(record.id, record);
    }
  }
  if (distinct.size === 0) return { kind: "not-found", label };
  if (distinct.size > 1) return { kind: "ambiguous", label };
  const only = [...distinct.values()][0];
  return only ? { kind: "resolved", record: only } : { kind: "not-found", label };
}

/**
 * Vet one MCP server against catalog records. See the file header for
 * verdict semantics. Collisions are filtered to those involving this
 * server when its identity is known; pinning is checked only when both
 * `configuredTools` and `pinnedTools` are supplied. When `configuredTools`
 * is supplied, the result also carries per-dimension description-quality
 * results (`dimensions`, never aggregated, verdict-neutral) and lock-ready
 * per-tool pins (`lock_tool_pins`, exact record version + record-id source
 * when resolved, else null version + caller identity source).
 */
export function vetMcpServer(
  records: readonly CatalogRecord[],
  opts: VetMcpServerOptions = {},
): VetMcpResult {
  const hashFn = opts.hashFn ?? sha256Hex;
  const resolution = resolveMcpRecord(records, opts);
  const record = resolution.kind === "resolved" ? resolution.record : null;
  const publisher: PublisherMatch = record
    ? publisherMatch(record)
    : { verdict: "unknown", reasons: ["no catalog record resolved; publisher cannot be verified"] };

  const selfId = record?.id ?? opts.id?.trim() ?? opts.name?.trim() ?? null;
  const collisionServers: ToolNameServer[] = [...(opts.peerServers ?? [])];
  if (opts.configuredTools && selfId && !collisionServers.some((server) => server.id === selfId)) {
    collisionServers.unshift({
      id: selfId,
      tools: opts.configuredTools.map((tool) => tool.name),
    });
  }
  const allCollisions = toolNameCollisions(collisionServers);
  const collisions = selfId
    ? allCollisions.filter((collision) => collision.server_ids.includes(selfId))
    : allCollisions;

  const pinningFindings =
    opts.configuredTools && opts.pinnedTools
      ? checkToolPinning(opts.configuredTools, opts.pinnedTools, hashFn)
      : [];

  const reasons: string[] = [];
  if (resolution.kind === "not-found") {
    reasons.push(`no catalog record matches "${resolution.label}"; unknown does not mean safe`);
  } else if (resolution.kind === "ambiguous") {
    reasons.push(
      `"${resolution.label}" matches multiple catalog records; specify an exact id to resolve`,
    );
  }
  if (record && record.kind !== "mcp_server") {
    reasons.push(`resolved record ${record.id} is kind "${record.kind}", not "mcp_server"`);
  }
  if (publisher.verdict === "mismatch") {
    reasons.push(`publisher mismatch: ${publisher.reasons.join("; ")}`);
  } else if (publisher.verdict === "unknown" && record) {
    reasons.push(`publisher unknown: ${publisher.reasons[0] ?? "cannot be verified"}`);
  }
  for (const collision of collisions) {
    reasons.push(
      `tool name collision: "${collision.tool}" advertised by ${collision.server_ids.join(", ")}`,
    );
  }
  for (const finding of pinningFindings) {
    reasons.push(`${finding.code}: ${finding.detail}`);
  }
  if (opts.pinnedTools && !opts.configuredTools) {
    reasons.push("pinned tools supplied without configured tools; pinning not checked");
  }

  const hasWarnSignal =
    publisher.verdict === "mismatch" || collisions.length > 0 || pinningFindings.length > 0;
  let verdict: VetMcpVerdict;
  if (hasWarnSignal) {
    verdict = "warn";
  } else if (record && record.kind === "mcp_server" && publisher.verdict === "match") {
    verdict = "pass";
    reasons.push(
      "record found and publisher matches catalog maintainer; no collisions or pinning drift detected",
    );
  } else {
    verdict = "unknown";
  }
  reasons.push(
    "static catalog facts only; live server behavior not verified (this library never executes MCP servers)",
  );

  const result: VetMcpResult = {
    record_id: record?.id ?? null,
    verdict,
    reasons,
    publisher,
    vetting: record ? buildVetting(record) : null,
    collisions,
    pinning_findings: pinningFindings,
    dimensions: opts.configuredTools ? checkToolDimensions(opts.configuredTools) : [],
  };
  if (opts.configuredTools) {
    result.fingerprint = canonicalToolFingerprint(opts.configuredTools, hashFn);
    result.lock_tool_pins = buildLockToolPins(opts.configuredTools, {
      version: record ? exactRecordVersion(record) : null,
      source: selfId,
      hashFn,
    });
  }
  return result;
}
