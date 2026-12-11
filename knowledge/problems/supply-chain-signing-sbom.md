---
schema_version: "1.0.0"
slug: "supply-chain-signing-sbom"
title: "Signed Artifacts and SBOMs That Verify"
domain: "security-engineering"
summary: "Generate a CycloneDX SBOM per artifact, sign keylessly with Sigstore/Cosign, attach SLSA provenance, and verify all three at deploy time so shipped bits trace to source."
symptoms:
  - "An incident asks 'what is in this image?' and nobody can answer without rebuilding."
  - "Artifacts in the registry cannot be tied to a commit or a CI run."
  - "A vulnerable base image is discovered weeks after it shipped everywhere."
  - "Long-lived signing keys live in CI secrets and rotate rarely, if ever."
pitfalls:
  - title: "Signing without provenance"
    detail: "A signature proves a key signed the artifact, not how it was built. Without SLSA provenance, a compromised builder can sign clean-looking malware."
  - title: "SBOM generated once, out of band"
    detail: "An SBOM produced by hand on a laptop drifts from the shipped artifact. It must be generated in the same CI job, from the same inputs."
  - title: "Verify only in CI"
    detail: "If deploy-time admission does not verify signatures and provenance, a manually pushed image bypasses the whole pipeline."
  - title: "Scanning without a gate"
    detail: "Advisory reports nobody acts on accumulate. The gate fails the build on fixable criticals; exceptions are time-boxed and recorded."
recommended_patterns:
  - "Emit a CycloneDX SBOM with Syft in the build job and store it beside the artifact."
  - "Sign keylessly with Cosign via the CI OIDC identity; record the transparency-log entry."
  - "Attach SLSA provenance binding artifact digest to workflow, commit, and builder."
  - "Fail the pipeline on OSV-Scanner/Trivy findings that are fixable; track the rest with expiry dates."
  - "Verify signature, provenance, and SBOM presence at admission before rollout."
related_resource_ids:
  - "tech:sigstore"
  - "tech:cosign"
  - "tech:slsa"
  - "tech:syft"
  - "resource:cyclonedx-specification"
  - "tech:osv-scanner"
  - "tech:trivy"
  - "tech:openssf-scorecard"
  - "tech:github-actions"
verification_checklist:
  - "Build once and confirm the SBOM lists the actual packages in the shipped artifact."
  - "Verify a signature and its Rekor entry from a clean machine with only the public identity."
  - "Confirm an unsigned or tampered image is rejected at deploy time."
  - "Confirm the gate fails on a deliberately vulnerable dependency and passes after the fix."
sources:
  - label: "Sigstore documentation"
    url: "https://docs.sigstore.dev/"
  - label: "SLSA specification"
    url: "https://slsa.dev/"
  - label: "CycloneDX specification"
    url: "https://cyclonedx.org/"
last_reviewed_at: "2026-12-11"
---

# Signed Artifacts and SBOMs That Verify

## Inventory first

An SBOM is the evidence list for an artifact. Generate it in CI with Syft from the built image or layer tree, in CycloneDX so scanners, registries, and customers can consume the same document. Store it by digest next to the artifact; a floating tag is not an identity.

## Bind artifact to builder

Cosign keyless signing ties the artifact to the CI OIDC identity that ran the job, with the Rekor transparency log as public witness. SLSA provenance adds the how: workflow definition, commit SHA, and builder identity. Together they let a verifier answer "built by this workflow from this commit" without trusting the registry's word.

## Gate on advisories with teeth

Scan the SBOM and the image with OSV-Scanner and Trivy. Fail on fixable critical and high findings; allow-list the rest with owner and expiry. Score key upstream repositories with OpenSSF Scorecard when choosing dependencies whose compromise would become your incident.

## Verify where it matters

The check that protects production runs at admission: signature valid, provenance matches the expected builder and source repo, SBOM present for the digest being deployed. CI-only verification fails the moment someone pushes by hand.

## Review questions

- Can any shipped digest be traced to commit, workflow, and builder in one lookup?
- Does the deploy path reject an unsigned image pulled from the same registry?
- How old is the oldest waived advisory, and who owns it?
- Could a stolen CI secret mint a signature that verifies? What limits that blast radius?
