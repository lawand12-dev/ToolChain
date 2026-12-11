---
schema_version: "1.0.0"
slug: "local-container-development"
title: "Local Container Development Without Drift"
domain: "infrastructure"
summary: "Define local stacks in Docker Compose, operate clusters with kubectl, and keep environments reproducible: pinned images, healthchecks, seeded data, and one-command resets."
symptoms:
  - "Works on my machine because local images were built months ago from a dirty tree."
  - "Every developer hand-starts services in a different order."
  - "The Compose stack diverges from production topology until deploy day."
  - "A stale volume resurrects last sprint's database schema."
pitfalls:
  - title: "Floating image tags"
    detail: "'latest' changes under you. Pin images by digest or version and commit the lockfile-equivalent."
  - title: "Host-network hacks"
    detail: "host.docker.internal shortcuts and port collisions on shared laptops create 'works here' mysteries. Declare networks and ports in Compose."
  - title: "Stateful volumes without reset paths"
    detail: "Named volumes outlive code changes. Provide one-command teardown and reseed, and test it."
  - title: "Compose as production shadow"
    detail: "Compose approximates production but cannot model scaling, probes, or rolling deploys. Promote topology lessons to Kubernetes manifests early."
recommended_patterns:
  - "One Compose file (plus documented overrides) defines the whole local stack with healthchecks and depends_on conditions."
  - "Pin every image; commit lockfiles and seed scripts."
  - "Gate startup on healthchecks, not sleeps."
  - "Validate the same service definitions through kubectl/Kubernetes manifests before release."
related_resource_ids:
  - "tech:docker-compose"
  - "tech:kubectl"
  - "tech:docker"
  - "tech:podman"
  - "tech:kubernetes"
  - "tech:kind"
verification_checklist:
  - "Fresh clone: one command reaches a healthy stack with seeded data."
  - "Teardown and restart reproduces identical state."
  - "Pinned digests verified; no 'latest' in committed files."
  - "Kubernetes manifests render the same services for staging."
sources:
  - label: "Docker Compose documentation"
    url: "https://docs.docker.com/compose/"
  - label: "kubectl documentation"
    url: "https://kubernetes.io/docs/reference/kubectl/"
last_reviewed_at: "2026-12-11"
---

# Local Container Development Without Drift

## One file defines the stack

Compose with healthchecks and depends_on conditions replaces README rituals. A new hire runs one command and gets the same services, order, and seed data as everyone else. Overrides belong in documented files, not in terminal history.

## Pin images, seed data, and ports

Floating tags and mystery volumes are the two great local-drift sources. Pin digests, declare networks and ports, and make teardown-plus-reseed a tested, boring operation.

## Compose locally, Kubernetes for truth

Compose approximates production topology but cannot express probes, rolling updates, or scaling. Keep service definitions portable: generate or mirror Kubernetes manifests from the same source so staging validates what laptops run.

## Operate with kubectl discipline

When the stack graduates to clusters, kubectl habits — labels, dry-run diffs, server-side apply — carry over. Local Compose convenience must not teach operations that break declarative workflows.

## Review questions

- Can a fresh clone reach healthy state with one command?
- Which images float on latest today?
- How do you reset state, and when did someone last test it?
- Does staging run the same definitions laptops use?
