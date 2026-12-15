---
schema_version: "2.0.0"
id: "resource:cyclonedx-specification"
record_revision: 2
kind: "engineering_resource"
name: "CycloneDX Specification"
aliases: ["cyclonedx", "cyclonedx bom"]
summary: "Open standard (OWASP) for Software Bills of Materials describing components, dependencies, vulnerabilities, and supplier data in JSON/XML documents."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference", "security", "vulnerability-scanning"]
maintainer:
  name: "CycloneDX community / OWASP"
  type: "foundation"
  url: "https://cyclonedx.org"
external_ids:
  github_repo: "CycloneDX/cyclonedx-specification"
links:
  official_site: "https://cyclonedx.org"
  documentation: "https://cyclonedx.org/docs/"
  repository: "https://github.com/CycloneDX/cyclonedx-specification"
  changelog: "https://github.com/CycloneDX/cyclonedx-specification/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open specification from the CycloneDX community."
  status: "verified"
platforms: ["cross-platform"]
languages: ["JSON", "XML"]
software_status:
  state: "active"
  note: "SBOM standard stewarded in the CycloneDX community under OWASP; generators/validators implement versioned schemas."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 1.7.2
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You must publish or consume SBOMs for compliance, vulnerability response, or supply-chain inventories.", evidence_ids: ["ev-002"]}
    - {statement: "You build tools that exchange component/dependency/vulnerability data in a standard interchange format.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need a private dependency list for one build; generating a full SBOM is overhead until exchange is required.", evidence_ids: ["ev-002"]}
    - {statement: "Your regulator/customer mandates SPDX instead; pick one primary SBOM format per exchange.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Rich, tool-supported SBOM interchange (components, dependencies, vulns, services), traded against schema-version variance across producers.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: "tech:syft"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Syft generates CycloneDX SBOMs that can be attached to builds and releases."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "resource:spdx-specification"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CycloneDX and SPDX are both SBOM standards; CycloneDX also models services and vulnerabilities."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:trivy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Trivy can emit CycloneDX SBOM reports for container images and filesystems."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "SBOMs enumerate your components and versions; publish per your disclosure policy and sign SBOMs where provenance matters."
evidence:
  - {id: "ev-001", claim: "The official CycloneDX/cyclonedx-specification repository publishes the CycloneDX specification under the Apache-2.0 licence.", source_url: "https://github.com/CycloneDX/cyclonedx-specification", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CycloneDX documentation describes SBOM structure: metadata, components (incl. purl/hash), dependencies, vulnerabilities, and document formats.", source_url: "https://cyclonedx.org/docs/", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - id: "ev-008"
    claim: "Official CycloneDX/specification release 1.7.2 confirms latest specification version 1.7.2 published 2026-09-17."
    source_url: "https://github.com/CycloneDX/specification/releases/tag/1.7.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.7.2"
    observed_at: "2026-12-15"
  - id: "ev-003"
    claim: "Official Anchore Syft repository documents SBOM generation, including CycloneDX output."
    source_url: "https://github.com/anchore/syft"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official SPDX site describes the SPDX open standard for software bill of materials."
    source_url: "https://spdx.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Aqua Trivy repository documents SBOM scanning and CycloneDX report output."
    source_url: "https://github.com/aquasecurity/trivy"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable spec version number was not pinned for this record on 2026-12-11; check the official docs/releases and record the version your documents declare."
  - "Tool/vocabulary adoption varies by spec version; validate generated SBOMs against the declared specVersion."
spec:
  resource_subtype: "open_standard"
  format: "SBOM documents in JSON or XML (schema-versioned), plus protobuf serialisation in recent versions"
  intended_audience: "Supply-chain/security engineers, SBOM tool authors, compliance teams"
  standard_body: "CycloneDX community (OWASP)"
  spec_version: null
  last_major_update: null
---

# CycloneDX Specification

## Overview

CycloneDX is an OWASP-community standard for Software Bills of Materials. A CycloneDX document declares metadata (tools, supplier, timestamp), components (with purls and hashes), service and dependency graphs, vulnerabilities, and compositions in JSON or XML. It is the interchange format most SBOM generators, SCA scanners, and compliance pipelines emit and consume.

## When to use

- You must publish or consume SBOMs for compliance, vulnerability response, or supply-chain inventories.
- You build tools that exchange component/dependency/vulnerability data in a standard interchange format.

## When to avoid

- You only need a private dependency list for one build; generating a full SBOM is overhead until exchange is required.
- Your regulator/customer mandates SPDX instead; pick one primary SBOM format per exchange.

## Installation and setup

Nothing to install for the specification itself; generate BOMs with your ecosystem's CycloneDX generator and validate the output:

```bash
# example: generate a BOM with the CycloneDX CLI tool for your stack, then validate JSON:
jq -e '.bomFormat == "CycloneDX"' bom.json
```

## Configuration and usage

Minimal CycloneDX 1.5 JSON document skeleton (declare your actual specVersion):

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.5",
  "version": 1,
  "components": [
    { "type": "library", "name": "example-lib",
      "purl": "pkg:npm/example-lib@1.0.0", "bom-ref": "pkg:npm/example-lib@1.0.0" }
  ],
  "dependencies": [ { "ref": "pkg:npm/example-lib@1.0.0" } ]
}
```

Every component needs a stable `bom-ref`; dependencies reference those refs. Validate against the JSON schema for your declared `specVersion`.

## Limitations and trade-offs

- Producers differ in completeness (transitive depth, licence data, hashes); compare generator output, not just format names.
- `specVersion` skew between producers and consumers drops fields silently; pin and validate versions.
- SBOM describes what was built, not whether it is safe; pair with vulnerability matching and signing.

## Security and trust

- Published SBOMs disclose component inventories useful to attackers; follow your disclosure policy and consider signing (e.g. Sigstore/provenance) for integrity.
- Validate untrusted SBOMs against the schema before feeding them to policy engines.

## Version notes

- No numbered latest_stable spec version is pinned in this record; declare `specVersion` in every document and check cyclonedx.org for the current release.
- Specification text is Apache-2.0 licensed.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CycloneDX specification repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official CycloneDX documentation | cyclonedx.org | 2026-12-11 |

**Unknowns:** Latest stable spec version number was not pinned for this record on 2026-12-11; check the official docs/releases and record the version your documents declare. Tool/vocabulary adoption varies by spec version; validate generated SBOMs against the declared specVersion.
