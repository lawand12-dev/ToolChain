import type { CatalogRecord, TrackedMajor, VersionSnapshot } from "@toolchain/catalog-schema";

export type InstalledMajorStatus = "current" | "supported" | "maintenance" | "eol" | "untracked";

export type VersionStatusReport = {
  resource_id: string;
  name: string;
  scheme: string;
  latest_stable: string | null;
  recommended_version: string | null;
  minimum_supported: string | null;
  lts: string | null;
  installed_version: string | null;
  installed_major: string | null;
  installed_status: InstalledMajorStatus | null;
  upgrade_recommended: boolean;
  docs_url: string | null;
  migration_url: string | null;
  tracked_majors: TrackedMajor[];
  version_snapshot: VersionSnapshot | null;
  last_verified_at: string;
  advisory: string;
};

/** Extract major version segment from SemVer / major.minor / date-based strings. */
export function extractMajorVersion(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/^[^0-9]+/, "");
  if (!cleaned) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(cleaned)) return cleaned.slice(0, 10);
  const parts = cleaned.split(".");
  if (parts.length >= 2 && parts[0] === "1" && Number(parts[1]) >= 20) {
    // Handles Kubernetes-style 1.37 / 1.36 release trains when tracked as major.minor
    return `${parts[0]}.${parts[1]}`;
  }
  return parts[0] ?? null;
}

function findTrackedMajor(majors: TrackedMajor[], installedRaw: string): TrackedMajor | null {
  const cleaned = installedRaw.trim().replace(/^v/i, "");
  const exact = majors.find((m) => cleaned === m.major || cleaned.startsWith(`${m.major}.`));
  if (exact) return exact;
  const maj = extractMajorVersion(cleaned);
  if (!maj) return null;
  return majors.find((m) => m.major === maj) ?? null;
}

/**
 * Evaluate software version posture for a canonical record, optionally comparing
 * against a project's installed version to surface EOL warnings, migration guides,
 * and version-specific docs or delta snapshots.
 */
export function checkVersionStatus(
  record: CatalogRecord,
  installedVersion?: string | null,
): VersionStatusReport {
  const v = record.versions;
  const tracked = v?.tracked_majors ?? [];
  const latestStable = v?.latest_stable ?? null;
  const recommended = v?.recommended_version ?? null;
  const minimumSupported = v?.minimum_supported ?? null;
  const lts = v?.lts ?? null;
  const lastVerifiedAt = record.verification?.last_verified_at ?? record.lifecycle.checked_at;
  const installed = installedVersion?.trim() ? installedVersion.trim() : null;

  if (!installed) {
    return {
      resource_id: record.id,
      name: record.name,
      scheme: v?.scheme ?? "unversioned",
      latest_stable: latestStable,
      recommended_version: recommended,
      minimum_supported: minimumSupported,
      lts,
      installed_version: null,
      installed_major: null,
      installed_status: null,
      upgrade_recommended: false,
      docs_url: record.links.documentation ?? record.links.official_site ?? null,
      migration_url: tracked.find((m) => m.migration_url)?.migration_url ?? null,
      tracked_majors: tracked,
      version_snapshot: null,
      last_verified_at: lastVerifiedAt,
      advisory: latestStable
        ? `Latest verified stable release is ${latestStable}${recommended ? ` (recommended: ${recommended})` : ""}.`
        : "No pinned stable version recorded; inspect official release notes.",
    };
  }

  const matchedMajor = findTrackedMajor(tracked, installed);
  const installedMajor = matchedMajor?.major ?? extractMajorVersion(installed);
  const latestMajor = extractMajorVersion(latestStable);
  const snapshots = record._version_snapshots ?? [];
  const snapshot =
    (installedMajor ? snapshots.find((s) => s.applies_to_major === installedMajor) : undefined) ??
    null;

  let installedStatus: InstalledMajorStatus = matchedMajor?.status ?? "untracked";
  if (!matchedMajor && installedMajor && latestMajor && installedMajor === latestMajor) {
    installedStatus = "current";
  }

  const upgradeRecommended =
    installedStatus === "eol" ||
    installedStatus === "maintenance" ||
    (installedMajor !== null &&
      latestMajor !== null &&
      installedMajor !== latestMajor &&
      installedStatus !== "supported");

  const migrationUrl =
    matchedMajor?.migration_url ??
    snapshot?.migration_url ??
    tracked.find((m) => m.status === "current")?.migration_url ??
    record.links.changelog ??
    null;

  const docsUrl = matchedMajor?.docs_url ?? record.links.documentation ?? null;

  let advisory: string;
  if (installedStatus === "eol") {
    advisory = `Installed version ${installed} (major ${installedMajor}) is End of Life. Latest stable is ${latestStable ?? "unknown"}; upgrade using the official migration guide.`;
  } else if (installedStatus === "maintenance") {
    advisory = `Installed version ${installed} (major ${installedMajor}) is in maintenance mode${matchedMajor?.eol_at ? ` (EOL ${matchedMajor.eol_at})` : ""}. Latest stable is ${latestStable ?? "unknown"}.`;
  } else if (installedStatus === "supported") {
    advisory = `Installed version ${installed} (major ${installedMajor}) is still supported for updates; latest stable is ${latestStable ?? "unknown"}.`;
  } else if (installedStatus === "current") {
    advisory = `Installed version ${installed} matches the current major line (latest stable ${latestStable ?? "unknown"}).`;
  } else {
    advisory = `Installed version ${installed} is not explicitly tracked in tracked_majors; latest verified stable is ${latestStable ?? "unknown"}.`;
  }

  return {
    resource_id: record.id,
    name: record.name,
    scheme: v?.scheme ?? "unversioned",
    latest_stable: latestStable,
    recommended_version: recommended,
    minimum_supported: minimumSupported,
    lts,
    installed_version: installed,
    installed_major: installedMajor,
    installed_status: installedStatus,
    upgrade_recommended: upgradeRecommended,
    docs_url: docsUrl,
    migration_url: migrationUrl,
    tracked_majors: tracked,
    version_snapshot: snapshot,
    last_verified_at: lastVerifiedAt,
    advisory,
  };
}
