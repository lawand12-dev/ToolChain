/**
 * Modern lockfile & manifest parsers extending `audit.ts`:
 * - `pnpm-lock.yaml` (v6 & v9)
 * - `uv.lock` (TOML `[[package]]`)
 * - `bun.lock` (JSONC)
 * - `deno.lock` / `deno.json`
 * - `build.gradle` / `build.gradle.kts`
 * - `composer.json` / `composer.lock`
 * - `*.csproj`
 */
import { extractVersionFromSpec, type ParsedDependency } from "./audit.js";

const MAX_CONTENT_LEN = 1_000_000;

function safeContent(content: string): string | null {
  if (!content || content.length > MAX_CONTENT_LEN) return null;
  return content;
}

/** Parse pnpm-lock.yaml (v6 `/pkg@ver` and v9 `'pkg@ver':` packages blocks). */
export function parsePnpmLockManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  let inPackages = false;

  for (const rawLine of safe.split(/\r?\n/)) {
    if (rawLine.length > 16_384) continue;
    if (/^[a-zA-Z]/.test(rawLine)) {
      inPackages = rawLine.startsWith("packages:") || rawLine.startsWith("snapshots:");
      continue;
    }
    if (!inPackages) continue;
    const match = rawLine.match(/^\s{2}['"]?\/?((?:@[^/\s'"]+\/)?[^@:\s'"]+)@([^(\s'":]+)/);
    if (!match?.[1] || !match[2]) continue;
    const name = match[1];
    const spec = match[2];
    const key = `${name}@${spec}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      package_name: name,
      ecosystem: "npm",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "pnpm-lock.yaml",
      source_manifest: "pnpm-lock.yaml",
    });
  }
  return out;
}

/** Parse uv.lock TOML `[[package]]` blocks (Python / uv). */
export function parseUvLockManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  const blocks = safe.split(/^\[\[package\]\]\s*$/m);
  for (let i = 1; i < blocks.length; i += 1) {
    const block = blocks[i] ?? "";
    const nameMatch = block.match(/^\s*name\s*=\s*"([^"]+)"/m);
    const verMatch = block.match(/^\s*version\s*=\s*"([^"]+)"/m);
    if (!nameMatch?.[1]) continue;
    const name = nameMatch[1];
    const spec = verMatch?.[1] ?? "";
    const key = `${name.toLowerCase()}@${spec}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      package_name: name,
      ecosystem: "pypi",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "uv.lock",
      source_manifest: "uv.lock",
    });
  }
  return out;
}

/** Strip trailing commas and // comments from Bun's JSONC `bun.lock`. */
function stripJsonc(raw: string): string {
  return raw.replace(/^\s*\/\/.*$/gm, "").replace(/,\s*([}\]])/g, "$1");
}

/** Parse Bun's text lockfile (`bun.lock`, JSONC format). */
export function parseBunLockManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  let parsed: { packages?: Record<string, unknown> };
  try {
    parsed = JSON.parse(stripJsonc(safe)) as { packages?: Record<string, unknown> };
  } catch {
    return [];
  }
  const pkgs = parsed.packages;
  if (!pkgs || typeof pkgs !== "object") return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  for (const [keyName, entry] of Object.entries(pkgs)) {
    const first = Array.isArray(entry) && typeof entry[0] === "string" ? entry[0] : keyName;
    const atIdx = first.startsWith("@") ? first.indexOf("@", 1) : first.indexOf("@");
    const name = atIdx > 0 ? first.slice(0, atIdx) : keyName;
    const spec = atIdx > 0 ? first.slice(atIdx + 1) : "";
    const dedup = `${name}@${spec}`;
    if (!name || seen.has(dedup)) continue;
    seen.add(dedup);
    out.push({
      package_name: name,
      ecosystem: "npm",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section: "bun.lock",
      source_manifest: "bun.lock",
    });
  }
  return out;
}

