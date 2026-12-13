---
schema_version: "2.0.0"
id: "tech:headless-ui"
record_revision: 1
kind: "library"
name: "Headless UI"
aliases: ["@headlessui/react", "@headlessui/vue"]
summary: "Unstyled accessible React and Vue components from Tailwind Labs providing dialogs, menus, listboxes, tabs, and focus and ARIA behaviour without preset visuals."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: ["open-source", "typescript", "javascript", "react", "vue", "frontend", "components", "accessibility"]
maintainer: {name: "Tailwind Labs", type: "company", url: "https://headlessui.com"}
external_ids: {context7_id: "/tailwindlabs/headlessui", npm_package: "@headlessui/react", github_repo: "tailwindlabs/headlessui"}
links: {official_site: "https://headlessui.com", documentation: "https://headlessui.com/react/dialog", repository: "https://github.com/tailwindlabs/headlessui", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source components published as @headlessui/react and @headlessui/vue."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "React and Vue packages are separate installs from one repository; pin the framework package you use."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.10"
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2024-05-06"}]
  lts: null
fit:
  use_when:
    - {statement: "You need accessible dialogs, menus, listboxes, or tabs in React or Vue and will supply all styling yourself.", evidence_ids: ["ev-002"]}
    - {statement: "You are building a design system and want behaviour-complete primitives from Tailwind Labs.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want opinionated visual styling out of the box; Headless UI is intentionally unstyled.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is Angular, Svelte, or framework-free; Headless UI ships React and Vue packages only.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Headless UI solves ARIA, focus, and keyboard behaviour with zero visual opinion, traded against doing all styling work yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "requires", status: "verified", conditions: "This record's primary package @headlessui/react provides React components; a separate Vue package also exists.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tailwindcss", relation: "works_with", status: "conditional", conditions: "Unstyled Headless UI components are commonly styled with Tailwind CSS utility classes from the same maker.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:radix-ui", relation: "alternative_to", status: "conditional", conditions: "Radix UI is another headless accessible primitive set for React with per-package versions and different APIs.", evidence_ids: ["ev-002"]}
  - target_id: tech:tanstack-react-virtual
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Headless UI components run client-side with no network I/O: pin the exact react or vue package version and audit changelogs, since correct ARIA still needs assistive-tech testing."
evidence:
  - {id: "ev-001", claim: "The tailwindlabs/headlessui repository distributes Headless UI under the MIT License.", source_url: "https://github.com/tailwindlabs/headlessui", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Headless UI site documents unstyled accessible components for React and Vue, including dialogs and menus.", source_url: "https://headlessui.com/react/dialog", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms @headlessui/react latest stable version 2.2.10 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/@headlessui%2freact","source_tier":"tier2_registry_advisory","version_scope":"2.2.10","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40headlessui%2Freact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (2) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%40headlessui%2Freact", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tanstack-react-virtual for tech:headless-ui: npm registry dependencies of @headlessui/react@2.2.10: ^3.13.9 (source: https://registry.npmjs.org/%40headlessui%2Freact).'
    source_url: https://registry.npmjs.org/%40headlessui%2Freact
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable @headlessui/react and @headlessui/vue versions were not pinned in this revision; check official releases."
  - "Exact behaviour parity between the React and Vue packages per release was not verified in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@headlessui/react"
  install_command: "npm install @headlessui/react"
  module_formats: ["esm"]
  runtime_requirements: "React application (use @headlessui/vue for Vue)"
  typescript_types: "bundled"
---

# Headless UI

## Overview
Headless UI is a set of completely unstyled, accessible components.
Tailwind Labs publishes React and Vue packages from one repository.
Components implement focus trapping, ARIA attributes, and keyboard interaction.
Visual design is left entirely to your CSS or utility classes.
Typical components include Dialog, Menu, Listbox, Combobox, Tabs, and Disclosure.
This record's primary package is `@headlessui/react`.

## When to use
- Custom-styled dialogs, menus, listboxes, and tabs with correct behaviour.
- Design systems that need accessible primitives without preset visuals.
- React or Vue apps where Tailwind CSS supplies the styling layer.
- Teams replacing hand-rolled focus and dismissal logic.
- See the fit evidence IDs in the frontmatter for the documented basis.

## When to avoid
- Products wanting ready-made visuals; Headless UI ships no styles.
- Angular, Svelte, or framework-free stacks.
- Server-only rendering without a client component boundary.
- Teams unwilling to test keyboard and screen-reader flows themselves.

## Installation and setup
Install the package for your framework:

```bash
npm install @headlessui/react
```

For Vue applications, install `@headlessui/vue` instead.

## Configuration and usage
Compose an accessible dialog with your own classes:

```tsx
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

export function ConfirmDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <DialogPanel className="mx-auto mt-24 max-w-sm bg-white p-6">
        <DialogTitle>Delete item?</DialogTitle>
        <p>This cannot be undone.</p>
        <button type="button" onClick={onClose}>Cancel</button>
      </DialogPanel>
    </Dialog>
  );
}
```

## Limitations and trade-offs
- Accessibility behaviour is solved; visual design is entirely yours.
- React and Vue packages can diverge in props and release timing.
- Portal, z-index, and animation setup still need careful testing.
- Correct ARIA attributes do not guarantee a WCAG-passing composed flow.

## Security and trust
- Headless UI components execute only client-side UI code.
- Pin the exact `@headlessui/react` or `@headlessui/vue` version.
- Sanitize user content rendered inside dialog and menu panels.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.

## Version notes
- React and Vue packages version independently from one repository.
- Record exact package versions in your lockfile, not a monorepo number.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
- Check changelogs for focus, portal, and data-attribute changes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Headless UI is MIT-licensed in tailwindlabs/headlessui. | https://github.com/tailwindlabs/headlessui | 2026-12-11 |
| `ev-002` | Headless UI documents unstyled accessible React and Vue components. | https://headlessui.com/react/dialog | 2026-12-11 |

**Unknowns:** Exact latest stable @headlessui/react and @headlessui/vue versions were not pinned in this revision; check official releases. Exact behaviour parity between the React and Vue packages per release was not verified in this revision.
