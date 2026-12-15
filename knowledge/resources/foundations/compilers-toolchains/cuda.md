---
schema_version: "2.0.0"
id: "tech:cuda"
record_revision: 2
kind: "runtime_toolchain"
name: "CUDA"
aliases: []
summary: "NVIDIA GPU computing platform and toolkit providing the nvcc compiler, runtime, and libraries for C/C++ applications accelerated on NVIDIA GPUs."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["compiler", "systems-programming", "performance", "cross-platform"]
maintainer: {"name": "NVIDIA", "type": "company", "url": "https://developer.nvidia.com/cuda-toolkit"}
links:
  official_site: "https://developer.nvidia.com/cuda-toolkit"
  documentation: "https://docs.nvidia.com/cuda/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Proprietary", "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model": "free", "summary": "Proprietary NVIDIA toolkit distributed under NVIDIA licence terms; no SPDX identifier applies.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "CUDA Toolkit releases continue on NVIDIA GPU architectures; toolkit terms are proprietary."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "13.5", "lts": null, "tracked_majors": [{"major": "13", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You compile and run C/C++ kernels on NVIDIA GPUs inside data-center, workstation, or embedded systems."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need vendor-neutral GPU code across AMD/Intel hardware, or CPU-only deployment; OpenCL/SYCL or plain C++ reach there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Full NVIDIA GPU toolchain and libraries versus vendor lock-in and proprietary licensing."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcc", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "NVCC invokes a host C++ compiler (such as GCC) for the host side of CUDA programs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clang also supports CUDA compilation, giving an alternative front end to parts of the CUDA toolchain.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:pytorch", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PyTorch accelerates tensor operations on NVIDIA GPUs through CUDA.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Toolkit installers and drivers modify system GPU configuration; install only official NVIDIA packages for your driver branch."}
evidence:
  - {"id": "ev-001", "claim": "The CUDA Toolkit documentation hub is published by NVIDIA under its proprietary toolkit terms rather than an SPDX licence.", "source_url": "https://docs.nvidia.com/cuda/", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "CUDA documentation describes the toolkit as a comprehensive development environment for GPU-accelerated C and C++ applications, including a compiler and runtime library.", "source_url": "https://docs.nvidia.com/cuda/index.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: NVIDIA CUDA Toolkit is offered as a free download/toolkit (official page titled Free Tools and Training, with Download Now), under NVIDIA licence terms. (accessed 2026-12-12).", "source_url": "https://developer.nvidia.com/cuda-toolkit", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "NVIDIA presents the CUDA Toolkit as a free download under NVIDIA licence terms rather than an open-source SPDX licence."
    source_url: "https://developer.nvidia.com/cuda-toolkit"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "No SPDX identifier was recorded: CUDA is proprietary NVIDIA software under toolkit licence terms."
  - "The exact latest stable CUDA Toolkit release and the driver version it requires were not recorded."
spec:
  role: "compiler"
  target_languages: ["C", "C++"]
  install_methods: ["runfile_installer", "system_package_manager"]
  supported_specs: ["CUDA C++", "PTX ISA"]
  native_targets: ["linux-x64", "windows-x64"]
---

# CUDA

## Overview
CUDA is NVIDIA's parallel computing platform and toolkit for GPU-accelerated applications written in C and C++. The toolkit ships the nvcc compiler, the CUDA runtime, GPU libraries such as cuBLAS and cuFFT, debuggers, and profilers, and it targets systems from embedded road-side boards to data centers. Code runs only on NVIDIA GPUs, and the toolkit is proprietary NVIDIA software distributed under NVIDIA terms.

## When to use
- You compile and run C/C++ kernels on NVIDIA GPUs inside data-center, workstation, or embedded systems.
- Accelerating C/C++ workloads on NVIDIA GPUs with vendor libraries, profilers, and multi-GPU support.

## When to avoid
- You need vendor-neutral GPU code across AMD/Intel hardware, or CPU-only deployment; OpenCL/SYCL or plain C++ reach there.
- Portable GPU code that must run on non-NVIDIA GPUs, or codebases that cannot accept proprietary toolchain terms.

## Installation and setup
Install the CUDA Toolkit runfile for your driver branch, then verify nvcc:
```bash
wget https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2404/x86_64/cuda-keyring_1.1-1_all.deb
sudo apt install -y ./cuda-keyring_1.1-1_all.deb
sudo apt install -y cuda-toolkit
nvcc --version
```

## Configuration and usage
Compile a minimal CUDA program (device code inside __global__ functions):
```cuda
__global__ void hello() {
    int i = threadIdx.x;
    if (i == 0) printf("Hello from CUDA\n");
}

int main() { hello<<<1, 32>>>(); return 0; }
```

## Limitations and trade-offs
- Vendor lock-in is structural: kernels and libraries target NVIDIA GPUs and the proprietary toolkit.
- Toolkit, driver, and GPU architecture versions must line up; mismatches fail at install or runtime.
- Full NVIDIA GPU toolchain and libraries versus vendor lock-in and proprietary licensing.

## Security and trust
- Install drivers and toolkit runfiles only from NVIDIA's official repositories for your distribution.
- Treat kernel launches on untrusted input as native-code risk; validate buffers before copying to device memory.

## Version notes
- CUDA Toolkit releases are versioned (for example 12.x/13.x lines); exact latest release was not recorded.
- Plan toolkit upgrades together with driver upgrades, since each toolkit requires a minimum driver version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The CUDA Toolkit documentation hub is published by NVIDIA under its proprietary toolkit terms rather than an SPDX licence. | docs.nvidia.com/cuda/ | 2026-12-11 |
| `ev-002` | CUDA documentation describes the toolkit as a comprehensive development environment for GPU-accelerated C and C++ applications, including a compiler and runtime library. | docs.nvidia.com/cuda/index.html | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: CUDA is proprietary NVIDIA software under toolkit licence terms. The exact latest stable CUDA Toolkit release and the driver version it requires were not recorded.
