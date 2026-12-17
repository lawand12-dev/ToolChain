# evidence-1 report — official-source wave 2026-12-16

Slice: `staging/elite-2026-12-16/evidence-1.json` (18 records).
Method: GitHub MCP `get_file_contents` (file fetch, root/directory listing,
explicit-ref check) and Context.dev `web-scrape` (markdown / highlights),
`web-map`, `web-search`. No build/validate/git run. Frontmatter only;
body after closing `---` untouched. Every edited record: `record_revision` +1,
`verification.last_verified_at` = 2026-12-16 (existing quoting style),
new evidence `observed_at` 2026-12-16, `tier1_official_primary`.

## EDITED (14)

### resource:common-voice — ev-003, ev-004 appended
- ev-003 `https://commonvoice.mozilla.org/en/about` — Context highlights:
  publicly available voice dataset powered by volunteers; crowdsourcing,
  donate/validate voices.
- ev-004 `https://commonvoice.mozilla.org/en/languages` — Context highlights:
  launched languages with recorded hours (English 3849), in-progress languages.

### resource:eshoponweb — ev-003, ev-004 appended
- ev-003 `https://github.com/dotnet-architecture/eShopOnWeb/blob/main/README.md`
  — GitHub MCP file fetch: title "Microsoft eShopOnWeb ASP.NET Core Reference
  Application".
- ev-004 `https://github.com/dotnet-architecture/eShopOnWeb/blob/main/LICENSE`
  — GitHub MCP file fetch (also explicit `refs/heads/main` check): MIT License,
  .NET Foundation and Contributors.

### resource:exercism — ev-003, ev-004 appended
- ev-003 `https://exercism.org/tracks` — Context highlights: per-track exercise/
  concept counts (e.g. Cairo 86 exercises, 25 concepts).
- ev-004 `https://exercism.org/docs` — Context highlights: docs home for using
  Exercism and building/contributing to tracks.

### resource:spring-petclinic — ev-003, ev-004 appended
- ev-003 `https://github.com/spring-projects/spring-petclinic/blob/main/LICENSE.txt`
  — GitHub MCP file fetch: Apache License Version 2.0 text.
- ev-004 `https://github.com/spring-projects/spring-petclinic/blob/main/build.gradle`
  — GitHub MCP file fetch: java + org.springframework.boot 4.2.0 plugins,
  Java 17 toolchain. (Releases page not used: `get_latest_release` 404 —
  no latest release object.)

### resource:teach-yourself-cs — ev-003 appended (only 1 available)
- ev-003 `https://teachyourselfcs.com/2016/` — Context scrape (markdown) +
  `web-map` (only non-root URL indexed for the domain): page states the guide
  version was written in 2016, directs readers to the current guide.
- No second distinct official page exists on the domain (single-page guide),
  so only the >=1 minimum was added.

### tech:composio — ev-003, ev-004 appended
- ev-003 `https://github.com/ComposioHQ/composio/blob/main/README.md` —
  GitHub MCP file fetch: "Composio gives your AI agents 2000+ pre-authenticated
  toolkits, per-user sessions, authentication, triggers, and a sandbox."
- ev-004 `https://docs.composio.dev/docs/quickstart` — Context highlights:
  agent chooses Composio tools at runtime, Connect Link, COMPOSIO_API_KEY.
  (URL linked from the repository README itself.)

### tech:electrode — ev-003, ev-004 appended
- ev-003 `https://github.com/electrode-io/electrode/blob/master/README.md` —
  GitHub MCP file fetch: "Web Applications with node.js and React"; developed
  at Walmart, powering walmart.com since 2017. Default branch is `master`
  (confirmed: `refs/heads/main` does not exist; MCP fell back to master).
- ev-004 `https://github.com/electrode-io/electrode/blob/master/CHANGELOG.md` —
  GitHub MCP file fetch: opens with 3/20/2023 entry, @xarc/index-page 1.0.11 → 1.1.0.
- Note (out of slice scope): repo LICENSE states Apache-2.0, which conflicts
  with the record's MIT spdx; LICENSE evidence deliberately not added.

### tech:ernie — ev-003, ev-004 appended
- ev-003 `https://huggingface.co/baidu/models` — Context highlights: Baidu
  models tab lists ERNIE-4.5-VL-28B-A3B-Thinking, ERNIE-4.5-VL-424B-A47B-PT, etc.
- ev-004 `https://huggingface.co/baidu/ERNIE-4.5-VL-28B-A3B-PT/blob/main/README.md`
  — Context highlights: metadata `license: apache-2.0`,
  `pipeline_tag: image-text-to-text`; License section: Apache License 2.0.

### tech:keystone — ev-003, ev-004 appended
- ev-003 `https://github.com/keystonejs/keystone/blob/main/README.md` —
  GitHub MCP file fetch: "Keystone: The superpowered CMS for developers" banner.
- ev-004 `https://github.com/keystonejs/keystone/blob/main/LICENSE` —
  GitHub MCP file fetch (explicit main-ref check): MIT, Thinkmill Labs 2024.

