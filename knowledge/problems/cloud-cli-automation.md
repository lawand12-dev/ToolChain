---
schema_version: "1.0.0"
slug: "cloud-cli-automation"
title: "Cloud CLI Automation That Survives Audits"
domain: "infrastructure"
summary: "Automate AWS CLI, gcloud, and Azure CLI safely: scoped short-lived credentials, JSON output contracts, idempotent scripts, and dry-run gates before mutating calls."
symptoms:
  - "A script with an admin key in a repo creates resources nobody can explain."
  - "CLI JSON parsing breaks when the tool adds a field."
  - "A loop creates duplicate resources on every rerun."
  - "Nobody knows which CLI version produced the incident timeline."
pitfalls:
  - title: "Long-lived admin credentials"
    detail: "Static access keys in CI secrets outlive their purpose. Use OIDC federation and short-lived session credentials scoped per job."
  - title: "Parsing human output"
    detail: "Default CLI tables are for eyes. Always consume --output json (or yaml) and pin field contracts in tests."
  - title: "Non-idempotent loops"
    detail: "Create calls without existence checks duplicate resources on retry. Query-then-create or use declarative IaC for steady state."
  - title: "Unpinned CLI versions"
    detail: "Cloud CLIs ship weekly; output schemas drift. Pin versions in CI images and smoke-test parsers on upgrade."
recommended_patterns:
  - "Federate CI identities (OIDC) and mint short-lived, least-privilege credentials per job."
  - "Parse only structured output; assert shapes in tests."
  - "Make scripts idempotent: check-before-create and unique names per run."
  - "Prefer Terraform/Pulumi for steady state; CLIs for operations and incident work."
related_resource_ids:
  - "tech:aws-cli"
  - "tech:gcloud"
  - "tech:azure-cli"
  - "tech:terraform"
  - "tech:gh-cli"
  - "tech:aws"
  - "tech:gcp"
  - "tech:azure"
verification_checklist:
  - "No long-lived cloud keys exist outside a break-glass vault."
  - "Scripts rerun cleanly with zero duplicate resources."
  - "CLI versions pinned and parsers tested against recorded outputs."
  - "Mutating runs log actor, command class, and target resources."
sources:
  - label: "AWS CLI documentation"
    url: "https://docs.aws.amazon.com/cli/latest/userguide/"
  - label: "Google Cloud CLI documentation"
    url: "https://cloud.google.com/sdk/docs"
  - label: "Azure CLI documentation"
    url: "https://learn.microsoft.com/en-us/cli/azure/"
last_reviewed_at: "2026-12-11"
---

# Cloud CLI Automation That Survives Audits

## Credentials are the incident waiting to happen

Static keys get committed, leaked, and forgotten. Federate CI through OIDC to cloud roles, mint minutes-long credentials, and scope every job to the resources it touches. Break-glass admin access lives in a vault with alarms, not in a shared .env.

## Structured output or it didn't parse

CLIs evolve human formats constantly and JSON contracts deliberately. Parse JSON with schema assertions, snapshot representative outputs in tests, and upgrade CLI versions like dependencies — with a changelog read.

## Idempotency is the whole job

Loops fail midway and rerun. Check-before-create, deterministic names, and natural-key upserts make reruns boring. For steady-state resources, declarative IaC (Terraform) beats imperative CLI loops; CLIs win for operations, incidents, and ad-hoc inspection.

## Audit the actor, not just the action

Log who ran what against which resources, with CLI version recorded. When the 2 a.m. mystery resource appears, the trail should answer in minutes.

## Review questions

- Where do long-lived cloud keys still exist?
- Which scripts would duplicate resources on rerun?
- Are CLI versions pinned everywhere they run?
- Can we reconstruct who changed a resource last Tuesday?
