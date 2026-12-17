/**
 * Enterprise private catalog overlay & org-policy merger.
 *
 * Merges company-internal packages, approved vendor lists, banned packages,
 * and per-record overrides immutably on top of the public ToolChain catalog.
 */
import type { CatalogRecord, LifecycleStatus } from "@toolchain-run/catalog-schema";

export interface OverlayRecordOverride {
  lifecycle_status?: LifecycleStatus;
  preferred_alternative?: string;
  note?: string;
  tags_add?: string[];
}

export interface CatalogOverlay {
  schema_version?: string;
  org?: string;
  banned_packages?: string[];
  approved_packages?: string[];
  preferred_alternatives?: Record<string, string>;
  overrides?: Record<string, OverlayRecordOverride>;
  /** Private internal packages/services merged into catalog search, pin, and firewall. */
  records?: CatalogRecord[];
}

/** Parse and validate an overlay JSON string safely. */
export function parseCatalogOverlay(raw: string): CatalogOverlay {
  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Invalid catalog overlay: expected a JSON object");
  }
  const obj = parsed as Record<string, unknown>;
  const asStringArray = (v: unknown): string[] =>
    Array.isArray(v)
      ? v.filter((x): x is string => typeof x === "string" && x.trim().length > 0)
      : [];
  const asStringMap = (v: unknown): Record<string, string> => {
    if (!v || typeof v !== "object" || Array.isArray(v)) return {};
    const out: Record<string, string> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      if (
        k !== "__proto__" &&
        k !== "constructor" &&
        k !== "prototype" &&
        typeof val === "string"
      ) {
        out[k] = val;
      }
    }
    return out;
  };
  return {
    schema_version: typeof obj["schema_version"] === "string" ? obj["schema_version"] : "1.0.0",
    org: typeof obj["org"] === "string" ? obj["org"] : undefined,
    banned_packages: asStringArray(obj["banned_packages"]),
    approved_packages: asStringArray(obj["approved_packages"]),
    preferred_alternatives: asStringMap(obj["preferred_alternatives"]),
    overrides:
      obj["overrides"] && typeof obj["overrides"] === "object" && !Array.isArray(obj["overrides"])
        ? (obj["overrides"] as Record<string, OverlayRecordOverride>)
        : {},
    records: Array.isArray(obj["records"]) ? (obj["records"] as CatalogRecord[]) : [],
  };
}

/**
 * Immutably merge an enterprise overlay onto a base CatalogRecord list.
 * - Banned packages get `lifecycle.status = "deprecated"` + `org-banned` tag.
 * - Approved packages get `org-approved` tag.
 * - Private `overlay.records` are appended (or replace matching IDs cleanly).
 */
export function applyCatalogOverlay(
  baseRecords: readonly CatalogRecord[],
  overlay: CatalogOverlay | null | undefined,
): CatalogRecord[] {
  if (!overlay) return [...baseRecords];

  const banned = new Set((overlay.banned_packages ?? []).map((s) => s.trim().toLowerCase()));
  const approved = new Set((overlay.approved_packages ?? []).map((s) => s.trim().toLowerCase()));
  const overrides = overlay.overrides ?? {};
  const byId = new Map<string, CatalogRecord>();

  for (const rec of baseRecords) {
    const ext = rec.external_ids;
    const keys = [
      rec.id.toLowerCase(),
      rec.name.toLowerCase(),
      ext?.npm_package?.toLowerCase(),
      ext?.pypi_package?.toLowerCase(),
      ext?.crates_crate?.toLowerCase(),
    ].filter((k): k is string => Boolean(k));

    const isBanned = keys.some((k) => banned.has(k));
    const isApproved = keys.some((k) => approved.has(k));
    const ov = Object.hasOwn(overrides, rec.id) ? overrides[rec.id] : undefined;

    if (!isBanned && !isApproved && !ov) {
      byId.set(rec.id, rec);
      continue;
    }

    const nextTags = new Set(rec.tags ?? []);
    if (isBanned) nextTags.add("org-banned");
    if (isApproved) nextTags.add("org-approved");
    for (const t of ov?.tags_add ?? []) nextTags.add(t);

    const nextStatus: LifecycleStatus =
      ov?.lifecycle_status ?? (isBanned ? "deprecated" : rec.lifecycle.status);
    const altNote =
      ov?.preferred_alternative ??
      keys.map((k) => overlay.preferred_alternatives?.[k]).find(Boolean);
    const nextSummary =
      ov?.note || (isBanned && altNote)
        ? `${rec.summary ?? ""} [Org policy: ${ov?.note ?? `banned; prefer ${altNote}`}]`.trim()
        : rec.summary;

    byId.set(rec.id, {
      ...rec,
      lifecycle: { ...rec.lifecycle, status: nextStatus },
      tags: [...nextTags],
      summary: nextSummary,
    });
  }

  for (const custom of overlay.records ?? []) {
    if (custom?.id) {
      byId.set(custom.id, {
        ...custom,
        tags: [...new Set([...(custom.tags ?? []), "org-private"])],
      });
    }
  }

  return [...byId.values()];
}
