---
schema_version: "2.0.0"
id: tech:ecto
record_revision: 1
kind: library
name: "Ecto"
summary: "Elixir data-mapping and language-integrated query library providing schemas, changesets, composable queries, and repositories over SQL adapters."
primary_category: data-systems
subcategory: orms-query-builders
tags: ["orm", "sql", "open-source", "typed", "postgresql", "mysql", "sqlite"]
maintainer:
  name: "Ecto contributors"
  type: community
  url: "https://github.com/elixir-ecto/ecto"
external_ids:
  context7_id: "/elixir-ecto/ecto"
  github_repo: elixir-ecto/ecto
links:
  official_site: "https://hexdocs.pm/ecto"
  documentation: "https://hexdocs.pm/ecto/getting-started.html"
  repository: "https://github.com/elixir-ecto/ecto"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Ecto is Apache-2.0 open source; database servers and adapter packages are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Elixir", "SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "3.4.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-05-01'
    - major: '1'
      status: eol
      released_at: '2015-08-25'
      snapshot_path: "knowledge/versions/tech-ecto/1.md"
      migration_url: "https://hex.pm/api/packages/ecto"
    - major: '2'
      status: unknown
      released_at: '2016-06-21'
    - major: '3'
      status: current
      released_at: '2018-10-29'
fit:
  use_when:
    - {statement: "Elixir services need schemas, changesets, and a Repo pattern with composable type-aware queries.", evidence_ids: ["ev-002"]}
    - {statement: "You want validation and data mapping decoupled from any single database through pluggable adapters.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a database server bundled with the library; Ecto requires separate adapters and database processes.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Schemas and changesets add upfront modelling, at the cost of safer casting, validation, and query composition.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:elixir, relation: requires, status: conditional, conditions: "Ecto is an Elixir library fetched with Mix dependencies and compiled on the Erlang/Elixir runtime.", evidence_ids: ["ev-002"]}
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Ecto connects to PostgreSQL via Ecto.Adapters.Postgres in ecto_sql with the Postgrex driver.", evidence_ids: ["ev-001"]}
  - {target_id: tech:mysql, relation: works_with, status: conditional, conditions: "Ecto connects to MySQL via Ecto.Adapters.MyXQL in ecto_sql with the MyXQL driver.", evidence_ids: ["ev-001"]}
  - {target_id: tech:sqlite, relation: works_with, status: conditional, conditions: "Ecto connects to SQLite via the Ecto.Adapters.SQLite3 adapter package.", evidence_ids: ["ev-001"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "database_credentials"]
  trust_notes: "Ecto runs in-process with database credentials; build queries through the Ecto.Query API with bound parameters and keep credentials in runtime config."
lock_in:
  level: low
  notes: "Apache-2.0 Elixir library over standard SQL databases; schemas and changesets are application code."
evidence:
  - {id: ev-001, claim: "Ecto GitHub repository states Ecto is licensed under the Apache License, Version 2.0, and lists SQL database adapters.", source_url: "https://github.com/elixir-ecto/ecto", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Ecto documentation describes schemas, changesets, queries, and repositories for Elixir data mapping.", source_url: "https://hexdocs.pm/ecto", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms elixir-ecto/ecto latest stable version 3.4.5 (accessed 2026-12-12).","source_url":"https://github.com/elixir-ecto/ecto/releases/tag/v3.4.5","source_tier":"tier2_registry_advisory","version_scope":"3.4.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ecto: versions.tracked_majors (source: https://hex.pm/api/packages/ecto).'
    source_url: https://hex.pm/api/packages/ecto
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://hex.pm/api/packages/ecto). hex releases: major 0 last published 2015-08-15; major 3 first published 2018-10-15; zero publishes since || hex releases: major 1 last p…'
    source_url: https://hex.pm/api/packages/ecto
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "ecto_sql and per-database adapter version compatibility were not verified in this record."
spec:
  package_ecosystem: "Hex"
  package_name: "ecto"
  install_command: "Add {:ecto, \"~> 3.0\"} to mix.exs"
  module_formats: ["hex"]
  runtime_requirements: "Elixir and Erlang/OTP with an adapter such as ecto_sql for SQL databases"
---

# Ecto

## Overview
Ecto is a toolkit for data mapping and language-integrated query in Elixir. Schemas map structs to database tables, changesets cast and validate external parameters, composable queries build database queries, and a Repo executes them through a configured adapter such as PostgreSQL.

## When to use
- Elixir services need schemas, changesets, and a Repo pattern with composable type-aware queries.
- You want validation and data mapping decoupled from any single database through pluggable adapters.

## When to avoid
- You need a database server bundled with the library; Ecto requires separate adapters and database processes.

## Installation and setup
Add `{:ecto, "~> 3.0"}` to the dependencies in `mix.exs`, plus an adapter such as `ecto_sql`, then fetch dependencies:
```bash
mix deps.get
```

## Configuration and usage
Define a schema and query it through a Repo configured with a database adapter:
```elixir
defmodule Sample.Weather do
  use Ecto.Schema
  schema "weather" do
    field :city, :string
    field :temp_lo, :integer
    field :temp_hi, :integer
  end
end
import Ecto.Query
Weather |> where(city: "Oslo") |> Repo.all()
```

## Limitations and trade-offs
- Schemas and changesets add upfront modelling, at the cost of safer casting, validation, and query composition.
- Ecto core has no SQL driver; production database access needs `ecto_sql` plus a driver such as Postgrex.

## Security and trust
- Ecto runs in-process with database credentials; build queries through the Ecto.Query API with bound parameters, keep credentials in runtime config, and cast only permitted fields via changesets.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin Ecto and adapter versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. ecto_sql and per-database adapter version compatibility were not verified in this record.
