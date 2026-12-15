---
schema_version: "2.0.0"
id: "tech:solidity"
record_revision: 2
kind: "language"
name: "Solidity"
aliases: []
summary: "Statically typed contract-oriented language for writing smart contracts that compile to Ethereum Virtual Machine bytecode for blockchains."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "typed", "compiler", "gpl"]
maintainer: {"name": "Solidity Team (Ethereum Foundation ecosystem)", "type": "community", "url": "https://soliditylang.org"}
external_ids: {"github_repo": "ethereum/solidity"}
links:
  official_site: "https://soliditylang.org"
  documentation: "https://docs.soliditylang.org/en/latest/"
  repository: "https://github.com/ethereum/solidity"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-3.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "GPLv3-licensed open-source compiler and language.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Solidity"]
software_status:
  state: "active"
  replaced_by: null
  note: "Contracts declare storage/memory/calldata data locations; the compiler targets EVM bytecode."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.9.0", "lts": null, "tracked_majors": [{major: "0", status: "current", released_at: "2015-08-21"}]}
fit:
  use_when:
    - statement: "You write upgradeable or auditable smart contracts for Ethereum and EVM chains and need the canonical language with the deepest tooling support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You build off-chain applications or target non-EVM chains whose toolchains use other contract languages (Rust, Move, Cadence)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Canonical EVM ecosystem and tooling versus gas-cost pitfalls, upgrade hazards, and the need for formal audit discipline."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:remix
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Compile with solc via the official Docker image ghcr.io/argotorg/solc."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Use solc-js through Node.js/npm when embedding the compiler in JavaScript projects."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Smart-contract bugs are immutable money bugs: audit contracts, pin compiler versions, and verify deployed bytecode against sources."}
evidence:
  - {"id": "ev-001", "claim": "The ethereum/solidity repository LICENSE states the Solidity compiler is distributed under the GNU GPL version 3.", "source_url": "https://github.com/ethereum/solidity/blob/develop/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Solidity documentation describes Solidity as a statically typed, contract-oriented language for implementing smart contracts on the EVM.", "source_url": "https://docs.soliditylang.org/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.9.0 confirmed via GitHub releases/latest redirects to tag v0.9.0 (official repo renamed ethereum/solidity -> argotorg/solidity). (accessed 2026-12-12).", "source_url": "https://github.com/argotorg/solidity/releases/tag/v0.9.0", "source_tier": "tier1_official_primary", "version_scope": "0.9.0", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official argotorg/solidity releases page (repository renamed from ethereum/solidity) publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/argotorg/solidity/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Solidity README (argotorg/solidity, renamed from ethereum/solidity) states that to get started with Solidity you can use Remix, a browser-based IDE."
    source_url: "https://raw.githubusercontent.com/argotorg/solidity/develop/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Solidity installation documentation gives Docker instructions using the ghcr.io/argotorg/solc:stable image and notes specific compiler versions are supported as Docker image tags."
    source_url: "https://docs.soliditylang.org/en/latest/installing-solidity.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Solidity installation documentation describes solc-js for use in JavaScript projects directly (such as Remix), installed via npm install --global solc."
    source_url: "https://docs.soliditylang.org/en/latest/installing-solidity.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Solidity compiler release was not recorded; check soliditylang.org/releases before pinning a solc version."
spec:
  paradigms: ["contract-oriented", "imperative", "object-oriented"]
  typing_discipline: "static, strong"
  memory_model: "explicit stack/memory/storage/calldata locations, no garbage collection"
  execution_modes: ["evm_bytecode", "compiled"]
  standard_body: "Solidity team / Ethereum community"
  package_ecosystems: ["npm (OpenZeppelin)", "solc-select binaries"]
  interop_targets: ["Ethereum Virtual Machine", "EVM-compatible chains"]
  edition_or_spec: "Solidity 0.8.x"
---

# Solidity

## Overview
Solidity is the canonical contract-oriented language for Ethereum and EVM-compatible chains. Contracts declare state variables that live in persistent storage, function arguments in calldata/memory, and inheritance of security-critical libraries such as OpenZeppelin. Since 0.8, checked arithmetic has removed many historic overflow bugs, but gas costs, reentrancy, and upgradeability still demand careful design and audit.

## When to use
- You write upgradeable or auditable smart contracts for Ethereum and EVM chains and need the canonical language with the deepest tooling support.
- DeFi protocols, token contracts, NFT marketplaces, and governance contracts on EVM chains.

## When to avoid
- You build off-chain applications or target non-EVM chains whose toolchains use other contract languages (Rust, Move, Cadence).
- Prototypes needing rapid iteration without audit budget, where immutable deployment magnifies mistakes.

## Installation and setup
Install the Solidity compiler (solc) binary via npm's solc package:
```bash
npm install -g solc
solcjs --version
```

## Configuration and usage
A minimal contract (`Hello.sol`) compiled with `solc --bin Hello.sol`:
```solidity
// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

contract Hello {
    string public greeting = "Hello";
}
```

## Limitations and trade-offs
- All code paths cost gas; storage writes and loops are economically constrained in ways off-chain code is not.
- Compiler version choice is security-relevant: optimisation bugs have existed, so pinning and verification matter.
- Canonical EVM ecosystem and tooling versus gas-cost pitfalls, upgrade hazards, and the need for formal audit discipline.

## Security and trust
- Pin the exact `solc` version, enable the optimizer deliberately, and verify deployed bytecode on explorers.
- Contracts execute with custody of assets: use audited libraries (e.g. OpenZeppelin) and multisig governance.

## Version notes
- Solidity releases 0.8.x minors frequently; the exact latest stable compiler was not recorded (see unknowns).
- State `pragma` ranges narrowly and pin the compiler in build configs; do not silently upgrade solc for audits.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The ethereum/solidity repository LICENSE states the Solidity compiler is distributed under the GNU GPL version 3. | github.com/ethereum/solidity/blob/develop/LICENSE | 2026-12-11 |
| `ev-002` | Official Solidity documentation describes Solidity as a statically typed, contract-oriented language for implementing smart contracts on the EVM. | docs.soliditylang.org/en/latest/ | 2026-12-11 |

**Unknowns:** The exact latest stable Solidity compiler release was not recorded; check soliditylang.org/releases before pinning a solc version.
