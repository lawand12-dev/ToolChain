---
schema_version: "2.0.0"
id: "tech:primereact"
record_revision: 1
kind: "library"
name: "PrimeReact"
aliases: ["PrimeReact (PrimeFaces)"]
summary: "React UI component library from PrimeTek providing a broad set of components, theming, and data and form controls for enterprise React applications."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["typescript", "javascript", "react", "frontend", "components"]
maintainer: {name: "PrimeTek Informatics", type: "company", url: "https://primereact.org"}
external_ids: {npm_package: "primereact", purl: "pkg:npm/primereact", github_repo: "primefaces/primereact"}
links: {official_site: "https://primereact.org", documentation: "https://primereact.dev/", repository: "https://github.com/primefaces/primereact", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Confirm PrimeReact core and any commercial add-on or theme terms for your exact version before production use."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Core library and commercial add-on terms differ; confirm which edition applies to the version you install."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.2.4"
  lts: null
  tracked_majors: [{"major": "11", "status": "current", "released_at": "2026-07-15"}]
fit:
  use_when:
    - {statement: "You are building an enterprise React app and want a broad component set including data tables, trees, menus, dialogs, and charts.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants PrimeReact theming and ready-made form and data components instead of assembling primitives.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your app is Angular or Vue; PrimeReact is a React component library (PrimeNG and PrimeVue are the sibling products).", evidence_ids: ["ev-002"]}
    - {statement: "You require plain MIT terms pinned for every add-on; PrimeReact edition terms must be checked per version.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "PrimeReact breadth speeds enterprise React UI delivery, but edition and add-on licence terms must be verified for your version.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "PrimeReact components are React components consumed in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mui", relation: "alternative_to", status: "conditional", conditions: "Material UI follows Google Material Design in React; PrimeReact offers a broader enterprise component and theme set.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ant-design", relation: "alternative_to", status: "conditional", conditions: "Ant Design is an enterprise React component library with its own design language; PrimeReact targets similar enterprise apps.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "PrimeReact components render in the browser: sanitize user-supplied HTML passed to flows such as dialogs and overlays, and patch primereact via npm audit."
evidence:
  - {id: "ev-001", claim: "The primefaces/primereact repository is the source for PrimeReact; exact core and add-on licence terms were not pinned in this revision.", source_url: "https://github.com/primefaces/primereact", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official PrimeReact site at primereact.org describes a broad React UI component library and installation via the primereact npm package.", source_url: "https://primereact.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms primereact latest stable version 11.2.4 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/primereact","source_tier":"tier2_registry_advisory","version_scope":"11.2.4","observed_at":"2026-12-12"}
  - {"id":"ev-004","claim":"GitHub latest release confirms primefaces/primereact license MIT (accessed 2026-12-12).","source_url":"https://github.com/primefaces/primereact/releases/latest","source_tier":"tier2_registry_advisory","version_scope":null,"observed_at":"2026-12-12"}
  - {"id": "ev-005", "claim": "Official pricing page states: Existing MIT-licensed PrimeReact releases remain MIT forever per official repository README, and repository resources show MIT license; version-specific terms should be checked for newer releases. (accessed 2026-12-12).", "source_url": "https://github.com/primefaces/primereact", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-006", "claim": "Tracked majors (11) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/primereact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:primereact: links.documentation (source: https://registry.npmjs.org/primereact).'
    source_url: https://registry.npmjs.org/primereact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence terms applicable to a given PrimeReact major, theme, or commercial add-on were not pinned in this revision."
  - "Exact latest stable patch version was not verified in this revision; check official PrimeReact releases."
spec:
  package_ecosystem: "npm"
  package_name: "primereact"
  install_command: "npm install primereact"
  module_formats: ["esm"]
  runtime_requirements: "React application"
  typescript_types: "bundled"
---

# PrimeReact

## Overview
PrimeReact is a React UI component library from PrimeTek.
It provides inputs, buttons, panels, overlays, data tables, trees, and charts.
Components ship with theming support and form-friendly patterns.
PrimeTek also sells separate themes and commercial extensions.
Core usage starts with the `primereact` npm package and a theme CSS file.
It targets enterprise React applications with many data-heavy screens.

## When to use
- Enterprise React apps needing data tables, trees, menus, and dialogs.
- Teams wanting themed components without building every control.
- Admin and dashboards with heavy form and grid requirements.
- Projects already aligned with the PrimeTek component family.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Non-React applications; use PrimeNG for Angular or PrimeVue for Vue.
- Designs that must follow Material Design or Ant Design exactly.
- Products requiring a single pinned permissive licence for all add-ons.
- Tiny landing pages where a full component suite is unnecessary weight.

## Installation and setup
Add PrimeReact to a React project:

```bash
npm install primereact
```

Import a theme stylesheet in your app entry, for example:

```typescript
import "primereact/resources/themes/lara-light-blue/theme.css";
```

## Configuration and usage
Render a button and a data table column:

```tsx
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

export function ProductsTable({ products }: { products: Product[] }) {
  return (
    <DataTable value={products} paginator rows={10}>
      <Column field="name" header="Name" sortable />
      <Column field="price" header="Price" sortable />
    </DataTable>
  );
}

export const SaveButton = () => <Button label="Save" icon="pi pi-check" />;
```

## Limitations and trade-offs
- Breadth speeds enterprise UI delivery, but edition terms vary by add-on.
- Confirm core, theme, and extension licences for the exact version installed.
- Rich component CSS and JS add download weight to small pages.
- PrimeTek theming conventions become part of your design system.

## Security and trust
- PrimeReact components render React templates in the browser.
- Sanitize any user HTML rendered through PrimeReact flows.
- Confirm edition licence before production use of add-ons.
- Patch primereact via npm audit and pin versions in the lockfile.
- License claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- PrimeReact majors evolve components and theming APIs between releases.
- Pin the package and theme versions together.
- Exact latest-stable patch versions are not pinned where unverified; see Unknowns.
- Check release notes for component prop and theme-token changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | primefaces/primereact is the PrimeReact source; licence terms not pinned here. | https://github.com/primefaces/primereact | 2026-12-11 |
| `ev-002` | PrimeReact is a broad React UI library installed via the primereact package. | https://primereact.org/ | 2026-12-11 |

**Unknowns:** Exact licence terms applicable to a given PrimeReact major, theme, or commercial add-on were not pinned in this revision. Exact latest stable patch version was not verified in this revision; check official PrimeReact releases.
