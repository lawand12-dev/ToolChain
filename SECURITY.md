# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| `2.x`   | Yes       |
| `< 2.0` | No        |

Security fixes land on `main` and the latest `2.x` release. There are no maintained release branches yet.

## Reporting a vulnerability

Please do **not** open a public issue for a security vulnerability.

- Email: **lawandsoran110@gmail.com**
- Or use GitHub's private vulnerability reporting:
  <https://github.com/lawand12-dev/ToolChain/security/advisories/new>

Include:

- A description of the vulnerability
- Steps to reproduce
- Affected files or components
- Potential impact
- A suggested fix, if you have one

## Response timeline

- Acknowledgment: within 72 hours
- Initial assessment: within 5 business days
- Fix or workaround: depends on severity

## Scope

### In scope

- Catalog schema and validation
- The build pipeline and generated SQLite/JSON output
- MCP server input handling and tool contracts
- The local web server and web UI
- The CLI and local project-choice storage

### Out of scope

- Third-party tools cataloged in `knowledge/resources/` — we do not control their security
- External websites linked in evidence
- A user's local machine or network configuration
- Vulnerabilities that require a compromised local account

## Security practices

- No hardcoded secrets; use environment variables.
- Validate input at boundaries (Zod for app input, Ajv for catalog records).
- Do not leak sensitive data in error messages.
- Use parameterized SQL queries.
- Sanitize rendered HTML.
- The local web server binds only to `127.0.0.1`.
- The MCP server is read-only and makes no outbound calls during a user query.
- Dependencies are audited in CI (`npm audit --audit-level=high`), monitored weekly by Dependabot, and scanned with CodeQL.

## Recognition

Responsible disclosures will be acknowledged in release notes with your permission.
