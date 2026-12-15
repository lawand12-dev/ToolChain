---
schema_version: "2.0.0"
id: "tech:tanstack-form"
record_revision: 2
kind: "library"
name: "TanStack Form"
aliases:
  - "@tanstack/react-form"
  - "TanStack Form"
summary: "MIT-licensed headless form-state library providing type-safe field/form state, validation, arrays, and framework adapters for React and other frameworks without render-prop overhead."
primary_category: "application-engineering"
subcategory: "state-data-fetching"
tags: ["open-source", "frontend", "typescript", "react", "typed"]
maintainer: {name: "Tanner Linsley and TanStack Contributors", type: "community", url: "https://tanstack.com"}
external_ids: {github_repo: "TanStack/form", npm_package: "@tanstack/react-form"}
links: {official_site: "https://tanstack.com/form/latest", documentation: "https://tanstack.com/form/latest/docs/overview", repository: "https://github.com/TanStack/form", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library with adapters for React, Vue, Solid, and other frameworks."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "TanStack/form is distinct from TanStack/query: it manages form state and validation, not server-cache fetching."}
verification: {status: "partially_verified", last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.33.6", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-04-25"}, {major: "1", status: "current", released_at: "2025-03-02"}, {major: "2", status: "unknown", released_at: "2026-08-10"}]}
fit:
  use_when:
    - {statement: "Typed React (or Vue/Solid) forms needing fine-grained field state, async validation, and array fields without re-render storms.", evidence_ids: ["ev-002"]}
    - {statement: "Apps already in the TanStack ecosystem wanting form state consistent with Query/Router patterns.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Simple one-field forms where controlled useState is clearer than a form library.", evidence_ids: ["ev-002"]}
    - {statement: "Server-only/multi-step wizard requirements needing a full form framework with persisted server drafts out of the box.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Headless: markup, accessibility wiring, and error display are yours to build per field.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Consumed via @tanstack/react-form hooks (useForm, useField) in React applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tanstack-query", relation: "works_with", status: "conditional", conditions: "Forms submit through mutations whose server state TanStack Query caches and invalidates after TanStack Form onSubmit.", evidence_ids: ["ev-002"]}
  - target_id: "tech:vue"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "TanStack Form provides a Vue adapter (@tanstack/vue-form) documented in its Vue quick-start."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Validate again on the server: TanStack Form client validation is UX, not a trust boundary."
evidence:
  - {id: "ev-001", claim: "TanStack Form official docs describe a headless, type-safe form-state library with field/form validation for React and other frameworks.", source_url: "https://tanstack.com/form/latest/docs/overview", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The TanStack/form repository contains the MIT-licensed form library core and framework adapters.", source_url: "https://github.com/TanStack/form", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official TanStack/form GitHub release @tanstack/react-form@1.33.6 confirms @tanstack/react-form latest stable version 1.33.6.", source_url: "https://github.com/TanStack/form/releases/tag/%40tanstack%2Freact-form%401.33.6", source_tier: "tier1_official_primary", version_scope: "1.33.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official TanStack/form GitHub releases page publishes TanStack Form package releases, including scoped @tanstack/react-form releases."
    source_url: "https://github.com/TanStack/form/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official TanStack Form Vue quick-start documentation shows using useForm from @tanstack/vue-form."
    source_url: "https://tanstack.com/form/latest/docs/framework/vue/quick-start"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version and adapter parity (e.g. non-React adapters) were not pinned in this revision."
  - "Schema-validator adapter recommendations (Zod/Valibot/ArkType) per app were not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: "@tanstack/react-form"
  install_command: npm install @tanstack/react-form
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# TanStack Form

## Overview
TanStack Form is a headless form-state library. It tracks field and form state (values, errors, touched/submitted, async validation), supports arrays and nested fields, and ships framework adapters. You render inputs and error text yourself.

## When to use
- Typed React (or Vue/Solid) forms needing fine-grained field state, async validation, and array fields without re-render storms.
- Apps already in the TanStack ecosystem wanting form state consistent with Query/Router patterns.

## When to avoid
- Simple one-field forms where controlled useState is clearer than a form library.
- Server-only/multi-step wizard requirements needing a full form framework with persisted server drafts out of the box.

## Installation and setup
```bash
npm install @tanstack/react-form
```

## Configuration and usage
Minimal usage:

```typescript
import { useForm } from "@tanstack/react-form";

function SignupForm() {
  const form = useForm({
    defaultValues: { email: "" },
    onSubmit: async ({ value }) => { await fetch("/api/signup", { method: "POST", body: JSON.stringify(value) }); },
  });
  return (
    <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
      <form.Field name="email">{(field) => (
        <input value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} placeholder="Email" />
      )}</form.Field>
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Limitations and trade-offs
- Headless: markup, accessibility wiring, and error display are yours to build per field.
- Choosing a validator adapter and async-debounce strategy is app-specific; defaults alone rarely cover production forms.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Validate again on the server: TanStack Form client validation is UX, not a trust boundary.
- Avoid storing secrets/PII in persisted form state beyond what the submit payload needs.
- Official documentation: https://tanstack.com/form/latest/docs/overview

## Version notes
- TanStack Form is pre-1.0/rapidly evolving in parts; pin exact versions and follow adapter changelogs before upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | TanStack Form official docs describe a headless, type-safe form-state library with field/form validation for React and other frameworks. | https://tanstack.com/form/latest/docs/overview | 2026-12-11 |
| `ev-002` | The TanStack/form repository contains the MIT-licensed form library core and framework adapters. | https://github.com/TanStack/form | 2026-12-11 |

**Unknowns:** Exact latest stable patch version and adapter parity (e.g. non-React adapters) were not pinned in this revision. Schema-validator adapter recommendations (Zod/Valibot/ArkType) per app were not pinned in this revision.
