---
schema_version: "2.0.0"
id: "tech:perl"
record_revision: 2
kind: "language"
name: "Perl"
aliases: []
summary: "Practical extraction and reporting language with powerful regular expressions, text processing builtins, and CPAN libraries for glue scripts and system automation."
primary_category: "foundations"
subcategory: "languages"
tags: ["open-source", "runtime", "cross-platform", "cli-first"]
maintainer: {"name": "Perl Community", "type": "community", "url": "https://www.perl.org"}
external_ids: {"github_repo": "Perl/perl5"}
links:
  official_site: "https://www.perl.org"
  documentation: "https://perldoc.perl.org/"
  repository: "https://github.com/Perl/perl5"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Artistic-1.0-Perl OR GPL-1.0-or-later", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Dual-licensed under the Artistic License 1.0 and GPL v1-or-later.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Perl"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with most Unix systems; CPAN is its long-running module ecosystem."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "5.44.0", "lts": null, "tracked_majors": [{"major": "5", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You glue systems together with text transformation, log parsing, regex-heavy ETL, or sysadmin automation and want unmatched built-in pattern matching."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a large greenfield web application today where hiring, typing, and framework ecosystems favour Python, Ruby, or Go."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Superb text/regex glue power versus Sigils-and-context learning curve and dated web-framework mindshare outside its niches."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:python", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Python is the modern default for glue scripting and automation where Perl was historically dominant.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:ruby", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Ruby offers a cleaner object-oriented scripting experience for many tasks Perl scripts traditionally handled.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:php"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Perl and PHP are both interpreted scripting languages; Perl emphasizes text processing while PHP targets web application development."
    status: "conditional"
    evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Perl scripts run with caller privileges and CPAN modules execute arbitrary code; vet modules and avoid taint-unsafe input handling."}
evidence:
  - {"id": "ev-001", "claim": "The Perl/perl5 repository Copying file states Perl is dual-licensed under the Artistic License 1.0 and GPL v1-or-later.", "source_url": "https://github.com/Perl/perl5/blob/master/Copying", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official perldoc describes Perl as a highly capable, feature-rich programming language with powerful text-processing and regular-expression features.", "source_url": "https://perldoc.perl.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.44.0 confirmed via Official perl.org get page: 'latest stable version, currently 5.44.0'; Download Latest Stable Source (5.44.0). (accessed 2026-12-12).", "source_url": "https://www.perl.org/get.html", "source_tier": "tier1_official_primary", "version_scope": "5.44.0", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Perl minor release was not recorded; check perl.org/get.html before pinning a release series."
spec:
  paradigms: ["imperative", "procedural", "object-oriented"]
  typing_discipline: "dynamic"
  memory_model: "reference-counted garbage collection with copy-on-write scalars"
  execution_modes: ["interpreted", "bytecode"]
  standard_body: "Perl community"
  package_ecosystems: ["CPAN"]
  interop_targets: ["C XS modules", "Python/Ruby glue via FFI"]
  edition_or_spec: "Perl 5"
---

# Perl

## Overview
Perl is a scripting language optimised for text processing: regular expressions are built into the syntax, string/list/hash manipulation is terse, and thousands of CPAN modules cover sysadmin and parsing tasks. It remains common in bioinformatics pipelines, legacy web backends, and Unix glue, though new projects more often choose Python or Ruby for readability and hiring.

## When to use
- You glue systems together with text transformation, log parsing, regex-heavy ETL, or sysadmin automation and want unmatched built-in pattern matching.
- Log munging, bioinformatics pipelines, legacy CGI/mod_perl maintenance, and one-off text ETL.

## When to avoid
- You start a large greenfield web application today where hiring, typing, and framework ecosystems favour Python, Ruby, or Go.
- Codebases where readability for mixed-skill teams matters more than terse regex power.

## Installation and setup
Install Perl from your distribution (it ships on most Unix systems):
```bash
sudo apt install -y perl
perl -v
```

## Configuration and usage
Regex substitution on a string:
```perl
my $text = "Hello, World";
$text =~ s/World/Perl/;
print "$text\n";
```

## Limitations and trade-offs
- Context-dependent scalar/list behaviour and sigils confuse newcomers and make refactoring risky without tests.
- Framework and hiring mindshare now sits with Python/Ruby/Go for new general-purpose projects.
- Superb text/regex glue power versus Sigils-and-context learning curve and dated web-framework mindshare outside its niches.

## Security and trust
- Enable taint mode (`perl -T`) for CGI-style input handling and never pass untrusted input to shell commands.
- CPAN installs execute arbitrary code; pin module versions and review distributions before production.

## Version notes
- Perl ships stable 5.x minor releases roughly yearly; the exact latest stable minor was not recorded (see unknowns).
- Target a stated `use v5.xx` feature version so deprecated features fail loudly on newer interpreters.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Perl/perl5 repository Copying file states Perl is dual-licensed under the Artistic License 1.0 and GPL v1-or-later. | github.com/Perl/perl5/blob/master/Copying | 2026-12-11 |
| `ev-002` | Official perldoc describes Perl as a highly capable, feature-rich programming language with powerful text-processing and regular-expression features. | perldoc.perl.org/ | 2026-12-11 |

**Unknowns:** The exact latest stable Perl minor release was not recorded; check perl.org/get.html before pinning a release series.
