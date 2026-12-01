# ADR 20261130: source adapter seam + staging (no live scheduled crawler claimed)

## Status

Accepted. Implemented seam; scheduled live discovery NOT implemented.

## Context

`@toolchain/source-adapters` shallow/unused; `data/sources`,`data/relationships`,`data/staging` empty; claimed scheduled discovery + Context.dev + GitHub Actions; no network; `zod` unused; `applies_to`.

## Decision

`SourceAdapter` interface + `toStaging` writing **`data/staging/<adapter>/`**; `SourceObservation` unverified `verification=unknown`,`confidence=low`; **staging -> validateResource -> human review PR -> data/entries**; never auto-verified; no LLM; no execution; read-only. `data/sources`,`data/relationships`,`data/staging`. Pure parsers `normalizeSpdx`,`parseGithubUrl`,`parseNpmSpec`. **No scheduled crawler**; `Context.dev/Firecrawl/GitHub/registry/OSV` adapters are follow-ups; corrected docs. `@toolchain/source-adapters` kept (not shallow scaffolding: used).

## Consequences

honest seam; no false scheduled-discovery claim.
