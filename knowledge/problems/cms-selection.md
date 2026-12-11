---
schema_version: "1.0.0"
slug: "cms-selection"
title: "Choosing a CMS Without Content Lock-In"
domain: "application-engineering"
summary: "Decide coupled vs headless by editorial workflow, then pick WordPress, Strapi, Payload, Ghost, Directus, Keystone, Grav, or Statamic on data ownership and exit cost."
symptoms:
  - "Marketing cannot preview pages without a developer deploy."
  - "Content is trapped in a proprietary format and migration costs a quarter."
  - "The CMS monolith slows the storefront to a crawl under traffic."
  - "Editors fight a headless API that was chosen for developers, not publishing."
pitfalls:
  - title: "Headless by fashion"
    detail: "Headless APIs shine when many frontends consume content; a single-site marketing team often needs coupled editing/preview more than API purity."
  - title: "Plugin ecosystems as architecture"
    detail: "Coupled CMS value lives in plugins/themes — and so does the abandonment risk. Audit maintenance of your critical plugins."
  - title: "No export drill"
    detail: "If you cannot export all content (media included) to open formats on day one, the exit cost only grows. Run the export before committing."
  - title: "Editor roles as afterthought"
    detail: "Preview, drafts, scheduling, approvals, and localization are publishing features. A developer-perfect API with no editorial workflow fails the actual users."
recommended_patterns:
  - "Map the editorial workflow first: who writes, reviews, previews, schedules, localizes."
  - "Choose coupled (WordPress, Ghost, Statamic) for single-frontend publishing; headless (Strapi, Payload, Directus, Sanity) for multi-frontend."
  - "Verify a full content export (including media, revisions policy, and URL map) before signing."
  - "Keep rendering decoupled from storage where possible: open formats in, generated frontends out."
related_resource_ids:
  - "tech:wordpress"
  - "tech:strapi"
  - "tech:payload"
  - "tech:ghost"
  - "tech:directus"
  - "tech:keystone"
  - "tech:grav"
  - "tech:statamic"
  - "tech:sanity"
verification_checklist:
  - "A non-developer completes draft → preview → schedule → publish unaided."
  - "Full export (content + media + structure) restores into a scratch instance."
  - "Critical plugins/extensions have recent releases and maintainers."
  - "Frontend performance budget met with the chosen stack on staging."
sources:
  - label: "Strapi documentation"
    url: "https://docs.strapi.io/"
  - label: "Payload documentation"
    url: "https://payloadcms.com/docs"
  - label: "WordPress.org documentation"
    url: "https://wordpress.org/documentation/"
last_reviewed_at: "2026-12-11"
---

# Choosing a CMS Without Content Lock-In

## Workflow decides the shape

Coupled systems (WordPress, Ghost, Statamic, Grav, Drupal) bundle storage, rendering, and editorial UI — right when one team publishes to one frontend and preview fidelity matters. Headless systems (Strapi, Payload, Directus, Keystone, Sanity, Contentful) expose content as APIs for many consumers — right when apps, sites, and partners share one content core. Pick by the editorial workflow map, not by API fashion.

## Exit cost is a day-one test

Export everything — entries, media binaries, taxonomies, redirects, user roles — into open formats (SQL dumps, JSON, static files) and restore into a scratch system. If the vendor export omits media or mangles structure, that is your migration quote arriving early.

## Plugins are dependencies

Coupled ecosystems win on plugin breadth and lose on plugin rot. Inventory the ten plugins you cannot live without, check release cadence and security history, and prefer stacks whose core covers your needs without heroic extensions.

## Keep frontends disposable

Store canonical content in the most-open format available (relational tables you can dump, Astro/Markdown files for statics), render with replaceable frontends, and the CMS becomes interchangeable — which is exactly the negotiating position you want at renewal.

## Review questions

- Who publishes, who approves, and how do they preview — today, without us?
- Did we actually restore a full export somewhere else?
- Which plugins are load-bearing, and when were they last released?
- What does the content cost to leave in year three?
