---
schema_version: "2.0.0"
id: tech:firebase
record_revision: 2
kind: cloud_service
name: "Firebase"
summary: "Google backend platform bundling Firestore document database, authentication, storage, and hosting APIs for web and mobile applications."
primary_category: data-systems
subcategory: nosql-databases
tags: ["baas", "managed-saas", "nosql", "auth", "serverless"]
maintainer:
  name: "Google"
  type: company
  url: "https://firebase.google.com"
links:
  official_site: "https://firebase.google.com"
  documentation: "https://firebase.google.com/docs/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Firebase is a proprietary Google hosted platform; plan limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: No-cost (Spark plan)
      price_usd_month: null
      summary: No-cost plan with generous no-cost usage limits; no payment method needed. Service-specific quotas apply, including Firestore and Realtime Database limits shown on the page.
    - name: Pay as you go (Blaze plan)
      price_usd_month: null
      summary: Usage-based billing; no-cost usage from the Spark plan is included, and eligible users may get $300 in free credit. Charges vary by service and usage.
platforms: ["cloud", "browser", "ios", "android"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You are building a web or mobile app that can run directly against managed backend services and client SDKs.", evidence_ids: ["ev-002"]}
    - {statement: "You want integrated document storage, auth, and file storage without running servers.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a portable, self-hostable database engine or full control over data placement and query model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Firestore's document/query model and security rules shape application architecture and can lock in data modeling.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:supabase, relation: alternative_to, status: conditional, conditions: "Both are backend-as-a-service platforms; Firebase is Google-hosted while Supabase centers on managed PostgreSQL.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws-amplify", relation: "alternative_to", conditions: "Both bundle hosted backend services for web and mobile apps; Firebase centers on Firestore while Amplify centers on AWS services.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "tech:flutter", relation: "works_with", conditions: "Flutter apps commonly use Firebase through the official FlutterFire plugins for Firestore, Auth, and Storage.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: remote_api
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "cloud_account_credentials"]
  trust_notes: "Design Firestore security rules as your authorization boundary and restrict API keys by app and platform rules."
lock_in:
  level: high
  notes: "Firestore data model, security rules, and client SDKs bind the application to Google's platform."
evidence:
  - {id: ev-001, claim: "Google describes Firebase as a platform of hosted backend services including Firestore, Authentication, and Storage.", source_url: "https://firebase.google.com/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Firebase documentation covers Firestore, Authentication, Storage, Functions, and the local emulator suite.", source_url: "https://firebase.google.com/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "Official Firebase Terms of Service govern use of Firebase hosted backend services."
    source_url: "https://firebase.google.com/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:firebase: pricing.tiers (source: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).'
    source_url: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Firebase is classified cloud_service rather than database_engine because it bundles multiple hosted services beyond a database engine."
  - "Firebase plan limits and pricing were not verified in this record."
spec:
  service_model: "baas"
  self_hostable: false
  api_styles: ["REST", "gRPC", "Client SDKs"]
  auth_methods: ["Google OAuth", "API keys", "Firebase Authentication"]
---

# Firebase

## Overview
Firebase is Google's backend-as-a-service platform bundling Cloud Firestore, Authentication, Storage, and hosting. Client SDKs connect applications directly to hosted services secured by per-service rules.

## When to use
- You are building a web or mobile app that can run directly against managed backend services and client SDKs.
- You want integrated document storage, auth, and file storage without running servers.

## When to avoid
- You need a portable, self-hostable database engine or full control over data placement and query model.

## Installation and setup
```bash
npm install -g firebase-tools
```

## Configuration and usage
```bash
firebase emulators:start --only firestore,auth
```

## Limitations and trade-offs
- Firestore's document/query model and security rules shape application architecture and can lock in data modeling.
- Costs scale with reads, writes, and storage; unbounded client queries can create surprising bills.

## Security and trust
- Design Firestore security rules as your authorization boundary and restrict API keys by app and platform rules.
- Scope cloud credentials narrowly and audit access logs for the hosted account.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted platform; service versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Google product page | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Firebase is classified cloud_service rather than database_engine because it bundles multiple hosted services beyond a database engine. Firebase plan limits and pricing were not verified in this record.
