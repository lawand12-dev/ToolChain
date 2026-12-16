/**
 * Thin, deterministic REST JSON API (`/api/v1/*`) for non-MCP agents, curl,
 * ChatGPT Actions, LangGraph/AI SDK tools, and CI scripts.
 *
 * Backed by the exact same lazy SQLite `CatalogSource` and tool handlers as MCP.
 */
import type { DependencyProposal, LicensePolicy, ManifestInput } from "@toolchain-run/catalog-core";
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

function jsonResponse(body: unknown, status = 200, cacheControl?: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...JSON_HEADERS,
      ...(cacheControl ? { "Cache-Control": cacheControl } : { "Cache-Control": "no-store" }),
    },
  });
}

function extractRestPath(request: Request): string[] {
  const url = new URL(request.url);
  const queryPath = url.searchParams.get("path");
  let raw = queryPath ?? url.pathname.replace(/^\/api\/v1\/?/, "");
  raw = raw.replace(/^\/+|\/+$/g, "");
  return raw ? raw.split("/").map((seg) => decodeURIComponent(seg)) : [];
}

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
  const meta = catalogMeta(source);
  const cache = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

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
    const policy = (url.searchParams.get("license_policy") ?? "no-copyleft") as LicensePolicy;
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
  const meta = catalogMeta(source);
  const [head] = segments;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse(
      { error: "invalid_json", message: "Request body must be valid JSON." },
      400,
    );
  }

  if (head === "preflight") {
    const task = typeof body["task"] === "string" ? body["task"].trim() : "";
    if (!task) {
      return jsonResponse(
        { error: "invalid_input", message: "Provide a non-empty task string." },
        400,
      );
    }
    const manifests: ManifestInput[] | undefined = Array.isArray(body["manifests"])
      ? (body["manifests"].slice(0, 5) as ManifestInput[])
      : typeof body["manifest_content"] === "string"
        ? [
            {
              filename:
                typeof body["manifest_filename"] === "string"
                  ? body["manifest_filename"]
                  : undefined,
              content: body["manifest_content"],
            },
          ]
        : undefined;
    const out = preflightTool(source, {
      task,
      ecosystem: typeof body["ecosystem"] === "string" ? body["ecosystem"] : undefined,
      runtime_target:
        typeof body["runtime_target"] === "string" ? body["runtime_target"] : undefined,
      license_policy: (body["license_policy"] as LicensePolicy | undefined) ?? "no-copyleft",
      stack_ids: Array.isArray(body["stack_ids"])
        ? (body["stack_ids"].slice(0, 20) as string[])
        : undefined,
      manifests,
      max_candidates:
        typeof body["max_candidates"] === "number" ? body["max_candidates"] : undefined,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "cost") {
    const ids = Array.isArray(body["ids"]) ? (body["ids"].slice(0, 20) as string[]) : [];
    if (ids.length === 0) {
      return jsonResponse({ error: "invalid_input", message: "Provide non-empty ids[]." }, 400);
    }
    const out = estimateStackCostTool(source, ids, {
      seats: typeof body["seats"] === "number" ? body["seats"] : undefined,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "migrate") {
    const fromId = typeof body["from_id"] === "string" ? body["from_id"] : "";
    const toId = typeof body["to_id"] === "string" ? body["to_id"] : "";
    if (!fromId || !toId) {
      return jsonResponse({ error: "invalid_input", message: "Provide from_id and to_id." }, 400);
    }
    const out = planMigrationTool(source, fromId, toId);
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "health") {
    const ids = Array.isArray(body["ids"]) ? (body["ids"].slice(0, 40) as string[]) : [];
    if (ids.length === 0) {
      return jsonResponse({ error: "invalid_input", message: "Provide non-empty ids[]." }, 400);
    }
    const out = analyzeStackHealthTool(source, ids);
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "check") {
    const proposals = Array.isArray(body["proposals"])
      ? (body["proposals"] as DependencyProposal[])
      : [];
    if (proposals.length === 0) {
      return jsonResponse(
        { error: "invalid_input", message: "Provide non-empty proposals[]." },
        400,
      );
    }
    const out = checkDependenciesTool(source, proposals.slice(0, 20), {
      licensePolicy: (body["license_policy"] as LicensePolicy | undefined) ?? "no-copyleft",
      maxCvssBlock: typeof body["max_cvss_block"] === "number" ? body["max_cvss_block"] : undefined,
    });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  if (head === "audit") {
    const inputs: ManifestInput[] = [];
    if (Array.isArray(body["manifests"])) {
      for (const m of body["manifests"].slice(0, 10) as ManifestInput[]) inputs.push(m);
    } else if (
      typeof body["content"] === "string" ||
      (body["dependencies"] && typeof body["dependencies"] === "object")
    ) {
      inputs.push({
        filename: typeof body["filename"] === "string" ? body["filename"] : undefined,
        content: typeof body["content"] === "string" ? body["content"] : undefined,
        dependencies:
          body["dependencies"] && typeof body["dependencies"] === "object"
            ? (body["dependencies"] as Record<string, string>)
            : undefined,
      });
    }
    if (inputs.length === 0) {
      return jsonResponse(
        { error: "invalid_input", message: "Provide content, dependencies, or manifests[]." },
        400,
      );
    }
    const only = body["only"] === "problems" ? "problems" : "all";
    const out = auditProjectManifestTool(source, inputs, { only });
    return jsonResponse(withCatalog(out as unknown as Record<string, unknown>, meta), 200);
  }

  return jsonResponse(
    { error: "not_found", message: `Unknown POST endpoint: /api/v1/${segments.join("/")}` },
    404,
  );
}
