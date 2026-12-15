---
schema_version: "2.0.0"
id: "tech:struts"
record_revision: 2
kind: "framework"
name: "Apache Struts"
aliases: ["Apache Struts 2", "Struts2"]
summary: "Apache MVC web framework for Java enterprise applications providing action-based controllers, interceptors, tags, and OGNL-based configuration."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "routing", "ssr"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://struts.apache.org"}
external_ids: {github_repo: "apache/struts"}
links: {official_site: "https://struts.apache.org", documentation: "https://struts.apache.org/core-developers/", repository: "https://github.com/apache/struts", changelog: null, pricing: null, security_advisories: null}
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
  state: "maintenance"
  replaced_by: null
  note: "Struts is in maintenance mode; new Java web work generally favours Spring Boot, Jakarta EE, or Quarkus, and Struts apps should plan security updates carefully."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.5.1"
  lts: null
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-11-25"}]
fit:
  use_when:
    - {statement: "You maintain an existing Apache Struts Java web application and must keep its action/interceptor model patched.", evidence_ids: ["ev-002"]}
    - {statement: "You need Struts-specific tags, interceptors, or OGNL configuration in a legacy enterprise webapp you already operate.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a new Java web application in maintenance-mode framework rather than Spring Boot, Jakarta EE, or Quarkus.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot staff Struts security monitoring, given its history of critical remote-code issues in older releases.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Struts preserves a mature action-based model for legacy apps, traded against maintenance status and OGNL security surface.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", status: "verified", conditions: "Struts applications are Java web applications deployed to a servlet container.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "alternative_to", status: "conditional", conditions: "Spring Boot is the actively developed modern Java web framework; Struts is a maintenance-mode legacy MVC framework.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:quarkus", relation: "alternative_to", status: "conditional", conditions: "Quarkus targets cloud-native Java with build-time processing; Struts targets traditional servlet-container MVC in maintenance.", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "Apply Struts security releases immediately, restrict OGNL evaluation of user input, run dependency scanning, and monitor Apache Struts security advisories."
evidence:
  - {id: "ev-001", claim: "Apache Struts is distributed under the Apache-2.0 License in the apache/struts repository on GitHub.", source_url: "https://github.com/apache/struts", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache Struts documentation covers actions, interceptors, results, OGNL, configuration, and migration/security guidance.", source_url: "https://struts.apache.org/core-developers/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 7.5.1 confirmed via Official Apache Struts download page top Full Release: 'Struts 7.5.1 ... best available version' (GitHub STRUTS_7_5_1 agrees). (accessed 2026-12-12).", "source_url": "https://struts.apache.org/download.cgi", "source_tier": "tier1_official_primary", "version_scope": "7.5.1", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Struts 2 patch version was not verified in this revision; check the official Apache Struts releases and advisories."
  - "Exact support horizon for the Struts 2 line was not pinned in this revision beyond its maintenance-mode status."
spec:
  domain: "enterprise_java_web_mvc"
  primary_languages: ["Java"]
  rendering_or_execution_model: "Servlet-container request-response with action classes, interceptor stacks, and result views (JSP/templates/redirects)"
  install_command: "Add the org.apache.struts:struts2-core dependency via Maven or Gradle (see body)"
  routing_model: "action_mapping_via_struts_xml_or_conventions"
  deployment_targets: ["servlet_container", "tomcat", "containers", "cloud"]
  built_in_capabilities: ["actions", "interceptors", "ognl", "tags", "validation"]
  starter_cli: null
---

# Apache Struts
## Overview
Apache Struts is an MVC web framework for Java enterprise applications.
Requests map to action classes through Struts configuration and conventions, with interceptor stacks handling cross-cutting concerns and results rendering views.
Struts is in maintenance mode: it remains relevant chiefly for existing applications.
## When to use
- Maintaining existing Struts webapps and applying their security and compatibility updates.
- Legacy enterprise apps dependent on Struts tags, interceptors, or OGNL configuration.
## When to avoid
- New Java web applications; prefer Spring Boot, Jakarta EE, or Quarkus for new work.
- Teams unable to monitor Struts security advisories and patch promptly.
## Installation and setup
Add Struts to a Maven WAR project (or Gradle equivalent):

```xml
<dependency>
  <groupId>org.apache.struts</groupId>
  <artifactId>struts2-core</artifactId>
  <version>[pin a current Struts 2 version]</version>
</dependency>
```
## Configuration and usage
Map an action and its JSON result in `struts.xml`:

```xml
<package name="health" namespace="/" extends="struts-default">
  <action name="health" class="com.example.HealthAction">
    <result type="json"></result>
    <result name="success" type="json"></result>
  </action>
</package>
```
```java
public class HealthAction {
    public String execute() {
        return "success";
    }
}
```
## Limitations and trade-offs
- Maintenance-mode framework: plan for migration rather than new feature reliance.
- OGNL expression evaluation has historically been a critical security surface.
- XML/convention configuration and interceptor stacks require Struts-specific expertise.
## Security and trust
- Apply every Struts security release immediately and subscribe to Apache advisories.
- Never evaluate untrusted input through OGNL; validate in actions/interceptors.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).
## Version notes
- Struts 2 is the maintained line described here; treat Struts as maintenance-only for planning.
- Exact latest-stable patches are in Unknowns; pin Struts, OGNL, and container versions together.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Apache Struts is distributed under the Apache-2.0 License in the apache/struts repository on GitHub. | https://github.com/apache/struts | 2026-12-11 |
| `ev-002` | Official Apache Struts documentation covers actions, interceptors, results, OGNL, configuration, and migration/security guidance. | https://struts.apache.org/core-developers/ | 2026-12-11 |

**Unknowns:** Exact latest stable Struts 2 patch version was not verified in this revision; check the official Apache Struts releases and advisories. Exact support horizon for the Struts 2 line was not pinned in this revision beyond its maintenance-mode status.
