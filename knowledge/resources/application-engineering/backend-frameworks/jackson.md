---
schema_version: "2.0.0"
id: "tech:jackson"
record_revision: 1
kind: "library"
name: "Jackson (Java JSON)"
aliases: ["jackson", "jackson-databind"]
summary: "Java JSON library providing streaming parsing, tree model, and data binding from JSON to POJOs and back through ObjectMapper and reusable modules."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "cross-platform"]
maintainer: {name: "FasterXML (Jackson project)", type: "community", url: "https://github.com/FasterXML/jackson-databind"}
external_ids: {context7_id: "/FasterXML/jackson-databind", github_repo: "FasterXML/jackson-databind", purl: "pkg:maven/com.fasterxml.jackson.core/jackson-databind"}
links: {official_site: null, documentation: null, repository: "https://github.com/FasterXML/jackson-databind", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 2.19.0
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2012-09-06"
fit:
  use_when:
    - {statement: "You need to serialise Java objects to JSON and bind JSON payloads back to POJOs, records, or tree nodes in JVM services.", evidence_ids: ["ev-002"]}
    - {statement: "You work in a Spring Boot or other JVM stack where Jackson is the default JSON processor and modules configure its behaviour.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a minimal JSON parser with no data-binding framework (a lightweight alternative suffices for trivial payloads).", evidence_ids: ["ev-002"]}
    - {statement: "Your runtime is not the JVM, where language-native JSON libraries are the equivalent choice.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Jackson is the JVM JSON standard with streaming, tree, and databind layers, traded against configuration complexity (mix-ins, modules, polymorphism) and version coupling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Jackson is a Java library consumed as Maven Central dependencies (jackson-core, jackson-databind, jackson-annotations) in JVM applications.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "works_with", status: "conditional", conditions: "Spring Boot uses Jackson as its default JSON converter; Jackson modules and ObjectMapper customisation plug into Spring MVC and WebFlux.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:maven", relation: "works_with", status: "conditional", conditions: "Jackson artifacts are added to Maven (or Gradle) builds from Maven Central and version-managed together.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Jackson runs in-process and parses untrusted JSON; keep databind patched (gadget and deserialisation CVEs recur), never enable default typing on untrusted input, and bound payload sizes."
evidence:
  - {id: "ev-001", claim: "Jackson databind is distributed under the Apache License 2.0 in the FasterXML/jackson-databind repository LICENSE file on GitHub.", source_url: "https://github.com/FasterXML/jackson-databind/blob/2.x/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official jackson-databind README describes data binding of JSON to Java objects via ObjectMapper on top of the Jackson core parser and generator.", source_url: "https://github.com/FasterXML/jackson-databind#readme", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:jackson: versions.tracked_majors, versions.latest_stable (source: https://search.maven.org/solrsearch/select?q=g:com.fasterxml.jackson.core+AND+a:jackson-databind&core=gav&rows=200&wt=json).'
    source_url: https://search.maven.org/solrsearch/select?q=g:com.fasterxml.jackson.core+AND+a:jackson-databind&core=gav&rows=200&wt=json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Jackson releases on Maven Central."
  - "Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels."
spec:
  package_ecosystem: "Maven Central"
  package_name: "com.fasterxml.jackson.core:jackson-databind"
  install_command: "Add the com.fasterxml.jackson.core:jackson-databind dependency via Maven or Gradle from Maven Central (see body)"
  module_formats: ["jar"]
---

# Jackson (Java JSON)

## Overview
Jackson is the standard JSON processor for the JVM. Its stack layers a streaming parser/generator (jackson-core), a tree model, and data binding (jackson-databind with jackson-annotations) that converts JSON to and from Java objects through `ObjectMapper`, extended by modules for dates, JDK types, records, XML, YAML, and more.

## When to use
- JVM services serialising objects to JSON and binding request/response payloads to Java types.
- Spring Boot applications where Jackson is the default JSON converter.

## When to avoid
- Trivial payloads where a minimal parser suffices and databind configuration is overhead.
- Non-JVM runtimes, where language-native JSON libraries are the equivalent.

## Installation and setup
Add the dependency via Maven `pom.xml` (or the Gradle equivalent) from Maven Central:

```xml
<dependency>
  <groupId>com.fasterxml.jackson.core</groupId>
  <artifactId>jackson-databind</artifactId>
  <version>[pin a current 2.x version]</version>
</dependency>
```
(Gradle equivalent: `implementation("com.fasterxml.jackson.core:jackson-databind:[pin a current 2.x version]")`. Pin `jackson-core`, `jackson-databind`, and `jackson-annotations` to the same version.)
## Configuration and usage
```java
import com.fasterxml.jackson.databind.ObjectMapper;

public class Example {
    public record User(String name, int age) {}
    public static void main(String[] args) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        String json = mapper.writeValueAsString(new User("Ada", 36));
        User user = mapper.readValue(json, User.class);
        System.out.println(user.name() + " " + user.age());
    }
}
```

## Limitations and trade-offs
- Jackson is the JVM JSON standard, traded against configuration complexity around modules, mix-ins, and polymorphic typing.
- Core, databind, and annotations versions must move together; mismatches fail at runtime.
- Deserialisation of untrusted input needs strict settings; defaults favour convenience over safety.

## Security and trust
- Jackson runs in-process and parses untrusted JSON; keep databind patched, as deserialisation CVEs recur.
- Never enable default typing or polymorphic deserialisation on untrusted input, and bound payload sizes.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Jackson 2.x is the current major line; check release notes for module and deserialisation behaviour changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Jackson databind is distributed under the Apache License 2.0 in the FasterXML/jackson-databind repository LICENSE file on GitHub. | https://github.com/FasterXML/jackson-databind/blob/2.x/LICENSE | 2026-12-11 |
| `ev-002` | Official jackson-databind README describes data binding of JSON to Java objects via ObjectMapper on top of the Jackson core parser and generator. | https://github.com/FasterXML/jackson-databind#readme | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Jackson releases on Maven Central. Official site is the GitHub repository itself, so official_site and documentation are null to avoid duplicate link labels.
