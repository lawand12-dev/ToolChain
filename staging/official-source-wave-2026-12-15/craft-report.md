# Investigation report

**Question:** Which top-priority ToolChain catalog gaps can official primary sources close without guessing?

**Purpose:** Fill evidence, link, relationship, and version gaps for high-value records using GitHub API, Context7, Context.dev, and rendered page captures, then verify the catalog gate.

## What we looked at

- generated/catalog.json
- knowledge/resources

## What we found

### Official-source wave closed gaps on 9 top targets: 8 moved to elite (github-mcp-server, github-actions, kind, trino, prowler, sigstore, together-ai, context-dev); nmap stays strict with only relationships_lt_3 remaining. Catalog rebuild kept check:data errors at 0.

- **Confidence:** Worked it out (derived)
- **Evidence:**
  - `ev_7d0e62f3366021c3543d0004cc9b413de438c48f439b4c6cb870b846a65cd83a` — Opened https://github.com/pricing: "GitHub plans and pricing · GitHub". (url=https://github.com/pricing)
  - `ev_610fe024eea0a2265dab026b373f8a996f43a4f213a1f29ffb0c6a8b9c18ea4e` — Captured https://github.com/pricing: 1 screenshot(s), 609 outline items, 42 headings, 9 images, 140 links, 0 forms → /tmp/opencode/craft-wave-ghpricing. (url=https://github.com/pricing, path=/tmp/opencode/craft-wave-ghpricing)
  - `ev_a70c2dbd55c80e435d6786c59891e9ded1b0df7f14cd82a2b93750b0fbebe5bd` — Opened https://kind.sigs.k8s.io/docs/user/quick-start/: "kind – Quick Start". (url=https://kind.sigs.k8s.io/docs/user/quick-start/)
  - `ev_37e44539b94890c9e4dab894b6994f3cbd55e59b643737175587a27debc84ec0` — Captured https://kind.sigs.k8s.io/docs/user/quick-start/: 1 screenshot(s), 257 outline items, 18 headings, 16 images, 110 links, 0 forms → /tmp/opencode/craft-wave-kind. (url=https://kind.sigs.k8s.io/docs/user/quick-start/, path=/tmp/opencode/craft-wave-kind)
  - `ev_faf2f8c986feef7dcc0e058d72a65a555afd9e7fc19d431f65aebd8d3e5b8c5f` — Opened https://docs.sigstore.dev/quickstart/quickstart-ci/: "Sigstore CI Quickstart - Sigstore". (url=https://docs.sigstore.dev/quickstart/quickstart-ci/)
  - `ev_bf6f4e566a3ac4c23d7c979b771986c238b8674f1d33ee05aa66c44cc937fb5c` — Captured https://docs.sigstore.dev/quickstart/quickstart-ci/: 1 screenshot(s), 94 outline items, 13 headings, 1 images, 199 links, 1 forms → /tmp/opencode/craft-wave-sigstore. (url=https://docs.sigstore.dev/quickstart/quickstart-ci/, path=/tmp/opencode/craft-wave-sigstore)

## Open questions

_None outstanding._

## How this was done

- **Mode:** Deep (the original's code and files could be read)
- **Engines:** cdp
- **Limitations:**
  - A fresh private browser: pages behind a login show their signed-out state.
  - CSS custom properties and breakpoints from cross-origin stylesheets can't be read.
  - One state of the page: menus, dialogs and content behind interactions are not opened.

## Handoff

Where: official-source wave 1 applied to 9 records; catalog rebuilt; check:data errors 0; elite 147 -> 155.
Next: wave 2 replace registry-only evidence on dependency-heavy records (vllm, duckdb, anthropic-api, openai-api) using official manifests; bulk repo links; version snapshots.
Traps: never re-tier registry evidence to tier1; confirm each URL is official primary; verify Craft capture title/URL; record revisions must increase.

## Evidence ledger

- `ev_7d0e62f3366021c3543d0004cc9b413de438c48f439b4c6cb870b846a65cd83a` **web_site_open** — Opened https://github.com/pricing: "GitHub plans and pricing · GitHub". (Seen it)
- `ev_610fe024eea0a2265dab026b373f8a996f43a4f213a1f29ffb0c6a8b9c18ea4e` **web_site_capture** — Captured https://github.com/pricing: 1 screenshot(s), 609 outline items, 42 headings, 9 images, 140 links, 0 forms → /tmp/opencode/craft-wave-ghpricing. (Seen it)
- `ev_a70c2dbd55c80e435d6786c59891e9ded1b0df7f14cd82a2b93750b0fbebe5bd` **web_site_open** — Opened https://kind.sigs.k8s.io/docs/user/quick-start/: "kind – Quick Start". (Seen it)
- `ev_37e44539b94890c9e4dab894b6994f3cbd55e59b643737175587a27debc84ec0` **web_site_capture** — Captured https://kind.sigs.k8s.io/docs/user/quick-start/: 1 screenshot(s), 257 outline items, 18 headings, 16 images, 110 links, 0 forms → /tmp/opencode/craft-wave-kind. (Seen it)
- `ev_faf2f8c986feef7dcc0e058d72a65a555afd9e7fc19d431f65aebd8d3e5b8c5f` **web_site_open** — Opened https://docs.sigstore.dev/quickstart/quickstart-ci/: "Sigstore CI Quickstart - Sigstore". (Seen it)
- `ev_bf6f4e566a3ac4c23d7c979b771986c238b8674f1d33ee05aa66c44cc937fb5c` **web_site_capture** — Captured https://docs.sigstore.dev/quickstart/quickstart-ci/: 1 screenshot(s), 94 outline items, 13 headings, 1 images, 199 links, 1 forms → /tmp/opencode/craft-wave-sigstore. (Seen it)

