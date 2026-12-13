---
schema_version: "2.0.0"
id: "tech:temporal"
record_revision: 2
kind: "framework"
name: "Temporal"
aliases:
  - "Temporal.io"
  - "Temporal Server"
summary: "Open-source durable execution platform and workflow framework that preserves long-running application state across crashes, retries, and deployments."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags:
  - "open-source"
  - "workflows"
  - "self-hosted"
  - "go"
  - "typescript"
  - "python"
  - "api-first"
maintainer:
  name: "Temporal Technologies Inc."
  type: "company"
  url: "https://temporal.io"
external_ids:
  github_repo: "temporalio/temporal"
  context7_id: "/temporalio/temporal"
links:
  official_site: "https://temporal.io"
  documentation: "https://docs.temporal.io/"
  repository: "https://github.com/temporalio/temporal"
  changelog: "https://github.com/temporalio/temporal/releases"
  pricing: "https://temporal.io/pricing"
  security_advisories: "https://github.com/temporalio/temporal/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed Temporal Server and SDKs free to self-host; Temporal Cloud managed service is billed by actions and storage."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "Go"
  - "TypeScript"
  - "Python"
  - "Java"
  - "C#"
  - "PHP"
  - "Ruby"
software_status:
  state: "active"
  replaced_by: null
  note: "Temporal Server 1.29.x is the verified stable series with official multi-language SDKs and local CLI dev server."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "major_minor"
  latest_stable: "1.29.x"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-02-05"
    - major: '1'
      status: current
      released_at: "2020-09-30"
fit:
  use_when:
    - statement: "You orchestrate multi-step distributed business processes, sagas, billing flows, or AI agent jobs that must survive worker crashes and API outages over hours or months."
      evidence_ids:
        - "ev-002"
    - statement: "You want durable timers, exponential-backoff retries, signals, and full execution history inspection written as normal code rather than YAML state machines."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You only need high-throughput fire-and-forget pub/sub event streaming (use Kafka or NATS) or simple sub-second background tasks."
      evidence_ids:
        - "ev-002"
    - statement: "Your team cannot operate a Temporal Server cluster backed by PostgreSQL/Cassandra and cannot adopt Temporal Cloud."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Workflow code must remain strictly deterministic for event-sourced replay, requiring explicit patching or worker versioning when changing logic of in-flight workflows."
      evidence_ids:
        - "ev-002"
    - statement: "Self-hosting Temporal Server in production requires managing multiple services (frontend, history, matching, worker) plus a persistence database."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: ">=1.20"
    target_version_range: ">=1.21"
    conditions: "Temporal Server is written in Go and ships a first-class Go SDK (go.temporal.io/sdk)."
    status: "verified"
    evidence_ids:
      - "ev-001"
      - "ev-002"
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=1.20"
    target_version_range: ">=5.0"
    conditions: "Official @temporalio/worker and @temporalio/client SDKs run TypeScript workflows in deterministic V8 isolates."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=1.20"
    target_version_range: ">=3.9"
    conditions: "Official temporalio Python SDK supports asyncio and threaded activities on top of the Rust Core SDK."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: ">=1.20"
    target_version_range: ">=13"
    conditions: "PostgreSQL is an officially supported persistence and visibility store for self-hosted Temporal Server."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "mixed"
  osv_ecosystem: "Go"
  openssf_scorecard: 6
  permissions_required:
    - "grpc_network_socket"
    - "persistence_database_credentials"
  trust_notes: "Enable mTLS between workers and Temporal Server, and use a custom Data Converter (Payload Codec) to end-to-end encrypt sensitive workflow arguments and results before they reach Temporal storage."
evidence:
  - id: "ev-001"
    claim: "Temporal Server is MIT licensed on GitHub with verified stable series 1.29.x."
    source_url: "https://github.com/temporalio/temporal"
    source_tier: "tier1_official_primary"
    version_scope: "1.29.x"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Temporal documentation describes durable execution, deterministic workflow replay, activities, signals, and Go/TypeScript/Python SDKs."
    source_url: "https://docs.temporal.io/"
    source_tier: "tier1_official_primary"
    version_scope: "1.29.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Self-hosting documentation confirms PostgreSQL as a supported persistence backend for Temporal clusters."
    source_url: "https://docs.temporal.io/self-hosted-guide/production-checklist"
    source_tier: "tier1_official_primary"
    version_scope: "1.29.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official changelog or releases page for Temporal lists versioned releases and changes."
    source_url: "https://github.com/temporalio/temporal/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.29.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: "Official temporalio/temporal GitHub release v1.0.0 published 2020-09-30 confirms tracked major 1 released_at 2020-09-30 (major 0 date not asserted)."
    source_url: https://github.com/temporalio/temporal/releases/tag/v1.0.0
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Temporal Cloud action pricing tiers and per-region availability should be checked on temporal.io/pricing."
spec:
  domain: "durable_execution_workflow_orchestration"
  primary_languages:
    - "Go"
    - "TypeScript"
    - "Python"
    - "Java"
    - ".NET"
    - "PHP"
    - "Ruby"
  rendering_or_execution_model: "Event-sourced deterministic workflow replay with distributed worker task queues"
  install_command: "brew install temporal && temporal server start-dev"
  routing_model: "task_queue_dispatch"
  deployment_targets:
    - "self_hosted_docker"
    - "kubernetes_helm"
    - "temporal_cloud"
  built_in_capabilities:
    - "automatic_retries"
    - "durable_timers"
    - "signals_queries_updates"
    - "activity_heartbeats"
    - "workflow_versioning"
    - "web_ui"
  starter_cli: "temporal"
