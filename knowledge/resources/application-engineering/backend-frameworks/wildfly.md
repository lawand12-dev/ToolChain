---
schema_version: "2.0.0"
id: "tech:wildfly"
record_revision: 2
kind: "developer_tool"
name: "WildFly"
aliases: ["JBoss WildFly", "WildFly Application Server"]
summary: "Jakarta EE application server daemon for the JVM, built on a modular service container and serving web applications through its Undertow web subsystem."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "self-hosted", "runtime"]
maintainer: {name: "WildFly project contributors", type: "community", url: "https://wildfly.org"}
external_ids: {github_repo: "wildfly/wildfly"}
links: {official_site: "https://wildfly.org/", documentation: "https://docs.wildfly.org/", repository: "https://github.com/wildfly/wildfly", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source WildFly free to run under the licence text evidenced in ev-001; hosting infrastructure and commercial support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "WildFly releases follow numbered lines tied to Jakarta EE and JDK baselines; exact latest stable is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "42.0.1.Final"
  lts: null
  tracked_majors:
    - major: "42"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "A Jakarta EE application needs a full application server daemon with managed services, subsystems, and clustering rather than a servlet container alone.", evidence_ids: ["ev-002"]}
    - {statement: "A JBoss-lineage estate already standardised on WildFly/JBoss configuration, deployment scanners, and management CLI operations.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need an embeddable servlet container or framework for a small service, or a non-Java runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Full Jakarta EE platform services in one server, traded against subsystem-model complexity and heavier operations than a servlet container.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", conditions: "WildFly is a JVM Jakarta EE application server; deployments and applications run on a supported JDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:quarkus", relation: "alternative_to", conditions: "Both target Jakarta/JVM workloads from the same ecosystem lineage; WildFly is a full application server for WAR/Jakarta EE deployments while Quarkus builds container-native applications.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:tomcat", relation: "alternative_to", conditions: "Both are Java web application servers; WildFly is a full Jakarta EE server while Tomcat is primarily a servlet container.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_service", "deployment_rights", "management_interface_access", "tls_private_key_access", "persistent_storage"]
  trust_notes: "Lock down the management interfaces and deployment scanners, deploy only reviewed archives, run least-privilege, and patch server plus application dependencies together."
evidence:
  - {id: "ev-001", claim: "The wildfly/wildfly repository LICENSE.txt on main contains the Apache License, Version 2.0 text.", source_url: "https://github.com/wildfly/wildfly/blob/main/LICENSE.txt", source_tier: tier1_official_primary, version_scope: "main", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official WildFly documentation covers server configuration, subsystems, deployment, and administration for the adopted WildFly release.", source_url: "https://docs.wildfly.org/", source_tier: tier1_official_primary, version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official wildfly/wildfly release 42.0.1.Final publishes WildFly 42.0.1.Final.","source_url":"https://github.com/wildfly/wildfly/releases/tag/42.0.1.Final","source_tier":"tier1_official_primary","version_scope":"42.0.1.Final","observed_at":"2026-12-15"}
unknowns:
  - "Exact latest stable WildFly release and its Jakarta EE/JDK baseline are not pinned here; check the adopted release's official documentation."
  - "Component and distribution licence files can differ from the main repository text; verify the licence files shipped in the adopted distribution before redistributing it."
spec:
  interface: "daemon"
  install_methods: ["official WildFly server distributions", "Docker/container images", "OS packages", "provisioned server trees (e.g. WildFly Glow/Galleon)"]
  primary_workflows: ["run Jakarta EE applications as a managed server daemon", "serve web applications through the Undertow subsystem", "manage subsystems and deployments via CLI/admin interfaces"]
  config_files: ["standalone/configuration/standalone.xml", "domain/configuration/domain.xml", "standalone/configuration/standalone-ha.xml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# WildFly

## Overview
WildFly is the open-source Jakarta EE application server for the JVM: a modular service-container server whose subsystems add web (Undertow), transactions, messaging, security, and clustering around deployed applications. Unlike a servlet container alone, WildFly manages the full server platform and its configuration model.

## When to use
- A Jakarta EE application needs a full application server daemon with managed services, subsystems, and clustering rather than a servlet container alone.
- A JBoss-lineage estate already standardised on WildFly/JBoss configuration, deployment scanners, and management CLI operations.

## When to avoid
- You only need an embeddable servlet container or framework for a small service, or a non-Java runtime.

## Installation and setup
Install an official WildFly distribution, start standalone mode, and verify the server responds:

```bash
export WILDFLY_HOME=/opt/wildfly
$WILDFLY_HOME/bin/standalone.sh
curl -I http://127.0.0.1:8080/
```

## Configuration and usage
Deploy an application archive through the management CLI (or the deployments scanner) and tune subsystems in `standalone.xml`:

```bash
$WILDFLY_HOME/bin/jboss-cli.sh --connect --command="deploy example.war"
```

Tune the Undertow web subsystem and other subsystems in
`standalone/configuration/standalone.xml` for your WildFly release (element
namespaces vary by release; take them from that release's documentation).

## Limitations and trade-offs
- Power comes from the subsystem/configuration model; operators must learn WildFly's management model instead of a single server.xml.
- A full platform server is heavier than an embedded servlet container for services that need only HTTP handling.

## Security and trust
- Lock down management interfaces, remove default/sample deployments, and deploy only reviewed archives with least-privilege account rights.
- Keep WildFly and application dependencies patched, scope datasources/credentials per application, and restrict TLS key access.

## Version notes
- Exact latest stable WildFly release is not pinned (`versions.latest_stable: null`); pin WildFly to the Jakarta EE/JDK baseline your applications target. Licence claims here follow the `main` repository text in ev-001 — check the adopted distribution's own licence files.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The wildfly/wildfly LICENSE.txt on main contains the Apache License, Version 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official WildFly documentation covers server configuration, subsystems, deployment, and administration. | docs.wildfly.org | 2026-12-11 |

**Unknowns:** Exact latest stable WildFly release and its Jakarta EE/JDK baseline are not pinned here; check the adopted release's official documentation. Component and distribution licence files can differ from the main repository text; verify the adopted distribution's licence files before redistributing it.
