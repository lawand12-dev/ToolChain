---
schema_version: "2.0.0"
id: "tech:azure-cli"
record_revision: 3
kind: "developer_tool"
name: "Azure CLI"
aliases: ["az"]
summary: "Official Microsoft command-line interface for managing Azure resources, subscriptions, and deployments from terminals, scripts, and CI pipelines."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["open-source", "cli-first", "terminal", "ci-cd", "cross-platform", "api-first"]
maintainer: {name: "Microsoft", type: "company", url: "https://azure.microsoft.com"}
external_ids: {}
links: {official_site: "https://learn.microsoft.com/en-us/cli/azure/", documentation: "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli", repository: "https://github.com/Azure/azure-cli", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI; Azure services it manages are billed separately by usage."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.94.1"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You administer Azure subscriptions, resource groups, VMs, or AKS clusters from a terminal, script, or CI job.", evidence_ids: ["ev-002"]}
    - {statement: "You need scriptable JSON/table output from Azure Resource Manager without writing SDK code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need version-controlled infrastructure definitions; use Terraform, Bicep, or ARM templates instead of imperative CLI calls.", evidence_ids: ["ev-002"]}
    - {statement: "Your resources live only on AWS or Google Cloud; use the AWS CLI or gcloud instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad Azure surface with consistent az syntax, traded against Entra/RBAC complexity that the CLI surfaces but does not simplify.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:azure", relation: "works_with", status: "verified", conditions: "The Azure CLI (az) is Microsoft's official terminal client for Azure resources.", evidence_ids: ["ev-001", "ev-002"]}
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Azure/cli action runs Azure CLI commands inside GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Azure CLI and Terraform both provision and manage Azure resources."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "credential_store"]
  trust_notes: "Use az login interactively, managed identity or workload federation in CI, and least-privilege RBAC roles; never commit service-principal secrets."
evidence:
  - {id: "ev-001", claim: "Azure CLI GitHub repository publishes the Azure CLI under the MIT License.", source_url: "https://github.com/Azure/azure-cli", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Microsoft Learn Azure CLI documentation covers installing the Azure CLI and managing Azure resources from the terminal.", source_url: "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli", source_tier: "tier1_official_primary", version_scope: "2.x", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.94.1 confirmed via Official Azure/azure-cli GitHub latest release tag azure-cli-2.94.1; PyPI azure-cli latest 2.94.1 agrees. (accessed 2026-12-12).", "source_url": "https://github.com/Azure/azure-cli/releases/tag/azure-cli-2.94.1", "source_tier": "tier1_official_primary", "version_scope": "2.94.1", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Azure/azure-cli repository contains the Azure CLI source and release history."
    source_url: "https://github.com/Azure/azure-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Azure/cli GitHub Action runs Azure CLI commands in GitHub Actions workflows."
    source_url: "https://github.com/Azure/cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Microsoft Azure documentation covers provisioning Azure infrastructure with Terraform."
    source_url: "https://learn.microsoft.com/en-us/azure/developer/terraform/overview"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns: []
spec:
  interface: "cli"
  install_methods: ["brew install azure-cli", "winget install --id Microsoft.AzureCLI", "curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash"]
  primary_workflows: ["azure-resource-management", "subscription-and-rbac-automation", "deployment-and-ci-automation"]
  config_files: ["~/.azure/config"]
  ci_integration: true
  offline_capable: false
---

# Azure CLI

## Overview
The Azure CLI (`az`) is Microsoft's official open-source (MIT) command-line client for Azure. It manages subscriptions, resource groups, virtual machines, Kubernetes clusters, storage, networking, and Microsoft Entra-integrated resources, with `--output json|table|tsv` for scripting. It is pre-installed on many runners and is the fastest way to inspect an Azure estate from a shell.

## When to use
- Terminal administration of subscriptions, resource groups, VMs, AKS, and storage accounts.
- CI/CD jobs authenticated with managed identity or workload federation instead of stored secrets.
- Quick inventories (`az vm list`, `az group list`) before writing IaC or SDK automation.

## When to avoid
- Repeatable provisioning; use Bicep, ARM templates, or Terraform (AzureRM provider) so intent is reviewable and state is tracked.
- AWS- or Google Cloud-only estates; the surface is Azure-specific.
- Workflows needing the Azure portal's interactive policy/blade UX; the CLI is API-shaped by design.

## Installation and setup
```bash
brew install azure-cli    # macOS; or winget install --id Microsoft.AzureCLI on Windows
az login
az account show
```

## Configuration and usage
Select the subscription explicitly and keep output machine-readable in scripts:

```bash
az account set --subscription <subscription-id>
az group list --output table
az vm list --output table
az webapp list --query "[?state=='Running'].name" -o tsv
```

## Limitations and trade-offs
- RBAC and Entra app-registration sprawl surface directly in the CLI; governance stays your responsibility.
- Command modules and API versions move independently; pin CLI versions in images for reproducible pipelines.
- Some preview features live behind `--only-show-errors`/extension commands that need explicit installation.

## Security and trust
- Use managed identities and federated credentials for automation; rotate or eliminate long-lived client secrets.
- Scope RBAC per resource group and review role assignments (`az role assignment list`) before production exposure.
- The CLI is MIT-licensed (ev-001); Azure services are billed under your Azure agreement.

## Version notes

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Azure CLI repository publishes the CLI under the MIT License. | https://github.com/Azure/azure-cli | 2026-12-11 |
| `ev-002` | Microsoft Learn docs cover installing Azure CLI and managing resources. | https://learn.microsoft.com/en-us/cli/azure/install-azure-cli | 2026-12-11 |
