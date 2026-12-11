/** Pure parsers for source adapters (no network). Untrusted observations in. */

const SPDX_ALIASES: Record<string, string> = {
  mit: "MIT",
  "apache-2.0": "Apache-2.0",
  "apache 2.0": "Apache-2.0",
  apache2: "Apache-2.0",
  "bsd-3-clause": "BSD-3-Clause",
  "bsd-3": "BSD-3-Clause",
  "bsd-2-clause": "BSD-2-Clause",
  "gpl-3.0": "GPL-3.0-only",
  "gpl-3.0-only": "GPL-3.0-only",
  "lgpl-3.0": "LGPL-3.0-only",
  "agpl-3.0": "AGPL-3.0-only",
  "mozilla public license 2.0": "MPL-2.0",
  "mpl-2.0": "MPL-2.0",
  unlicense: "Unlicense",
  "cc0-1.0": "CC0-1.0",
  isc: "ISC",
  postgresql: "PostgreSQL",
};

/** Normalize a license string to an SPDX id, or null if unknown. */
export function normalizeSpdx(input: string | null | undefined): string | null {
  if (!input) return null;
  const raw = input.trim();
  if (raw === "") return null;
  const key = raw.toLowerCase();
  if (SPDX_ALIASES[key]) return SPDX_ALIASES[key];
  // already SPDX-looking
  if (/^[A-Za-z0-9.-]+$/.test(raw)) return raw;
  return null;
}

/** Parse a GitHub repo URL into {owner, repo}, or null. */
export function parseGithubUrl(
  url: string | null | undefined,
): { owner: string; repo: string } | null {
  if (!url) return null;
  const trimmed = url.trim();
  const marker = "github.com";
  // The old pattern's trailing `.*$` could not cross a line terminator;
  // precompute its first index once so each candidate check stays O(1).
  let firstLineTerminator = -1;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i] ?? "";
    if (ch === "\n" || ch === "\r" || ch === "\u2028" || ch === "\u2029") {
      firstLineTerminator = i;
      break;
    }
  }
  for (let start = 0; start + marker.length <= trimmed.length; start += 1) {
    if (trimmed.slice(start, start + marker.length).toLowerCase() !== marker) continue;
    let pos = start + marker.length;
    if (pos >= trimmed.length || (trimmed[pos] !== "/" && trimmed[pos] !== ":")) continue;
    pos += 1;
    const ownerStart = pos;
    while (pos < trimmed.length && trimmed[pos] !== "/" && !/\s/.test(trimmed[pos] ?? "")) {
      pos += 1;
    }
    const owner = trimmed.slice(ownerStart, pos);
    if (!owner || trimmed[pos] !== "/") {
      // Owner ran to end-of-input with no further slash: no later
      // "github.com" occurrence can form owner/repo either.
      if (pos >= trimmed.length) return null;
      continue;
    }
    pos += 1;
    const repoStart = pos;
    while (pos < trimmed.length) {
      const ch = trimmed[pos] ?? "";
      if (ch === "/" || ch === "#" || ch === "?" || /\s/.test(ch)) break;
      pos += 1;
    }
    const repoSegment = trimmed.slice(repoStart, pos);
    if (!repoSegment) continue;
    if (pos < trimmed.length) {
      const suffixChar = trimmed[pos] ?? "";
      if (suffixChar !== "/" && suffixChar !== "#" && suffixChar !== "?") continue;
      if (firstLineTerminator >= pos) continue;
    }
    const repo = repoSegment.toLowerCase().endsWith(".git")
      ? repoSegment.slice(0, -".git".length)
      : repoSegment;
    return { owner, repo };
  }
  return null;
}

/** Parse an npm package specifier into {name, version}, or null. */
export function parseNpmSpec(
  spec: string | null | undefined,
): { name: string; version: string | null } | null {
  if (!spec) return null;
  const s = spec.trim();
  if (s === "") return null;
  // scoped @scope/name@version
  if (s.startsWith("@")) {
    const at = s.lastIndexOf("@");
    if (at > 0) return { name: s.slice(0, at), version: s.slice(at + 1) || null };
    return { name: s, version: null };
  }
  const at = s.lastIndexOf("@");
  if (at > 0) return { name: s.slice(0, at), version: s.slice(at + 1) || null };
  return { name: s, version: null };
}

/** Untrusted observation shape produced by adapters. */
export type SourceObservation = {
  source_url: string;
  source_type: string;
  observed_at: string;
  raw: unknown;
  // never auto-verified; human review required
  verification: "unknown";
  confidence: "low";
};
