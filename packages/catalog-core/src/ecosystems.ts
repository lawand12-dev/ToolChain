/**
 * Strict ecosystem boundary inference and querying.
 *
 * Separates "what language a tool is written in" from "which ecosystem it
 * serves" (e.g. `uv` is written in Rust but serves `python`; `npm` serves only
 * `javascript-typescript` and is hard-blocked from Rust stack queries;
 * `postgresql` and `docker` serve `polyglot`).
 */
import type {
  CatalogRecord,
  ManifestFile,
  TargetEcosystem,
} from "@toolchain-run/catalog-schema/types";

export const TARGET_ECOSYSTEMS: readonly TargetEcosystem[] = [
  "javascript-typescript",
  "rust",
  "python",
  "go",
  "jvm",
  "dotnet",
  "swift",
  "kotlin",
  "dart-flutter",
  "php",
  "ruby",
  "c-cpp",
  "polyglot",
] as const;

const ECOSYSTEM_SET = new Set<string>(TARGET_ECOSYSTEMS);

const ECOSYSTEM_ALIASES: Record<string, TargetEcosystem> = {
  js: "javascript-typescript",
  ts: "javascript-typescript",
  javascript: "javascript-typescript",
  typescript: "javascript-typescript",
  node: "javascript-typescript",
  nodejs: "javascript-typescript",
  npm: "javascript-typescript",
  rust: "rust",
  cargo: "rust",
  crates: "rust",
  "crates.io": "rust",
  python: "python",
  py: "python",
  pypi: "python",
  go: "go",
  golang: "go",
  java: "jvm",
  jvm: "jvm",
  scala: "jvm",
  clojure: "jvm",
  dotnet: "dotnet",
  ".net": "dotnet",
  csharp: "dotnet",
  "c#": "dotnet",
  swift: "swift",
  kotlin: "kotlin",
  dart: "dart-flutter",
  flutter: "dart-flutter",
  php: "php",
  composer: "php",
  ruby: "ruby",
  rubygems: "ruby",
  c: "c-cpp",
  cpp: "c-cpp",
  "c++": "c-cpp",
  polyglot: "polyglot",
};

const MANIFEST_TO_ECOSYSTEM: Record<string, TargetEcosystem> = {
  "package.json": "javascript-typescript",
  "Cargo.toml": "rust",
  "pyproject.toml": "python",
  "go.mod": "go",
  "pom.xml": "jvm",
  "pubspec.yaml": "dart-flutter",
  Gemfile: "ruby",
  "composer.json": "php",
};

const POLYGLOT_KINDS = new Set([
  "database_engine",
  "cloud_service",
  "ai_model",
  "mcp_server",
  "agent_skill",
  "engineering_resource",
]);

/** Normalize user/agent ecosystem input to a canonical TargetEcosystem slug, or null. */
export function normalizeEcosystemSlug(raw: string | null | undefined): TargetEcosystem | null {
  if (!raw) return null;
  const key = raw.trim().toLowerCase();
  if (!key) return null;
  if (ECOSYSTEM_SET.has(key)) return key as TargetEcosystem;
  return ECOSYSTEM_ALIASES[key] ?? null;
}

/**
 * Deterministically resolve which target ecosystems a record serves.
 * Explicit `target_ecosystems` always wins; otherwise infer from package
 * external_ids, manifest_file, spec.package_ecosystem, kind, and languages.
 */
export function inferRecordEcosystems(record: CatalogRecord): TargetEcosystem[] {
  if (record.target_ecosystems && record.target_ecosystems.length > 0) {
    return [...new Set(record.target_ecosystems)];
  }
  const found = new Set<TargetEcosystem>();
  if (record.external_ids?.npm_package) found.add("javascript-typescript");
  if (record.external_ids?.crates_crate) found.add("rust");
  if (record.external_ids?.pypi_package) found.add("python");

  if (record.manifest_file && MANIFEST_TO_ECOSYSTEM[record.manifest_file]) {
    found.add(MANIFEST_TO_ECOSYSTEM[record.manifest_file]!);
  }

  const specEco =
    typeof record.spec?.["package_ecosystem"] === "string"
      ? normalizeEcosystemSlug(record.spec["package_ecosystem"])
      : null;
  if (specEco) found.add(specEco);

  if (found.size > 0) return [...found];

  if (POLYGLOT_KINDS.has(record.kind)) {
    return ["polyglot"];
  }

  const langs = record.profile?.languages ?? [];
  for (const lang of langs) {
    const mapped = normalizeEcosystemSlug(lang);
    if (mapped) found.add(mapped);
  }
  if (found.size > 0) return [...found];
  return ["polyglot"];
}

