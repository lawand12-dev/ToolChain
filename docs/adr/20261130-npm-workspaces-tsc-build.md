# ADR 20261130: npm workspaces + per-package tsc + built dist

## Status

Accepted. Implemented.

## Context

Docs claimed npm workspaces but root `package.json` had no `workspaces`, used unsupported `workspace:*`, cross-package `../../…/src` imports, and per-package `tsc` failed (`rootDir`, `composite`, `"dom":true`, `TS18003`). No `npm run build`.

## Decision

npm workspaces (`apps/*`,`packages/*`); `@toolchain/*` = `"*"`; **no `workspace:` protocol**; package-name imports (no relative `../../src`); `@toolchain/catalog-schema` declared where used; per-package `tsc`; `noEmitOnError`; drop `"dom":true` (use `lib`); Node >=22; single `npm run build`. **Node 22 is the floor** (`node:sqlite`). MCP + CLI are bundled with esbuild to runnable `dist`. **No empty packages.**

## Consequences

`npm run lint`, `typecheck`, `validate`, `build`, `test`, `test:coverage` all pass; per-package `tsc` works after deps built; source-first packages remain TS.
