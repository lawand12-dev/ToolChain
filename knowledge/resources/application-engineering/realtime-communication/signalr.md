---
schema_version: "2.0.0"
id: "tech:signalr"
record_revision: 2
kind: "library"
name: "SignalR"
aliases: ["ASP.NET Core SignalR"]
summary: "Open-source realtime messaging library for ASP.NET Core that uses WebSockets with automatic fallbacks to manage persistent server-client connections and hub invocations."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "api-first", "messaging", "typescript"]
maintainer: {name: "Microsoft", type: "company", url: "https://dotnet.microsoft.com"}
external_ids: {npm_package: "@microsoft/signalr", purl: "pkg:nuget/Microsoft.AspNetCore.SignalR", github_repo: "dotnet/SignalR"}
links: {official_site: "https://dotnet.microsoft.com/apps/aspnet", documentation: "https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction", repository: "https://github.com/dotnet/SignalR", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project as part of ASP.NET Core."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["C#", "JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.0.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: null
fit:
  use_when:
    - {statement: "You build ASP.NET Core apps and need realtime updates (chat, dashboards, notifications) with typed hub methods.", evidence_ids: ["ev-002"]}
    - {statement: "You want WebSocket-first connections with automatic transport fallback handled for you.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You run a non-.NET stack where a language-specific realtime library fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your app needs multi-party WebRTC media routing rather than message/hub invocation.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "SignalR simplifies .NET realtime apps, but scale-out (backplanes), auth, and message design remain your architecture.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:aspnet-core", relation: "works_with", status: "verified", conditions: "SignalR for ASP.NET Core is a component of the ASP.NET Core framework and maps Hub endpoints in web apps.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dotnet-runtime", relation: "requires", status: "verified", conditions: "ASP.NET Core SignalR runs on the .NET runtime.", evidence_ids: ["ev-002"]}
  - target_id: "tech:grpc"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "For broadcast chat-style messaging, Microsoft's comparison steers readers to SignalR's persistent connections over per-call gRPC streaming."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "NuGet"
  openssf_scorecard: null
  permissions_required: ["network_socket"]
  trust_notes: "SignalR hubs execute server code for connected clients: authenticate connections, validate hub arguments, and rate-limit invocations."
evidence:
  - {id: "ev-001", claim: "SignalR ships as part of ASP.NET Core under the MIT License in the dotnet/aspnetcore repository on GitHub.", source_url: "https://github.com/dotnet/aspnetcore/blob/main/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Microsoft documentation introduces ASP.NET Core SignalR, hubs, transports, authentication, scale-out, and client libraries.", source_url: "https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official dotnet/aspnetcore release v11.0.0 confirms the latest ASP.NET Core release line that ships SignalR (accessed 2026-12-12).", source_url: "https://github.com/dotnet/aspnetcore/releases/tag/v11.0.0", source_tier: "tier1_official_primary", version_scope: "11.0.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dotnet/aspnetcore releases page publishes ASP.NET Core release history for tracked majors; SignalR ships as part of ASP.NET Core."
    source_url: "https://github.com/dotnet/aspnetcore/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Microsoft Learn gRPC comparison discusses scenarios where SignalR persistent connections and broadcasting fit instead of individual gRPC calls."
    source_url: "https://learn.microsoft.com/en-us/aspnet/core/grpc/comparison"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official ASP.NET Core releases."
  - "SignalR development now lives in the dotnet/aspnetcore repository; current package ownership was not pinned beyond official docs."
spec:
  package_ecosystem: "NuGet"
  package_name: "Microsoft.AspNetCore.SignalR"
  install_command: "dotnet add package Microsoft.AspNetCore.SignalR"
  module_formats: ["nuget"]
---

# SignalR

## Overview
SignalR is Microsoft's realtime library for ASP.NET Core. Server Hub classes expose methods clients invoke over persistent connections (WebSockets preferred, with fallbacks), and the server can call client methods back, handling reconnection and transport negotiation for you.

## When to use
- ASP.NET Core chat, live dashboards, notifications, and collaborative editing updates.
- .NET backends that need request/response plus server push over one connection model.

## When to avoid
- Polyglot stacks where a hosted pub/sub service fits better than an in-process library.
- WebRTC media SFU workloads (SignalR carries messages/signalling, not media).

## Installation and setup
Add the server package with NuGet and the browser client from npm:

```bash
dotnet add package Microsoft.AspNetCore.SignalR
npm install @microsoft/signalr
```

## Configuration and usage
A minimal hub and client invocation:

```csharp
using Microsoft.AspNetCore.SignalR;

public sealed class ChatHub : Hub
{
    public async Task SendMessage(string user, string message)
    {
        await Clients.All.SendAsync("ReceiveMessage", user, message);
    }
}

// Program.cs: app.MapHub<ChatHub>("/chatHub");
```

## Limitations and trade-offs
- Scale-out beyond one instance needs a backplane (for example Redis or Azure SignalR Service).
- Hub method arguments are an attack surface without validation and authorization.
- SignalR is a messaging library, not a media server or generic pub/sub broker.

## Security and trust
- SignalR hubs execute server code for connected clients: authenticate connections, validate hub arguments, and rate-limit invocations.
- Require authentication on hub connections in production and authorize per hub/group.
- Validate and size-limit every client argument; keep .NET and SignalR packages patched.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- SignalR ships with ASP.NET Core versions; pin the matching .NET major and treat SignalR client/server versions as a pair.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | SignalR is distributed under the MIT License in the dotnet/SignalR repository on GitHub. | https://github.com/dotnet/SignalR/blob/HEAD/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official Microsoft documentation introduces ASP.NET Core SignalR, hubs, transports, authentication, scale-out, and client libraries. | https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official ASP.NET Core releases. SignalR development now lives in the dotnet/aspnetcore repository; current package ownership was not pinned beyond official docs.
