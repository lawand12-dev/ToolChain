# Engineering intelligence workstream

Integrated architectural specification, Context.dev provenance audit, live technical demonstrations, and implementation blueprint for transforming ToolChain into a version-aware, evidence-backed Engineering Intelligence System.

## Deliverables

|  #  | Document                                                                                 | Primary focus                                                                                                    |
| :-: | :--------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| 01  | [Resource identity and entity resolution](01_RESOURCE_IDENTITY_AND_ENTITY_RESOLUTION.md) | Canonical IDs, entity separation, `resolveEntity`, collision audit, Context.dev brand asset provenance           |
| 02  | [Canonical sources and link intelligence](02_CANONICAL_SOURCES_AND_LINK_INTELLIGENCE.md) | Link taxonomy, `canonicalizeUrl`, duplicate-link audit, link-health design, claim-type source authority          |
| 03  | [Resource knowledge models](03_RESOURCE_KNOWLEDGE_MODELS.md)                             | Shared profile, 12 implemented kind schemas, proposed `organization` kind, size caps                             |
| 04  | [Evidence and provenance model](04_EVIDENCE_AND_PROVENANCE_MODEL.md)                     | Claim-level provenance, evidence quality methodology, conflict preservation, freshness timestamps                |
| 05  | [Version-aware compatibility graph](05_VERSION_AWARE_COMPATIBILITY_GRAPH.md)             | Typed directed ontology, version ranges, `traverseCompatibilityGraph`, `findDependencyPath`, explainability      |
| 06  | [Engineering decision intelligence](06_ENGINEERING_DECISION_INTELLIGENCE.md)             | Scenario decision profiles, constraint filtering, non-winner comparison, anti-popularity separation              |
| 07  | [Resource history and adoption](07_RESOURCE_HISTORY_AND_ADOPTION.md)                     | Historical lineage model, separating volatile metrics from canonical Markdown, anti-distortion rules             |
| 08  | [Security, license, and supply chain](08_SECURITY_LICENSE_AND_SUPPLY_CHAIN.md)           | SPDX licensing, OSV.dev integration, MCP/Skill blast-radius and declared vs observed security                    |
| 09  | [Stacks and architecture recipes](09_STACKS_AND_ARCHITECTURE_RECIPES.md)                 | Curated reference stacks, operational problem playbooks, recipe validation discipline                            |
| 10  | [MCP and Agent Skill intelligence](10_MCP_AND_AGENT_SKILL_INTELLIGENCE.md)               | MCP server & Agent Skill models, per-tool descriptors, project-to-capability matching                            |
| 11  | [Change and freshness intelligence](11_CHANGE_AND_FRESHNESS_INTELLIGENCE.md)             | Separated freshness signals, `analyzeChangeImpact`, volatility-tiered review intervals, Context.dev monitors     |
| 12  | [Human and agent knowledge interfaces](12_HUMAN_AND_AGENT_KNOWLEDGE_INTERFACES.md)       | Single canonical truth across Web UI, CLI, stdio/HTTP MCP, 4-layer progressive disclosure (99.83% reduction)     |
| 13  | [Project-to-resource discovery](13_PROJECT_TO_RESOURCE_DISCOVERY.md)                     | Bidirectional discovery, 12-layer `prepareProjectBlueprint`, `detectStackConflicts`, explainable recommendations |
| 14  | [Technology comparison intelligence](14_TECHNOLOGY_COMPARISON_INTELLIGENCE.md)           | Kind-specific comparison dimensions, environment-pinned benchmarks, justified weighted matrices                  |
| 15  | [Knowledge governance and data quality](15_KNOWLEDGE_GOVERNANCE_AND_DATA_QUALITY.md)     | Schema SemVer evolution, 10-state lifecycle, epistemic trust ladder, human review and corrections                |
| 16  | [Ingestion automation and validation](16_INGESTION_AUTOMATION_AND_VALIDATION.md)         | Staged discovery/extraction, Context.dev boundaries, 8-domain automated validation matrix                        |
| 17  | [Technical demonstrations](17_TECHNICAL_DEMONSTRATIONS.md)                               | Live reproducible outputs for Demonstrations A through H against `generated/catalog.sqlite`                      |
| 18  | [Toolchain integration blueprint](18_TOOLCHAIN_INTEGRATION_BLUEPRINT.md)                 | Unified architecture map, single-source-of-truth ledger, module inventory, dependency-ordered milestones         |
| 19  | [Final synthesis and acceptance audit](19_FINAL_SYNTHESIS.md)                            | 19-point synthesis and full 20-criterion acceptance verification matrix                                          |

## Executable verification

```bash
npx tsx scripts/demo-engineering-intelligence.ts
npm run catalog -- resolve tanstack.com
npm run catalog -- conflicts tech:nextjs tech:drizzle-orm tech:prisma tech:postgresql
npm run catalog -- impact tech:postgresql --event security_advisory --advisory SIMULATED-2026-001
```
