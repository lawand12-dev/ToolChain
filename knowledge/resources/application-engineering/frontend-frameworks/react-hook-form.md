---
schema_version: "2.0.0"
id: "tech:react-hook-form"
record_revision: 2
kind: "library"
name: "React Hook Form"
aliases:
  - "RHF"
  - "react-hook-form"
summary: "MIT-licensed performant React form library using uncontrolled inputs and refs to minimise re-renders, with validation resolvers, field arrays, and Controller for controlled components."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "react", "typescript", "javascript"]
maintainer: {name: "React Hook Form contributors", type: "community", url: "https://react-hook-form.com"}
external_ids: {github_repo: "react-hook-form/react-hook-form", npm_package: "react-hook-form", purl: "pkg:npm/react-hook-form"}
links: {official_site: "https://react-hook-form.com", documentation: "https://react-hook-form.com/docs", repository: "https://github.com/react-hook-form/react-hook-form", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source library; no paid tier."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "React-only library built around uncontrolled components subscribed via refs, with resolvers for external schema validators."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.93.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-03-20"},{"major":"1","status":"eol","released_at":"2019-03-27","snapshot_path":"knowledge/versions/tech-react-hook-form/1.md","migration_url":"https://registry.npmjs.org/react-hook-form"},{"major":"2","status":"eol","released_at":"2019-03-29","snapshot_path":"knowledge/versions/tech-react-hook-form/2.md","migration_url":"https://registry.npmjs.org/react-hook-form"},{"major":"3","status":"eol","released_at":"2019-04-21","snapshot_path":"knowledge/versions/tech-react-hook-form/3.md","migration_url":"https://registry.npmjs.org/react-hook-form"},{"major":"4","status":"eol","released_at":"2019-12-24","snapshot_path":"knowledge/versions/tech-react-hook-form/4.md","migration_url":"https://registry.npmjs.org/react-hook-form"},{"major":"5","status":"eol","released_at":"2020-03-06","snapshot_path":"knowledge/versions/tech-react-hook-form/5.md","migration_url":"https://registry.npmjs.org/react-hook-form"},{"major":"6","status":"unknown","released_at":"2020-07-01"},{"major":"7","status":"current","released_at":"2021-04-02"},{"major":"8","status":"unknown","released_at":"2022-01-31"}]}
fit:
  use_when:
    - {statement: "React forms (settings, checkout, CRUD) where uncontrolled inputs minimise re-renders on large forms.", evidence_ids: ["ev-002"]}
    - {statement: "Forms validated by resolvers (Zod/Yup/schema) or mixing native inputs with controlled UI components via Controller.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Non-React forms (use TanStack Form adapters or framework-native approaches elsewhere).", evidence_ids: ["ev-002"]}
    - {statement: "Fully controlled state architectures where every keystroke must flow through React state by design.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Uncontrolled-by-default model needs Controller bridging for controlled design-system components.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "React Hook Form is a React library: inputs are registered with React components through useForm hooks.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Ships bundled TypeScript types for form values, resolvers, and field paths.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zod"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "React Hook Form resolvers integrate schema validation libraries such as Zod through the resolver option."
    status: "verified"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Re-validate all submitted data server-side; RHF validation is client UX only."
evidence:
  - {id: "ev-001", claim: "The react-hook-form/react-hook-form repository is the MIT-licensed React form library using uncontrolled inputs to minimise re-renders.", source_url: "https://github.com/react-hook-form/react-hook-form", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "React Hook Form official docs cover useForm/register/Controller, validation resolvers, field arrays, and devtools.", source_url: "https://react-hook-form.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official react-hook-form/react-hook-form release v7.93.0 confirms latest stable version 7.93.0 released 2026-12-05.", source_url: https://github.com/react-hook-form/react-hook-form/releases/tag/v7.93.0, source_tier: "tier1_official_primary", version_scope: "7.93.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official react-hook-form/releases list v7.93.0 as the latest stable release and publish the 7.x release history."
    source_url: https://github.com/react-hook-form/react-hook-form/releases
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-hook-form releases publish versioned tags and release notes for the 7.x line."
    source_url: https://github.com/react-hook-form/react-hook-form/releases
    source_tier: "tier1_official_primary"
    version_scope: "7.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Zod documentation describes Zod as a TypeScript-first schema validation library."
    source_url: https://zod.dev
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Resolver package versions for specific schema libraries (Zod/Yup/etc.) were not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: react-hook-form
  install_command: npm install react-hook-form
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# React Hook Form

## Overview
React Hook Form builds forms from uncontrolled inputs registered with useForm. Because values live in refs/subscriptions rather than component state, typing does not re-render the form tree, while Controller and resolvers integrate controlled components and schema validation.

## When to use
- React forms (settings, checkout, CRUD) where uncontrolled inputs minimise re-renders on large forms.
- Forms validated by resolvers (Zod/Yup/schema) or mixing native inputs with controlled UI components via Controller.

## When to avoid
- Non-React forms (use TanStack Form adapters or framework-native approaches elsewhere).
- Fully controlled state architectures where every keystroke must flow through React state by design.

## Installation and setup
```bash
npm install react-hook-form
```

## Configuration and usage
Minimal usage:

```typescript
import { useForm } from "react-hook-form";

type Values = { email: string };
export function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Values>();
  const onSubmit = (values: Values) => fetch("/api/signup", { method: "POST", body: JSON.stringify(values) });
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: true })} placeholder="Email" />
      {errors.email ? <p role="alert">Email is required</p> : null}
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Limitations and trade-offs
- Uncontrolled-by-default model needs Controller bridging for controlled design-system components.
- Async validation/debounce and field-array operations need deliberate resolver/UX wiring per form.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Re-validate all submitted data server-side; RHF validation is client UX only.
- Avoid logging full form values (including tokens/PII) to analytics or error tools.
- Official documentation: https://react-hook-form.com/docs

## Version notes
- React Hook Form v7 is the long-running major line; pin the major and review resolver compatibility when upgrading.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The react-hook-form/react-hook-form repository is the MIT-licensed React form library using uncontrolled inputs to minimise re-renders. | https://github.com/react-hook-form/react-hook-form | 2026-12-11 |
| `ev-002` | React Hook Form official docs cover useForm/register/Controller, validation resolvers, field arrays, and devtools. | https://react-hook-form.com/docs | 2026-12-11 |
