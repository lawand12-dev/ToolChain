# docs/plans/

Execution plans and roadmap tracking for ToolChain.

## Structure

- [`ROADMAP.md`](ROADMAP.md) — active product roadmap and milestones.
- [`100x-to-1000x-strategy.md`](100x-to-1000x-strategy.md) — product-first depth, Context.dev OAuth live layer, OS-plane strategy, and 4 moat multipliers.
- [`distribution-launch-kit.md`](distribution-launch-kit.md) — prepared release/registry launch kit (gated on explicit publish approval).
- [`archive/`](archive/) — completed and superseded plans preserved for historical context.
- [`TEMPLATE.md`](TEMPLATE.md) — template for new plan documents.

> **Current architecture spec:** See [`../rfcs/0004-elite-source-of-truth-architecture.md`](../rfcs/0004-elite-source-of-truth-architecture.md) for the active 8-layer, 32-dimension Elite architecture (OSS & Closed-Source parity, taxonomy/graph governance, and MCP persona slices). Note: the standalone firewall surface was removed in Dec 2026, and public evals/benchmarks are deferred until the core product is built.

## Convention

- Use `docs/plans/` for active execution plans only (scope, milestones, tasks, risks, verification).
- Use [`../rfcs/`](../rfcs/) for architecture proposals before acceptance.
- Use [`../adr/`](../adr/) for accepted system boundary decisions.
- Use [`../research/`](../research/) for saved external/internal research notes so findings are never re-researched.
- Move completed or superseded plans to [`archive/`](archive/) and record why below.

## Active plans

| Plan                                                     | Status | Scope                                                                                                                                       |
| :------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| [ROADMAP.md](ROADMAP.md)                                 | Active | Product roadmap, milestones, and serving strategy                                                                                           |
| [100x-to-1000x-strategy.md](100x-to-1000x-strategy.md)   | Active | Repo-aware depth, Context.dev live layer, OS daemon, Founder Stack Audit, `toolchain.policy.yaml`, Migration Playbooks, `toolchain dispute` |
| [distribution-launch-kit.md](distribution-launch-kit.md) | Gated  | Release & MCP Registry launch checklist (waits for explicit publish approval)                                                               |

## Archived plans (completed or superseded)

| Plan                                                                                                   | Status     | Outcome / Superseded by                                                                                                                       |
| :----------------------------------------------------------------------------------------------------- | :--------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| [archive/principal-decision-intelligence.md](archive/principal-decision-intelligence.md)               | Superseded | Folded into [RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md) (`capabilities[]`, reversibility, validation spikes)               |
| [archive/agent-readiness-and-relationship-graph.md](archive/agent-readiness-and-relationship-graph.md) | Superseded | Schema v2.1 landed; firewall dropped; graph & parity superseded by [RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md)             |
| [archive/perfect-record-factory.md](archive/perfect-record-factory.md)                                 | Superseded | v2.0 baseline & waves A–E completed Dec 2026; superseded by v2.1 gate + [RFC 0004](../rfcs/0004-elite-source-of-truth-architecture.md)        |
| [archive/competitor-analysis-agent-gate.md](archive/competitor-analysis-agent-gate.md)                 | Superseded | Pre-firewall-removal competitor/gate plan; superseded by [competitor-landscape-2026-12-18.md](../research/competitor-landscape-2026-12-18.md) |
| [archive/beta-agent-value-expansion.md](archive/beta-agent-value-expansion.md)                         | Completed  | Beta B1–B12 shipped 2026-12-11                                                                                                                |
| [archive/100x-speed-tokens-features.md](archive/100x-speed-tokens-features.md)                         | Completed  | Speed/token/feature rounds shipped 2026-12-11                                                                                                 |
| [archive/pre-coding-product-blueprint.md](archive/pre-coding-product-blueprint.md)                     | Completed  | Historical v1 blueprint                                                                                                                       |
| [archive/repo-first-public-launch-plan.md](archive/repo-first-public-launch-plan.md)                   | Superseded | Replaced by `distribution-launch-kit.md`                                                                                                      |
