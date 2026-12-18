# Data-layer breadth research: 30+ dimensions, 2026-12-17

Date: 2026-12-17
Scope: research note only. No schema, classifier, or catalog data changed.
Method: Context.dev `web-answers` (`mode: "ultra"`, request ID
`9957d73a-aeb8-46dc-a6d5-84e59c18b29e`) plus compact `web-search` calls
(`3a8c90a4`, `a4507165`, `97eaac55`). Official standards pages and search
snippets are cited below; some standard contents were not read in full.

Question: should ToolChain target roughly 30 data-layer dimensions or more?

## Verdict

Yes, 30+ structured dimensions are defensible for the total schema, but not as
30 mandatory pass/fail gates on every record. Use a 30-dimension schema across
six groups, keep the hard Elite gate smaller, and attach deep standards
assessments as conditional modules.

## Framework evidence

| Framework                                                                                                                               | Count / structure                                          | Relevance                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html)                                                                           | 9 product-quality characteristics, with subcharacteristics | Product quality: functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility, safety                                                                                  |
| [ISO/IEC 25012:2008](https://www.iso.org/standard/35736.html)                                                                           | 15 data-quality characteristics                            | Data assets and catalog-record quality: accuracy, completeness, consistency, credibility, currentness, accessibility, compliance, confidentiality, efficiency, precision, traceability, understandability, availability, portability, recoverability |
| [OpenSSF Scorecard](https://scorecard.dev/)                                                                                             | 18 checks across 3 themes                                  | Automated security heuristics; useful module evidence, not a complete security judgment                                                                                                                                                              |
| [NIST SSDF SP 800-218 v1.1](https://csrc.nist.gov/pubs/sp/800/218/final)                                                                | 4 practice groups                                          | Secure-development process evidence                                                                                                                                                                                                                  |
| [OWASP ASVS 5.0](https://asvs.owasp.org/)                                                                                               | 17 chapters                                                | Web/service application-security requirements module                                                                                                                                                                                                 |
| [SLSA v1.2](https://slsa.dev/spec/v1.2/)                                                                                                | Source and build tracks; provenance                        | Build/source integrity evidence                                                                                                                                                                                                                      |
| [CycloneDX 1.7](https://cyclonedx.org/specification/overview/)                                                                          | 11 object-model areas                                      | SBOM, components, services, dependencies, vulnerabilities, declarations                                                                                                                                                                              |
| [SPDX 3.0](https://spdx.dev/use/specifications/)                                                                                        | Standard / ISO/IEC 5962:2021                               | License and package metadata exchange                                                                                                                                                                                                                |
| [CHAOSS metrics](https://www.chaoss.community/kbtopic/all-metrics/)                                                                     | Multiple working-group metric sets                         | Community health, risk, value, evolution                                                                                                                                                                                                             |
| [ATAM (SEI)](https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-atam/)                                               | Scenario/method-based                                      | Quality-attribute tradeoffs; query-time analysis, not fixed universal fields                                                                                                                                                                         |
| [Gartner Critical Capabilities](https://www.gartner.com/en/research/methodologies/research-methodologies-gartner-critical-capabilities) | Market-specific use cases                                  | Persona/use-case scoring, not universal schema fields                                                                                                                                                                                                |

These units are not interchangeable: characteristics, automated checks, ASVS
chapters, and BOM object areas cannot be flattened into one score.

## Proposed 30-dimension layout (6 groups x 5)

1. **Identity and ecosystem:** identity/aliases; taxonomy; runtime/manifest and
   external IDs; capability map/functional coverage; typed relationship graph.
2. **Decision fit:** engineering fit/gotchas; human/team fit; startup/business
   fit; OSS/contributor fit; risk/reversibility/exit.
3. **Commercial and legal:** pricing and pricing traps; TCO and support/enterprise
   gates; license obligations and relicense risk; legal/data terms, DPA, PII,
   subprocessors, residency; vendor viability and support lifecycle.
4. **Security and supply chain:** security execution posture; compliance and
   certifications; supply-chain/release integrity; vulnerability and disclosure
   management; privacy and AI data usage.
5. **Operations and proof:** deployment/operations model; reliability, SLA,
   incidents, backup/DR; scale/performance benchmarks; structured evaluation
   artifacts; freshness and decision validity.
6. **Knowledge and data assets:** versions/lifecycle/upgrade path; documentation
   and onboarding quality; agent/AI operability; data-asset governance; evidence
   ledger, source trust, and explicit unknowns.

## Implementation rule

- Keep the current 10 pillars as the completeness baseline.
- Use the proposed 16 pillars as the full decision-record core.
- Use 30 dimensions for schema breadth across groups and asset kinds.
- Store deep framework checks (Scorecard, SSDF, ASVS, SLSA/CycloneDX/SPDX,
  CHAOSS, ISO 25012) as conditional assessment modules with raw results,
  evidence IDs, version scope, review dates, and `applicable`/`unknown` states.
- Do not make all 30 mandatory for every record or turn them into one opaque
  aggregate score.
- Persona weightings (engineer, startup, OSS) belong in query-time profiles, not
  canonical records.
