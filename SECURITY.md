# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| main    | Yes       |

## Reporting a vulnerability

Please do **not** open a public issue for security vulnerabilities.

Email: **security@opsradar.co** (or use GitHub's private vulnerability reporting)

Include:
- Description of the vulnerability
- Steps to reproduce
- Affected files or components
- Potential impact
- Suggested fix (if any)

## Response timeline

- **Acknowledgment:** within 72 hours
- **Initial assessment:** within 5 business days
- **Fix or workaround:** depends on severity

## Scope

### In scope
- Catalog entry validation and schema
- MCP server input handling
- Web application (when built)
- CLI tooling

### Out of scope
- Third-party tools cataloged in `data/entries/` (we do not control their security)
- External websites linked in evidence
- User's local environment

## Policy

- No hardcoded secrets in code (use environment variables)
- All user inputs validated (Zod at UI boundaries, Ajv for catalog frontmatter)
- Error messages do not leak sensitive data
- SQL injection prevention via parameterized queries
- XSS prevention via sanitized HTML output

## Recognition

Security researchers who responsibly disclose vulnerabilities will be acknowledged
in our release notes (with permission).
