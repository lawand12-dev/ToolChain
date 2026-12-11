---
schema_version: 2.0.0
id: tech:sveltekit
record_revision: 1
kind: framework
name: SvelteKit
aliases:
- '@sveltejs/kit'
summary: Full-stack Svelte framework with filesystem routing, universal load functions, form actions, and pluggable adapters for SSR and static deployment.
primary_category: application-engineering
subcategory: fullstack-frameworks
tags:
- open-source
- svelte
- typescript
- javascript
- ssr
- fullstack
- routing
maintainer:
  name: Svelte Team
  type: community
  url: https://svelte.dev
external_ids:
  npm_package: '@sveltejs/kit'
  purl: pkg:npm/%40sveltejs/kit
  github_repo: sveltejs/kit
  context7_id: /sveltejs/kit
links:
  official_site: https://svelte.dev/docs/kit
  documentation: https://svelte.dev/docs/kit/introduction
  repository: https://github.com/sveltejs/kit
  changelog: https://github.com/sveltejs/kit/releases
  security_advisories: https://github.com/sveltejs/kit/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT open-source framework; adapters and hosting are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- browser
- cloud
- edge
languages:
- TypeScript
- JavaScript
- Svelte
software_status:
  state: active
  replaced_by: null
  note: Actively maintained by the Svelte team; @sveltejs/kit 3.5.2 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.5.2
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: '2026-12-08'
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You build a Svelte application that needs SSR, data loading, and form actions integrated with file-based routing.
    evidence_ids:
    - ev-002
  - statement: You want server and client code in one typed project without adopting the React ecosystem.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your app is already React-based and depends on React Server Components or the Next.js ecosystem.
    evidence_ids:
    - ev-002
  - statement: You only need static marketing pages; Astro ships less runtime and simpler deployment.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Coherent full-stack model with Svelte reactivity end to end, traded against a smaller ecosystem than Next.js.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:svelte
  relation: requires
  source_version_range: '>=3.0'
  target_version_range: null
  conditions: SvelteKit applications are built from Svelte components and use Svelte 5 reactivity.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:vite
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: SvelteKit uses Vite for development and builds under the hood.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:nextjs
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Next.js is the React-based full-stack alternative when the React ecosystem is required.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: mixed
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - browser_process
  - outbound_network
  - workspace_read_write
  trust_notes: SvelteKit server endpoints and load functions run server-side; validate form-action input, keep secrets server-only, and pin kit and adapter versions.
evidence:
- id: ev-001
  claim: SvelteKit @sveltejs/kit 3.5.2 is published in the sveltejs/kit repository under the MIT License.
  source_url: https://github.com/sveltejs/kit/releases/tag/@sveltejs/kit@3.5.2
  source_tier: tier1_official_primary
  version_scope: 3.5.2
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official SvelteKit documentation describes filesystem routing, load functions, form actions, and adapters for deployment targets.
  source_url: https://svelte.dev/docs/kit
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: The LICENSE file in the sveltejs/kit repository is the MIT License text.
  source_url: https://github.com/sveltejs/kit/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: 3.5.2
  observed_at: '2026-12-11'
unknowns:
- Exact adapter compatibility for @sveltejs/kit 3.5.2 should be confirmed in the adapter release notes before choosing a deployment target.
spec:
  domain: fullstack_web_framework
  primary_languages:
  - TypeScript
  - JavaScript
  - Svelte
  rendering_or_execution_model: Filesystem-routed Svelte components with server and universal load functions, SSR/SSG via adapters
  install_command: npm install -D @sveltejs/kit@3.5.2 svelte@5.60.2
  routing_model: filesystem_routes_with_load_functions
  deployment_targets:
  - node
  - static_cdn
  - cloudflare
  - vercel
  - netlify
  built_in_capabilities:
  - filesystem_routing
  - load_functions
  - form_actions
  - server_endpoints
  - ssr_and_prerendering
  - adapter_deployment
  starter_cli: npx sv create
---


# SvelteKit

## Overview
SvelteKit is the MIT-licensed full-stack framework for Svelte. Files under `src/routes` become pages and API endpoints, `+load` functions fetch data on server and client, form actions handle mutations, and an adapter packages the app for Node, static hosting, or edge platforms.

## When to use
- Svelte apps needing SEO-friendly SSR or prerendering with integrated data loading and mutations.
- Content-plus-app products where pages, endpoints, and forms share one deployment.
- Teams already invested in Svelte 5 runes wanting routing and server code without a separate backend framework.

## When to avoid
- React-centered stacks that need React Server Components, Next.js middleware, or the React library ecosystem.
- Pure static content sites where Astro's zero-JS default fits better.

## Installation and setup
Scaffold with the pinned kit and the Svelte version tracked in this catalog, then add an adapter for your target:

```bash
npm install -D @sveltejs/kit@3.5.2 svelte@5.60.2 @sveltejs/adapter-auto
npx sv create my-app
cd my-app && npm install && npm run dev
```

## Configuration and usage
Configure an adapter in `svelte.config.js`; replace adapter-auto with a platform adapter (Node, Cloudflare, Vercel) for production:

```javascript
import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter()
  }
};

export default config;
```
Fetch data next to the route with a universal load function in `src/routes/+page.ts`:
```typescript
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  const res = await fetch('/api/items');
  if (!res.ok) throw new Error('failed to load items');
  const items = await res.json();
  return { items };
};
```

## Limitations and trade-offs
- Load functions run on server and client; code placed in universal loads must not import server-only secrets.
- Adapter choice drives runtime differences (streaming, env variables, edge constraints); test on the real target early.
- SvelteKit 3.5.2 is a new major line versus 2.x apps; check migration notes and adapter releases before upgrading.

## Security and trust
- Keep API keys and tokens in server-only modules (`$env/dynamic/private`) and never in `+page.ts` universal loads.
- Validate form-action and endpoint input server-side; client validation is cosmetic only.

## Version notes
- `@sveltejs/kit@3.5.2` is the latest verified stable release as of 2026-12-11 (published 2026-12-08).
- Keep `svelte`, `@sveltejs/kit`, and your adapter on compatible release lines in the lockfile.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SvelteKit @sveltejs/kit 3.5.2 is published in the sveltejs/kit repository under the MIT License. | https://github.com/sveltejs/kit/releases/tag/@sveltejs/kit@3.5.2 | 2026-12-11 |
| `ev-002` | Official SvelteKit documentation describes filesystem routing, load functions, form actions, and adapters for deployment targets. | https://svelte.dev/docs/kit | 2026-12-11 |
| `ev-003` | The LICENSE file in the sveltejs/kit repository is the MIT License text. | https://github.com/sveltejs/kit/blob/main/LICENSE | 2026-12-11 |

**Unknowns:** Exact adapter compatibility for @sveltejs/kit 3.5.2 should be confirmed in the adapter release notes before choosing a deployment target.
