# ADR 20261130: working quality gates

## Status

Accepted. Implemented.

## Context

Biome vacuous (`**/*.{...}` brace); `npm run lint` checked ~0; coverage 79.15/71.02 FAIL; no CI build/repro/smoke/coverage; `npm run validate` broken; no `CODE_OF_CONDUCT`; `AGENTS` `--apply` vs `--write`; no `.nvmrc`; emitted `.js`/`.d.ts` in `src`.

## Decision

Fixed Biome `files.include`; `biome check --write`; **npm `lint`, `typecheck`, `validate`, `build`, `test`, `test:coverage` all pass**; **coverage >=80**; `noEmitOnError`; `.nvmrc`=22; `node>=22`; `no console.log` (apps emit results; CLI uses stdout; MCP stderr diagnostics; `AGENTS` corrected `--write`); `CODE_OF_CONDUCT`; `.gitignore` `dist`,`*.tsbuildinfo`; **CI**: lint+typecheck+validate+build+generated-repro+coverage+secret-scan+schema+**MCP stdio smoke**. `secret-scan`.

## Consequences

gates are real + verified locally.
