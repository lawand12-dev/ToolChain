/**
 * Transitive dependency graph builder & shortest-path blast-radius analyzer.
 *
 * Extracts parent -> child dependency edges from lockfiles (`package-lock.json`,
 * `pnpm-lock.yaml`, `uv.lock`, `Cargo.lock`) and computes shortest paths from
 * root to any vulnerable/EOL transitive package plus actionable remediation
 * guidance (`upgrade_direct` vs `overrides` snippet).
 */

export interface DependencyGraph {
  ecosystem: "npm" | "pypi" | "cargo";
  /** Direct top-level dependencies declared by the root project. */
  roots: string[];
  /** Directed adjacency: parent package name (lowercase) -> child package names (lowercase). */
  edges: Map<string, string[]>;
  /** Resolved version per package name (lowercase). */
  versions: Map<string, string>;
}

export interface RemediationPath {
  package: string;
  installed_version: string | null;
  is_direct: boolean;
  top_level_owner: string | null;
  shortest_path: string[];
  strategy: "upgrade_direct" | "upgrade_owner_or_override";
  override_snippet?: Record<string, unknown>;
}

function addEdge(edges: Map<string, string[]>, parent: string, child: string): void {
  const p = parent.trim().toLowerCase();
  const c = child.trim().toLowerCase();
  if (!p || !c || p === c) return;
  let list = edges.get(p);
  if (!list) {
    list = [];
    edges.set(p, list);
  }
  if (!list.includes(c)) list.push(c);
}

function npmPkgFromLockPath(lockPath: string): string | null {
  const idx = lockPath.lastIndexOf("node_modules/");
  if (idx < 0) return null;
  const tail = lockPath.slice(idx + "node_modules/".length).trim();
  return tail ? tail.toLowerCase() : null;
}

/** Parse npm `package-lock.json` v2/v3 into a directed dependency graph. */
export function parsePackageLockGraph(content: string): DependencyGraph | null {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(content) as Record<string, unknown>;
  } catch {
    return null;
  }
  const packages = parsed["packages"] as Record<string, Record<string, unknown>> | undefined;
  if (!packages || typeof packages !== "object") return null;

  const roots: string[] = [];
  const edges = new Map<string, string[]>();
  const versions = new Map<string, string>();

  const rootEntry = packages[""];
  if (rootEntry && typeof rootEntry === "object") {
    for (const field of ["dependencies", "devDependencies", "optionalDependencies"]) {
      const deps = rootEntry[field] as Record<string, unknown> | undefined;
      if (deps && typeof deps === "object") {
        for (const depName of Object.keys(deps)) {
          const low = depName.toLowerCase();
          if (!roots.includes(low)) roots.push(low);
        }
      }
    }
  }

  for (const [lockPath, entry] of Object.entries(packages)) {
    if (!lockPath || !entry || typeof entry !== "object") continue;
    const name =
      (typeof entry["name"] === "string" && entry["name"].toLowerCase()) ||
      npmPkgFromLockPath(lockPath);
    if (!name) continue;
    if (typeof entry["version"] === "string" && !versions.has(name)) {
      versions.set(name, entry["version"]);
    }
    for (const field of ["dependencies", "optionalDependencies"]) {
      const deps = entry[field] as Record<string, unknown> | undefined;
      if (deps && typeof deps === "object") {
        for (const child of Object.keys(deps)) {
          addEdge(edges, name, child);
        }
      }
    }
  }

  return { ecosystem: "npm", roots, edges, versions };
}

function stripPnpmSpec(raw: string): { name: string; version?: string } | null {
  const clean = raw
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/:$/, "")
    .replace(/^\//, "");
  const beforePeer = clean.split("(")[0] ?? clean;
  const at = beforePeer.lastIndexOf("@");
  if (at <= 0) return null;
  return {
    name: beforePeer.slice(0, at).toLowerCase(),
    version: beforePeer.slice(at + 1),
  };
}

