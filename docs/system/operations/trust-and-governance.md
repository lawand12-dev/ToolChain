# Trust And Governance

## 12. Trust, provenance, and governance

Use field-level evidence states: `verified_from_official_source`, `verified_from_registry`, `observed_by_automated_check`, `editorial_inference`, `community_report`, `unknown`, `stale`, `disputed`. Keep these distinct. A registry badge, signed package, source repository, popularity count, or Scorecard result is a limited signal and never a general “safe” label.

For each MCP server/skill/tool, report what is known about publisher identity, source revision, permissions/data access, scripts/network behavior if inspected, advisories, and verification date. If the artifact was not executed or sandbox-reviewed, say `execution_verified:false`. Do not run third-party source during ingestion. Use separate isolated jobs for any future dynamic analysis; never treat dynamic inspection as complete security certification.

Human review is required for suitability and trust interpretation. Contributors submit a source-backed diff; automated checks validate structure, source reachability, source-tier authority (`npm run check:trust`), identity uniqueness, and known advisory/version matching. Maintainers publish corrections/rejections with reasons and preserve record history. Establish a contributor license/provenance policy and do not copy full documentation or skill contents unless license permits.

See [`source-trust-and-data-rules.md`](source-trust-and-data-rules.md) for the enforceable source-tier classification rules, domain blocklist, claim-to-source matrix, and `elite` completeness criteria.
