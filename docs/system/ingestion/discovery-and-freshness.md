# Ingestion And Freshness

## 7. Discovery, ingestion, review, and freshness

### Coverage is ongoing

There is no complete directory of every engineering tool, framework, skill, plugin, and repository. Do not promise exhaustive coverage or delay the product until an unbounded list is collected. Publish the discovery sources and their last sync dates, show catalog counts by record kind and ecosystem, and distinguish `discovered`, `reviewed`, `stale`, and `disputed` records. Add sources and records continuously through the same reviewable pipeline.

Each canonical catalog entry is a Markdown profile with YAML frontmatter. JSON Schema validates the parsed frontmatter; the Markdown body follows standard headings for purpose, fit, limitations, setup, and alternatives. The build generates normalized JSON and SQLite from these files, so the site, MCP, CLI, and downloads share the same structured facts and explanatory prose.

### Discovery adapters

Use sources according to the type of fact they can establish:

| Resource/fact              | First discovery sources                                                                            | What the source establishes / limit                                                                                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub source repositories | GitHub REST search/repository/release APIs; curated Awesome lists                                  | Repository IDs, archive/fork flags, releases and stated metadata. Stars/forks/push date are activity/popularity signals, not suitability or safety. Respect API quotas and cache. |
| npm libraries and packages | npm registry package metadata; GitHub link from package metadata                                   | Package versions, dist tags, tarball/integrity metadata. Publisher-provided `repository`/author fields require separate verification.                                             |
| Python packages            | PyPI JSON API and Index API                                                                        | Project/release metadata and file digests. PyPI asks clients to cache and avoid heavy request bursts.                                                                             |
| Container tools            | OCI manifest/digest and Docker Hub API                                                             | Immutable artifact digest is stronger identity than mutable tag; pull quotas are distinct from metadata API throttles.                                                            |
| MCP servers                | Official MCP Registry; source/package repository; directory sources such as Glama/Smithery         | Registry metadata is discovery, not code execution test or safety certification. Namespace verification is distinct from code review.                                             |
| Agent Skills               | Agent Skills format; source Git repository; skills.sh as discovery/install index                   | Validate `SKILL.md` structure and inspect immutable source revision. Directory rank/install telemetry is not skill quality.                                                       |
| Extensions                 | Open VSX and editor-maintainer indexes                                                             | Extension metadata and declared publisher; no universal security/trust guarantee.                                                                                                 |
| Vulnerabilities            | OSV and vendor advisories                                                                          | Known published advisories matching exact ecosystem/name/version; no match does not mean secure.                                                                                  |
| Official docs and changes  | Maintainer docs, changelogs, release feeds; Context.dev maps/scrapes/monitors as discovery support | Web change indicates a candidate change. The extracted claim still needs source/meaning review.                                                                                   |

For frameworks, languages, infrastructure products, and tools without a canonical registry, discover from official documentation, maintainer organizations, established community lists, and reputable engineering references, then add only when identity and useful task fit can be evidenced. No one source covers the entire ecosystem. Avoid broad GitHub keyword scraping as the default ingestion strategy; seed by known registries and reviewed source lists.

### Pipeline

```mermaid
flowchart LR
  Discover[Scheduled source query] --> Candidate[Candidate + source identity]
  Candidate --> Resolve[Resolve canonical ID / aliases / duplicates]
  Resolve --> Fetch[Fetch official docs and registry facts]
  Fetch --> Extract[Extract observations with URL, timestamp, hash/version]
  Extract --> Mechanical[Schema / URL / version / duplicate / advisory checks]
  Mechanical --> Diff[Proposed JSON diff]
  Diff --> Auto[Auto-accept narrow mechanical fields]
  Diff --> Human[Human review of interpretation, compatibility, fit, risk]
  Auto --> Publish[Versioned dataset release]
  Human --> Publish
  Human --> Reject[Reject / dispute with reason]
```

Automate candidate discovery, metadata fetch, URL validation, identity matching suggestions, release/archive/advisory diffs, schema checking, and stale flags. Require human review for recommendations, suitability, “when not to use,” security interpretation, alternative claims, compatibility edges, migration guidance, license interpretation, and conflicts between sources. No auto-generated record is published as editorially verified.

### Identity and duplicate rules

- Use an internal immutable record ID plus provider-native identifiers.
- Represent a project, repository, package, and service as linked identities when they are distinct; do not collapse them solely because names match.
- Treat forks as separate repositories linked with `fork_of`; compare their activity and changes independently.
- Detect renames through canonical redirect, package deprecation/move metadata, repository transfer history, and maintainer announcement; preserve old identifiers as aliases/redirects.
- Keep repo/project names case-normalized for matching but preserve canonical display spelling.
- Store immutable artifact versions/digests where available. Do not use latest tag as a historical identifier.
- If two records cannot be safely merged, mark `possible_duplicate_of` for review.

### Maintenance rules

Use scheduled jobs and source-specific rates rather than a universal crawl cadence. Suggested starting policy: known vulnerability lookups daily/weekly depending on catalog size; releases and registry metadata weekly; docs/source link health monthly; human suitability review every 6 months or when a release/deprecation/advisory/change event touches cited evidence. These are operating defaults to tune after observing change rates, not standards-mandated intervals. On failure or removal, retain history and mark the affected claim `stale`, `removed`, `deprecated`, or `unknown`; never silently delete a record or imply it is current.

Source observations should include fetched time, source URL, optional source revision/hash, retrieval status, and the claim(s) they support. User responses expose dataset version, claim verification state, and age. Security-advisory results include source and checked time, and explicitly say “no matching advisory found in checked source” rather than “safe.”
