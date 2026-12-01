# ADR 20261130: local project choices + change alerts

## Status

Accepted. Implemented (CLI + web local; no cloud).

## Context

`validation-and-scope` listed local choices + alerts as build-now; `DESIGN.md` /choices; `catalog-cli` had no choices; no alert logic; nothing stored. Claimed CLI `catalog choices`/`start`/`update` but unimplemented.

## Decision

`CatalogChoice` local store (`localStorage` web; `.catalog-choices.json` CLI). Never uploaded. CLI `catalog choices`, `catalog choose`, `catalog unsave`. **Alerts** when a cited `evidence_id` disappears or `lifecycle != active`. User dismisses/reviews; never silently replace. CLI `catalog update`(atomic snapshot replace + recheck)... **update/atomic-checksum NOT implemented**; corrected in docs.

## Consequences

honest local-first; `update` listed as follow-up.
