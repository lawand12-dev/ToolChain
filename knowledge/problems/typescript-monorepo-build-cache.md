---
schema_version: "1.0.0"
slug: "typescript-monorepo-build-cache"
title: "Fast, Correct TypeScript Monorepo Builds"
domain: "build-engineering"
summary: "Keep a multi-package TypeScript repository fast and honest: task graphs, content-addressed caching, explicit package boundaries, and CI that fails on drift instead of rebuilding everything."
symptoms:
  - "CI takes longer every week, and most of the time is spent rebuilding packages whose inputs did not change."
  - "A package imports a sibling's source directly, so type-checking succeeds locally but the published build is missing files."
  - "Tests pass in one package and fail in another because both resolve different versions of the same dependency."
  - "A cache hit serves stale output after an environment variable or generated file changes."
pitfalls:
  - title: "Caching tasks without declaring all inputs"
    detail: "A cache keyed only on source files will reuse output built with a different lockfile, environment variable, or generated artifact."
  - title: "Importing sibling source instead of the built package boundary"
    detail: "Path aliases that point into another package's src hide missing exports and circular dependencies that production builds will hit."
  - title: "Running type-checking as an uncached afterthought"
    detail: "Type-checking is often the slowest task and is skipped in CI to save time, exactly where it matters."
  - title: "One giant tsconfig for the whole repo"
    detail: "A single project graph forces every change to invalidate every file, and makes per-package ownership and caching impossible."
  - title: "Phantom dependencies from hoisting"
    detail: "A package that imports something it never declares works locally because the package manager hoisted it. A different install layout breaks it."
recommended_patterns:
  - "Give every package its own tsconfig with explicit references, and build declaration output per package."
  - "Declare a task pipeline (build depends on ^build, test depends on build) instead of running scripts in a fixed order."
  - "Make cache inputs explicit: source, tsconfig, lockfile, declared environment variables, and generated files."
  - "Import siblings through their package exports, never through a relative path into another package's source."
  - "Run lint, typecheck, test, and build as separate cached tasks so a failure names one stage."
  - "Verify the dependency graph with a tool that rejects undeclared imports, and run it in CI."
related_resource_ids:
  - "tech:nx"
  - "tech:turborepo"
  - "tech:pnpm"
  - "tech:typescript"
  - "tech:vitest"
verification_checklist:
  - "Delete local caches and confirm a cold build succeeds from a clean install."
  - "Change only a leaf package and confirm upstream tasks are cache hits while downstream tasks rerun."
  - "Add an undeclared import and confirm the boundary check fails."
  - "Confirm CI restores the cache but never publishes from it without a fresh build of changed packages."
  - "Compare the published package contents with its exports map; every exported path must exist."
sources:
  - label: "Nx documentation"
    url: "https://nx.dev"
  - label: "Turborepo documentation"
    url: "https://turborepo.com"
  - label: "pnpm documentation"
    url: "https://pnpm.io"
  - label: "TypeScript documentation"
    url: "https://www.typescriptlang.org/docs/"
last_reviewed_at: "2026-12-10"
---

# Fast, Correct TypeScript Monorepo Builds

## Speed comes from the graph, not from skipping checks

A monorepo is a dependency graph with files in it. Once the graph is explicit, a task runner can rebuild only what a change can reach, and cache everything else. When the graph is implicit, the only safe build is "everything", so teams buy speed by skipping type-checking or tests. That trade hides failures instead of removing work.

## The three layers

1. **Package boundaries.** Each package declares its own dependencies, tsconfig, exports map, and build output. Siblings are imported by package name.
2. **Task graph.** `build` depends on the builds of dependencies; `test` depends on its own build; `lint` and `typecheck` are independent cached tasks.
3. **Cache.** Keys include all declared inputs. Outputs are restored only when the key matches exactly.

A failure in any layer shows up as either a stale artifact or a slow pipeline. Both are cheaper to fix than a production incident caused by a missing file.

## CI shape

```text
install (frozen lockfile)
  -> graph check (undeclared imports)
  -> lint, typecheck, test, build (cached, filtered to affected)
  -> package contents check (exports exist)
```

Run the full set on main, and the affected set on pull requests. Never let a cache hit be the only reason a changed package was not rebuilt.

## Review questions

- Does every cache key cover the lockfile and generated inputs?
- Can a package import a sibling without declaring it?
- Does type-checking run in CI with the same tsconfig as the build?
- Does a cold build still pass?
