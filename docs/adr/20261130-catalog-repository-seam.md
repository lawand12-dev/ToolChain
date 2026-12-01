# ADR 20261130: CatalogRepository + two adapters

## Status

Accepted. Implemented.

## Context

`CatalogRepository` documented but not in code; one in-memory source; local API + static not shared.

## Decision

`@toolchain/catalog-ui` `CatalogRepository` interface; `StaticCatalogRepository` + `LocalApiCatalogRepository`; same shapes. `apps/catalog-web` local **`127.0.0.1`** Node server reading `catalog-store-sqlite`; **static** `vite build` output `site-data/site`; local project choices in `localStorage` + `CatalogChoice` + change alerts; `/browse /compare /choices /resources/[id]`. Public static site. Tailwind v4 + shadcn-style on `@base-ui/react`. **`@toolchain/catalog-ui` not empty.**

## Consequences

two adapters = real seam; `apps/catalog-web` builds.
