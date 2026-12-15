---
schema_version: "2.0.0"
id: "tech:pandocfilters"
record_revision: 3
kind: "library"
name: "pandocfilters"
aliases: []
summary: "Utilities for writing pandoc filters in python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pandocfilters", github_repo: "jgm/pandocfilters"}
links:
  official_site: null
  documentation: "https://github.com/jgm/pandocfilters/blob/HEAD/README.rst"
  repository: "https://github.com/jgm/pandocfilters"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2013-09-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Utilities for writing pandoc filters in python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:markdown"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pandoc filters commonly transform Markdown documents through the Pandoc JSON AST described in the pandocfilters README."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:markdown-it-py"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pandocfilters transforms documents through Pandoc JSON AST filters while markdown-it-py parses Markdown directly in Python; both process Markdown documents in Python pipelines."
    status: "conditional"
    evidence_ids: ["ev-005", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jgm/pandocfilters LICENSE file states BSD license terms under John MacFarlane copyright.", source_url: "https://raw.githubusercontent.com/jgm/pandocfilters/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pandocfilters README.rst describes pandocfilters as a Python module for writing pandoc filters.", source_url: "https://raw.githubusercontent.com/jgm/pandocfilters/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pandocfilters setup.py declares name pandocfilters and license BSD-3-Clause.", source_url: "https://raw.githubusercontent.com/jgm/pandocfilters/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pandocfilters setup.py lists author John MacFarlane for the pandocfilters package."
    source_url: "https://raw.githubusercontent.com/jgm/pandocfilters/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pandocfilters README.rst explains pandoc filters read the Pandoc JSON AST from stdin and write the transformed AST to stdout for use with pandoc."
    source_url: "https://raw.githubusercontent.com/jgm/pandocfilters/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official markdown-it-py GitHub repository describes a Python port of the markdown-it markdown parser."
    source_url: "https://github.com/executablebooks/markdown-it-py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pandocfilters"
  install_command: "pip install pandocfilters"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: John MacFarlane
  type: unknown
---

# pandocfilters

## Overview
Utilities for writing pandoc filters in python.

## When to use
- You are working on a pypi project and need: Utilities for writing pandoc filters in python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pandocfilters
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pandocfilters version 1.5.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/pandocfilters/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,258,156 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pandocfilters | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