/** Parse `deno.lock` or `deno.json` npm/jsr imports. */
export function parseDenoManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(stripJsonc(safe)) as Record<string, unknown>;
  } catch {
    return [];
  }
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  const addPkg = (raw: string, section: "deno.lock" | "deno.json") => {
    const cleaned = raw.replace(/^(?:npm|jsr):/, "");
    const atIdx = cleaned.startsWith("@") ? cleaned.indexOf("@", 1) : cleaned.indexOf("@");
    const name = atIdx > 0 ? cleaned.slice(0, atIdx) : cleaned;
    const spec = atIdx > 0 ? (cleaned.slice(atIdx + 1).split("_")[0] ?? "") : "";
    const dedup = `${name}@${spec}`;
    if (!name || seen.has(dedup)) return;
    seen.add(dedup);
    out.push({
      package_name: name,
      ecosystem: "npm",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section,
      source_manifest: "deno.lock",
    });
  };
  if (parsed["npm"] && typeof parsed["npm"] === "object") {
    for (const k of Object.keys(parsed["npm"] as Record<string, unknown>)) addPkg(k, "deno.lock");
  }
  if (parsed["imports"] && typeof parsed["imports"] === "object") {
    for (const val of Object.values(parsed["imports"] as Record<string, unknown>)) {
      if (typeof val === "string" && /^(?:npm|jsr):/.test(val)) addPkg(val, "deno.json");
    }
  }
  return out;
}

/** Parse Gradle `build.gradle` / `build.gradle.kts` dependency coordinates. */
export function parseGradleManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  const re =
    /\b(?:implementation|api|compileOnly|runtimeOnly|testImplementation|kapt|ksp)\s*\(?\s*['"]([A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+):([^'"\s$]+)['"]\s*\)?/g;
  let m = re.exec(safe);
  while (m !== null) {
    const coord = m[1]!;
    const spec = m[2]!;
    const key = `${coord}@${spec}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push({
        package_name: coord,
        ecosystem: "maven",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "gradle",
        source_manifest: "build.gradle",
      });
    }
    m = re.exec(safe);
  }
  return out;
}

/** Parse PHP `composer.json` or `composer.lock`. */
export function parseComposerManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(safe) as Record<string, unknown>;
  } catch {
    return [];
  }
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  const add = (name: string, spec: string, section: string) => {
    if (name === "php" || name.startsWith("ext-") || name.startsWith("lib-")) return;
    const key = `${name.toLowerCase()}@${spec}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      package_name: name,
      ecosystem: "unknown",
      spec,
      normalized_version: extractVersionFromSpec(spec),
      section,
      source_manifest: "composer.lock",
    });
  };
  for (const sec of ["packages", "packages-dev"]) {
    const arr = parsed[sec];
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (item && typeof item === "object") {
          const rec = item as Record<string, unknown>;
          if (typeof rec["name"] === "string") {
            add(rec["name"], typeof rec["version"] === "string" ? rec["version"] : "", sec);
          }
        }
      }
    }
  }
  for (const sec of ["require", "require-dev"]) {
    const map = parsed[sec];
    if (map && typeof map === "object" && !Array.isArray(map)) {
      for (const [k, v] of Object.entries(map as Record<string, unknown>)) {
        if (typeof v === "string") add(k, v, sec);
      }
    }
  }
  return out;
}

/** Parse .NET `*.csproj` `<PackageReference Include="..." Version="..." />` entries. */
export function parseCsprojManifest(content: string): ParsedDependency[] {
  const safe = safeContent(content);
  if (!safe) return [];
  const out: ParsedDependency[] = [];
  const seen = new Set<string>();
  const re =
    /<PackageReference\b[^>]*\bInclude\s*=\s*["']([^"']+)["'][^>]*\bVersion\s*=\s*["']([^"']+)["'][^>]*\/?>/gi;
  let m = re.exec(safe);
  while (m !== null) {
    const name = m[1]!;
    const spec = m[2]!;
    const key = `${name.toLowerCase()}@${spec}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push({
        package_name: name,
        ecosystem: "unknown",
        spec,
        normalized_version: extractVersionFromSpec(spec),
        section: "csproj",
        source_manifest: "csproj",
      });
    }
    m = re.exec(safe);
  }
  return out;
}
