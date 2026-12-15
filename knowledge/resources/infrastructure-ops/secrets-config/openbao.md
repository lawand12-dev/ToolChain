---
schema_version: 2.0.0
id: tech:openbao
record_revision: 3
kind: developer_tool
name: OpenBao
aliases:
- openbao-vault-fork
- bao
summary: Linux Foundation community fork of HashiCorp Vault (MPL-2.0) for secrets management, dynamic credentials, PKI, and encryption as a service, with Vault-compatible CLI/API.
primary_category: infrastructure-ops
subcategory: secrets-config
tags:
- open-source
- secrets
- security
- self-hosted
maintainer:
  name: OpenBao Community (Linux Foundation)
  type: foundation
  url: https://openbao.org
external_ids:
  purl: pkg:docker/openbao/openbao
  github_repo: openbao/openbao
  context7_id: /openbao/openbao
links:
  official_site: https://openbao.org
  documentation: https://openbao.org/docs/
  repository: https://github.com/openbao/openbao
  changelog: https://github.com/openbao/openbao/releases
  security_advisories: https://github.com/openbao/openbao/security/advisories
license:
  spdx: MPL-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MPL-2.0 open-source server (community fork of Vault); enterprise support/hosting offerings are separate.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: OpenBao v2.7.3 verified on 2026-12-11 from GitHub releases/latest; MPL-2.0 confirmed via GitHub license endpoint; Docker tag openbao/openbao:2.7.3 verified. Recorded because both Vault (BUSL) and Infisical already exist in this...
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.7.3
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need Vault-compatible secrets/PKI/transit functionality under a permissive MPL-2.0 license with community governance, self-hosted.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You require HashiCorp Enterprise features (namespaces, HSM replication, HCP Vault) or vendor support contracts.
    evidence_ids:
    - ev-002
  - statement: Your need is developer .env injection DX rather than a full secrets engine (compare Infisical).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Vault API/CLI compatibility without BUSL terms, traded against a younger community release train and smaller support ecosystem.
    evidence_ids:
    - ev-001
    - ev-002
relationships:
- target_id: tech:hashicorp-vault
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: null
  conditions: Direct MPL-2.0 community fork of the Vault codebase; CLI/API compatible for most workflows.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:infisical
  relation: alternative_to
  source_version_range: '>=2.0'
  target_version_range: null
  conditions: Secrets platform alternative emphasizing developer/CI injection DX over Vault-style engines.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:kubernetes
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: '>=1.30'
  conditions: Deployed in Kubernetes with the CSI driver / agent injector for pod secret delivery.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:terraform
  relation: works_with
  source_version_range: '>=2.0'
  target_version_range: '>=1.0'
  conditions: Vault-compatible provider workflows (Terraform vault provider) target OpenBao endpoints.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: 8.6
  permissions_required:
  - network_listener
  - filesystem_read_write
  - kms_access
  trust_notes: 'Unseal keys and root tokens are total-compromise credentials: split Shamir shares across custodians, store offline, enable audit devices before production data, and test seal/migration restore procedures.'
evidence:
- id: ev-001
  claim: OpenBao v2.7.3 is the latest GitHub release of openbao/openbao (2026-11-19) and the repository is MPL-2.0 licensed.
  source_url: https://github.com/openbao/openbao/releases
  source_tier: tier1_official_primary
  version_scope: 2.7.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: OpenBao (Linux Foundation) describes itself as a community-driven fork of HashiCorp Vault managing secrets, certificates, and keys with Vault-compatible workflows.
  source_url: https://openbao.org
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official openbao/openbao LICENSE file presents the MPL-2.0 terms governing the project codebase."
  source_url: "https://github.com/openbao/openbao/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Long-term upstreaming/migration compatibility with future HashiCorp Vault releases should be tracked per OpenBao major.
spec:
  interface: cli
  install_methods:
  - docker
  - apt_repository
  - brew
  - binary_tarball
  primary_workflows:
  - kv-secrets
  - dynamic-secrets
  - pki-certificates
  - transit-encryption
  - database-credentials
  config_files:
  - config.hcl
---

# OpenBao

## Overview
OpenBao is the Linux Foundation's community fork of HashiCorp Vault, created after Vault moved to the BUSL-1.1 source-available license. It keeps the Vault-compatible CLI and HTTP API — KV secrets, dynamic database credentials, PKI certificate issuance, transit encryption, and identity/policies — under the permissive MPL-2.0, with integrated Raft storage and seal/unseal lifecycle. Both Vault and Infisical already have records in this subcategory; OpenBao fills the open-source, Vault-compatible slot.

## When to use
- Teams needing Vault semantics (engines, policies, audit) without BUSL-1.1 commercial restrictions.
- PKI issuance, dynamic DB credentials, and transit encryption in self-hosted/Kubernetes deployments.
- Migrations from Vault community (pre-BUSL) deployments that want a governed upstream.

## When to avoid
- Hard requirements on HashiCorp Enterprise features (namespaces, HSM disaster-recovery replication) or HCP Vault.
- Pure developer `.env` injection workflows where Infisical's DX is the priority.

## Installation and setup
```bash
docker run -d --name openbao \
  -p 8200:8200 --cap-add=IPC_LOCK \
  -v openbao_data:/openbao/data \
  openbao/openbao:2.7.3 server -dev -dev-root-token-id=root \
  -dev-listen-address=0.0.0.0:8200
export VAULT_ADDR=http://127.0.0.1:8200 VAULT_TOKEN=root
bao status
```

Dev mode is for evaluation only — production uses a raft-backed `config.hcl` (below).

## Configuration and usage
Production server config (`config.hcl`) with integrated storage:

```hcl
storage "raft" {
  path    = "/openbao/data"
  node_id = "node-1"
}
listener "tcp" {
  address = "0.0.0.0:8200"
  tls_disable = true   # terminate TLS at your ingress/mesh in production
}
api_addr     = "https://bao.example.com:8200"
cluster_addr = "https://bao.example.com:8201"
disable_mlock = true
ui = true
```

```bash
bao secrets enable -path=secret/ kv-v2
bao kv put secret/catalog/api api_key=example-key
bao kv get -format=json secret/catalog/api
```

## Limitations and trade-offs
- Younger release train than Vault: validate provider/CSI-driver compatibility per major (Vault providers generally work against OpenBao endpoints).
- No HashiCorp support contract; rely on community + your own operations competence.
- Seal/unseal and Raft quorum remain operational responsibilities (back up raft snapshots + unseal shares).

## Security and trust
- Protect unseal keys (Shamir shares) and any root token like production root credentials: split custody, offline storage, guarded break-glass process.
- Enable audit devices from day one, use short-lived tokens/AppRole/Kubernetes auth for workloads, and mTLS in front of the API.
- Test restore (raft snapshot) and reseal drills before storing real secrets.

## Version notes
- `2.7.3` is the latest verified stable release (2026-11-19, observed 2026-12-11; Docker tag `openbao/openbao:2.7.3` verified).
- OpenBao tracks Vault-compatible APIs; check release notes for provider-facing changes per major.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v2.7.3` and `MPL-2.0` license | GitHub openbao/openbao releases + license | 2026-12-11 |
| `ev-002` | Linux Foundation community fork of Vault; secrets/PKI/keys | openbao.org | 2026-12-11 |

**Unknowns:** Forward compatibility with future HashiCorp Vault API changes should be tracked per OpenBao major.
