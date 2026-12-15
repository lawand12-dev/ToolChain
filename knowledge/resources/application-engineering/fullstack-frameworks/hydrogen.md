---
schema_version: "2.0.0"
id: "tech:hydrogen"
record_revision: 2
kind: "framework"
name: "Shopify Hydrogen"
aliases: ["Hydrogen"]
summary: "Shopify React framework for building headless storefronts with server components, Hydrogen APIs, Oxygen deployment, and Storefront API integration."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "react", "ssr", "rsc", "frontend", "payments"]
maintainer: {name: "Shopify", type: "company", url: "https://hydrogen.shopify.dev"}
external_ids: {npm_package: "@shopify/hydrogen", purl: "pkg:npm/%40shopify/hydrogen", github_repo: "Shopify/hydrogen"}
links: {official_site: "https://hydrogen.shopify.dev", documentation: "https://shopify.dev/docs/api/hydrogen", repository: "https://github.com/Shopify/hydrogen", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed framework; Shopify store and Oxygen hosting are separate commercial services."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.10.4"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a headless Shopify storefront and want React server components wired to the Storefront API.", evidence_ids: ["ev-002"]}
    - {statement: "You need cart, product, and customer-account features with Oxygen or Node deployment in one framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your storefront is not on Shopify, or commerce is only a small widget inside a larger non-commerce app.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a generic React framework and plan to integrate Shopify APIs manually.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hydrogen accelerates Shopify storefronts but couples routing, data, and deployment choices to Shopify's stack.", evidence_ids: ["ev-002"]}
    - {statement: "Oxygen optimisation is convenient, while portable Node deployment must be verified per feature.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "Hydrogen storefronts are React applications using server and client components.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "alternative_to", status: "conditional", conditions: "Next.js is a general React framework; Hydrogen specialises in headless Shopify storefronts.", evidence_ids: ["ev-002"]}
  - target_id: tech:cross-spawn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
security:
  execution_model: "mixed"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Hydrogen talks to Shopify APIs with storefront tokens; keep public tokens scoped, never expose admin credentials, and patch @shopify packages."
evidence:
  - {id: "ev-001", claim: "Shopify Hydrogen is distributed under the MIT License in the Shopify/hydrogen repository on GitHub.", source_url: "https://github.com/Shopify/hydrogen/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Shopify Hydrogen documentation describes headless storefronts, Storefront API integration, and Oxygen deployment.", source_url: "https://shopify.dev/docs/api/hydrogen", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Shopify/hydrogen release @shopify/hydrogen@2026.10.4 confirms version 2026.10.4.", source_url: "https://github.com/Shopify/hydrogen/releases/tag/@shopify%2Fhydrogen%402026.10.4", source_tier: "tier1_official_primary", version_scope: "2026.10.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official @shopify/hydrogen package manifest lists cross-spawn 7.1.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/Shopify/hydrogen/main/packages/hydrogen/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "2026.10.4"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Hydrogen releases."
  - "Feature parity between Oxygen hosting and self-hosted Node deployment was not pinned in this revision."
spec:
  domain: "headless_commerce_storefront"
  primary_languages: ["TypeScript", "JavaScript"]
  rendering_or_execution_model: "React Server Components SSR for Shopify storefronts"
  install_command: "npm install @shopify/hydrogen"
  routing_model: "file_system_routing"
  deployment_targets: ["oxygen", "node", "docker"]
  built_in_capabilities: ["storefront_api", "cart", "server_components", "streaming_ssr"]
  starter_cli: "npm create @shopify/hydrogen@latest"
---

# Shopify Hydrogen

## Overview
Shopify Hydrogen is Shopify's React framework for headless storefronts. It pairs React Server Components and file routing with the Storefront API for products, collections, cart, and customer accounts, and deploys naturally to Shopify Oxygen.

## When to use
- Custom Shopify storefronts that need full control over theme and pages without Liquid.
- Teams wanting cart, merchandising, and account flows integrated with React server components.

## When to avoid
- Non-Shopify commerce stacks, or simple buy buttons where a general framework is lighter.
- Products that need a generic application framework more than storefront specialisation.

## Installation and setup
```bash
npm create @shopify/hydrogen@latest
npm install @shopify/hydrogen
```

Scaffold a storefront and connect a Shopify store through the Hydrogen CLI and environment variables.

## Configuration and usage
Load storefront data in a server component route:

```tsx
import { useLoaderData } from "react-router";

export default function ProductRoute() {
  const { product } = useLoaderData<typeof loader>();
  return <h1>{product.title}</h1>;
}
```

Route loaders call the Storefront API through Hydrogen's client utilities.

## Limitations and trade-offs
- Hydrogen is specialised for Shopify; other commerce backends need manual integration.
- Oxygen and Node deployments differ in caching and runtime details that must be tested.
- Storefront API limits and Shopify platform changes constrain the application design.

## Security and trust
- Use only public Storefront API tokens in client-exposed config; admin credentials never ship to the browser.
- Validate customer input in loaders and actions, and keep @shopify packages patched.
- License claims are evidenced by ev-001 and product claims by ev-002.

## Version notes
- Hydrogen majors align with React and Remix/React Router ecosystem changes; read upgrade guides per major.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Shopify Hydrogen is distributed under the MIT License in the Shopify/hydrogen repository on GitHub. | https://github.com/Shopify/hydrogen/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Shopify Hydrogen documentation describes headless storefronts, Storefront API integration, and Oxygen deployment. | https://shopify.dev/docs/api/hydrogen | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Hydrogen releases. Feature parity between Oxygen hosting and self-hosted Node deployment was not pinned in this revision.
