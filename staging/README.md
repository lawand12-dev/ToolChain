# Staging Quarantine Boundary

All automated ingestion output from external registries, APIs, or web scrapers (`packages/source-adapters`) MUST land in this directory first.

- Files in `staging/` are treated as **untrusted external data**.
- `scripts/build-catalog.ts` strictly ignores `staging/`.
- Nothing enters `knowledge/resources/` or `generated/catalog.sqlite` until it passes schema validation, prompt-injection scanning, link verification, and human maintainer review.
