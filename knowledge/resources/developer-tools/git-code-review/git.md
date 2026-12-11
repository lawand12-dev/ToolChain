---
schema_version: "2.0.0"
id: "tech:git"
record_revision: 1
kind: "developer_tool"
name: "Git"
aliases: ["git", "Git VCS"]
summary: "GPL-2.0-only distributed version control system by Linus Torvalds and contributors; the content-addressed object model and plumbing/porcelain CLI underpin modern code review workflows."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "git", "cli-first", "code-review", "terminal", "local-first"]
maintainer:
  name: "Git Project (Junio Hamano and maintainers)"
  type: "community"
  url: "https://git-scm.com"
external_ids:
  github_repo: "git/git"
  context7_id: "/git/git"
links:
  official_site: "https://git-scm.com"
  documentation: "https://git-scm.com/docs/git"
  repository: "https://github.com/git/git"
  changelog: "https://github.com/git/git/tags"
  security_advisories: null
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-only free software; hosted forges and support are separate products."
  status: "verified"
  evidence_ids: ["ev-004"]
platforms: ["linux", "macos", "windows"]
languages: ["C", "Shell", "Perl"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; latest stable tag v2.56.1 verified on 2026-12-11 via GitHub tags (v2.98.0-rc1 is a prerelease tag)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "2.56.1"
  lts: null
  tracked_majors:
    - major: "2"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "Any codebase needs distributed version control with content-addressed objects, branching, and patch-based review."
      evidence_ids: ["ev-002"]
    - statement: "Your automation shells out to git plumbing (cat-file, rev-parse, update-ref) for release or CI metadata."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need stacked-diff or draft-aware workflows natively; layer Jujutsu or a forge PR flow on top of Git."
      evidence_ids: ["ev-002"]
    - statement: "Repositories exceed comfortable object-store sizes and need partial clone or a different storage engine trade-off analysis."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Universal interoperability and a powerful object model, traded against a famously terse CLI surface area."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: ">=2.56"
    target_version_range: null
    conditions: "gh extends git with forge operations (PRs, issues, Actions) while delegating repository mechanics to git itself."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:jujutsu"
    relation: "alternative_to"
    source_version_range: ">=2.56"
    target_version_range: null
    conditions: "Both are VCS front ends over the same git object store; Jujutsu adds a simpler revision model and colocated git backend."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pr-agent"
    relation: "works_with"
    source_version_range: ">=2.56"
    target_version_range: null
    conditions: "PR review automation consumes git diffs and commit ranges produced by local git workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "filesystem_write", "outbound_network"]
  trust_notes: "Hooks and aliased commands execute with user privileges; never run git hooks from untrusted clones blindly, pin versions in CI images, and verify signatures on signed releases."
evidence:
  - id: "ev-001"
    claim: "GitHub tags for git/git list v2.56.1 as the latest stable tag, with v2.98.0-rc1 present only as a prerelease tag pair."
    source_url: "https://github.com/git/git/tags"
    source_tier: "tier1_official_primary"
    version_scope: "2.56.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official git documentation describes Git as a fast, scalable, distributed revision control system with plumbing and porcelain command layers."
    source_url: "https://git-scm.com/docs/git"
    source_tier: "tier1_official_primary"
    version_scope: "2.56.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The git-scm.com homepage is the official project site linking documentation, downloads, and community resources."
    source_url: "https://git-scm.com"
    source_tier: "tier1_official_primary"
    version_scope: "2.56.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The COPYING file in git/git states only GPL version 2 is valid for this project (GPL-2.0-only), absent explicit statements otherwise."
    source_url: "https://github.com/git/git/blob/master/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: "2.56.x"
    observed_at: "2026-12-11"
unknowns:
  - "The origin and intent of the v2.98.0-rc1 prerelease tag observed alongside v2.56.1 in the git/git mirror should be confirmed against kernel.org release announcements before treating any 2.98 line as stable."
spec:
  interface: "cli"
  install_methods: ["apt", "dnf", "homebrew", "winget", "source_tarball"]
  primary_workflows: ["version_control", "branching_and_merging", "code_review_diffs", "release_tagging"]
  config_files: ["~/.gitconfig", ".git/config", ".gitignore", ".gitattributes"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Git

## Overview
Git is the distributed version control system created by Linus Torvalds and maintained by the Git project. Every clone is a full repository: content-addressed objects (blobs, trees, commits) form a DAG, plumbing commands manipulate objects directly, and porcelain commands provide the human-facing workflows for branching, merging, rebasing, and reviewing changes. The `git/git` GitHub repository is a publish-only mirror of the canonical kernel.org development tree.

## When to use
- Version-controlling any codebase, with branching and patch/diff review as the default collaboration model.
- CI and release automation needing commit metadata, tags, and reproducible source snapshots (`git archive`).
- As the object store beneath higher-level tools such as gh, Jujutsu (colocated), and PR-review automation.

## When to avoid
- Draft-centric stacked workflows as your primary model; layer Jujutsu or forge stacking on top instead.
- Very large binaries in-tree without LFS or partial clone; Git stores history content forever.

## Installation and setup
Most systems install Git from the OS package manager; to pin the exact verified release, build the signed 2.56.1 tarball:

```bash
curl -LO https://mirrors.edge.kernel.org/pub/software/scm/git/git-2.56.1.tar.xz
tar xf git-2.56.1.tar.xz && cd git-2.56.1
make -j"$(nproc)" prefix="$HOME/.local" all
make prefix="$HOME/.local" install
git --version   # git version 2.56.1
```

## Configuration and usage
Everyday clone → branch → diff → commit flow:

```bash
git clone https://github.com/git/git.git
cd git
git checkout -b docs/fix-typo
git diff                      # review staged/unstaged changes
git add -p                    # interactive, hunks-only staging
git commit -m "docs: fix typo in git-commit docs"
git log --oneline -5
```

Inspect objects directly with plumbing when debugging history:

```bash
git cat-file -p HEAD^{tree}
git rev-parse HEAD
```

## Limitations and trade-offs
- Porcelain surface is huge and historical; many teams alias their common flows to avoid footguns.
- Rebase/force-push semantics require coordination on shared branches.
- Binary and generated artifacts bloat clones unless LFS, sparse-checkout, or partial clone is adopted deliberately.

## Security and trust
- Hooks (`.git/hooks`, `core.fsmonitor`, credential helpers) execute local commands; do not run hooks from untrusted clones without review.
- Verify signed release tarballs against kernel.org signatures when building from source.
- Keep `git` patched in CI images: client-side parsing bugs (argument injection, credential leakage) are patched in stable releases such as 2.56.1.

## Version notes
- `2.56.1` is the latest verified stable tag as of 2026-12-11 (git/git tags; the mirror publishes tags, not GitHub Releases — `v2.98.0-rc1` observed is a prerelease tag, not treated as stable here).
- License is GPL-2.0-only per the repository `COPYING` file ("only valid version ... is v2").

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Latest stable tag `v2.56.1` | GitHub tags | 2026-12-11 |
| `ev-002` | Distributed VCS design and command layers | git-scm.com/docs/git | 2026-12-11 |
| `ev-003` | Official project site | git-scm.com | 2026-12-11 |
| `ev-004` | `GPL-2.0-only` license terms | Repository COPYING | 2026-12-11 |

**Unknowns:** The intent of the `v2.98.0-rc1` prerelease tag in the mirror should be confirmed against kernel.org announcements before treating any 2.98 line as stable.
