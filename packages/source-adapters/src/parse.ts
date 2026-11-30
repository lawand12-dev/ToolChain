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
  const m = url.trim().match(/github\.com[/:]([^/\s]+)\/([^/\s#?]+?)(?:\.git)?(?:[/#?].*)?$/i);
  if (!m) return null;
  const owner = m[1];
  const repo = m[2];
  if (!owner || !repo) return null;
  return { owner, repo: repo.replace(/\.git$/i, "") };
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
