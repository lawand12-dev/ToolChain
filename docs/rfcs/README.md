# docs/rfcs/

Request for Comments (RFCs) capture proposals **before** they become ADRs, implementation plans, or major catalog/process changes.

## When to write an RFC

- A change affects system boundaries, data contracts, public interfaces, or governance.
- Multiple valid approaches exist and trade-offs need review.
- The work is large enough that "just open a PR" would lose context.

## Lifecycle

1. **Draft** - author proposes problem, options, and recommendation.
2. **Review** - maintainers/contributors discuss.
3. **Accepted** - create an ADR in [`../adr/`](../adr/) and/or implementation plan in [`../plans/`](../plans/).
4. **Rejected / Superseded** - keep the RFC for history; record why.

## Convention

- File name: `NNNN-short-title.md` (zero-padded).
- Use [`TEMPLATE.md`](TEMPLATE.md).
- Link accepted RFCs to the resulting ADR, plan, PR, or release.

## Index

| RFC                                                | Title                                                                   | Status   | Outcome                                                                                         |
| -------------------------------------------------- | ----------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------- |
| [0001](0001-rfc-index.md)                          | RFC process and index                                                   | Accepted | This index establishes the RFC folder                                                           |
| [0002](0002-agent-native-serving.md)               | Agent-native serving, token budgets, and data depth                     | Accepted | Compact payloads, batch reads, decision tools, contract resource                                |
| [0003](0003-agent-access-and-ecosystem-graph.md)   | Schema v2.1: agent access, human fit, ecosystem graph                   | Accepted | Additive v2.1 fields, 12-category taxonomy, symmetric graph, policy-as-code                     |
| [0004](0004-elite-source-of-truth-architecture.md) | Elite 8-layer source-of-truth architecture (OSS & closed-source parity) | Accepted | Schema v2.2, OSS/SaaS Elite parity, MCP persona views, policy/founder-audit/migrate/dispute CLI |
