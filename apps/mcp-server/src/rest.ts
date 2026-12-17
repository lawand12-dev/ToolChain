/**
 * Thin, deterministic REST JSON API (`/api/v1/*`) for non-MCP agents, curl,
 * ChatGPT Actions, LangGraph/AI SDK tools, and CI scripts.
 *
 * Backed by the exact same lazy SQLite `CatalogSource` and tool handlers as MCP.
 */
import { createHash } from "node:crypto";
import type { DependencyProposal, LicensePolicy, ManifestInput } from "@toolchain-run/catalog-core";
import { z } from "zod";
import { catalogMeta, withCatalog } from "./catalog-meta";
import type { CatalogSource } from "./source";
import {
  analyzeStackHealthTool,
  auditProjectManifestTool,
  checkDependenciesTool,
  compareResourcesTool,
  estimateStackCostTool,
  getCompatibilityTool,
  getEcosystemTool,
  getResource,
  getStackRecipeTool,
  mcpHealthSummaryTool,
  pinForTool,
  planMigrationTool,
  preflightTool,
  searchResources,
} from "./tools";

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
} as const;

function jsonResponse(body: unknown, status = 200, cacheControl?: string, etag?: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...JSON_HEADERS,
      ...(cacheControl ? { "Cache-Control": cacheControl } : { "Cache-Control": "no-store" }),
      ...(etag ? { ETag: etag } : {}),
    },
  });
}

function extractRestPath(request: Request): string[] | null {
  const url = new URL(request.url);
  const queryPath = url.searchParams.get("path");
  let raw = queryPath ?? url.pathname.replace(/^\/api\/v1\/?/, "");
  raw = raw.replace(/^\/+|\/+$/g, "");
  if (!raw) return [];
  try {
    return raw.split("/").map((seg) => decodeURIComponent(seg));
  } catch {
    return null;
  }
}

function buildRestEtag(catalogVersion: string, requestUrl: string): string {
  const h = createHash("sha256")
    .update(`${catalogVersion}:${requestUrl}`)
    .digest("hex")
    .slice(0, 16);
  return `W/"${h}"`;
}

const LICENSE_POLICY_SCHEMA = z.enum(["permissive-only", "no-copyleft", "any"]);
const MANIFEST_INPUT_SCHEMA = z.object({
  filename: z.string().max(200).optional(),
  content: z.string().max(1_000_000).optional(),
  dependencies: z.record(z.string(), z.string()).optional(),
});
const PROPOSAL_SCHEMA = z.object({
  name: z.string().min(1).max(200),
  version: z.string().max(120).nullable().optional(),
  id: z.string().max(160).nullable().optional(),
  kind: z.string().max(60).nullable().optional(),
  registry: z.string().max(120).nullable().optional(),
  install_scripts: z.boolean().optional(),
  age_days: z.number().finite().nonnegative().optional(),
  published_at: z.string().max(40).nullable().optional(),
});
const PREFLIGHT_BODY_SCHEMA = z.object({
  task: z.string().trim().min(1).max(500),
  ecosystem: z.string().max(80).optional(),
  runtime_target: z.string().max(80).optional(),
  license_policy: LICENSE_POLICY_SCHEMA.optional(),
  stack_ids: z.array(z.string().min(1).max(160)).max(20).optional(),
  manifests: z.array(MANIFEST_INPUT_SCHEMA).max(5).optional(),
  manifest_filename: z.string().max(200).optional(),
  manifest_content: z.string().max(200_000).optional(),
  max_candidates: z.number().int().min(1).max(12).optional(),
});
const COST_BODY_SCHEMA = z.object({
  ids: z.array(z.string().min(1).max(160)).min(1).max(20),
  seats: z.number().int().min(1).max(100_000).optional(),
});
const MIGRATE_BODY_SCHEMA = z.object({
  from_id: z.string().min(1).max(160),
  to_id: z.string().min(1).max(160),
});
const HEALTH_BODY_SCHEMA = z.object({
  ids: z.array(z.string().min(1).max(160)).min(1).max(40),
});
const CHECK_BODY_SCHEMA = z.object({
  proposals: z.array(PROPOSAL_SCHEMA).min(1).max(20),
  license_policy: LICENSE_POLICY_SCHEMA.optional(),
  max_cvss_block: z.number().min(0).max(10).optional(),
});
const AUDIT_BODY_SCHEMA = z.object({
  manifests: z.array(MANIFEST_INPUT_SCHEMA).max(10).optional(),
  filename: z.string().max(200).optional(),
  content: z.string().max(1_000_000).optional(),
  dependencies: z.record(z.string(), z.string()).optional(),
  only: z.enum(["all", "problems"]).optional(),
});

function parseBool(v: string | null): boolean | undefined {
  if (v === "true" || v === "1") return true;
  if (v === "false" || v === "0") return false;
  return undefined;
}

