---
schema_version: "2.0.0"
id: "tech:tomcat"
record_revision: 2
kind: "developer_tool"
name: "Apache Tomcat"
aliases: ["Tomcat"]
summary: "Apache-2.0 Jakarta servlet container and web server daemon that runs WAR-deployed Java web applications, JSP, and WebSocket endpoints on the JVM."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source", "java", "http-framework", "self-hosted", "runtime"]
maintainer: {name: "Apache Software Foundation", type: "foundation", url: "https://www.apache.org"}
external_ids: {github_repo: "apache/tomcat"}
links: {official_site: "https://tomcat.apache.org/", documentation: "https://tomcat.apache.org/tomcat-10.1-doc/", repository: "https://github.com/apache/tomcat", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source servlet container free to run; hosting infrastructure and commercial support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Tomcat releases follow numbered major lines tied to Jakarta EE/JDK baselines; exact latest stable is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.0.30"
  lts: null
  tracked_majors: [{"major": "11", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "A Java servlet/JSP application ships as a WAR and needs a standalone servlet container daemon without a full Jakarta EE application server.", evidence_ids: ["ev-002"]}
    - {statement: "Spring Boot or a plain servlet app should run on the default embedded/standalone Tomcat container and its connector and session model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the full Jakarta EE platform (EJB, managed transactions, messaging) from one server product, or a non-Java runtime.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Focused servlet-container surface and WAR deployment, traded against assembling clustering, security, and platform services yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:java", relation: "requires", conditions: "Tomcat is a JVM servlet container; applications and Tomcat itself run on a supported JDK.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spring-boot", relation: "works_with", conditions: "Spring Boot commonly embeds Tomcat as its default web server; the same servlet application can also deploy to standalone Tomcat as a WAR.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:jetty"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Tomcat and Eclipse Jetty are both Java servlet containers; Tomcat ships as a standalone server while Jetty is designed for embedding."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: "Maven"
  openssf_scorecard: null
  permissions_required: ["network_service", "webapp_deployment_rights", "tls_private_key_access", "persistent_storage"]
  trust_notes: "Harden the manager/host-manager apps or remove them, run connectors behind TLS, deploy only reviewed WARs, and patch Tomcat and app dependencies together."
evidence:
  - {id: "ev-001", claim: "The apache/tomcat repository LICENSE begins with the Apache License, Version 2.0 text; bundled subcomponents carry separate notices.", source_url: "https://github.com/apache/tomcat/blob/main/LICENSE", source_tier: tier1_official_primary, version_scope: "main", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Apache Tomcat documentation covers the servlet container, connectors, JSP, deployment, configuration, and security for the adopted version line.", source_url: "https://tomcat.apache.org/tomcat-10.1-doc/", source_tier: tier1_official_primary, version_scope: "10.1-doc", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 11.0.30 confirmed via Official Apache Tomcat homepage news: 'Tomcat 11.0.30 Released' (2026-12-08), the highest version series among the parallel stable branches announced the same week (10.1.63 on 2026-12-09 and 9.0.125 on…", "source_url": "https://tomcat.apache.org/", "source_tier": "tier1_official_primary", "version_scope": "11.0.30", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable Tomcat release and its Jakarta EE/JDK baseline are not pinned here; check the adopted version line's official documentation."
  - "Whether a given deployment keeps the default connectors, session persistence, and clustering settings of a distribution was not verified."
spec:
  interface: "daemon"
  install_methods: ["official binary distributions", "OS packages (deb/rpm)", "Docker images", "embedded via application dependencies (e.g. Spring Boot)"]
  primary_workflows: ["run servlet/JSP web applications as a standalone daemon", "deploy and manage WAR files under webapps/", "serve HTTP/HTTPS via connectors and manage sessions"]
  config_files: ["conf/server.xml", "conf/context.xml", "conf/web.xml", "conf/tomcat-users.xml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Apache Tomcat

## Overview
Apache Tomcat is the Apache-2.0 servlet container and web server daemon for Java web applications. It executes servlet/JSP (and, by version line, the wider Jakarta web-profile) applications deployed as WARs, serves them over HTTP connectors, and is also the default embedded server in many Spring Boot applications.

## When to use
- A Java servlet/JSP application ships as a WAR and needs a standalone servlet container daemon without a full Jakarta EE application server.
- Spring Boot or a plain servlet app should run on the default embedded/standalone Tomcat container and its connector and session model.

## When to avoid
- You need the full Jakarta EE platform (EJB, managed transactions, messaging) from one server product, or a non-Java runtime.

## Installation and setup
Use an official binary distribution or your distribution package, set `CATALINA_HOME`, and start it:

```bash
export CATALINA_HOME=/opt/tomcat
$CATALINA_HOME/bin/startup.sh
curl -I http://127.0.0.1:8080/
```

## Configuration and usage
Deploy the application as a WAR and keep connector settings in `conf/server.xml`:

```xml
<!-- conf/server.xml (excerpt) -->
<Connector port="8080" protocol="HTTP/1.1"
           connectionTimeout="20000" redirectPort="8443" />
```

```bash
cp example.war "$CATALINA_HOME/webapps/"
```

## Limitations and trade-offs
- Tomcat is a web container, not a full application server: transaction, messaging, and clustering services are yours to add or embed.
- Major lines move with Jakarta EE and JDK baselines together, so upgrades are platform decisions, not patch-only events.

## Security and trust
- Harden or remove the manager/host-manager apps, deploy only reviewed WARs, and never run the daemon with excessive privileges.
- Keep Tomcat and application dependencies patched, terminate or forward TLS deliberately, and scope database/file permissions to the webapp.

## Version notes
- Exact latest stable release and its Jakarta EE/JDK baseline are not pinned (`versions.latest_stable: null`); pin Tomcat to the application line it was tested against.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/tomcat LICENSE begins with Apache License 2.0 text; bundled subcomponents carry separate notices. | github.com | 2026-12-11 |
| `ev-002` | Official documentation covers the servlet container, connectors, JSP, deployment, configuration, and security. | tomcat.apache.org | 2026-12-11 |

**Unknowns:** Exact latest stable Tomcat release and its Jakarta EE/JDK baseline are not pinned here; check the adopted version line's official documentation. Whether a given deployment keeps distribution defaults was not verified.
