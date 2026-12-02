/**
 * Pure version-diff, PURL, upstream registry URL, and staging report helpers
 * for automated weekly freshness, advisory, scorecard, and link-health checks.
 * Produces unverified observations for staging/ review; never mutates canonical records.
 */

export type ParsedPurl = {
  ecosystem: "npm" | "pypi" | "cargo" | "golang";
  osvEcosystem: "npm" | "PyPI" | "crates.io" | "Go";
  name: string;
};

export type ReleaseChangeKind = "major" | "minor" | "patch" | "same" | "changed";

export type FreshnessSource =
  | "npm"
  | "pypi"
  | "cargo"
  | "golang"
  | "github"
  | "osv"
  | "scorecard"
  | "link_health";

export type FreshnessDiff = {
  resource_id: string;
  name: string;
  source: FreshnessSource;
  source_url: string;
  recorded_version: string | null;
  observed_version: string | null;
  change_kind: ReleaseChangeKind;
  advisories: string[];
  impact_summary?: string | null;
  scorecard_score?: number | null;
};

const PURL_ECOSYSTEMS: Record<
  string,
  { ecosystem: ParsedPurl["ecosystem"]; osvEcosystem: ParsedPurl["osvEcosystem"] }
> = {
  npm: { ecosystem: "npm", osvEcosystem: "npm" },
  pypi: { ecosystem: "pypi", osvEcosystem: "PyPI" },
  cargo: { ecosystem: "cargo", osvEcosystem: "crates.io" },
  golang: { ecosystem: "golang", osvEcosystem: "Go" },
};

/** Parse a Package URL (e.g. pkg:npm/%40clerk/nextjs) into ecosystem and package name. */
export function parsePurl(purl: string | null | undefined): ParsedPurl | null {
  if (!purl?.startsWith("pkg:")) return null;
  const body = purl.slice(4).split("@")[0]?.split("?")[0] ?? "";
  const slash = body.indexOf("/");
  if (slash <= 0) return null;
  const rawEco = body.slice(0, slash).toLowerCase();
  const mapped = PURL_ECOSYSTEMS[rawEco];
  if (!mapped) return null;
  const rawName = body.slice(slash + 1);
  if (!rawName) return null;
  try {
    return { ...mapped, name: decodeURIComponent(rawName) };
  } catch {
    return { ...mapped, name: rawName };
  }
}

/** Escape uppercase letters per Go module proxy encoding (!a for A). */
export function encodeGoModulePath(modulePath: string): string {
  return modulePath.replace(/[A-Z]/g, (ch) => `!${ch.toLowerCase()}`);
}

/** Build the primary upstream registry API URL for a parsed PURL. */
export function buildRegistryEndpoint(purl: ParsedPurl): {
  source: "npm" | "pypi" | "cargo" | "golang";
  url: string;
} {
  switch (purl.ecosystem) {
    case "npm":
      return {
        source: "npm",
        url: `https://registry.npmjs.org/${encodeURIComponent(purl.name)}/latest`,
      };
    case "pypi":
      return {
        source: "pypi",
        url: `https://pypi.org/pypi/${encodeURIComponent(purl.name)}/json`,
      };
    case "cargo":
      return {
        source: "cargo",
        url: `https://crates.io/api/v1/crates/${encodeURIComponent(purl.name)}`,
      };
    case "golang":
      return {
        source: "golang",
        url: `https://proxy.golang.org/${encodeGoModulePath(purl.name)}/@latest`,
      };
  }
}

/** Normalize a release tag (e.g. "v2.106.0", "release-1.4.2") into a comparable version string. */
export function normalizeVersionTag(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/^(?:v|release-|rel-|version-)/i, "")
    .trim();
  return cleaned || null;
}

function parseSemverTuple(v: string | null): [number, number, number] | null {
  if (!v) return null;
  const m = v.match(/^(\d+)\.(\d+)(?:\.(\d+))?/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3] ?? 0)];
}

/** Classify whether an observed upstream version is a major, minor, patch, or unchanged delta. */
export function classifyReleaseDiff(
  recorded: string | null | undefined,
  observed: string | null | undefined,
): ReleaseChangeKind {
  const rec = normalizeVersionTag(recorded);
  const obs = normalizeVersionTag(observed);
  if (!obs || rec === obs) return "same";
  if (!rec) return "changed";
  const rTup = parseSemverTuple(rec);
  const oTup = parseSemverTuple(obs);
  if (!rTup || !oTup) return "changed";
  if (oTup[0] !== rTup[0]) return "major";
  if (oTup[1] !== rTup[1]) return "minor";
  if (oTup[2] !== rTup[2]) return "patch";
  return "same";
}

/** Render a concise Markdown review summary for a weekly freshness pull request. */
export function buildStagingMarkdownReport(diffs: FreshnessDiff[], observedAt: string): string {
  const lines = [
    `# Weekly Upstream Freshness & Advisory Report (${observedAt})`,
    "",
    "Automated unverified observations collected from npm, PyPI, crates.io, Go proxy, GitHub Releases, OSV.dev, and optional OpenSSF Scorecard / link-health probes.",
    "Review and verify primary sources before updating any canonical record in `knowledge/resources/`.",
    "",
  ];
  if (diffs.length === 0) {
    lines.push("No new major/minor releases, OSV advisories, or link failures detected.", "");
    return lines.join("\n");
  }
  lines.push(
    "| Resource | Change | Recorded | Observed | Advisories | Downstream impact | Source |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
  );
  for (const d of diffs) {
    const adv = d.advisories.length > 0 ? d.advisories.join(", ") : "none";
    const impact = d.impact_summary?.trim() ? d.impact_summary : "none";
    lines.push(
      `| \`${d.resource_id}\` (${d.name}) | \`${d.change_kind}\` | \`${d.recorded_version ?? "unknown"}\` | \`${d.observed_version ?? "n/a"}\` | ${adv} | ${impact} | ${d.source_url} |`,
    );
  }
  lines.push("");
  return lines.join("\n");
}
