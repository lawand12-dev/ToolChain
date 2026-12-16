import type { CatalogRecord, TrackedMajor, VersionSnapshot } from "@toolchain-run/catalog-schema";

export type InstalledMajorStatus =
  | "current"
  | "supported"
  | "maintenance"
  | "eol"
  | "unknown"
  | "untracked";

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
  } else if (installedStatus === "unknown") {
    advisory = `Installed version ${installed} (major ${installedMajor}) is a tracked major whose support status is unknown; latest stable is ${latestStable ?? "unknown"}.`;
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

export type VersionDeltaEntry = {
  major: string;
  status: string;
  released_at: string | null;
  eol_at: string | null;
  migration_url: string | null;
  docs_url: string | null;
  snapshot_status: string | null;
  snapshot_body: string | null;
};

export type VersionDeltaReport = {
  resource_id: string;
  name: string;
  from_major: string | null;
  to_major: string | null;
  direction: "upgrade" | "downgrade" | "same";
  latest_stable: string | null;
  majors: VersionDeltaEntry[];
  migration_url: string | null;
  unknowns: string[];
  note: string;
};

const MAX_SNAPSHOT_CHARS = 600;

function parseNumericSegments(raw: string): number[] | null {
  const cleaned = raw.trim().replace(/^v/i, "");
  if (!/^\d+(?:\.\d+)*$/.test(cleaned)) return null;
  return cleaned.split(".").map((part) => Number.parseInt(part, 10));
}

function compareMajorStrings(a: string, b: string): number | null {
  const aTrim = a.trim();
  const bTrim = b.trim();
  if (aTrim === bTrim) return 0;
  if (/^\d{4}-\d{2}-\d{2}$/.test(aTrim) && /^\d{4}-\d{2}-\d{2}$/.test(bTrim)) {
    return aTrim < bTrim ? -1 : 1;
  }
  const aSeg = parseNumericSegments(aTrim);
  const bSeg = parseNumericSegments(bTrim);
  if (aSeg && bSeg) {
    const len = Math.max(aSeg.length, bSeg.length);
    for (let i = 0; i < len; i += 1) {
      const av = aSeg[i] ?? 0;
      const bv = bSeg[i] ?? 0;
      if (av !== bv) return av - bv;
    }
    return 0;
  }
  return null;
}

function sortTrackedMajorsChronological(majors: TrackedMajor[]): TrackedMajor[] {
  if (majors.length <= 1) return [...majors];
  return majors
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const byMajor = compareMajorStrings(a.item.major, b.item.major);
      if (byMajor !== null && byMajor !== 0) return byMajor;
      const aRel = a.item.released_at?.trim() ?? "";
      const bRel = b.item.released_at?.trim() ?? "";
      if (aRel && bRel && aRel !== bRel) return aRel < bRel ? -1 : 1;
      return a.idx - b.idx;
    })
    .map((entry) => entry.item);
}

function trackedIndexOf(majors: TrackedMajor[], raw: string | null | undefined): number {
  if (!raw) return -1;
  const found = findTrackedMajor(majors, raw);
  if (found) return majors.indexOf(found);
  const major = extractMajorVersion(raw);
  return major ? majors.findIndex((m) => m.major === major) : -1;
}

/**
 * Majors crossed between two versions, from tracked_majors (normalized to
 * chronological oldest-to-newest order regardless of authoring order) plus
 * any delta snapshots. Missing snapshots stay explicit unknowns — never invented.
 */
export function getVersionDelta(
  record: CatalogRecord,
  fromVersion: string,
  toVersion?: string | null,
): VersionDeltaReport {
  const tracked = sortTrackedMajorsChronological(record.versions?.tracked_majors ?? []);
  const latestStable = record.versions?.latest_stable ?? null;
  const unknowns: string[] = [];
  const toRaw = toVersion?.trim() ? toVersion.trim() : latestStable;
  const fromIdx = trackedIndexOf(tracked, fromVersion);
  const toIdx = trackedIndexOf(tracked, toRaw);
  if (fromIdx < 0) unknowns.push(`from version "${fromVersion}" is not a tracked major`);
  if (toIdx < 0) unknowns.push(`to version "${toRaw ?? "latest"}" is not a tracked major`);

  const fromMajor =
    fromIdx >= 0 ? (tracked[fromIdx]?.major ?? null) : extractMajorVersion(fromVersion);
  const end = toIdx < 0 ? tracked.length - 1 : toIdx;
  const toMajor = end >= 0 ? (tracked[end]?.major ?? null) : extractMajorVersion(toRaw);

  let direction: "upgrade" | "downgrade" | "same";
  let slice: TrackedMajor[];
  if (fromIdx >= 0 && toIdx >= 0) {
    direction = toIdx > fromIdx ? "upgrade" : toIdx < fromIdx ? "downgrade" : "same";
    slice =
      direction === "downgrade"
        ? tracked.slice(toIdx, fromIdx).reverse()
        : tracked.slice(fromIdx + 1, toIdx + 1);
  } else {
    const cmp = fromMajor && toMajor ? compareMajorStrings(fromMajor, toMajor) : null;
    if (cmp !== null) {
      direction = cmp < 0 ? "upgrade" : cmp > 0 ? "downgrade" : "same";
    } else {
      const start = fromIdx < 0 ? -1 : fromIdx;
      direction = end > start ? "upgrade" : end < start ? "downgrade" : "same";
    }
    if (direction === "same") {
      slice = [];
    } else if (direction === "downgrade") {
      const hi = fromIdx >= 0 ? fromIdx : tracked.length;
      const lo = Math.max(toIdx, 0);
      slice = tracked.slice(lo, hi).reverse();
    } else {
      const start = fromIdx < 0 ? -1 : fromIdx;
      slice = tracked.slice(start + 1, end + 1);
    }
  }

  const snapshots = record._version_snapshots ?? [];
  const majors: VersionDeltaEntry[] = slice.map((m) => {
    const snap = snapshots.find((s) => s.applies_to_major === m.major) ?? null;
    if (!snap) unknowns.push(`no delta snapshot recorded for major ${m.major}`);
    return {
      major: m.major,
      status: m.status,
      released_at: m.released_at ?? null,
      eol_at: m.eol_at ?? null,
      migration_url: m.migration_url ?? snap?.migration_url ?? null,
      docs_url: m.docs_url ?? null,
      snapshot_status: snap?.status ?? null,
      snapshot_body: snap ? snap.body.slice(0, MAX_SNAPSHOT_CHARS) : null,
    };
  });
  return {
    resource_id: record.id,
    name: record.name,
    from_major: fromMajor,
    to_major: toMajor,
    direction,
    latest_stable: latestStable,
    majors,
    migration_url:
      majors.find((m) => m.migration_url)?.migration_url ??
      tracked.find((m) => m.migration_url)?.migration_url ??
      record.links.changelog ??
      null,
    unknowns,
    note: "tracked_majors normalized to chronological order; majors between the two versions are listed in crossing order.",
  };
}
