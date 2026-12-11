---
schema_version: "2.0.0"
id: "tech:go"
record_revision: 1
kind: "language"
name: "Go"
aliases:
  - "Golang"
summary: "Statically typed, compiled language designed for concurrent network services and infrastructure tooling with goroutines, channels, fast compilation, and static binaries."
primary_category: "foundations"
subcategory: "languages"
tags:
  - "open-source"
  - "go"
  - "typed"
  - "memory-safe"
  - "systems-programming"
  - "webassembly"
maintainer:
  name: "The Go Authors"
  type: "community"
  url: "https://go.dev"
external_ids:
  context7_id: "/golang/go"
  github_repo: "golang/go"
  wikidata_qid: "Q37227"
links:
  official_site: "https://go.dev"
  documentation: "https://go.dev/doc/"
  repository: "https://github.com/golang/go"
  changelog: "https://go.dev/doc/devel/release"
  security_advisories: "https://vuln.go.dev"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source compiler, standard library, and toolchain."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "wasm"
  - "cloud"
  - "cross-platform"
languages:
  - "Go"
software_status:
  state: "active"
  replaced_by: null
  note: "Semi-annual major release cadence with Go 1 compatibility guarantee and two active release branches."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.27.4"
  lts: null
  tracked_majors:
    - major: "1.26"
      status: "supported"
      released_at: "2026-02-10"
      eol_at: null
      snapshot_path: null
      migration_url: "https://go.dev/doc/devel/release"
fit:
  use_when:
    - statement: "You are building network services, API gateways, CLIs, or cloud-native controllers that need fast compile times, low memory overhead, and single-binary deployment."
      evidence_ids:
        - "ev-002"
    - statement: "Your team values a cohesive standard library (net/http, testing, crypto, json) and lightweight goroutine concurrency over complex type-system features."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "Your workload requires zero-GC deterministic real-time latency, manual memory control, or bare-metal embedded targets better suited to Rust or C."
      evidence_ids:
        - "ev-002"
    - statement: "You are building browser-first interactive UI applications or Python-native machine learning training pipelines."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Deliberately minimal language syntax and explicit error returns reduce hidden control flow at the cost of repetitive error-handling boilerplate."
      evidence_ids:
        - "ev-002"
    - statement: "Tracing garbage collection keeps concurrency ergonomic while introducing bounded pause and memory headroom trade-offs compared to ownership-based languages."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:rust"
    relation: "alternative_to"
    source_version_range: ">=1.20"
    target_version_range: ">=1.70"
    conditions: "Go prioritizes faster compile times and simpler GC-backed concurrency; Rust prioritizes zero-GC performance and compile-time memory safety."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=1.20"
    target_version_range: null
    conditions: "Statically linked Go binaries (CGO_ENABLED=0) package cleanly into minimal scratch or distroless Docker images."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kubernetes clusters are built and operated with Go-based control-plane software."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required:
    - "native_compiler_toolchain"
  trust_notes: "Run govulncheck against vuln.go.dev in CI to detect reachable vulnerabilities in standard library and module dependencies; verify go.sum checksums via sum.golang.org."
evidence:
  - id: "ev-001"
    claim: "Go compiler, runtime, and standard library are distributed under the BSD-3-Clause license."
    source_url: "https://github.com/golang/go/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Go documentation details static compilation, goroutines, channels, garbage collection, modules, and the Go 1 compatibility promise."
    source_url: "https://go.dev/doc/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Go cross-compilation and static binary builds support minimal container deployment workflows."
    source_url: "https://go.dev/doc/install/source"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official Go tutorial introduces writing, building, and testing a first Go module."
    source_url: "https://go.dev/doc/tutorial/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Exact support end dates for upcoming 1.28+ release branches depend on the semi-annual release schedule."
spec:
  paradigms:
    - "imperative"
    - "concurrent"
    - "procedural"
  typing_discipline: "static, strong, structural interfaces, generics"
  memory_model: "concurrent tri-color mark-and-sweep garbage collection with value-type stack allocation"
  execution_modes:
    - "ahead_of_time_native"
    - "webassembly"
  standard_body: "Go Project"
  package_ecosystems:
    - "Go Modules (proxy.golang.org)"
  interop_targets:
    - "C ABI (cgo)"
    - "WebAssembly (js/wasm and wasip1/wasm)"
  edition_or_spec: "Go 1 Language Specification"
---

# Go

## Overview
Go is a statically typed, ahead-of-time compiled programming language created for networked services, distributed infrastructure, and command-line utilities. It pairs fast incremental compilation and cross-platform static binary builds with a built-in scheduler for lightweight goroutines, structured `context` cancellation, and a comprehensive standard library.

## When to use
- High-concurrency HTTP/gRPC microservices, proxies, operators, and developer CLIs where predictable memory use and sub-second container startup matter.
- Teams onboarding engineers across repositories that value uniform formatting (`gofmt`), built-in testing (`go test`), and minimal framework churn.
- Containerized production deployments targeting tiny `scratch` or distroless images without bundling an interpreter or VM.

## When to avoid
- Hard real-time systems, OS kernels, or ultra-low-latency audio/trading engines where any garbage-collection overhead is unacceptable.
- Data science notebooks, deep learning model training, or browser-side interactive web apps.

## Installation and setup
Install via the official tarball or system package manager, then verify the toolchain:

```bash
go version
mkdir hello-service && cd hello-service
go mod init example.com/hello-service
```

Cross-compile a static Linux binary for container deployment:

```bash
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o bin/server ./cmd/server
```

## Configuration and usage
A minimal HTTP service using the standard library `net/http` router and graceful shutdown:

```go
package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]bool{"ok": true})
	})

	srv := &http.Server{
		Addr:              ":8080",
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server failed: %v", err)
		}
	}()

	<-ctx.Done()
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	_ = srv.Shutdown(shutdownCtx)
}
```

## Limitations and trade-offs
- **cgo overhead:** Calling C libraries through `cgo` complicates cross-compilation, disables pure-static defaults, and adds per-call thread transition overhead.
- **No algebraic sum types:** Go omits tagged unions and exhaustive `match` expressions, pushing variant modeling onto interfaces or convention.
- **Nil pointer discipline:** Interface nilness and uninitialized map writes remain runtime panics rather than compile-time errors.

## Security and trust
- Run `govulncheck ./...` in CI to check reachable call paths against the Go Vulnerability Database (`https://vuln.go.dev`).
- Commit `go.sum` so module downloads are cryptographically verified against the Go Checksum Database.
- Always set `ReadHeaderTimeout`, `ReadTimeout`, and `WriteTimeout` on production `http.Server` instances to mitigate slowloris exhaustion.

## Version notes
- Latest verified stable release is `1.27.4` (observed 2026-12-01).
- Go supports the two most recent major `1.x` releases with security and critical bug-fix backports while maintaining source compatibility under the Go 1 promise.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BSD-3-Clause license | golang/go LICENSE | 2026-12-01 |
| `ev-002` | Language spec, goroutines, GC, Go 1 compatibility | Official Go documentation | 2026-12-01 |
| `ev-003` | Static cross-compilation for containers | Go installation/source docs | 2026-12-01 |
| `ev-004` | First Go module tutorial | go.dev tutorial | 2026-12-11 |

**Unknowns:** Exact support end dates for upcoming 1.28+ release branches depend on the semi-annual release schedule.
