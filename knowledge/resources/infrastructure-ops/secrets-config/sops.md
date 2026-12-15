---
schema_version: 2.0.0
id: tech:sops
record_revision: 2
kind: developer_tool
name: SOPS
aliases:
- getsops/sops
- mozilla-sops
summary: CLI for encrypting secret files (YAML/JSON/ENV/INI/XML and binary) with KMS, age, GCP/Azure KMS and other backends, preserving file structure so secrets can live in Git.
primary_category: infrastructure-ops
subcategory: secrets-config
tags:
- open-source
- secrets
- cli-first
- security
- self-hosted
maintainer:
  name: SOPS Contributors
  type: community
  url: https://github.com/getsops/sops
external_ids:
  github_repo: getsops/sops
  purl: pkg:github/getsops/sops@v3.13.3
  context7_id: /getsops/sops
links:
  official_site: https://getsops.io/
  documentation: https://github.com/getsops/sops/blob/main/README.rst
  repository: https://github.com/getsops/sops
  changelog: https://github.com/getsops/sops/releases
  security_advisories: https://github.com/getsops/sops/security/advisories
license:
  spdx: MPL-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MPL-2.0 open-source CLI; KMS backends bill separately through your cloud provider.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: v3.13.3 verified on GitHub (getsops/sops) on 2026-12-11 under MPL-2.0.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 3.13.3
  lts: null
  tracked_majors:
  - major: '3'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You practice GitOps and want encrypted secrets committed alongside manifests, decrypted only in CI or by the cluster's decryption controller.
    evidence_ids:
    - ev-002
  - statement: You need one CLI that encrypts YAML/JSON/ENV files with keys from age or your existing cloud KMS, without running a secrets server.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need dynamic, short-lived credentials (database/service tokens per workload); Vault/OpenBao mint those, SOPS only protects static files.
    evidence_ids:
    - ev-002
  - statement: You want a human-facing secrets UI, audit log, and lease management; a runtime secrets engine fits better than a file encryptor.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: 'Commit-safe encrypted files and KMS flexibility, traded against key-management diligence: whoever holds a recipient key decrypts everything that recipient covers.'
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:hashicorp-vault
  relation: alternative_to
  source_version_range: '>=3.9'
  target_version_range: null
  conditions: Vault is a runtime secrets/KV service with dynamic credentials; SOPS encrypts static files at rest for GitOps workflows.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:openbao
  relation: alternative_to
  source_version_range: '>=3.9'
  target_version_range: null
  conditions: OpenBao, like Vault, serves secrets at runtime; SOPS instead makes secret files safe to commit and decrypt in CI.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:terraform
  relation: works_with
  source_version_range: '>=3.9'
  target_version_range: null
  conditions: Terraform and Kubernetes workflows routinely decrypt SOPS files in CI (e.g. via sops exec) before applying infrastructure.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - kms_api_access
  trust_notes: '''.sops.yaml'' creation rules decide who can decrypt; the data key is wrapped for every listed recipient, so stale recipients and over-broad KMS grants permanently widen access — audit recipients on rotation.'
evidence:
- id: ev-001
  claim: SOPS v3.13.3 is published by the getsops project on GitHub under MPL-2.0.
  source_url: https://github.com/getsops/sops/releases
  source_tier: tier1_official_primary
  version_scope: 3.13.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official SOPS README documents supported file formats, key backends (age, AWS/GCP/Azure KMS, PGP, Vault), and example encryption.
  source_url: https://github.com/getsops/sops
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official SOPS creation-rules documentation via the README explains .sops.yaml path rules and recipient selection.
  source_url: https://github.com/getsops/sops/blob/main/README.rst
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official SOPS releases provide pinned binary tarballs for Linux, macOS, and Windows.
  source_url: https://github.com/getsops/sops/releases
  source_tier: tier1_official_primary
  version_scope: 3.x
  observed_at: '2026-12-11'
unknowns:
- Hosted decryption UX and rotation automation are external (CI jobs, pre-commit hooks, Flux/Argo decryption); SOPS itself only encrypts/decrypts files.
spec:
  interface: cli
  install_methods:
  - binary_release
  - homebrew
  - docker_image
  - go_install
  primary_workflows:
  - encrypt_secret_files
  - decrypt_in_ci
  - key_rotation
  - gitops_secret_sync
  config_files:
  - .sops.yaml
  - .env
  - secrets.yaml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# SOPS

## Overview
SOPS (originally Mozilla's) encrypts structured files in place: values are AES-GCM encrypted while keys, comments, and YAML structure stay readable, so a profile like `database: {password: ENC[AES256_GCM,...]}` can be reviewed and stored in Git. A data key is wrapped for every configured recipient — age keys, PGP, AWS/GCP/Azure KMS, or HashiCorp Vault transit — selected by regex creation rules in `.sops.yaml`. Decryption happens locally or in CI with the recipient's credentials, making SOPS the standard file-level secret layer for GitOps.

## When to use
- You practice GitOps and want encrypted secrets committed alongside manifests, decrypted only in CI or by the cluster's decryption controller.
- You need one CLI that encrypts YAML/JSON/ENV files with keys from age or your existing cloud KMS, without running a secrets server.
- You must rotate file-encryption keys and recipients in reviewable Git changes rather than web-console operations.

## When to avoid
- You need dynamic, short-lived credentials (database/service tokens per workload); Vault/OpenBao mint those, SOPS only protects static files.
- You want a human-facing secrets UI, audit log, and lease management; a runtime secrets engine fits better than a file encryptor.

## Installation and setup
Install the pinned release binary (or `brew install sops`):

```bash
curl -LO https://github.com/getsops/sops/releases/download/v3.13.3/sops-v3.13.3.linux.amd64
sudo install -m 0755 sops-v3.13.3.linux.amd64 /usr/local/bin/sops
sops --version
```

## Configuration and usage
Route files to recipients with creation rules (age shown; KMS ARNs work the same way):

```yaml
creation_rules:
  - path_regex: secrets/.*\.yaml$
    age: age1ql3z7hjy54pw3hyww5bx3a0d8k3ph8kd5f0f0j5a8x0v8k5k5k5k5k5k5
  - path_regex: prod/.*\.yaml$
    awskms: arn:aws:kms:eu-west-1:123456789012:key/abcde123-0000-0000-0000-000000000000
```

Create and decrypt a secret file:

```bash
sops secrets/prod.yaml          # edit + encrypt in place
sops -d secrets/prod.yaml > /tmp/prod.plain.yaml
sops exec-file 'secrets/prod.yaml' 'terraform apply'
```

## Limitations and trade-offs
- File-level only: no dynamic secrets, leases, audit trail, or UI — pair with Vault/OpenBao or a KMS when runtime credentials are required.
- Whole-file decryption exposes every value to the decrypting process; there is no per-field access control.
- Recipient hygiene is forever: removing a recipient requires re-encrypting (`sops updatekeys`) or old files remain decryptable by them.

## Security and trust
- Never commit unencrypted originals or editor backups (`*.bak`, swap files) of secret files; add plaintext patterns to `.gitignore` and pre-commit checks.
- Scope KMS `Decrypt`/`GenerateDataKey` grants to the exact key ARNs in `.sops.yaml`, and rotate both data keys (`--rotate`) and recipients on team changes.

## Version notes
`v3.13.3` (2026-07-23) is the latest verified release as of 2026-12-11.
Pin SOPS in CI images and run `sops updatekeys` in the same change whenever `.sops.yaml` recipients change.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SOPS v3.13.3 is published by the getsops project on GitHub under MPL-2.0. | github.com | 2026-12-11 |
| `ev-002` | Official SOPS README documents supported file formats, key backends (age, AWS/GCP/Azure KMS, PGP, Vault), and example encryption. | github.com | 2026-12-11 |
| `ev-003` | Official SOPS creation-rules documentation via the README explains .sops.yaml path rules and recipient selection. | github.com | 2026-12-11 |
| `ev-004` | Official SOPS releases provide pinned binary tarballs for Linux, macOS, and Windows. | github.com | 2026-12-11 |

**Unknowns:** Hosted decryption UX and rotation automation are external (CI jobs, pre-commit hooks, Flux/Argo decryption); SOPS itself only encrypts/decrypts files.
