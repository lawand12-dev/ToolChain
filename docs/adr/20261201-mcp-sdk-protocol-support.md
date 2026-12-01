# ADR: MCP SDK and protocol support window

- **Status:** Accepted
- **Date:** 2026-12-01
- **Related:** `docs/adr/20261201-toolchain-rename-and-stack-upgrade.md`, `docs/system/interfaces/mcp-interface.md`

## Context

Toolchain currently depends on `@modelcontextprotocol/sdk` 1.32.2. Context.dev
research on 2026-12-01 found the official TypeScript SDK's 2.x release line and
the MCP specification revision 2026-07-28. The SDK repository states that its
1.x branch will receive bug fixes and security updates for at least six months
after the v2 release on 2026-07-27.

A local stdio handshake against the current build requested 2026-07-28 and
negotiated down to 2025-11-25. This confirms that the current package does not
negotiate the latest protocol revision. Toolchain must not describe SDK 1.32.2
as the current SDK or claim latest-spec compatibility.

## Decision

- Keep the existing v1 SDK pinned for this change. A major SDK migration changes
  package boundaries and server APIs and needs a separate implementation and
  integration review.
- Record 2025-11-25 as the protocol revision exercised by CI for the current
  server. The CI smoke test asserts the initialize response, protocol revision,
  and server identity.
- Treat migration to the official v2 SDK packages and protocol 2026-07-28 as a
  pre-release requirement. Re-evaluate the official migration guide, SDK
  support, client interoperability, and transport behavior during that work.
- Keep compatibility claims scoped to protocol tests and named clients that
  were actually exercised.

## Evidence

- [Official TypeScript SDK releases](https://github.com/modelcontextprotocol/typescript-sdk/releases)
- [Official SDK migration guide](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/migration/upgrade-to-v2.md)
- [MCP 2026-07-28 specification](https://modelcontextprotocol.io/specification/2026-07-28)
- Local stdio handshake: request 2026-07-28; response negotiated 2025-11-25;
  server identity `toolchain-catalog`; verified 2026-12-01.

## Consequences

- The current MCP implementation is compatible with the revision verified by
  CI, but it does not yet support the latest published MCP revision.
- The release must not claim current-spec support until the v2 migration and
  interoperability checks are complete.
- The migration is time-sensitive because official v1 support is promised for
  at least six months from 2026-07-27, through at least 2027-01-27.
