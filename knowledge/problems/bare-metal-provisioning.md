---
schema_version: "1.0.0"
slug: "bare-metal-provisioning"
title: "Bare-Metal Provisioning Without Snowflakes"
domain: "infrastructure"
summary: "Provision physical hosts reproducibly with MAAS, Foreman, iPXE netboot, and OpenBMC out-of-band control; immutable Talos nodes for Kubernetes fleets."
symptoms:
  - "Rack builds depend on one engineer's PXE folklore and happen twice a year."
  - "Nodes drift from the gold image after months of manual fixes."
  - "A headless host in a remote colo needs a plane ticket to reboot."
  - "Kubernetes nodes get SSH'd and patched by hand."
pitfalls:
  - title: "Hand-built snowflake hosts"
    detail: "Manual builds encode tribal knowledge in the machine. Provisioning must be a scripted, repeatable pipeline with tests."
  - title: "No out-of-band control"
    detail: "Without BMC/IPMI control (OpenBMC), remote recovery means physical access. Power and console access are provisioning prerequisites."
  - title: "Mutable node drift"
    detail: "SSH-patched nodes diverge invisibly. Immutable images (Talos model) rebuild rather than repair."
  - title: "PXE as an undocumented side system"
    detail: "Netboot infrastructure kept outside IaC rots silently until the next hardware refresh forces discovery."
recommended_patterns:
  - "Manage fleets with MAAS or Foreman: discovery, commissioning, OS install, and lifecycle in one system."
  - "Netboot via iPXE with signed, versioned images pulled from object storage."
  - "Require OpenBMC/IPMI out-of-band power and console for every provisioned host."
  - "For Kubernetes, prefer immutable Talos nodes rebuilt from declarative config."
related_resource_ids:
  - "tech:maas"
  - "tech:foreman"
  - "tech:ipxe"
  - "tech:openbmc"
  - "tech:talos"
  - "tech:proxmox"
  - "tech:terraform"
verification_checklist:
  - "A fresh host provisions end-to-end from discovery to handoff without manual steps."
  - "Power cycle and console access verified out-of-band for every host class."
  - "Images are versioned and signed; rollback to previous image tested."
  - "Drift detection reports any node differing from its declared image/config."
sources:
  - label: "MAAS documentation"
    url: "https://maas.io/docs"
  - label: "Foreman documentation"
    url: "https://theforeman.org/manuals/latest/"
  - label: "Talos Linux documentation"
    url: "https://www.talos.dev/"
last_reviewed_at: "2026-12-11"
---

# Bare-Metal Provisioning Without Snowflakes

## Provisioning is a pipeline, not a ritual

MAAS and Foreman turn bare metal into managed inventory: discovery, commissioning tests, image deployment, and decommissioning with an audit trail. The test of the system is provisioning a node nobody has touched, from a cold start, without undocumented steps.

## Boot from the network, sign the image

iPXE netboot chains hosts into versioned, signed images stored in object storage. PXE configuration belongs in the same repo and review process as everything else; a bootloader menu edited by hand on one server is an incident waiting for a datacenter visit.

## Out-of-band or it didn't happen

OpenBMC/IPMI gives power control and serial console independent of the host OS. Every host class gets an out-of-band recovery drill: power-cycle a wedged node without physical access before you need it at 3 a.m.

## Immutable nodes, rebuilt not repaired

For Kubernetes fleets, Talos-style immutable nodes replace SSH-and-patch drift with declarative rebuilds. Nodes that differ from their declared config get replaced, not fixed — drift detection is what makes that safe.

## Review questions

- Can a new hire provision a host from the runbook alone?
- Which hosts lack tested out-of-band recovery?
- Where does the boot loader config live, and who reviews it?
- When did a node last get rebuilt instead of patched?
