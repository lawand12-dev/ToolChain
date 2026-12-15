---
schema_version: "2.0.0"
id: "tech:solito"
record_revision: 2
kind: "framework"
name: "Solito"
aliases: ["Solito (React Native + Next.js)"]
summary: "Cross-platform routing and navigation library for sharing React Native and Next.js navigation so one codebase targets iOS, Android, and web."
primary_category: "application-engineering"
subcategory: "fullstack-frameworks"
tags: ["open-source", "typescript", "javascript", "react", "mobile", "frontend", "routing", "cross-platform"]
maintainer: {name: "Solito contributors", type: "community", url: "https://solito.dev"}
external_ids: {npm_package: "solito", purl: "pkg:npm/solito", github_repo: "solito-dev/solito"}
links: {official_site: "https://solito.dev", documentation: "https://solito.dev/docs", repository: "https://github.com/solito-dev/solito", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "ios", "android"]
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
  latest_stable: "5.0.0"
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You share screens between React Native (often via Expo) and Next.js web and want one Link and router API.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs deep links and URL params to behave consistently on native and web.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app ships only to native or only to web and does not need shared routing.", evidence_ids: ["ev-002"]}
    - {statement: "You have standardised on Expo Router alone and do not run a Next.js web target.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Solito unifies native and web navigation, traded against maintaining two platform targets and their router versions.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react-native", relation: "requires", status: "verified", conditions: "Solito screens for native targets are React Native screens navigated through its shared router.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:nextjs", relation: "works_with", status: "conditional", conditions: "Solito's web navigation builds on the Next.js router and app URL structure.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:expo", relation: "alternative_to", status: "conditional", conditions: "Expo Router provides file-based navigation inside Expo apps; Solito additionally unifies that with a Next.js web target.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Solito runs navigation code in your app: validate deep-link parameters before use and keep solito, React Native, Expo, and Next.js versions patched in alignment."
evidence:
  - {id: "ev-001", claim: "Solito is distributed under the MIT License in the solito-dev/solito repository on GitHub.", source_url: "https://github.com/solito-dev/solito/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Solito documentation covers installation for Expo and Next.js, shared Link and router APIs, params, and platform navigation setup.", source_url: "https://solito.dev/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official nandorojo/solito release v5.0.0 confirms Solito version 5.0.0.", source_url: "https://github.com/nandorojo/solito/releases/tag/v5.0.0", source_tier: "tier1_official_primary", version_scope: "5.0.0", observed_at: "2026-12-15"}
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check official Solito releases."
  - "Current Expo Router and Next.js version compatibility was not pinned here."
spec:
  domain: "cross_platform_routing"
  primary_languages: ["TypeScript"]
  rendering_or_execution_model: "Shared routing abstraction over React Native navigation and Next.js web router"
  install_command: "npm install solito"
  routing_model: "shared_link_and_router_api"
  deployment_targets: ["ios", "android", "web"]
  built_in_capabilities: ["cross_platform_links", "shared_routing", "param_handling"]
  starter_cli: null
---

# Solito

## Overview
Solito is a cross-platform routing library for apps that share React code between React Native and the web. It provides a common Link component and router API backed by React Navigation or Expo Router on native and the Next.js router on web.

The goal is one navigation model, including params and deep links, from a single codebase targeting iOS, Android, and browsers.

## When to use
- Universal apps with React Native mobile and Next.js web targets sharing screens.
- Products needing consistent deep links across native and web from one router API.

## When to avoid
- Native-only or web-only apps with no second platform target.
- Teams fully on Expo Router file routes with no Next.js deployment.

## Installation and setup
```bash
npm install solito
```

## Configuration and usage
Use one Link API on native and web:

```tsx
import { Link } from "solito/link";

export function HomeLink() {
  return <Link href="/profile/ada">Open profile</Link>;
}
```

## Limitations and trade-offs
- You still operate native and web builds, stores, and deployment pipelines.
- Router behaviour differs subtly between native navigation and Next.js on web.
- Solito compatibility tracks React Navigation, Expo, and Next.js release lines.

## Security and trust
- Validate incoming deep-link parameters before trusting them in screens.
- Keep solito and its React Native, Expo, and Next.js peers patched together.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- Solito versions semantically against React Native navigation and Next.js majors; pin compatible peer versions.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Solito is distributed under the MIT License in the solito-dev/solito repository on GitHub. | https://github.com/solito-dev/solito/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Solito documentation covers installation for Expo and Next.js, shared Link and router APIs, params, and platform navigation setup. | https://solito.dev/docs | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check official Solito releases. Current Expo Router and Next.js version compatibility was not pinned here.
