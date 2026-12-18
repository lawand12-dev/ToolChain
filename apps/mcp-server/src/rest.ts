/**
 * Thin, deterministic REST JSON API (`/api/v1/*`) for non-MCP agents, curl,
 * and scripts. Backed by the exact same lazy SQLite `CatalogSource` and
 * engineering-stack tool handlers as MCP.
 */
import { createHash } from "node:crypto";
import { isPersonaView, type LicensePolicy, type PersonaView } from "@toolchain-run/catalog-core";
import { z } from "zod";
import { catalogMeta, withCatalog } from "./catalog-meta";
import type { CatalogSource } from "./source";
import {
  compareResourcesTool,
  getCompatibilityTool,
  getResource,
  neverUseForTool,
  pinForTool,
  searchResources,
  selectStackTool,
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

const SELECT_STACK_BODY_SCHEMA = z.object({
  description: z.string().trim().min(1).max(1000),
  languages: z.array(z.string().max(60)).max(10).optional(),
  ecosystem: z.string().max(80).optional(),
  runtime_target: z.string().max(80).optional(),
  deployment: z.string().max(80).optional(),
  requirements: z.array(z.string().max(200)).max(20).optional(),
  constraints: z.array(z.string().max(200)).max(20).optional(),
  existing_stack: z.array(z.string().max(160)).max(20).optional(),
  detail: z.enum(["brief", "full"]).optional(),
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
            "GET /api/v1/never-use?category=...&q=...",
            "POST /api/v1/select-stack",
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
    const rawView = url.searchParams.get("view");
    const view: PersonaView | undefined = isPersonaView(rawView) ? rawView : undefined;
    const out = getResource(source, tail, {
      detail,
      view,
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
    const rawView = url.searchParams.get("view");
    const view: PersonaView | undefined = isPersonaView(rawView) ? rawView : undefined;
    const out = compareResourcesTool(source, ids, undefined, { format: fmt, view });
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

  if (head === "never-use") {
    const limitRaw = Number(url.searchParams.get("limit") ?? "20");
    const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(50, Math.trunc(limitRaw))) : 20;
    const out = neverUseForTool(source, {
      category: url.searchParams.get("category") ?? undefined,
      subcategory: url.searchParams.get("subcategory") ?? undefined,
      query: url.searchParams.get("q") ?? url.searchParams.get("query") ?? undefined,
      limit,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200, cache);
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

  if (head === "select-stack") {
    const parsed = SELECT_STACK_BODY_SCHEMA.safeParse(body);
    if (!parsed.success) {
      return jsonResponse(
        {
          error: "invalid_input",
          message: "Provide a non-empty description.",
          issues: parsed.error.issues,
        },
        400,
      );
    }
    const { detail, ...req } = parsed.data;
    const out = selectStackTool(source, req, { detail });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  return jsonResponse(
    { error: "not_found", message: `Unknown POST endpoint: /api/v1/${segments.join("/")}` },
    404,
  );
}
