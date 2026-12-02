# Open Source Best Practices

This document defines best practices for cataloging and evaluating open source tools in the ToolChain catalog. It synthesizes patterns from context.dev's production standards, our own DESIGN.md contract, and industry-wide open source practices.

## 1. Tool evaluation criteria

Every open source tool entry must address these dimensions:

| Dimension     | What to check                                           | Evidence source                   |
| ------------- | ------------------------------------------------------- | --------------------------------- |
| License       | SPDX identifier, OSI-approved, compatibility            | Repository LICENSE file           |
| Maintenance   | Release cadence, issue response time, last release date | GitHub releases, issues           |
| Community     | Stars, forks, contributors, Discord/Slack activity      | GitHub, community platforms       |
| Documentation | Quickstart, API reference, examples, changelog          | docs site, README                 |
| Security      | Advisories, vulnerability policy, SLA                   | Security advisories, trust center |
| Compliance    | SOC2, GDPR, HIPAA, etc.                                 | Trust center, compliance page     |
| Self-hostable | Can run on your own infrastructure                      | Hosting docs, Docker files        |
| API first     | Primary interface is an API, not a UI                   | API docs, SDK availability        |
| Pricing       | Free tier, paid plans, usage limits                     | Pricing page                      |

## 2. Open source license classification

Use SPDX identifiers consistently:

| SPDX         | Meaning                   | Commercial use | Modification | Distribution      | Patent grant |
| ------------ | ------------------------- | -------------- | ------------ | ----------------- | ------------ |
| MIT          | Permissive                | Yes            | Yes          | Yes               | No explicit  |
| Apache-2.0   | Permissive + patent grant | Yes            | Yes          | Yes               | Yes          |
| GPL-3.0      | Copyleft                  | Yes            | Yes          | Yes (must share)  | Yes          |
| AGPL-3.0     | Network copyleft          | Yes            | Yes          | Yes (network use) | Yes          |
| BSD-3-Clause | Permissive                | Yes            | Yes          | Yes               | No explicit  |
| ISC          | Permissive (like MIT)     | Yes            | Yes          | Yes               | No           |
| Unlicense    | Public domain             | Yes            | Yes          | Yes               | No           |
| Proprietary  | Closed source             | Varies         | Varies       | Varies            | Varies       |

For catalog entries, `license.spdx` should match the repository's LICENSE file exactly.

## 3. Maintenance health signals

A tool is considered "actively maintained" if it meets at least 3 of these 5 signals:

- Release within the last 6 months
- Issues responded to within 30 days
- At least 10 contributors
- Documented security policy
- Public roadmap or changelog

If a tool meets fewer than 3, mark `lifecycle.status` as `stale` and list concerns in `profile.unknowns`.

## 4. Documentation standards

Every open source tool should have:

1. **README** — One-line summary, installation, quick example
2. **Quickstart guide** — 5-minute path to first success
3. **API reference** — Complete parameter and response documentation
4. **Examples** — Copy-paste code for common use cases
5. **Changelog** — Version history with breaking changes called out
6. **Security policy** — How to report vulnerabilities
7. **Contributing guide** — How to submit issues and PRs

## 5. SDK and language support

List all officially supported SDK languages in `profile.sdk_languages`. A tool with first-class SDKs in the user's stack gets a higher fit signal.

Unsupported languages should not be listed — don't infer community SDKs as official support.

## 6. Pricing transparency

For open source tools with commercial offerings:

| Field                  | Requirement                                                     |
| ---------------------- | --------------------------------------------------------------- |
| `pricing.model`        | `open_source` if fully free, `free_tier` if limited free + paid |
| `pricing.summary`      | Human-readable one-liner                                        |
| `pricing.source_url`   | Official pricing page URL                                       |
| `pricing.checked_at`   | Date pricing was last verified                                  |
| `pricing.evidence_ids` | Evidence backing pricing claims                                 |

Never guess pricing. If unknown, write `unknown` and list it in `profile.unknowns`.

