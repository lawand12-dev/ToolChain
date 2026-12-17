/**
 * Repo-aware context detection and candidate fit evaluation.
 *
 * Pure and offline: callers pass repo config/manifest contents and ToolChain
 * derives languages, ecosystems, runtime targets, and installed canonical IDs,
 * then scores any candidate library, database, model, or MCP server against
 * the actual repository before adoption.
 */
import type { RuntimeTarget } from "@toolchain-run/catalog-schema";
import { auditProjectManifests, type ManifestInput } from "./audit.js";
import { recordEdges } from "./edges.js";
import { evaluateDependencyProposals, type LicensePolicy } from "./firewall.js";
import type { CatalogRecord } from "./types.js";

export type RepoContextFileInput = {
  filename: string;
  content: string;
};

export type RepoContext = {
  languages: string[];
  ecosystems: string[];
  runtime_targets: RuntimeTarget[];
  existing_ids: string[];
  installed_versions: Record<string, string>;
  manifests_seen: string[];
  is_esm: boolean | null;
};

export type RepoFitVerdict = "fit" | "caution" | "conflict";

export type ConsolidationOpportunity = {
  existing_id: string;
  existing_name: string;
  capability_slug: string;
  capability_name: string;
  docs_url: string;
  replaces_id: string;
  launched_at: string | null;
  summary: string | null;
  note: string;
};

export type RepoFitAssessment = {
  id: string;
  name: string;
  verdict: RepoFitVerdict;
  already_installed: boolean;
  installed_version: string | null;
  runtime_status: "compatible" | "incompatible" | "unknown";
  compatible_with_existing: string[];
  incompatible_with_existing: { target_id: string; detail: string }[];
  required_companions_missing: string[];
  consolidation_alternatives: ConsolidationOpportunity[];
  license_verdict: "pass" | "block" | "unknown";
  ai_traps: string[];
  reasons: string[];
};

/**
 * Check whether any tool already installed in the repo provides a verified
 * feature (`capabilities[].can_replace`) that covers a target candidate or
 * overlaps another installed dependency ("boring default" / consolidation).
 */