### tech:laminas — ev-003, ev-004 appended
- ev-003 `https://docs.laminas.dev/components/` — Context highlights:
  "Components for Enterprise Applications", lists laminas-eventmanager etc.
- ev-004 `https://docs.laminas.dev/mvc/` — Context scrape (markdown):
  "MVC for Enterprise Applications"; laminas-mvc feature-complete,
  security-only maintenance mode.
- Note: linked `https://github.com/laminas/laminas` is 404 (GitHub MCP +
  Context scrape NOT_FOUND); repository link left unchanged (out of slice
  scope). Evidence added only from live official docs subpages.

### tech:lldb — ev-003, ev-004 appended
- ev-003 `https://lldb.llvm.org/use/python-reference.html` — Context
  highlights: "The entire LLDB API is available as Python functions through a
  script bridging interface."
- ev-004 `https://lldb.llvm.org/python_api.html` — Context highlights:
  documents lldb classes SBAddress, SBModule, SBMemoryRegionInfo.

### tech:openai-swarm — ev-003, ev-004 appended
- ev-003 `https://github.com/openai/swarm` — GitHub MCP root listing:
  swarm/, examples/, tests/, LICENSE, README.md, SECURITY.md.
- ev-004 `https://github.com/openai/swarm/tree/main/examples` — GitHub MCP
  directory listing (main-ref check): airline, basic, weather_agent,
  triage_agent, customer_service, etc.

### tech:pub — ev-003, ev-004 appended
- ev-003 `https://github.com/dart-lang/pub/blob/main/README.md` — GitHub MCP
  file fetch at explicit `refs/heads/main`: "Pub is the package manager for
  Dart." (Existing ev-001 blob/master LICENSE left as-is.)
- ev-004 `https://dart.dev/tools/pub/packages` — Context highlights of
  dart.dev/tools/pub (canonical packages subpage): pub manages dependencies
  from pub.dev/local/Git via pubspec.yaml and `dart pub get`.

### tech:turbopack — ev-003, ev-004 appended
- ev-003 `https://github.com/vercel/next.js/blob/canary/turbopack/crates/turbopack/README.md`
  — GitHub MCP file fetch at explicit `refs/heads/canary` (next.js default
  branch): headed "Turbopack", "MADE BY Vercel" badge.
- ev-004 `https://github.com/vercel/next.js/tree/canary/turbopack/crates/turbopack`
  — GitHub MCP directory listing: Cargo.toml, README.md, examples/, src/.
- Note: `https://turbopack.com` (links.official_site) hostname does not
  resolve (Context WEBSITE_NOT_FOUND); not used. `nextjs.org/.../turbopack-options` 404.

## BLOCKED (4) — no edits made

### skill:samber-caveman — BLOCKED
- `https://github.com/samber/cc-skills-caveman` 404: GitHub MCP
  `get_file_contents` error (API 404) and Context scrape NOT_FOUND.
- `samber/cc-skills` exists (GitHub MCP root + `skills/` listing verified)
  but contains no caveman skill.
- Context web-search finds Caveman under JuliusBrussee/caveman (different
  maintainer). Per instructions, no replacement repo substituted, repository
  link left as-is, no documentation link set, no evidence added (no live
  official samber page for this skill).

### skill:samber-ponytail — BLOCKED
- `https://github.com/samber/cc-skills-ponytail` 404: GitHub MCP (API 404)
  and Context scrape NOT_FOUND.
- `samber/cc-skills` `skills/` listing contains no ponytail skill.
- Context web-search finds Ponytail under DietrichGebert/ponytail (different
  maintainer). Not substituted; record left unchanged.

### tech:aphrodite — BLOCKED
- `https://github.com/Predibase/Aphrodite-Engine` 404: GitHub MCP
  `get_file_contents` error (API 404) and Context scrape NOT_FOUND.
  Therefore ev-001 (repo root) and ev-002 (releases) targets are also dead,
  and no Predibase README/LICENSE/release-tag URL can be verified.
- `aphrodite-engine/aphrodite-engine` exists (GitHub MCP root listing shows
  README.md, LICENSE) but is a different organisation/repo — not substituted.
- Confirmed in-file before decision: license/pricing `evidence_ids` = [ev-001];
  fit/relationships reference only ev-001/ev-002. ev-003/ev-004 (tier2 PyPI)
  are unreferenced, but cannot be replaced with tier1 Predibase sources that
  do not resolve. Record left unchanged (tier2 entries remain, honestly tiered).

### tech:lepton — BLOCKED
- `https://www.lepton.ai` and `https://docs.lepton.ai` both fail:
  Context scrape WEBSITE_NOT_FOUND (markdown and highlights attempts).
- Context web-search shows the successor under NVIDIA DGX Cloud Lepton
  (`docs.nvidia.com/dgx-cloud/lepton/...`, GitHub `leptonai/leptonai`) —
  domains not linked in this record; not substituted. No distinct live
  official subpage of the linked domains exists to evidence. Record unchanged.
