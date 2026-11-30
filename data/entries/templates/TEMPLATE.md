---
schema_version: "1.0.0"
id: "<kind>-<slug>"
kind: "<kind>"                          # language | framework | library | mcp_server | agent_skill | plugin | developer_tool | repository | stack_recipe
name: "<Display Name>"
aliases: ["<alias-1>", "<alias-2>"]
summary: "One sentence, 20-500 characters."
categories:
  - "<primary-category>"
  - "<additional-category-2>"
primary_category: "<primary-category>"
links:
  official_site: "https://..."
  documentation: "https://..."
  repository: "https://..."               # optional
  package: "https://..."                  # optional (npm/pypi/etc)
  setup: "https://..."                    # optional quick-start guide
  pricing: "https://..."                  # optional
  license: "https://..."                  # optional
  advisories: "https://..."               # optional security advisories
  changelog: "https://..."                # optional release notes
evidence:
  - id: "ev-<slug>-001"
    claim: "Factual statement about the tool."
    source_url: "https://..."
    source_type: "official_documentation" # official_documentation | official_repository | package_registry | mcp_registry | security_advisory | pricing_page | community_source
    scope:
      versions: ["1.x", "2.x"]
      platforms: ["linux", "macos", "windows"]
      notes: "Optional scope notes."
    observed_at: "2026-11-30"
    verification: "verified_from_official_source" # verified_from_official_source | verified_from_registry | observed_by_automated_check | editorial_inference | community_report | unknown | stale | disputed
    confidence: "high"                    # low | medium | high
license:
  spdx: "MIT"                             # or null
  status: "verified"                      # verified | unknown | stale | disputed
  evidence_ids: ["ev-<slug>-003"]
pricing:
  summary: "Human-readable pricing summary."   # or null
  model: "open_source"                    # open_source | free | free_tier | paid | usage_based | unknown
  source_url: "https://..."               # or null
  checked_at: "2026-11-30"                # or null
  evidence_ids: []
lifecycle:
  status: "active"                        # active | stale | deprecated | unavailable | disputed | deleted
  checked_at: "2026-11-30"
profile:
  languages: ["TypeScript"]               # or []
  runtime: ["Node.js"]                    # or []
  platforms: ["linux", "macos"]           # or []
  capabilities:
    - statement: "What the tool can do."
      evidence_ids: ["ev-<slug>-001"]
  use_when:
    - statement: "Scenario where this fits."
      evidence_ids: []
  avoid_when:
    - statement: "Scenario to avoid."
      evidence_ids: []
  unknowns:
    - "Something we don't know yet."
  compatibility:
    - target_id: "<other-resource-id>"
      relation: "works_with"              # requires | works_with | alternative_to | integrates_with | replaces | incompatible_with
      version_constraint: ">=1.0.0"       # optional
      conditions: "optional conditions"
      status: "verified"                  # verified | conditional | unknown | stale | disputed
      evidence_ids: []
  transports: []                          # For MCP servers: stdio | SSE | Streamable HTTP
  package:
    ecosystem: "npm"
    name: "package-name"
    version: "1.x"
  permissions:
    - statement: "What permissions it needs."
      evidence_ids: []
  setup_links: ["https://..."]            # Direct setup guide links

# --- Agent-consumable interface (for MCP / CLI / programmatic use) ---
api:
  rest_endpoint: "https://..."            # or null
  rest_methods: ["GET", "POST"]           # or null
  realtime_endpoint: "wss://..."          # or null
  graphql_endpoint: "https://..."         # or null
  sdk_endpoint: "https://..."             # or null (SDK download/docs)
  authentication:
    - "none"                              # api_key | bearer_token | oauth2 | anon_key | service_role | none
  sdk_languages:                          # Languages with official SDKs
    - "typescript"
  cli_commands:                           # CLI commands for local setup
    - "command-name"
  rate_limits:
    free_tier:
      requests_per_second: 10             # or null
      concurrent_connections: 10          # or null
    paid_tier: "custom"                   # or null
  regions:                                # Data residency regions
    - "us-east-1"
  compliance:                             # Certifications
    - "SOC2 Type II"
  sla:
    uptime: "99.9%"                       # or null
    support_response: "24 hours"          # or null
  lock_in:
    database_portable: true               # Can export/migrate data?
    auth_portable: false                  # Can migrate auth/users?
    storage_portable: false               # Can migrate storage?
---

# <Display Name>

## One-line summary

One sentence explaining what this tool is. No marketing fluff.

## What is <Display Name>?

2–4 paragraphs describing the tool, what problem it solves, how it works, and who it's for. Focus on facts, not marketing.

## Why <Display Name>? (Fit signals)

| Scenario | Fit signal | Why |
|----------|-----------|-----|
| Scenario description | Excellent / Good / Unknown | Concrete reason |
| Scenario description | Excellent / Good / Unknown | Concrete reason |

## When to avoid <Display Name>?

| Scenario | Reason |
|----------|--------|
| Scenario description | Reason why it's a poor fit |

## Core capabilities

Group capabilities into subsections with bullet points. Each capability should be verifiable with evidence.

### <Capability Category>

- Capability 1
- Capability 2

## Quickstart

### Installation

```bash
# Package manager command
npm install <package-name>
# or
yarn add <package-name>
# or
pnpm add <package-name>
```

### Minimal setup

```ts
// TypeScript example
import { <Package> } from '<package-name>'

const client = new <Package>({
  apiKey: process.env.<ENV_VAR>,
})

// Your first call
const result = await client.<method>({ ... })
console.log(result)
```

```python
# Python example
from <package> import <Package>

client = <Package>(api_key=os.environ["<ENV>"])

result = client.<method>({ ... })
print(result)
```

```bash
# cURL example
curl -X POST https://api.<service>.com/v1/<endpoint> \
  -H "Authorization: Bearer $<ENV_VAR>" \
  -H "Content-Type: application/json" \
  -d '{"key": "value"}'
```

### Check the result

Show what a successful response looks like:

```json
{
  "status": "success",
  "data": { ... }
}
```

If a request fails, check the `success` field and error codes. See [error handling](#error-handling).

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `option-name` | `string` | `"default"` | What this option does |

## Error handling

| Status | Meaning | What to do |
|--------|---------|------------|
| `200` | Success | Use the response data |
| `400` | Bad request | Fix the request, don't retry unchanged |
| `401` | Unauthorized | Check API key permissions |
| `402` | Usage exceeded | Wait for credits or upgrade plan |
| `408` | Timeout | Check `timeoutOpts`, retry with backoff |
| `429` | Rate limited | Wait for `Retry-After`, then retry |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free / Paid / Usage-based |
| License | SPDX identifier |
| Paid features | What costs extra |
| Commercial support | Available or not |

## Setup

### Option 1: Managed / Cloud (if applicable)

```bash
# Cloud setup command
```

```ts
// Cloud code example
```

### Option 2: Self-hosted / Local (if applicable)

```bash
# Docker or local install command
```

## Known limitations

- Limitation 1
- Limitation 2

## Unknowns

These are explicitly not known, not assumed:

- Unknown 1
- Unknown 2

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Factual claim | ev-<slug>-001 | URL | verified_from_official_source |

No claim is made without a source. Unknowns are listed above, not hidden.

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Related tool | alternative_to | Notes |
| Related tool | works_with | Notes |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| Current | 2026 | Active development |

## Maintenance

- Last release: Check repository
- Release cadence: Regular / Irregular / Unknown
- Issue response: Community / Paid / Unknown
- Security policy: URL or Unknown

## Next steps

- [Related guide 1](url)
- [Related guide 2](url)
- [API reference](url)
