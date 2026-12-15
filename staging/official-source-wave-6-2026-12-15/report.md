# Official-source wave 6 — 2026-12-15

Sixth gap-fill wave: 31 records targeted, 30 moved to elite using official
primary sources. Registry-derived version, lifecycle, and relationship entries
were replaced with official GitHub release tags, official release history,
license files, and vendor documentation.

## Records

| Record | Changes | Tier |
| --- | --- | --- |
| `tech:clippy` | GitHub entry replaced with official rust-lang/rust `1.100.0` release; CI docs evidence; Cargo and GitHub Actions `works_with` edges | elite |
| `tech:godot` | GitHub entry replaced with official `4.8-stable`; Blender import evidence; Blender `works_with`, Unity `alternative_to` | elite |
| `tech:dojo` | GitHub entry replaced with official `1.17.3` tag; AngularJS `alternative_to` | elite |
| `tech:slsa` | Spec v1.2 evidence; Sigstore and Scorecard `works_with`; repository link; 1.x tracked major | elite |
| `tech:azure-cli` | Registry entry replaced with official `Azure/azure-cli`; Terraform `works_with`; `Azure/cli` action evidence | elite |
| `tech:llama-cpp` | Registry entry replaced with official docs tree; Hugging Face GGUF `works_with` | elite |
| `tech:steel-browser` | GitHub entry replaced with official `v0.5.7-beta`; Browserbase `alternative_to`, Puppeteer `works_with` | elite |
| `tech:curl` | Registry entry replaced with official `COPYING`; OpenSSL `works_with`, Wget `alternative_to` | elite |
| `tech:imagemagick` | Latest 7.1.2-37 → 7.1.2-38; FFmpeg `works_with`, sharp `alternative_to` | elite |
| `tech:openssl` | GitHub entry replaced with official `openssl-4.1.1`; curl and Python `works_with` | elite |
| `tech:cargo` | Registry entry replaced with official Rust 1.100.0 announcement; rust-analyzer and GitHub Actions `works_with`; documentation link | elite |
| `tech:k3s` | GitHub entry replaced with official `v1.37.3+k3s1`; Helm `works_with` | elite |
| `resource:owasp-asvs` | GitHub entry replaced with official `v5.0.0_release` | elite |
| `tech:stable-diffusion` | Registry entry replaced with official Stability AI model card; Hugging Face `works_with` | strict |
| `tech:cordova` | npm entries replaced with official `13.0.0`; execa/semver edges replaced with Capacitor `alternative_to`, Ionic `works_with`, Node.js `requires` | elite |
| `tech:doris` | Latest 4.1.5 → 4.2.0; release-history entries replaced; Spark `works_with` | elite |
| `tech:koboldcpp` | Release, repo, and history entries replaced with official `v1.126.2`; Ollama `alternative_to` | elite |
| `tech:aflplusplus` | GitHub entry replaced with official `v5.03c`; official docs evidence | elite |
| `tech:ffmpeg` | License and download entries replaced with official `LICENSE.md` and download page; ImageMagick `works_with`, Blender `works_with` | elite |
| `tech:metasploit` | GitHub entry replaced with official `6.5.14`; license re-evidenced; Ruby `requires` | elite |
| `tech:livekit` | GitHub entries replaced with official `v1.14.0` and 1.x history; WebRTC `requires`, mediasoup `alternative_to` | elite |
| `tech:medusa` | Latest 2.23.2 → 2.24.0; Saleor `alternative_to` | elite |
| `tech:saleor` | GitHub entries replaced with official `3.23.54` and 3.x history; Medusa `alternative_to` | elite |
| `tech:woocommerce` | GitHub entries replaced with official `11.3.2` and 11.x history; Shopify `alternative_to` | elite |
| `tech:uv` | Latest 0.13.6 → 0.13.15; GitHub entries replaced with official release and 0.x history | elite |
| `mcp:microsoft-playwright` | Latest 0.0.86 → 0.0.87; npm-derived entries replaced with official GitHub release | elite |
| `tech:rsync` | Collection-derived relationships replaced with OpenSSH and curl `works_with`, Wget `alternative_to` | elite |
| `resource:cyclonedx-specification` | Registry entries replaced with official `1.7.2`; Syft, SPDX, and Trivy edges | elite |
| `tech:openssf-scorecard` | Registry entries replaced with official Scorecard docs and action repo; SLSA, Sigstore, GitHub Actions edges | elite |
| `tech:posthog` | npm entries replaced with official `posthog-js@1.461.0` release and 1.x history; latest 1.456.4 → 1.461.0 | elite |
| `tech:highcharts` | Registry entries replaced with official `v13.1.1`, 13.x history, and license page; Chart.js and ECharts `alternative_to` | elite |

Record revisions incremented on every edited record; each edited record's
`last_verified_at` set to `2026-12-15`. Stale body text that still claimed
`latest_stable` was null or cited the previous patch was corrected where the
wave pinned the version.

## Verification

- `npm run build:catalog` — 3226 records, no invalid records.
- `npx tsx scripts/check-catalog-quality.ts` — **errors 0**, warnings 3503
  (unchanged).
- `npm run check:revisions` — exit 0.
- `npx tsx scripts/report-perfect.ts` — thin 109, core+ 3117, strict+ 1648,
  elite **244** (214 before this wave; 188 before wave 5).
- `git diff --check` — clean.
- All 88 new or changed source URLs returned HTTP 200.

Gap movement, wave 6 only:

| Gap | Before | After |
| --- | ---: | ---: |
| evidence_not_all_tier1 | 2692 | 2661 |
| relationships_lt_3 | 2114 | 2092 |
| missing_docs_link | 1069 | 1068 |
| missing_tracked_majors | 914 | 896 |

## Sources

- GitHub API (`gh`, authenticated): latest releases and tag dates for every
  target, including non-`v` tags such as `4.8-stable`, `1.17.3`,
  `azure-cli-2.94.1`, `curl-8_24_0`, `openssl-4.1.1`, `k3s v1.37.3+k3s1`,
  `doris 4.2.0`, `saleor 3.23.54`, `woocommerce 11.3.2`,
  `posthog-js@1.461.0`, and `v5.0.0_release`.
- Official documentation: Rust Clippy CI, Cargo CI, Godot 3D import,
  SLSA v1.2, Sigstore, Scorecard, Azure Terraform, Hugging Face GGUF,
  Browserbase, Puppeteer, OpenSSL, K3s Helm, Capacitor, Ionic, Cordova CLI,
  Apache Doris Spark connector, AFL++, FFmpeg, LiveKit, Medusa, Saleor,
  WebRTC, mediasoup, PostHog JS, Highcharts license, and GNU Wget.
- Official release and license files: `curl/curl` COPYING,
  `FFmpeg/FFmpeg` LICENSE.md, `rapid7/metasploit-framework` COPYING,
  `ImageMagick/ImageMagick` 7.1.2-38, and the Stability AI SDXL model card.

## Remaining

- `tech:stable-diffusion` stays `strict`: the model family is unversioned, so
  no `tracked_majors` entry was invented. It needs a pinned checkpoint release
  before it can reach elite.
- 2661 records still carry at least one non-tier1 evidence entry.
- 2092 records have fewer than three relationships.
- 1068 missing documentation links, 896 missing tracked majors.
