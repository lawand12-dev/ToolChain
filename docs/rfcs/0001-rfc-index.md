# RFC 0001: RFC Process and Index

Date: 2026-12-02
Status: accepted
Authors: @toolchain-maintainers
Reviewers: @toolchain-maintainers

## Summary

Establish `docs/rfcs/` as the place for design proposals before they become ADRs, plans, or implementation work.

## Motivation

ToolChain has ADRs for accepted decisions and plans/roadmaps for execution, but no lightweight place to capture proposals while they are still being evaluated. This creates risk of losing context or making large changes without a reviewable proposal.

## Goals

- Provide a clear proposal workflow.
- Keep accepted/rejected proposals discoverable.
- Link proposals to ADRs, plans, PRs, and releases.

## Non-goals

- Replacing ADRs. ADRs remain the record of accepted boundary decisions.
- Requiring RFCs for small fixes or routine catalog record additions.

## Proposal

- Add `docs/rfcs/README.md`, `docs/rfcs/TEMPLATE.md`, and numbered RFC files.
- Use RFCs for significant product, schema, MCP, governance, or process changes.
- When accepted, record the outcome and link to the resulting artifact.

## Alternatives considered

| Alternative            | Pros           | Cons                                                   | Why not                                          |
| ---------------------- | -------------- | ------------------------------------------------------ | ------------------------------------------------ |
| Use only ADRs          | Simple         | ADRs are for decisions, not exploratory proposals      | Missing proposal stage                           |
| Use GitHub issues only | Familiar       | Harder to version/review in-repo; context can fragment | Keep issues, but store durable proposals in docs |
| Use plans folder only  | Already exists | Plans mix execution and proposal concerns              | RFCs separate proposal from execution            |

## Impact

- **Users / agents:** Indirect; better-reviewed changes.
- **Data / schema:** No immediate schema change.
- **MCP / CLI / Web:** No immediate interface change.
- **Operations / security:** Improves review traceability.

## Rollout plan

- Add folder and template.
- Reference from `docs/README.md`.
- Use for next significant design change.

## Open questions

- None.

## Decision / outcome

- ADR: N/A (process bootstrap)
- Plan: [`../plans/ROADMAP.md`](../plans/ROADMAP.md)
- PR: initial docs structure addition
- Release: next docs update
