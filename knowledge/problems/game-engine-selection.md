---
schema_version: "1.0.0"
slug: "game-engine-selection"
title: "Choosing a Game Engine by Constraint"
domain: "application-engineering"
summary: "Pick Unity, Unreal, Godot, Phaser, Three.js, Bevy, Defold, or LÖVE from platform targets, team language, and runtime fees — then prototype the core loop before committing."
symptoms:
  - "The team burns a quarter evaluating editors instead of prototyping gameplay."
  - "A browser game ships with a native-only engine and mobile performance collapses."
  - "Runtime fees or store policies surprise finance mid-production."
  - "The chosen engine's language fights the team's existing skills."
pitfalls:
  - title: "Choosing by graphics demo"
    detail: "Sizzle reels measure the engine vendor's team, not yours. Prototype your core loop, your art pipeline, and your worst device."
  - title: "Ignoring deployment targets"
    detail: "Web, mobile, console, and VR exports differ sharply across engines. A missing export path discovered in month six ends the project."
  - title: "Over-buying the engine"
    detail: "A 2D web game does not need a photorealistic native engine; a VR title will not fit in a browser framework. Right-size the tool."
  - title: "License and fee surprises"
    detail: "Per-seat, per-install, and revenue-based terms change the economics as the game succeeds. Read the current terms before the hit, not after."
recommended_patterns:
  - "Shortlist by required platforms and team language first (C#, C++, GDScript, TypeScript, Rust, Lua)."
  - "Time-box a core-loop prototype in the top two candidates on the weakest target device."
  - "Price the license at your success-case revenue, not today's zero."
  - "Prefer MIT/open engines (Godot, Bevy, Phaser, LÖVE) when budgets or longevity matter most."
related_resource_ids:
  - "tech:unity"
  - "tech:unreal"
  - "tech:godot"
  - "tech:phaser"
  - "tech:threejs"
  - "tech:babylonjs"
  - "tech:bevy"
  - "tech:defold"
  - "tech:love2d"
verification_checklist:
  - "Core-loop prototype runs on the weakest target device at acceptable frame rates."
  - "Export path to every required platform is proven, including store/console requirements."
  - "License cost modeled at projected revenue tiers, with terms checked this quarter."
  - "Team can hire or ramp in the engine's language and toolchain."
sources:
  - label: "Godot Engine documentation"
    url: "https://docs.godotengine.org/"
  - label: "Unity Manual"
    url: "https://docs.unity.com/ual/en-us"
  - label: "Phaser documentation"
    url: "https://docs.phaser.io/"
last_reviewed_at: "2026-12-11"
---

# Choosing a Game Engine by Constraint

## Platforms and language first

The shortlist is decided by where the game must run and what the team can write fluently: Unity (C#) spans mobile/desktop/console with a huge asset ecosystem; Unreal (C++) targets photorealistic native titles; Godot (GDScript/C#) is MIT-licensed and light; web-first titles fit Phaser (2D), Three.js/Babylon.js (3D), or Bevy (Rust); tiny embedded and jam projects fit Defold or LÖVE.

## Prototype the loop, on the worst device

Two candidates, one week each: implement the core loop, the art import path, and saving/loading, then run it on the weakest device you intend to support. Engine evaluation by feature list is how teams pick the tool whose editor they fight for a year.

## Price success, not launch

Runtime-fee and per-seat models are cheapest at zero revenue and most expensive exactly when the game works. Model license cost at your plausible revenue tiers and re-check terms quarterly — vendors change them.

## Mind the exit

Open engines (Godot, Bevy, Phaser, LÖVE) reduce lock-in across decades-long projects and make archival possible. Commercial engines repay their fees with tooling, asset stores, and console pipelines. Choose consciously which risk you prefer.

## Review questions

- Which platform export could kill this project, and have we proven it?
- What did the core-loop prototype cost in each candidate?
- What does the license cost at 10x expected revenue?
- Can the team hire for this engine's language here?
