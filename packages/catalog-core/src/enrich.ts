/**
 * Deterministic build-time enrichment for canonical catalog records.
 *
 * Populates derived structural fields (`target_ecosystems`, `manifest_file`),
 * canonical `controlled_by_mcp` links, symmetric reverse edges, and optional
 * version-scoped OSV security advisories without mutating inputs or
 * overwriting hand-authored values.
 */
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { inferManifestFile, inferRecordEcosystems } from "./ecosystems.js";
import { deriveMcpControlLinks, materializeSymmetricEdges } from "./edges.js";

export type CatalogAdvisory = NonNullable<
  NonNullable<CatalogRecord["security"]>["advisories"]
>[number];

export type OsvHydrationRecord = {
  ecosystem: string;
  package_name: string;
  version: string;
  checked_at: string;
  advisories: CatalogAdvisory[];
};

export type OsvAdvisoryIndex = {
  schema_version?: string;
  generated_at?: string;
  records: Record<string, OsvHydrationRecord>;
};

export type EnrichOptions = {
  osvIndex?: OsvAdvisoryIndex | null;
};

/**
 * Enrich records deterministically at build time.
 * Safe to run offline when `osvIndex` is omitted.
 */
export function enrichCatalogRecords(
  records: CatalogRecord[],
  opts: EnrichOptions = {},
): CatalogRecord[] {
  const osvRecords = opts.osvIndex?.records ?? {};

  const withDerived = records.map((rec) => {
    const targetEcosystems =
      rec.target_ecosystems && rec.target_ecosystems.length > 0
        ? rec.target_ecosystems
        : inferRecordEcosystems(rec);
    const manifestFile = rec.manifest_file ?? inferManifestFile(rec) ?? undefined;

    let nextSecurity = rec.security;
    const osv = osvRecords[rec.id];
    if (osv) {
      const existingAdvisories = rec.security?.advisories ?? [];
      const existingIds = new Set(existingAdvisories.map((a) => a.id));
      const merged = [
        ...existingAdvisories,
        ...osv.advisories.filter((a) => !existingIds.has(a.id)),
      ];
      const existingChecked = rec.security?.advisories_checked_at ?? "";
      const checkedAt =
        osv.checked_at.localeCompare(existingChecked) >= 0 ? osv.checked_at : existingChecked;
      nextSecurity = {
        ...(rec.security ?? {}),
        advisories: merged,
        advisories_checked_at: checkedAt || osv.checked_at,
      };
    }

    return {
      ...rec,
      target_ecosystems: targetEcosystems,
      ...(manifestFile ? { manifest_file: manifestFile } : {}),
      ...(nextSecurity ? { security: nextSecurity } : {}),
    };
  });

  const withMcp = deriveMcpControlLinks(withDerived);
  return materializeSymmetricEdges(withMcp);
}