const SPEC_ECOSYSTEM_TO_MANIFEST: Record<string, ManifestFile> = {
  npm: "package.json",
  pnpm: "package.json",
  yarn: "package.json",
  bun: "package.json",
  node: "package.json",
  nodejs: "package.json",
  javascript: "package.json",
  typescript: "package.json",
  cargo: "Cargo.toml",
  crates: "Cargo.toml",
  "crates.io": "Cargo.toml",
  rust: "Cargo.toml",
  pypi: "pyproject.toml",
  pip: "pyproject.toml",
  python: "pyproject.toml",
  go: "go.mod",
  golang: "go.mod",
  maven: "pom.xml",
  gradle: "pom.xml",
  pub: "pubspec.yaml",
  dart: "pubspec.yaml",
  flutter: "pubspec.yaml",
  rubygems: "Gemfile",
  ruby: "Gemfile",
  packagist: "composer.json",
  composer: "composer.json",
  php: "composer.json",
};

/** Deterministically infer the primary manifest file a package belongs to, or null. */
export function inferManifestFile(record: CatalogRecord): ManifestFile | null {
  if (record.manifest_file) return record.manifest_file;
  const ext = record.external_ids as Record<string, string | null | undefined> | undefined;
  if (ext?.["npm_package"]) return "package.json";
  if (ext?.["crates_crate"]) return "Cargo.toml";
  if (ext?.["pypi_package"]) return "pyproject.toml";
  if (ext?.["go_module"]) return "go.mod";
  if (ext?.["rubygems_gem"]) return "Gemfile";
  if (ext?.["packagist_package"]) return "composer.json";
  if (ext?.["maven_artifact"]) return "pom.xml";
  if (ext?.["pub_package"]) return "pubspec.yaml";

  const specEco =
    typeof record.spec?.["package_ecosystem"] === "string"
      ? record.spec["package_ecosystem"].trim().toLowerCase()
      : null;
  if (specEco && SPEC_ECOSYSTEM_TO_MANIFEST[specEco]) {
    return SPEC_ECOSYSTEM_TO_MANIFEST[specEco]!;
  }
  return null;
}

/** Hard ecosystem boundary check: returns true only for native or polyglot match. */
export function matchesEcosystem(
  record: CatalogRecord,
  ecosystem: string,
  opts: { includePolyglot?: boolean } = {},
): boolean {
  const wanted = normalizeEcosystemSlug(ecosystem);
  if (!wanted) return false;
  const includePolyglot = opts.includePolyglot ?? true;
  const ecos = inferRecordEcosystems(record);
  if (ecos.includes(wanted)) return true;
  if (includePolyglot && ecos.includes("polyglot")) return true;
  return false;
}

export type EcosystemToolCard = {
  id: string;
  name: string;
  kind: string;
  latest_stable: string | null;
  license_spdx: string | null;
  native: boolean;
  has_official_mcp: boolean;
  summary: string;
};

export type EcosystemSummary = {
  ecosystem: TargetEcosystem;
  total_native: number;
  total_polyglot: number;
  layers: Record<string, EcosystemToolCard[]>;
};

/**
 * Group ecosystem-scoped tools by subcategory with strict boundary enforcement.
 * Native ecosystem tools always rank ahead of polyglot tools within each layer.
 */
export function getEcosystemView(
  records: CatalogRecord[],
  ecosystem: string,
  opts: { includePolyglot?: boolean; limitPerLayer?: number } = {},
): EcosystemSummary | null {
  const canonical = normalizeEcosystemSlug(ecosystem);
  if (!canonical) return null;
  const includePolyglot = opts.includePolyglot ?? true;
  const limitPerLayer = Math.max(1, Math.min(20, Math.trunc(opts.limitPerLayer ?? 8)));

  let totalNative = 0;
  let totalPolyglot = 0;
  const grouped = new Map<string, EcosystemToolCard[]>();

  for (const rec of records) {
    const status = rec.software_status?.state ?? rec.lifecycle.status;
    if (status === "deprecated" || status === "archived" || status === "discontinued") continue;
    const ecos = inferRecordEcosystems(rec);
    const isNative = ecos.includes(canonical);
    const isPoly = !isNative && includePolyglot && ecos.includes("polyglot");
    if (!isNative && !isPoly) continue;
    if (isNative) totalNative += 1;
    else totalPolyglot += 1;

    const layer = rec.subcategory ?? rec.primary_category ?? "other";
    const list = grouped.get(layer) ?? [];
    list.push({
      id: rec.id,
      name: rec.name,
      kind: rec.kind,
      latest_stable: rec.versions?.latest_stable ?? null,
      license_spdx: rec.license?.spdx ?? null,
      native: isNative,
      has_official_mcp: rec.agent_access?.mcp_official === true,
      summary: rec.summary,
    });
    grouped.set(layer, list);
  }

  const layers: Record<string, EcosystemToolCard[]> = {};
  for (const [layer, cards] of [...grouped.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    cards.sort(
      (a, b) =>
        Number(b.native) - Number(a.native) ||
        Number(b.has_official_mcp) - Number(a.has_official_mcp) ||
        a.name.localeCompare(b.name),
    );
    layers[layer] = cards.slice(0, limitPerLayer);
  }

  return {
    ecosystem: canonical,
    total_native: totalNative,
    total_polyglot: totalPolyglot,
    layers,
  };
}
