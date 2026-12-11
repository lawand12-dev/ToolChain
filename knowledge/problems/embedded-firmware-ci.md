---
schema_version: "1.0.0"
slug: "embedded-firmware-ci"
title: "Embedded Firmware CI and Hardware-in-the-Loop"
domain: "infrastructure"
summary: "Build firmware reproducibly with Zephyr/ESP-IDF/PlatformIO, unit-test on host, and gate releases with hardware-in-the-loop benches so device bugs surface before the field."
symptoms:
  - "Firmware builds on one laptop with a hand-installed toolchain and nowhere else."
  - "Bugs appear only on real hardware, weeks after the code change."
  - "A release flashes the wrong board variant and bricks a batch."
  - "Bootloaders and application images version independently with no record."
pitfalls:
  - title: "Building only on developer machines"
    detail: "Pinned SDK versions and containerized builds are the difference between reproducible and 'works on my bench'. Toolchain drift ships as field bugs."
  - title: "No host-side tests"
    detail: "Most logic (protocols, state machines) runs on host with mocks. Hardware tests are for timing, power, and peripherals — not for every function."
  - title: "Flashing by hand from /tmp"
    detail: "Manual flashing loses the firmware-to-commit binding. CI should produce signed artifacts named by commit and board target."
  - title: "One board, assumed universal"
    detail: "Variants differ in flash, peripherals, and pinouts. Build and test every shipped board configuration from one matrix."
recommended_patterns:
  - "Build with Zephyr, ESP-IDF, or PlatformIO in pinned containers; one matrix entry per board."
  - "Unit-test portable logic on host (native_posix targets, Unity/CMock-style harnesses) in every PR."
  - "Run hardware-in-the-loop benches for boot, radio, power, and peripheral smoke tests nightly and per release."
  - "Sign release images and record commit, board, and toolchain in the artifact manifest."
related_resource_ids:
  - "tech:zephyr"
  - "tech:freertos"
  - "tech:esp-idf"
  - "tech:platformio"
  - "tech:arduino"
  - "tech:github-actions"
  - "tech:docker"
verification_checklist:
  - "Clean container builds every shipped board variant from a fresh checkout."
  - "Host unit tests pass in PR CI without hardware attached."
  - "HIL bench boots latest main and runs radio/peripheral smoke tests."
  - "Release artifact manifest binds commit, board, and toolchain versions."
sources:
  - label: "Zephyr Project documentation"
    url: "https://docs.zephyrproject.org/"
  - label: "ESP-IDF documentation"
    url: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/"
  - label: "PlatformIO documentation"
    url: "https://docs.platformio.org/"
last_reviewed_at: "2026-12-11"
---

# Embedded Firmware CI and Hardware-in-the-Loop

## Reproducible builds or it didn't happen

Firmware toolchains are version-sensitive (SDK, compiler, board definitions). Pin them in containers or toolchain files and build in CI for every board variant you ship. A build that only works on the author's laptop becomes a field liability.

## Test on host what you can, on hardware what you must

Zephyr's native_posix target and host builds of ESP-IDF components let protocol parsers and state machines run in ordinary CI. Hardware-in-the-loop benches then cover what hosts cannot fake: boot time, radio behavior, sleep currents, and peripheral errata. The split keeps PR feedback fast and nightly hardware runs meaningful.

## Bind artifacts to commits and boards

Name images by board and commit, sign releases, and store a manifest tying image digest to source commit and toolchain. "Which firmware is on device 412?" must be answerable from the manifest, not from someone's Downloads folder.

## Matrix the variants

Boards that share a codebase still differ in memory maps and peripherals. The CI matrix is the shipping list: if a variant isn't built and smoke-tested, it isn't supported — say so in the release notes.

## Review questions

- Can CI build a release image from a fresh checkout with no manual setup?
- Which logic is tested on host, and which genuinely needs hardware?
- Can any field device's firmware be traced to a commit and board build?
- Which shipped boards are missing from the test matrix?