## 7. Self-hosting assessment

For tools that offer self-hosting:

- Document Docker or binary installation
- List required infrastructure (database, cache, storage)
- Note any features unavailable in self-hosted mode
- Set `profile.categories` to include `self-hostable`

For hosted-only tools, explicitly state this in `profile.avoid_when`.

## 8. Security and compliance

Open source tools handling user data should document:

- **Security advisories** — Public disclosure process
- **Compliance** — SOC2, GDPR, HIPAA if applicable
- **SLA** — Uptime guarantee and support response time
- **Data residency** — Regions where data is stored
- **Zero data retention** — Whether request content is logged

For catalog entries, add compliance to `api.compliance` and SLA to `api.sla`.

## 9. API stability and versioning

Follow context.dev's API stability policy:

- **Versioned API** — Breaking changes ship under a new version path (e.g., `/v2`)
- **Deprecation notice** — At least 90 days before removing a version
- **Changelog** — Public, versioned changelog
- **SDK pinning** — Pin SDK versions in production; review changelog before upgrading

For catalog entries, record `api.rest_endpoint` with version path and note deprecation policy in `profile.unknowns` if unclear.

## 10. Agent-readiness

For tools used by AI coding agents:

- **MCP server** — Official or community MCP server available
- **Agent skill** — Documented skill that teaches agents how to use the tool
- **CLI** — Command-line interface for scripting
- **Clean output** — Markdown or typed JSON suitable for prompts and RAG
- **Authentication flow** — Agent self-service signup (e.g., context.dev's `auth.md`)

For catalog entries, add `api.cli_commands` and note MCP/skill availability in `profile.categories` (`ai-agent-skill` if applicable).

## 11. Production checklist (from context.dev)

Before recommending an open source tool for production:

1. **Test with representative data** — Success case, empty result, unreadable target
2. **Keep credentials on the server** — Secret manager, least-privilege API keys
3. **Validate results** — Check `success` fields, handle empty lists, missing fields
4. **Set cache freshness** — `maxAgeMs: 0` for fresh data, older for static content
5. **Bound work and retries** — Timeouts, crawl scope, concurrent work caps, exponential backoff
6. **Reduce transfer size** — Request only needed outputs, use compression
7. **Observe the integration** — Record request_id, latency, status codes, error codes
8. **Pin SDK versions** — Review changelog before upgrading

## 12. Catalog entry quality bar

Before merging a catalog entry, verify:

- [ ] All fields filled (no blanks; use `null` or `[]` for unknown)
- [ ] Every factual claim has an evidence ID
- [ ] Evidence URLs are accessible and official
- [ ] Unknowns are listed explicitly
- [ ] No unexplained quality scores or "best" badges
- [ ] License SPDX matches repository LICENSE
- [ ] Pricing source URL is official
- [ ] `primary_category` is one of the 9 slugs in `knowledge/taxonomy/categories.yaml`
- [ ] `subcategory` exists under that category in `knowledge/taxonomy/categories.yaml`
- [ ] Every tag exists in `knowledge/taxonomy/tags.yaml`
- [ ] File path matches `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`
- [ ] `npm run validate` passes locally
- [ ] No hardcoded secrets in code or examples
- [ ] No `console.log` in code examples
- [ ] Code examples are copy-paste runnable

## 13. Anti-patterns to avoid

| Anti-pattern              | Why it's bad                          | Correct approach                  |
| ------------------------- | ------------------------------------- | --------------------------------- |
| Universal "best" badge    | No tool is best for everyone          | List fit signals and use cases    |
| Unexplained match score   | Users can't verify the math           | Show evidence and fit signals     |
| Guessed pricing           | Users may be surprised by cost        | Mark as `unknown` if unverified   |
| Missing unknowns          | Hidden risks surface later            | List unknowns explicitly          |
| Community SDK as official | May be unmaintained or insecure       | List only official SDKs           |
| No security policy        | Users don't know how to report issues | Document vulnerability disclosure |