export function findConsolidationOpportunities(
  records: CatalogRecord[],
  targetIds: string[],
  existingIds: string[],
): ConsolidationOpportunity[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const targetSet = new Set(targetIds);
  const out: ConsolidationOpportunity[] = [];
  const seen = new Set<string>();

  for (const existingId of existingIds) {
    const rec = byId.get(existingId);
    if (!rec?.capabilities?.length) continue;
    for (const cap of rec.capabilities) {
      for (const replacedId of cap.can_replace ?? []) {
        if (replacedId === existingId || !targetSet.has(replacedId)) continue;
        const key = `${existingId}|${cap.slug}|${replacedId}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          existing_id: existingId,
          existing_name: rec.name,
          capability_slug: cap.slug,
          capability_name: cap.name,
          docs_url: cap.docs_url,
          replaces_id: replacedId,
          launched_at: cap.launched_at ?? null,
          summary: cap.summary ?? null,
          note: `Installed ${rec.name} already provides "${cap.name}" (${cap.docs_url}), which can replace ${replacedId} without adding another tool.`,
        });
      }
    }
  }
  return out;
}

const MANIFEST_NAMES = new Set([
  "package.json",
  "pyproject.toml",
  "requirements.txt",
  "Cargo.toml",
  "go.mod",
  "Gemfile",
  "pom.xml",
]);

function baseName(filename: string): string {
  const parts = filename.replace(/\\/g, "/").split("/");
  return parts[parts.length - 1] ?? filename;
}

function addUnique<T>(set: Set<T>, value: T): void {
  set.add(value);
}

/** Detect languages, ecosystems, runtime targets, and installed catalog IDs from repo files. */
export function detectRepoContext(
  records: CatalogRecord[],
  files: RepoContextFileInput[],
): RepoContext {
  const languages = new Set<string>();
  const ecosystems = new Set<string>();
  const runtimes = new Set<RuntimeTarget>();
  const manifestsSeen: string[] = [];
  const manifestInputs: ManifestInput[] = [];
  let isEsm: boolean | null = null;

  for (const file of files) {
    const base = baseName(file.filename);
    manifestsSeen.push(base);

    if (MANIFEST_NAMES.has(base)) {
      manifestInputs.push({ filename: base, content: file.content });
    }

    if (base === "package.json") {
      addUnique(ecosystems, "npm");
      addUnique(languages, "JavaScript");
      try {
        const pkg = JSON.parse(file.content) as Record<string, unknown>;
        if (pkg["type"] === "module") isEsm = true;
        else if (pkg["type"] === "commonjs") isEsm = false;
        const allDeps = {
          ...(typeof pkg["dependencies"] === "object" && pkg["dependencies"] !== null
            ? (pkg["dependencies"] as Record<string, unknown>)
            : {}),
          ...(typeof pkg["devDependencies"] === "object" && pkg["devDependencies"] !== null
            ? (pkg["devDependencies"] as Record<string, unknown>)
            : {}),
        };
        if ("typescript" in allDeps) addUnique(languages, "TypeScript");
        if ("@cloudflare/workers-types" in allDeps || "wrangler" in allDeps) {
          addUnique(runtimes, "cloudflare-workers");
        }
        if ("@vercel/edge" in allDeps) addUnique(runtimes, "vercel-edge");
        if ("bun-types" in allDeps || "@types/bun" in allDeps) addUnique(runtimes, "bun");
        if ("react" in allDeps || "vue" in allDeps || "svelte" in allDeps) {
          addUnique(runtimes, "browser");
        }
        if (runtimes.size === 0 || typeof pkg["engines"] === "object") {
          addUnique(runtimes, "node");
        }
      } catch {
        addUnique(runtimes, "node");
      }
    } else if (base === "tsconfig.json") {
      addUnique(languages, "TypeScript");
    } else if (base === "wrangler.toml" || base === "wrangler.json" || base === "wrangler.jsonc") {
      addUnique(runtimes, "cloudflare-workers");
    } else if (base === "bunfig.toml" || base === "bun.lockb" || base === "bun.lock") {
      addUnique(runtimes, "bun");
      addUnique(ecosystems, "npm");
    } else if (base === "deno.json" || base === "deno.jsonc") {
      addUnique(runtimes, "deno");
      addUnique(languages, "TypeScript");
    } else if (base === "pyproject.toml" || base === "requirements.txt") {
      addUnique(languages, "Python");
      addUnique(ecosystems, "pypi");
      addUnique(runtimes, "cpython");
    } else if (base === "Cargo.toml") {
      addUnique(languages, "Rust");
      addUnique(ecosystems, "crates");
      addUnique(runtimes, "native-binary");
    } else if (base === "go.mod") {
      addUnique(languages, "Go");
      addUnique(ecosystems, "go");
      addUnique(runtimes, "native-binary");
    }
  }

  const existingIds = new Set<string>();
  const installedVersions: Record<string, string> = {};

  if (manifestInputs.length > 0) {
    const audit = auditProjectManifests(records, [], manifestInputs);
    for (const dep of audit.resolved_dependencies) {
      existingIds.add(dep.resource_id);
      if (dep.installed_spec) {
        installedVersions[dep.resource_id] = dep.installed_spec;
      }
    }
  }

  return {
    languages: [...languages].sort(),
    ecosystems: [...ecosystems].sort(),
    runtime_targets: [...runtimes].sort(),
    existing_ids: [...existingIds].sort(),
    installed_versions: installedVersions,
    manifests_seen: [...new Set(manifestsSeen)].sort(),
    is_esm: isEsm,
  };
}

function checkRuntimeCompatibility(
  rec: CatalogRecord,
  repoTargets: RuntimeTarget[],
): { status: "compatible" | "incompatible" | "unknown"; reason: string | null } {
  if (repoTargets.length === 0) return { status: "unknown", reason: null };
  const supported = rec.runtime_targets ?? [];
  if (supported.length === 0) return { status: "unknown", reason: null };
  const supportedSet = new Set<RuntimeTarget>(supported);
  if (supportedSet.has("cloud-saas")) {
    return { status: "compatible", reason: "Hosted cloud service works from any runtime." };
  }
  const edgeTargets = repoTargets.filter(
    (t) => t === "cloudflare-workers" || t === "vercel-edge" || t === "deno",
  );
  if (edgeTargets.length > 0) {
    const missingEdge = edgeTargets.filter((t) => !supportedSet.has(t));
    if (missingEdge.length > 0) {
      return {
        status: "incompatible",
        reason: `${rec.name} does not list runtime support for ${missingEdge.join(", ")} (supports: ${supported.join(", ")}).`,
      };
    }
  }
  const anyMatch = repoTargets.some((t) => supportedSet.has(t));
  if (!anyMatch) {
    return {
      status: "incompatible",
      reason: `${rec.name} targets [${supported.join(", ")}] which does not match repo runtimes [${repoTargets.join(", ")}].`,
    };
  }
  return { status: "compatible", reason: null };
}

/** Evaluate how well each candidate resource fits an existing repository context. */
export function evaluateRepoFit(
  records: CatalogRecord[],
  candidateIds: string[],
  repo: RepoContext,
  opts: { licensePolicy?: LicensePolicy } = {},
): RepoFitAssessment[] {
  const byId = new Map(records.map((r) => [r.id, r]));
  const existingSet = new Set(repo.existing_ids);
  const licensePolicy = opts.licensePolicy ?? "no-copyleft";

  const assessments: RepoFitAssessment[] = [];

  for (const id of candidateIds) {
    const rec = byId.get(id);
    if (!rec) continue;

    const reasons: string[] = [];
    const alreadyInstalled = existingSet.has(rec.id);
    const installedVersion = repo.installed_versions[rec.id] ?? null;
    if (alreadyInstalled) {
      reasons.push(
        `Already installed in this repo${installedVersion ? ` (${installedVersion})` : ""}.`,
      );
    }

    const rt = checkRuntimeCompatibility(rec, repo.runtime_targets);
    if (rt.reason) reasons.push(rt.reason);

    const compatibleWithExisting = new Set<string>();
    const incompatibleWithExisting: { target_id: string; detail: string }[] = [];
    const requiredMissing = new Set<string>();

    for (const edge of recordEdges(rec)) {
      if (edge.relation === "incompatible_with" && existingSet.has(edge.target_id)) {
        const detail = `${rec.id} is incompatible_with installed ${edge.target_id}${edge.conditions ? `: ${edge.conditions}` : "."}`;
        incompatibleWithExisting.push({ target_id: edge.target_id, detail });
        reasons.push(detail);
      } else if (
        (edge.relation === "works_with" || edge.relation === "integrates_with") &&
        existingSet.has(edge.target_id)
      ) {
        compatibleWithExisting.add(edge.target_id);
      } else if (edge.relation === "requires" && !existingSet.has(edge.target_id)) {
        requiredMissing.add(edge.target_id);
      }
    }

    // Also inspect reverse incompatible_with edges from installed records.
    for (const installedId of repo.existing_ids) {
      const installedRec = byId.get(installedId);
      if (!installedRec) continue;
      for (const edge of recordEdges(installedRec)) {
        if (edge.relation === "incompatible_with" && edge.target_id === rec.id) {
          const detail = `Installed ${installedId} is incompatible_with ${rec.id}${edge.conditions ? `: ${edge.conditions}` : "."}`;
          if (!incompatibleWithExisting.some((x) => x.target_id === installedId)) {
            incompatibleWithExisting.push({ target_id: installedId, detail });
            reasons.push(detail);
          }
        }
      }
    }

    const fw = evaluateDependencyProposals(records, [{ id: rec.id, name: rec.name }], {
      licensePolicy,
    });
    const check = fw[0];
    const licenseVerdict: "pass" | "block" | "unknown" = check ? check.verdict : "unknown";
    if (check && check.verdict === "block") {
      reasons.push(`Policy/firewall block (${check.reason_codes.join(", ")}).`);
    }

    const aiTraps = [...(rec.ai_coding_fit?.llm_hallucination_traps ?? [])];
    if (aiTraps.length > 0) {
      reasons.push(`AI trap alert: ${aiTraps[0]}`);
    }

    const consolidationAlts = findConsolidationOpportunities(records, [rec.id], repo.existing_ids);
    for (const alt of consolidationAlts) {
      reasons.push(alt.note);
    }

    const hasConflict =
      rt.status === "incompatible" ||
      incompatibleWithExisting.length > 0 ||
      licenseVerdict === "block";
    const hasCaution =
      !hasConflict &&
      (aiTraps.length > 0 || licenseVerdict === "unknown" || consolidationAlts.length > 0);
    const verdict: RepoFitVerdict = hasConflict ? "conflict" : hasCaution ? "caution" : "fit";

    assessments.push({
      id: rec.id,
      name: rec.name,
      verdict,
      already_installed: alreadyInstalled,
      installed_version: installedVersion,
      runtime_status: rt.status,
      compatible_with_existing: [...compatibleWithExisting].sort(),
      incompatible_with_existing: incompatibleWithExisting,
      required_companions_missing: [...requiredMissing].sort().slice(0, 6),
      consolidation_alternatives: consolidationAlts,
      license_verdict: licenseVerdict,
      ai_traps: aiTraps,
      reasons,
    });
  }

  return assessments;
}
