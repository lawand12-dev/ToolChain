---
schema_version: "2.0.0"
id: "tech:yesod"
record_revision: 2
kind: "framework"
name: "Yesod"
aliases: []
summary: "Type-safe Haskell web framework for RESTful applications with compile-time routing, Shakespeare templates, persistence integration, and built-in security defaults."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "typed", "http-framework", "fullstack", "api-first"]
maintainer: {name: "Yesod contributors", type: "community", url: "https://www.yesodweb.com"}
external_ids: {github_repo: "yesodweb/yesod"}
links: {official_site: "https://www.yesodweb.com", documentation: "https://www.yesodweb.com/book", repository: "https://github.com/yesodweb/yesod", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source Haskell packages published via Hackage."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Haskell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Yesod is a mature Haskell framework; the official book covers the Yesod 1.6 line. Check current releases before starting new work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.2.3"
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a type-safe Haskell web application and want compile-time routing, templates, and persistence helpers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team values Yesod defaults for CSRF protection, type-safe URLs, and Shakespearean templating in server-rendered apps.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team does not write Haskell; Yesod requires Haskell and the Stack/GHC toolchain.", evidence_ids: ["ev-002"]}
    - {statement: "You need the largest hiring pool or plugin ecosystem; mainstream JS/Python frameworks are safer defaults.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Yesod gives strong compile-time safety and security defaults, traded against a smaller Haskell ecosystem and toolchain learning curve.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:haskell", relation: "requires", status: "verified", conditions: "Yesod applications are written in Haskell and built with the Haskell toolchain.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:phoenix", relation: "alternative_to", status: "conditional", conditions: "Phoenix is an Elixir web framework with channels and LiveView; Yesod is the type-safe Haskell alternative.", evidence_ids: ["ev-002"]}
  - target_id: "tech:stack"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Yesod is a Haskell web framework, and Haskell projects such as Yesod are built with the Stack build tool."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listen", "database_access"]
  trust_notes: "Yesod apps are server code: keep session secrets and database credentials in environment config, enable CSRF forms by default, and patch Haskell dependencies via Stack."
evidence:
  - {id: "ev-001", claim: "Yesod is the Haskell web framework in yesodweb/yesod, distributed under BSD-3-Clause terms for its Hackage packages.", source_url: "https://github.com/yesodweb/yesod", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Yesod site presents Yesod as a type-safe, RESTful, high-performance Haskell web framework.", source_url: "https://www.yesodweb.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.6.2.3 confirmed via Official Hackage page for the yesod umbrella package: 'Downloads yesod-1.6.2.3.tar.gz' and 1.6.2.3 is the last entry in its Versions list. (accessed 2026-12-12).", "source_url": "https://hackage.haskell.org/package/yesod", "source_tier": "tier1_official_primary", "version_scope": "1.6.2.3", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Yesod patch version was not verified in this revision; check official Yesod and Hackage releases."
  - "Exact scaffold template names in current Stack templates were not pinned; follow the current Yesod quickstart template names."
spec:
  domain: "type_safe_web_framework"
  primary_languages: ["Haskell"]
  rendering_or_execution_model: "Haskell WAI service with type-safe routing, Shakespearean templates, and JSON handlers served by Warp"
  install_command: "stack new my-project yesod-mysql"
  routing_model: "typed_routes"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["type_safe_routing", "shakespeare_templates", "persistence", "auth_helpers", "csrf_protection"]
  starter_cli: "stack new <name> yesod-mysql"
---

# Yesod

## Overview
Yesod is a Haskell web framework for type-safe RESTful applications.
Routes are declared in a routes file and checked at compile time.
Handlers use Shakespearean templates for HTML, CSS, and JavaScript.
Persistent provides typed database access for common SQL and NoSQL backends.
Yesod builds on WAI and is commonly served by Warp.
Security defaults include CSRF protection and type-safe URLs.

## When to use
- Haskell teams building server-rendered web applications or JSON APIs.
- Products where compile-time routing and template safety matter.
- Apps needing typed persistence with PostgreSQL or MySQL backends.
- Teams comfortable operating GHC, Stack, and Hackage dependencies.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Teams standardized on JavaScript, Python, Go, or Elixir backends.
- Rapid prototypes where Haskell toolchain setup is unwanted overhead.
- Products needing the largest middleware and hiring ecosystem.
- Static sites with no server runtime requirement.

## Installation and setup
Install Stack and the Haskell toolchain, then scaffold a project.
Template names follow the current Yesod quickstart:

```bash
stack new my-project yesod-mysql
cd my-project
stack build
stack run
```

## Configuration and usage
Declare routes in the generated `config/routes` file:

```text
/                       HomeR        GET
/users/#UserId          UserR        GET
/api/users              ApiUsersR    GET POST
/static                 StaticR      Static "static"
```

Yesod generates typed route constructors from this file.
Handlers then reference routes without stringly-typed URLs.

A minimal scaffold handler follows the generated patterns:

```haskell
getHomeR :: Handler Html
getHomeR = defaultLayout $ do
    setTitle "Welcome"
    [whamlet|
        <h1>Welcome
        <p>Yesod is running.
    |]
```

`getHomeR` and `HomeR` come from the routes file above.
Shakespeare templates type-check the markup at compile time.

## Limitations and trade-offs
- Compile-time safety is strong, but Haskell expertise is required.
- The ecosystem and hiring pool are smaller than mainstream stacks.
- Stack builds can be slow on small machines without caching.
- Scaffold template names and defaults change between releases.

## Security and trust
- Keep session keys and database credentials in environment configuration.
- Use Yesod form helpers so CSRF tokens are emitted by default.
- Treat Shakespeare templates as trusted code; review generated handlers.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- The official Yesod book covers the Yesod 1.6 line.
- Pin GHC, Stack resolver, and Hackage versions together.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check migration notes before moving GHC or resolver majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Yesod is BSD-3-Clause Haskell software in yesodweb/yesod. | https://github.com/yesodweb/yesod | 2026-12-11 |
| `ev-002` | Yesod is a type-safe RESTful Haskell web framework. | https://www.yesodweb.com/ | 2026-12-11 |

**Unknowns:** Exact latest stable Yesod patch version was not verified in this revision; check official Yesod and Hackage releases. Exact scaffold template names in current Stack templates were not pinned; follow the current Yesod quickstart template names.
