---
schema_version: 2.0.0
id: tech:jenkins
record_revision: 1
kind: developer_tool
name: Jenkins
aliases:
- jenkinsci
summary: Self-hosted open-source CI/CD automation server (Java) built around executors, nodes, and declarative/scripted Pipelines defined in Jenkinsfiles.
primary_category: infrastructure-ops
subcategory: ci-cd
tags:
- open-source
- self-hosted
- ci-cd
- cli-first
- security
maintainer:
  name: Jenkins Project
  type: foundation
  url: https://www.jenkins.io
external_ids:
  github_repo: jenkinsci/jenkins
  purl: pkg:maven/org.jenkins-ci.main/jenkins-core@2.594
  context7_id: /jenkinsci/jenkins
links:
  official_site: https://www.jenkins.io
  documentation: https://www.jenkins.io/doc/book/pipeline/syntax/
  repository: https://github.com/jenkinsci/jenkins
  changelog: https://github.com/jenkinsci/jenkins/releases
  security_advisories: https://github.com/jenkinsci/jenkins/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source automation server; hosting and support are self-managed.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Java
- Groovy
software_status:
  state: active
  replaced_by: null
  note: Actively maintained with weekly releases; jenkins-2.594 verified on 2026-12-11.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: '2.594'
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You need a self-hosted CI/CD server you operate yourself, with long-lived agents for hardware, legacy, or network-restricted builds that hosted CI cannot reach.
    evidence_ids:
    - ev-002
  - statement: Your delivery flow is pipeline-as-code across many repositories and you want reusable shared libraries and externally managed credentials.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want zero-operated hosted CI and your builds are standard cloud Linux containers; GitHub Actions or Woodpecker removes controller patching.
    evidence_ids:
    - ev-002
  - statement: Your pipeline is trivial (install, test, deploy one artifact) and a Jenkins controller plus plugin estate is disproportionate surface area.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Maximum self-hosting control and plugin reach, at the cost of operating and patching a stateful controller and vetting a large plugin supply chain yourself.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=2.400'
  target_version_range: null
  conditions: Pipeline agents commonly run steps inside Docker containers or ephemeral Docker/Kubernetes agent images.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:github-actions
  relation: alternative_to
  source_version_range: '>=2.400'
  target_version_range: null
  conditions: 'Alternative hosted-vs-self-hosted CI split: Jenkins is self-hosted and node/credential-centric, GitHub Actions is GitHub-hosted.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:kubernetes
  relation: works_with
  source_version_range: '>=2.400'
  target_version_range: null
  conditions: Kubernetes plugin provisions ephemeral JNLP agent pods for parallel Pipeline stages.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - outbound_network
  - node_process_execution
  trust_notes: Pipelines execute arbitrary Groovy on the controller and agents; keep scripted approvals enabled, sandbox library code, and treat every plugin (a separate supply chain) as trusted code.
evidence:
- id: ev-001
  claim: Jenkins 2.594 is published by the Jenkins Project on GitHub under the MIT License.
  source_url: https://github.com/jenkinsci/jenkins/releases
  source_tier: tier1_official_primary
  version_scope: '2.594'
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Pipeline documentation defines Declarative Pipeline syntax with stages, steps, agents, and environments in a Jenkinsfile.
  source_url: https://www.jenkins.io/doc/book/pipeline/syntax/
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Jenkins documentation covers installing the controller on premises and Docker.
  source_url: https://www.jenkins.io/doc/book/installing/
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Jenkins Docker documentation runs the official controller image and mounts persistent Jenkins home storage.
  source_url: https://www.jenkins.io/doc/book/installing/docker/
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
unknowns:
- Exact LTS baseline promoted from the weekly train (2.568.x line at verification time) should be checked in the Jenkins download page when pinning a controller for production.
spec:
  interface: daemon
  install_methods:
  - docker
  - apt
  - yum
  - windows_installer
  - war_file
  primary_workflows:
  - ci_pipelines
  - cd_deployments
  - scheduled_jobs
  - matrix_builds
  config_files:
  - Jenkinsfile
  - config.xml
  - credentials.xml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Jenkins

## Overview
Jenkins is the veteran self-hosted automation server: a Java controller that schedules builds across permanent or ephemeral agents and executes Pipelines written as Groovy-based Jenkinsfiles. Declarative Pipeline adds opinionated stage/step/agent structure on top of scripted Pipeline, shared libraries package common steps across repositories, and a very large plugin ecosystem connects SCM, cloud, artifact, and deployment systems. The project ships weekly releases from the `jenkinsci/jenkins` repository under MIT, with periodic LTS baselines promoted for production controllers.

## When to use
- You need a self-hosted CI/CD server you operate yourself, with long-lived agents for hardware, legacy, or network-restricted builds that hosted CI cannot reach.
- Your delivery flow is pipeline-as-code across many repositories and you want reusable shared libraries and externally managed credentials.
- You must run builds on-premises for compliance while still integrating dozens of cloud and SCM services through plugins.

## When to avoid
- You want zero-operated hosted CI and your builds are standard cloud Linux containers; GitHub Actions or Woodpecker removes controller patching.
- Your pipeline is trivial (install, test, deploy one artifact) and a Jenkins controller plus plugin estate is disproportionate surface area.

## Installation and setup
Run the pinned official controller image with persistent home storage:

```bash
docker run -d --name jenkins -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home jenkins/jenkins:2.594-jdk21
```

## Configuration and usage
Define the build declaratively in a `Jenkinsfile` at the repository root:

```groovy
pipeline {
    agent { docker { image 'node:22-bookworm' } }
    stages {
        stage('Install') { steps { sh 'npm ci' } }
        stage('Test')    { steps { sh 'npm test' } }
        stage('Deploy')  { steps { sh './deploy.sh' } }
    }
}
```

## Limitations and trade-offs
- Controller state (jobs, credentials, plugin configuration) is yours to back up and upgrade; weekly-to-LTS plugin compatibility needs testing.
- Groovy scripted Pipeline without the sandbox can execute arbitrary code on the controller; restrict who may edit Jenkinsfiles in trusted repositories.
- Plugin quality varies widely across the ecosystem; pin plugin versions and remove unused plugins to shrink the attack surface.

## Security and trust
- Pipeline Groovy and shared libraries run as trusted code: enable the script sandbox, require review for changes to Jenkinsfiles in sensitive repos, and use credential bindings instead of embedding secrets in jobs.
- Agents execute build steps with the credentials of the initiating job; scope credentials per folder/job and rotate agent secrets regularly.

## Version notes
`2.594` (tag `jenkins-2.594`, 2026-12-08) is the latest verified weekly release as of 2026-12-11.
Pin the Docker image tag (for example `2.594-jdk21`) and back up `JENKINS_HOME` before upgrading the controller or its plugins.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Jenkins 2.594 is published by the Jenkins Project on GitHub under the MIT License. | github.com | 2026-12-11 |
| `ev-002` | Official Pipeline documentation defines Declarative Pipeline syntax with stages, steps, agents, and environments in a Jenkinsfile. | www.jenkins.io | 2026-12-11 |
| `ev-003` | Official Jenkins documentation covers installing the controller on premises and Docker. | www.jenkins.io | 2026-12-11 |
| `ev-004` | Official Jenkins Docker documentation runs the official controller image and mounts persistent Jenkins home storage. | www.jenkins.io | 2026-12-11 |

**Unknowns:** Exact LTS baseline promoted from the weekly train (2.568.x line at verification time) should be checked in the Jenkins download page when pinning a controller for production.
