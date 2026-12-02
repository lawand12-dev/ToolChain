# System Specification

Current system behavior and contracts for the shipped ToolChain product. These docs describe how the repository is structured and how catalog data is validated, compiled, served, and governed.

## Core

- [`overview.md`](overview.md): product boundary and runtime request flow.
- [`architecture.md`](architecture.md): system architecture index.
- [`technology-stack.md`](technology-stack.md): stack decisions and dependency versions.
- [`repository-structure.md`](repository-structure.md): monorepo layout rationale.

## Catalog

- [`catalog/data-model.md`](catalog/data-model.md)
- [`catalog/entry-format.md`](catalog/entry-format.md)
- [`catalog/kind-specific-sections.md`](catalog/kind-specific-sections.md)
- [`catalog/record-authoring.md`](catalog/record-authoring.md)
- [`catalog/search-and-compatibility.md`](catalog/search-and-compatibility.md)
- [`catalog/resource-serving.md`](catalog/resource-serving.md)
- [`catalog/categories.md`](catalog/categories.md)

## Ingestion

- [`ingestion/discovery-and-freshness.md`](ingestion/discovery-and-freshness.md)

## Interfaces

- [`interfaces/mcp-interface.md`](interfaces/mcp-interface.md)
- [`interfaces/agent-integration.md`](interfaces/agent-integration.md)

## Operations

- [`operations/trust-and-governance.md`](operations/trust-and-governance.md)
- [`operations/validation-and-scope.md`](operations/validation-and-scope.md)
