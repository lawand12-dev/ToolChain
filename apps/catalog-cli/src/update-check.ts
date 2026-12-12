/** CLI self-update check against the npm registry. Never throws. */

export const PACKAGE_NAME = "@toolchain-run/catalog-cli";
export const REMOTE_MCP_URL = "https://toolchain.run/api/mcp";

export interface ParsedSemverLite {
  core: number[];
  prerelease: string[];
  raw: string;
}

export interface UpdateCheckResult {
  updateAvailable: boolean;
  current: string;
  latest: string | null;
  /** Same value as `latest`; convenient for callers of `fetchLatestVersion`. */
  latestVersion: string | null;
  message: string;
  error?: string;
}

export interface FetchLatestOptions {
  currentVersion?: string;
  timeoutMs?: number;
}

type FetchFn = typeof fetch;

const DEFAULT_TIMEOUT_MS = 5000;

function remoteNote(): string {
  return `Or skip local updates entirely with the remote MCP server at ${REMOTE_MCP_URL} (zero-update path, always current).`;
}

/** Parse `v1.2.3`, `1.2`, `1.0.0-alpha.1`, `1.0.0+build`. Returns null when unparsable. */
export function parseSemverLite(v: string): ParsedSemverLite | null {
  const raw = v.trim().replace(/^v/i, "");
  if (!raw) return null;
  const withoutBuild = raw.split("+")[0] ?? "";
  const dash = withoutBuild.indexOf("-");
  const corePart = dash === -1 ? withoutBuild : withoutBuild.slice(0, dash);
  const prePart = dash === -1 ? "" : withoutBuild.slice(dash + 1);
  if (dash !== -1 && !prePart) return null;
  if (!corePart || !/^\d+(\.\d+)*$/.test(corePart)) return null;
  const core = corePart.split(".").map((part) => Number(part));
  const prerelease = prePart ? prePart.split(".") : [];
  if (prerelease.some((part) => !/^[0-9A-Za-z-]+$/.test(part))) return null;
  return { core, prerelease, raw };
}

function compareParsed(a: ParsedSemverLite, b: ParsedSemverLite): -1 | 0 | 1 {
  const len = Math.max(a.core.length, b.core.length, 3);
  for (let i = 0; i < len; i += 1) {
    const diff = (a.core[i] ?? 0) - (b.core[i] ?? 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  if (a.prerelease.length === 0 && b.prerelease.length === 0) return 0;
  if (a.prerelease.length === 0) return 1;
  if (b.prerelease.length === 0) return -1;
  const preLen = Math.max(a.prerelease.length, b.prerelease.length);
  for (let i = 0; i < preLen; i += 1) {
    const x = a.prerelease[i];
    const y = b.prerelease[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (x === y) continue;
    const xNum = /^\d+$/.test(x) ? Number(x) : null;
    const yNum = /^\d+$/.test(y) ? Number(y) : null;
    if (xNum !== null && yNum !== null) return xNum > yNum ? 1 : -1;
    if (xNum !== null) return -1;
    if (yNum !== null) return 1;
    return x > y ? 1 : -1;
  }
  return 0;
}

/** Compare two version strings. Returns null when either is unparsable. */
export function compareSemverLite(a: string, b: string): -1 | 0 | 1 | null {
  const left = parseSemverLite(a);
  const right = parseSemverLite(b);
  if (!left || !right) return null;
  return compareParsed(left, right);
}

export function checkForUpdate(input: {
  currentVersion: string;
  latestVersion: string | null | undefined;
}): UpdateCheckResult {
  const { currentVersion, latestVersion } = input;
  const current = currentVersion.trim().replace(/^v/i, "");
  const latest = latestVersion?.trim().replace(/^v/i, "") || null;
  const base = { current, latest, latestVersion: latest };
  if (!latest) {
    return {
      ...base,
      updateAvailable: false,
      message: `Could not determine the latest ${PACKAGE_NAME} version. ${remoteNote()}`,
    };
  }
  const cmp = compareSemverLite(current, latest);
  if (cmp === null) {
    return {
      ...base,
      updateAvailable: false,
      message: `Could not compare versions (current: ${current || "unknown"}, latest: ${latest}). ${remoteNote()}`,
    };
  }
  if (cmp < 0) {
    return {
      ...base,
      updateAvailable: true,
      message: `Update available: ${current} -> ${latest}. Run \`npm install -g ${PACKAGE_NAME}@latest\` to update. ${remoteNote()}`,
    };
  }
  return {
    ...base,
    updateAvailable: false,
    message: `Already up to date (${current}). ${remoteNote()}`,
  };
}

function registryLatestVersion(data: unknown): string | null {
  if (typeof data !== "object" || data === null) return null;
  const record = data as Record<string, unknown>;
  if (typeof record["version"] === "string" && record["version"]) return record["version"];
  const distTags = record["dist-tags"];
  if (typeof distTags === "object" && distTags !== null) {
    const latest = (distTags as Record<string, unknown>)["latest"];
    if (typeof latest === "string" && latest) return latest;
  }
  return null;
}

function errorResult(
  packageName: string,
  currentVersion: string,
  error: string,
): UpdateCheckResult {
  return {
    updateAvailable: false,
    current: currentVersion,
    latest: null,
    latestVersion: null,
    message: `Could not check for updates to ${packageName}. ${remoteNote()}`,
    error,
  };
}

/**
 * Fetch the latest version of `packageName` from the npm registry.
 * Pass `fetchFn` in tests; pass `options.currentVersion` to get an
 * `updateAvailable` verdict. Never throws: failures return
 * `{ updateAvailable: false, error }`.
 */
export async function fetchLatestVersion(
  packageName: string = PACKAGE_NAME,
  fetchFn?: FetchFn,
  options?: FetchLatestOptions,
): Promise<UpdateCheckResult> {
  const currentVersion = options?.currentVersion ?? "";
  const doFetch: FetchFn = fetchFn ?? ((input, init) => fetch(input, init));
  try {
    const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
    const res = await doFetch(url, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(options?.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
    if (!res.ok) {
      return errorResult(
        packageName,
        currentVersion,
        `npm registry returned HTTP ${res.status} for ${packageName}`,
      );
    }
    const latest = registryLatestVersion(await res.json());
    if (!latest) {
      return errorResult(
        packageName,
        currentVersion,
        `npm registry response for ${packageName} missing version/dist-tags.latest`,
      );
    }
    if (options?.currentVersion !== undefined) {
      return checkForUpdate({ currentVersion, latestVersion: latest });
    }
    return {
      updateAvailable: false,
      current: currentVersion,
      latest,
      latestVersion: latest,
      message: `Latest ${packageName} is ${latest}. ${remoteNote()}`,
    };
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    const detail = err instanceof Error ? err.message : String(err);
    const isTimeout = name === "TimeoutError" || name === "AbortError";
    return errorResult(
      packageName,
      currentVersion,
      isTimeout ? `timed out checking ${packageName} on npm registry: ${detail}` : detail,
    );
  }
}