export async function handleRestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: JSON_HEADERS });
}

export async function handleRestGet(request: Request, source: CatalogSource): Promise<Response> {
  const url = new URL(request.url);
  const segments = extractRestPath(request);
  if (segments === null) {
    return jsonResponse(
      { error: "invalid_encoding", message: "Malformed percent-encoding in URL path." },
      400,
    );
  }
  const meta = catalogMeta(source);
  const cache = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";
  const etag = buildRestEtag(meta.version, request.url);
  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, {
      status: 304,
      headers: { ...JSON_HEADERS, ETag: etag, "Cache-Control": cache },
    });
  }

  if (segments.length === 0) {
    return jsonResponse(
      withCatalog(
        {
          api: "toolchain-v1",
          endpoints: [
            "GET /api/v1/search?q=...&category=...&ecosystem=...&limit=5",
            "GET /api/v1/resource/:id?detail=summary|decision|full",
            "GET /api/v1/pin/:id?license_policy=no-copyleft",
            "GET /api/v1/compare?ids=tech:a,tech:b",
            "GET /api/v1/compat/:id",
            "GET /api/v1/ecosystem/:slug",
            "GET /api/v1/recipes",
            "GET /api/v1/recipes/:slug",
            "GET /api/v1/mcp-health",
            "POST /api/v1/preflight",
            "POST /api/v1/check",
            "POST /api/v1/audit",
            "POST /api/v1/cost",
            "POST /api/v1/migrate",
            "POST /api/v1/health",
          ],
          openapi: "https://toolchain.run/.well-known/openapi.json",
          mcp: "https://toolchain.run/api/mcp",
        },
        meta,
      ),
      200,
      cache,
    );
  }

  const [head, ...rest] = segments;
  const tail = rest.join("/");

  if (head === "search") {
    const limitRaw = Number(url.searchParams.get("limit") ?? "5");
    const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(20, Math.trunc(limitRaw))) : 5;
    const detail = url.searchParams.get("detail") === "full" ? "full" : "card";
    const out = searchResources(source, {
      query: url.searchParams.get("q") ?? url.searchParams.get("query") ?? undefined,
      category: url.searchParams.get("category") ?? undefined,
      subcategory: url.searchParams.get("subcategory") ?? undefined,
      ecosystem: url.searchParams.get("ecosystem") ?? undefined,
      runtimeTarget: url.searchParams.get("runtime_target") ?? undefined,
      licenseSpdx: url.searchParams.get("license_spdx") ?? undefined,
      openSource: parseBool(url.searchParams.get("open_source")),
      selfHostable: parseBool(url.searchParams.get("self_hostable")),
      hasOfficialMcp: parseBool(url.searchParams.get("has_official_mcp")),
      limit,
      detail,
    });
    return jsonResponse(withCatalog(out as Record<string, unknown>, meta), 200, cache);
  }

  if (head === "resource" && tail) {
    const rawDetail = url.searchParams.get("detail") ?? "summary";
    const allowedDetails = new Set(["summary", "sections", "section", "spec", "decision", "full"]);
    const detail = (allowedDetails.has(rawDetail) ? rawDetail : "summary") as
      | "summary"
      | "sections"
      | "section"
      | "spec"
      | "decision"
      | "full";
    const out = getResource(source, tail, {
      detail,
      section: url.searchParams.get("section") ?? undefined,
      installedVersion: url.searchParams.get("installed_version") ?? undefined,
    });
    const status = (out as { found?: boolean }).found === false ? 404 : 200;
    return jsonResponse(
      withCatalog(out as Record<string, unknown>, meta),
      status,
      status === 200 ? cache : undefined,
    );
  }

  if (head === "pin" && tail) {
    const rawPolicy = url.searchParams.get("license_policy") ?? "no-copyleft";
    const parsedPolicy = LICENSE_POLICY_SCHEMA.safeParse(rawPolicy);
    if (!parsedPolicy.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "license_policy must be permissive-only, no-copyleft, or any.",
        },
        400,
      );
    }
    const policy: LicensePolicy = parsedPolicy.data;
    const isCanonical = tail.includes(":");
    const out = pinForTool(source, {
      ...(isCanonical ? { id: tail } : { name: tail }),
      licensePolicy: policy,
      desiredVersion: url.searchParams.get("desired_version") ?? undefined,
      rangeStyle: url.searchParams.get("range_style") === "catalog" ? "catalog" : "exact",
    });
    const status = out.id ? 200 : 404;
    return jsonResponse(
      withCatalog(out as unknown as Record<string, unknown>, meta),
      status,
      status === 200 ? cache : undefined,
      status === 200 ? etag : undefined,
    );
  }

  if (head === "ecosystem" && tail) {
    const out = getEcosystemTool(source, tail, {
      includePolyglot: parseBool(url.searchParams.get("include_polyglot")),
    });
    const status = out.found === false ? 404 : 200;
    return jsonResponse(
      withCatalog(out as Record<string, unknown>, meta),
      status,
      status === 200 ? cache : undefined,
    );
  }

  if (head === "compare") {
    const rawIds = url.searchParams.get("ids") ?? "";
    const ids = rawIds
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5);
    if (ids.length < 2) {
      return jsonResponse(
        { error: "invalid_input", message: "Provide ?ids=id1,id2 (2-5 IDs)." },
        400,
      );
    }
    const fmt = url.searchParams.get("format") === "human" ? "human" : "json";
    const out = compareResourcesTool(source, ids, undefined, { format: fmt });
    return jsonResponse(withCatalog(out as Record<string, unknown>, meta), 200, cache);
  }

  if (head === "compat" && tail) {
    const out = getCompatibilityTool(source, tail, {
      targetId: url.searchParams.get("target_id") ?? undefined,
      pathTo: url.searchParams.get("path_to") ?? undefined,
    });
    const status = (out as { found?: boolean }).found === false ? 404 : 200;
    return jsonResponse(
      withCatalog(out as Record<string, unknown>, meta),
      status,
      status === 200 ? cache : undefined,
    );
  }

  if (head === "mcp-health") {
    const out = mcpHealthSummaryTool(source);
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200, cache);
  }

  if (head === "recipes") {
    const out = getStackRecipeTool(source, tail || undefined);
    const status = "found" in out && out.found === false ? 404 : 200;
    return jsonResponse(
      withCatalog(out as unknown as Record<string, unknown>, meta),
      status,
      status === 200 ? cache : undefined,
    );
  }

  return jsonResponse(
    { error: "not_found", message: `Unknown endpoint: /api/v1/${segments.join("/")}` },
    404,
  );
}

