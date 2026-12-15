---
schema_version: "2.0.0"
id: "tech:raku"
record_revision: 2
kind: "language"
name: "Raku"
aliases: []
summary: "Multi-paradigm language formerly Perl 6 with built-in Unicode handling, grammars, lazy sequences, and gradual concurrency for text and data processing."
primary_category: "foundations"
subcategory: "languages"
tags: ["cross-platform", "runtime", "extensible"]
maintainer: {name: "Raku community", type: "community", url: "https://raku.org/"}
links:
  official_site: "https://raku.org/"
  documentation: "https://docs.raku.org/"
  repository: "https://github.com/rakudo/rakudo"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Artistic-2.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Raku describes itself as an open source language on its official homepage, with free installs for major platforms.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Open source language with free platform installs per raku.org."}]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Raku"]
software_status:
  state: "active"
  replaced_by: null
  note: "Raku (formerly Perl 6) is a distinct language from Perl 5, implemented mainly by Rakudo, with grammars and junction-based concurrency built in."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "unversioned", latest_stable: null, lts: null, tracked_majors: [{major: "0", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You process rich Unicode text or build parsers where Raku grammars, lazy lists, and built-in concurrency features pay off."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need Perl 5 code compatibility, a mainstream hiring pool, or a large web framework ecosystem; Perl or Python fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Expressive text/grammar/concurrency built-ins versus a small ecosystem separate from Perl 5."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:perl", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Raku is the successor in name to Perl 6 but is a separate language from Perl 5, so Perl code does not run unchanged.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the mainstream alternative for text and data processing with a far larger library ecosystem.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ruby is a mainstream dynamic language for web and scripting; Raku instead targets text processing with grammars and flexible data structures.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: null, openssf_scorecard: null, permissions_required: ["filesystem_read_write"], trust_notes: "Raku programs run with local user privileges and can load modules from the ecosystem; review module code before use."}
evidence:
  - {id: "ev-001", claim: "Raku.org presents Raku as a programming language (formerly Perl 6) with its own community and implementations such as Rakudo.", source_url: "https://raku.org/", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Raku documentation describes language concepts including grammars, routines, and built-in data structures for text processing.", source_url: "https://docs.raku.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://raku.org/). The official Raku homepage headline describes Raku as an expressive, multi-paradigm, Open Source language with installs for Linux, macOS, W…","source_url":"https://raku.org/","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
  - id: "ev-004"
    claim: "Official Rakudo LICENSE file states Rakudo is distributed under the Artistic License 2.0."
    source_url: "https://raw.githubusercontent.com/rakudo/rakudo/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded for this language record: the Raku specification and Rakudo implementation carry Artistic-2.0-style terms that were not evidenced here."
  - "The exact latest stable Rakudo release was not recorded; check raku.org downloads before pinning."
spec:
  paradigms: ["multi-paradigm", "functional", "object-oriented"]
  typing_discipline: "gradual (dynamic by default with optional static types)"
  memory_model: "Garbage-collected objects; lazy iterables evaluated on demand"
  execution_modes: ["interpreted", "compiled"]
  standard_body: null
  package_ecosystems: ["Zef"]
  interop_targets: ["C via NativeCall", "Rakudo VM backends"]
  edition_or_spec: null
---

# Raku

## Overview
Multi-paradigm language formerly Perl 6 with built-in Unicode handling, grammars, lazy sequences, and gradual concurrency for text and data processing. Raku (formerly Perl 6) is a distinct language from Perl 5, implemented mainly by Rakudo, with grammars and junction-based concurrency built in.

## When to use
- You process rich Unicode text or build parsers where Raku grammars, lazy lists, and built-in concurrency features pay off.

## When to avoid
- You need Perl 5 code compatibility, a mainstream hiring pool, or a large web framework ecosystem; Perl or Python fit better there.

## Installation and setup
Install Rakudo via your package manager or rakubrew, then verify raku:
```bash
sudo apt install -y raku
raku --version
```

## Configuration and usage
Use a lazy sequence, a junction, and a grammar sketch:
```raku
my @squares := (^10).map(* *);
say @squares[3];
say(^3).any;  # junction demo: any/all/none/one
grammar G { token TOP { <alpha>+ } }
say G.parse('hello');
```

## Limitations and trade-offs
- Raku is not Perl 5: legacy Perl code needs a rewrite, not just a rename.
- The module ecosystem (Zef) and tooling are much smaller than Python/Perl mainstream targets.
- Expressive text/grammar/concurrency built-ins versus a small ecosystem separate from Perl 5.

## Security and trust
- Raku programs run with local user privileges and can load modules from the ecosystem; review module code before use.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- Raku has no single versioned standard; pin the Rakudo compiler release, since language tweaks land per compiler release.
- Exact latest stable release was not recorded in this record (see unknowns); verify before pinning in production.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Raku.org presents Raku as a programming language (formerly Perl 6) with its own community and implementations such as Rakudo. | raku.org | 2026-12-11 |
| `ev-002` | Official Raku documentation describes language concepts including grammars, routines, and built-in data structures for text processing. | docs.raku.org | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded for this language record: the Raku specification and Rakudo implementation carry Artistic-2.0-style terms that were not evidenced here. The exact latest stable Rakudo release was not recorded; check raku.org downloads before pinning.