/** Parse `pnpm-lock.yaml` importers + snapshots/packages into a directed dependency graph. */
export function parsePnpmLockGraph(content: string): DependencyGraph | null {
  const roots: string[] = [];
  const edges = new Map<string, string[]>();
  const versions = new Map<string, string>();

  let topSection = "";
  let inImporterDeps = false;
  let currentPkg: string | null = null;
  let inPkgDeps = false;

  for (const line of content.split(/\r?\n/)) {
    if (/^[a-zA-Z0-9_-]+:\s*$/.test(line)) {
      topSection = line.trim().slice(0, -1);
      inImporterDeps = false;
      currentPkg = null;
      inPkgDeps = false;
      continue;
    }

    if (topSection === "importers") {
      if (/^ {4}(dependencies|devDependencies|optionalDependencies):\s*$/.test(line)) {
        inImporterDeps = true;
        continue;
      }
      if (/^ {2}\S/.test(line) || (/^ {4}\S/.test(line) && !inImporterDeps)) {
        inImporterDeps = false;
        continue;
      }
      if (inImporterDeps) {
        const m = /^ {6}(['"]?[@a-zA-Z0-9_./-]+['"]?):\s*/.exec(line);
        if (m?.[1]) {
          const name = m[1].replace(/^['"]|['"]$/g, "").toLowerCase();
          if (name !== "specifier" && name !== "version" && !roots.includes(name)) {
            roots.push(name);
          }
        }
      }
      continue;
    }

    if (topSection === "snapshots" || topSection === "packages") {
      if (/^ {2}\S/.test(line) && line.trimEnd().endsWith(":")) {
        const parsed = stripPnpmSpec(line);
        currentPkg = parsed?.name ?? null;
        if (parsed?.name && parsed.version && !versions.has(parsed.name)) {
          versions.set(parsed.name, parsed.version);
        }
        inPkgDeps = false;
        continue;
      }
      if (currentPkg && /^ {4}(dependencies|optionalDependencies):\s*$/.test(line)) {
        inPkgDeps = true;
        continue;
      }
      if (/^ {4}\S/.test(line)) {
        inPkgDeps = false;
        continue;
      }
      if (currentPkg && inPkgDeps) {
        const m = /^ {6}(['"]?[@a-zA-Z0-9_./-]+['"]?):\s*\S/.exec(line);
        if (m?.[1]) {
          const child = m[1].replace(/^['"]|['"]$/g, "").toLowerCase();
          addEdge(edges, currentPkg, child);
        }
      }
    }
  }

  if (roots.length === 0 && versions.size === 0) return null;
  return { ecosystem: "npm", roots, edges, versions };
}

/** Parse `uv.lock` or `Cargo.lock` `[[package]]` blocks into a directed graph. */
export function parseTomlLockGraph(
  content: string,
  ecosystem: "pypi" | "cargo",
): DependencyGraph | null {
  const edges = new Map<string, string[]>();
  const versions = new Map<string, string>();
  const allPackages = new Set<string>();
  const hasParent = new Set<string>();

  let currentName: string | null = null;
  let inDepsArray = false;

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line === "[[package]]") {
      currentName = null;
      inDepsArray = false;
      continue;
    }
    if (line.startsWith("name = ")) {
      const m = /^name\s*=\s*"([^"]+)"/.exec(line);
      if (m?.[1]) {
        currentName = m[1].toLowerCase();
        allPackages.add(currentName);
      }
      continue;
    }
    if (currentName && line.startsWith("version = ")) {
      const m = /^version\s*=\s*"([^"]+)"/.exec(line);
      if (m?.[1] && !versions.has(currentName)) {
        versions.set(currentName, m[1]);
      }
      continue;
    }
    if (currentName && /^dependencies\s*=\s*\[/.test(line)) {
      inDepsArray = !line.includes("]");
      for (const m of line.matchAll(/name\s*=\s*"([^"]+)"|"([a-zA-Z0-9_.-]+)(?:\s+[^"]*)?"/g)) {
        const child = (m[1] ?? m[2] ?? "").toLowerCase();
        if (child && child !== currentName) {
          addEdge(edges, currentName, child);
          hasParent.add(child);
        }
      }
      continue;
    }
    if (currentName && inDepsArray) {
      if (line.startsWith("]")) {
        inDepsArray = false;
        continue;
      }
      const mObj = /name\s*=\s*"([^"]+)"/.exec(line);
      const mStr = /^"([a-zA-Z0-9_.-]+)(?:\s+[^"]*)?"/.exec(line);
      const child = (mObj?.[1] ?? mStr?.[1] ?? "").toLowerCase();
      if (child && child !== currentName) {
        addEdge(edges, currentName, child);
        hasParent.add(child);
      }
    }
  }

  if (allPackages.size === 0) return null;
  const roots = [...allPackages].filter((p) => !hasParent.has(p));
  return { ecosystem, roots, edges, versions };
}

/** Auto-detect lockfile type and parse its transitive dependency graph. */
export function parseLockfileGraph(filename: string, content: string): DependencyGraph | null {
  const lower = filename.toLowerCase();
  if (lower.endsWith("package-lock.json")) return parsePackageLockGraph(content);
  if (lower.endsWith("pnpm-lock.yaml")) return parsePnpmLockGraph(content);
  if (lower.endsWith("uv.lock")) return parseTomlLockGraph(content, "pypi");
  if (lower.endsWith("cargo.lock")) return parseTomlLockGraph(content, "cargo");
  return null;
}

/**
 * Compute shortest root -> target path via BFS with parent pointers (`O(V+E)`).
 * Returns exact top-level owner and an `overrides` snippet for transitive fixes.
 */
export function findRemediationPath(
  graph: DependencyGraph,
  targetPackage: string,
  fixedVersion?: string | null,
): RemediationPath | null {
  const target = targetPackage.trim().toLowerCase();
  if (!target) return null;

  const installedVersion = graph.versions.get(target) ?? null;
  if (graph.roots.includes(target)) {
    return {
      package: target,
      installed_version: installedVersion,
      is_direct: true,
      top_level_owner: target,
      shortest_path: [target],
      strategy: "upgrade_direct",
    };
  }

  // Multi-source BFS from all root packages
  const parent = new Map<string, string | null>();
  const queue: string[] = [];
  for (const r of graph.roots) {
    if (!parent.has(r)) {
      parent.set(r, null);
      queue.push(r);
    }
  }

  let head = 0;
  let found = false;
  while (head < queue.length) {
    const curr = queue[head++];
    if (!curr) continue;
    const children = graph.edges.get(curr);
    if (!children) continue;
    for (const next of children) {
      if (parent.has(next)) continue;
      parent.set(next, curr);
      if (next === target) {
        found = true;
        break;
      }
      queue.push(next);
    }
    if (found) break;
  }

  if (!found) return null;

  const path: string[] = [];
  let cursor: string | null | undefined = target;
  while (cursor) {
    path.push(cursor);
    cursor = parent.get(cursor);
  }
  path.reverse();

  const topOwner = path[0] ?? null;
  const overrideSnippet =
    graph.ecosystem === "npm" && fixedVersion
      ? { overrides: { [target]: `>=${fixedVersion}` } }
      : undefined;

  return {
    package: target,
    installed_version: installedVersion,
    is_direct: false,
    top_level_owner: topOwner,
    shortest_path: path,
    strategy: "upgrade_owner_or_override",
    ...(overrideSnippet ? { override_snippet: overrideSnippet } : {}),
  };
}