---

# Temporal

## Overview
Temporal is an MIT-licensed durable execution platform that lets developers write reliable distributed workflows as ordinary functions in Go, TypeScript, Python, Java, .NET, PHP, or Ruby. Temporal Server records every workflow state transition as an immutable event history; if a worker process crashes or restarts, another worker replays the history deterministically and resumes execution from the exact line where it paused.

## When to use
- Multi-step payment processing, order fulfillment, infrastructure provisioning, and compensation (Saga) workflows where partial failures must roll back cleanly.
- Long-running processes waiting hours, days, or months on human approvals, webhooks, or scheduled timers.
- Durable AI agent pipelines where individual LLM tool calls need independent retry policies, rate limiting, and audit logs.

## When to avoid
- Raw high-throughput event streaming or log ingestion (use Kafka, Redpanda, or NATS).
- Ultra-low-latency synchronous request paths where adding gRPC persistence round trips violates strict millisecond budgets.
- Passing large binary blobs (megabytes+) directly in workflow payloads; store blobs in S3/object storage and pass references instead.

## Installation and setup
```bash
# Install Temporal CLI (includes single-binary dev server and Web UI)
brew install temporal

# Start local dev server (gRPC on :7233, Web UI on :8233)
temporal server start-dev

# Install Python or TypeScript SDK
pip install temporalio
npm install @temporalio/client @temporalio/worker @temporalio/workflow @temporalio/activity
```

## Configuration and usage
Separate deterministic orchestration (`@workflow.defn`) from side-effecting I/O (`@activity.defn`):

```python
# workflows.py
from datetime import timedelta
from temporalio import activity, workflow
from temporalio.common import RetryPolicy


@activity.defn
async def charge_customer(order_id: str) -> str:
    # Perform idempotent payment gateway call here
    return f"receipt-{order_id}"


@workflow.defn
class OrderFulfillmentWorkflow:
    @workflow.run
    async def run(self, order_id: str) -> str:
        receipt = await workflow.execute_activity(
            charge_customer,
            order_id,
            start_to_close_timeout=timedelta(seconds=30),
            retry_policy=RetryPolicy(maximum_attempts=5),
        )
        await workflow.sleep(timedelta(minutes=5))
        return receipt
```

Run a worker polling a task queue:

```python
# worker.py
import asyncio
from temporalio.client import Client
from temporalio.worker import Worker
from workflows import OrderFulfillmentWorkflow, charge_customer


async def main() -> None:
    client = await Client.connect("localhost:7233")
    worker = Worker(
        client,
        task_queue="orders-queue",
        workflows=[OrderFulfillmentWorkflow],
        activities=[charge_customer],
    )
    await worker.run()


asyncio.run(main())
```

## Limitations and trade-offs
- **Determinism constraint:** Workflow functions must never read system wall-clock time, generate non-deterministic random numbers, or perform direct network/file I/O outside Activities. Violating determinism causes non-determinism errors during replay.
- **Event history size limits:** Unbounded loops inside a single workflow execution grow event history until hitting server limits (~50k events); long-lived entity workflows must call `continue_as_new`.
- **Operational footprint:** Self-hosted production clusters require monitoring history shards, matching partitions, and PostgreSQL/Cassandra persistence latency.

## Security and trust
- Configure mTLS for all client-to-server and internode gRPC traffic.
- Implement a custom Payload Codec (Data Converter) to encrypt payloads with application-managed KMS keys so Temporal Server and its persistence database never see plaintext PII or credentials.
- Track advisories at `https://github.com/temporalio/temporal/security/advisories`.

## Version notes
- **Server `1.29.x` (verified 2026-12-01):** Continues the stable v1.x server protocol with enhanced Worker Versioning, Workflow Update APIs, and Nexus cross-namespace service calls.
- Upgrade Temporal Server one minor version at a time following schema migration steps in `temporal-sql-tool`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license and `1.29.x` server series | Temporal GitHub | 2026-12-01 |
| `ev-002` | Durable execution, replay, SDKs | Temporal official docs | 2026-12-01 |
| `ev-003` | PostgreSQL persistence backend support | Temporal self-hosted guide | 2026-12-01 |
| `ev-004` | Releases and changelog | GitHub releases | 2026-12-11 |

**Unknowns:** Temporal Cloud action pricing and region-specific compliance availability should be verified on `https://temporal.io/pricing`.