export async function handleRestPost(request: Request, source: CatalogSource): Promise<Response> {
  const segments = extractRestPath(request);
  if (segments === null) {
    return jsonResponse(
      { error: "invalid_encoding", message: "Malformed percent-encoding in URL path." },
      400,
    );
  }
  const meta = catalogMeta(source);
  const [head] = segments;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      { error: "invalid_json", message: "Request body must be valid JSON." },
      400,
    );
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse(
      { error: "invalid_input", message: "Request body must be a JSON object." },
      400,
    );
  }

  if (head === "preflight") {
    const parsed = PREFLIGHT_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Invalid preflight payload.",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const d = parsed.data;
    const manifests: ManifestInput[] | undefined = d.manifests
      ? d.manifests
      : d.manifest_content !== undefined
        ? [{ filename: d.manifest_filename, content: d.manifest_content }]
        : undefined;
    const out = preflightTool(source, {
      task: d.task,
      ecosystem: d.ecosystem,
      runtime_target: d.runtime_target,
      license_policy: d.license_policy ?? "no-copyleft",
      stack_ids: d.stack_ids,
      manifests,
      max_candidates: d.max_candidates,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "cost") {
    const parsed = COST_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Provide non-empty ids[].",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const out = estimateStackCostTool(source, parsed.data.ids, { seats: parsed.data.seats });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "migrate") {
    const parsed = MIGRATE_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Provide from_id and to_id.",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const out = planMigrationTool(source, parsed.data.from_id, parsed.data.to_id);
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "health") {
    const parsed = HEALTH_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Provide non-empty ids[].",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const out = analyzeStackHealthTool(source, parsed.data.ids);
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "check") {
    const parsed = CHECK_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Provide non-empty proposals[].",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const out = checkDependenciesTool(source, parsed.data.proposals as DependencyProposal[], {
      licensePolicy: parsed.data.license_policy ?? "no-copyleft",
      maxCvssBlock: parsed.data.max_cvss_block,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "audit") {
    const parsed = AUDIT_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        { error: "invalid_input", message: "Invalid audit payload.", issues: parsed.error.issues },
        400,
      );
    }
    const d = parsed.data;
    const inputs: ManifestInput[] = [];
    if (d.manifests && d.manifests.length > 0) {
      inputs.push(...d.manifests);
    } else if (d.content !== undefined || d.dependencies !== undefined) {
      inputs.push({ filename: d.filename, content: d.content, dependencies: d.dependencies });
    }
    if (inputs.length === 0) {
      return jsonResponse(
        { error: "invalid_input", message: "Provide content, dependencies, or manifests[]." },
        400,
      );
    }
    const out = auditProjectManifestTool(source, inputs, { only: d.only ?? "all" });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  return jsonResponse(
    { error: "not_found", message: `Unknown POST endpoint: /api/v1/${segments.join("/")}` },
    404,
  );
}
