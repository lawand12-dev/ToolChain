import { Tabs } from "@base-ui/react/tabs";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import {
  AlertTriangle,
  BookOpenCheck,
  Check,
  Database,
  GitBranch,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { getRecordVersion } from "../../data";
import { SPRING_EASE } from "./MotionPrimitives";

type EngineMode = "firewall" | "graph" | "playbooks";
type GraphNodeId = "nextjs" | "react" | "drizzle" | "postgres" | "redis";

const MODE_ORDER: readonly EngineMode[] = ["firewall", "graph", "playbooks"];

type FirewallRow = {
  pkg: string;
  recordId: string;
  verdict: "pass" | "block" | "warn";
  license: string;
  pin: string;
  reason: string;
  yPercent: number;
};

const FIREWALL_ROWS: readonly FirewallRow[] = [
  {
    pkg: "drizzle-orm",
    recordId: "tech:drizzle-orm",
    verdict: "pass",
    license: "Apache-2.0",
    pin: "v0.45.4",
    reason: "Verified active · pinned",
    yPercent: 14,
  },
  {
    pkg: "redis",
    recordId: "tech:redis",
    verdict: "block",
    license: "AGPL-3.0-only",
    pin: "Swap: Valkey",
    reason: "Blocked: license-policy (permissive-only)",
    yPercent: 38,
  },
  {
    pkg: "react@17.0.2",
    recordId: "tech:react",
    verdict: "warn",
    license: "MIT",
    pin: "Pin v19.2.6",
    reason: "Untracked major 17 behind 19.2.6",
    yPercent: 62,
  },
  {
    pkg: "@base-ui/react",
    recordId: "tech:base-ui",
    verdict: "pass",
    license: "MIT",
    pin: "v1.9.0",
    reason: "Verified active · pinned",
    yPercent: 86,
  },
];

type GraphNodeSpec = {
  id: GraphNodeId;
  recordId: string;
  label: string;
  role: string;
  fallbackVersion: string;
  license: string;
  x: number;
  y: number;
  status: "verified" | "blocked";
  incomingEdges: number;
  avoidWhen: string;
};

const GRAPH_NODES: readonly GraphNodeSpec[] = [
  {
    id: "nextjs",
    recordId: "tech:nextjs",
    label: "Next.js",
    role: "Full-stack framework",
    fallbackVersion: "16.4.6",
    license: "MIT",
    x: 130,
    y: 95,
    status: "verified",
    incomingEdges: 52,
    avoidWhen:
      "Purely client-side SPAs or static docs sites where Vite avoids server-component runtime overhead.",
  },
  {
    id: "react",
    recordId: "tech:react",
    label: "React",
    role: "UI runtime",
    fallbackVersion: "19.2.6",
    license: "MIT",
    x: 385,
    y: 72,
    status: "verified",
    incomingEdges: 208,
    avoidWhen:
      "Content-only static pages where shipping a client UI runtime adds avoidable JavaScript weight.",
  },
  {
    id: "drizzle",
    recordId: "tech:drizzle-orm",
    label: "Drizzle ORM",
    role: "TypeScript SQL ORM",
    fallbackVersion: "0.45.4",
    license: "Apache-2.0",
    x: 385,
    y: 218,
    status: "verified",
    incomingEdges: 16,
    avoidWhen: "Backends not written in TypeScript or JavaScript.",
  },
  {
    id: "postgres",
    recordId: "tech:postgresql",
    label: "PostgreSQL",
    role: "ACID relational DB",
    fallbackVersion: "19.x",
    license: "PostgreSQL",
    x: 640,
    y: 155,
    status: "verified",
    incomingEdges: 138,
    avoidWhen: "Zero-ops embedded single-file storage inside a CLI, desktop app, or edge isolate.",
  },
  {
    id: "redis",
    recordId: "tech:redis",
    label: "Redis",
    role: "In-memory cache",
    fallbackVersion: "8.x",
    license: "AGPL-3.0-only",
    x: 130,
    y: 245,
    status: "blocked",
    incomingEdges: 41,
    avoidWhen:
      "Permissive-only license policies that reject AGPL-3.0-only (compare Valkey under BSD-3-Clause).",
  },
];

const GRAPH_EDGES = [
  { from: "nextjs", to: "react", label: "requires", blocked: false },
  { from: "nextjs", to: "drizzle", label: "works_with", blocked: false },
  { from: "drizzle", to: "postgres", label: "works_with", blocked: false },
  { from: "redis", to: "drizzle", label: "policy_block", blocked: true },
] as const;

const PLAYBOOK_TRAPS = [
  {
    playbook: "auth-session-security",
    area: "Authentication & Sessions",
    trap: "Storing bearer session tokens in browser localStorage",
    fix: "Use HttpOnly, Secure, SameSite cookies with server-side session revocation.",
  },
  {
    playbook: "auth-session-security",
    area: "Token Lifecycle",
    trap: "Long-lived stateless JWTs without revocation",
    fix: "Pair short-lived access tokens with rotating refresh tokens or session store checks.",
  },
  {
    playbook: "rag-hybrid-retrieval",
    area: "Multi-Tenant Hybrid RAG",
    trap: "Applying tenant or ACL filters after vector top-K search",
    fix: "Enforce pre-filter tenant ACL predicates inside the database query before ranking top-K.",
  },
] as const;

type HeroResolutionEngineProps = {
  byId: Map<string, CatalogRecord>;
  recordCount: number;
  edgeCount: number;
  theme?: "light" | "dark";
};

export function HeroResolutionEngine({ byId, recordCount, edgeCount }: HeroResolutionEngineProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<EngineMode>("firewall");
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [activeScanRow, setActiveScanRow] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<GraphNodeId>("drizzle");

  const activeAutoPlay = isPlaying && !prefersReducedMotion;

  useEffect(() => {
    if (!activeAutoPlay) return;
    const scanTimer = window.setInterval(() => {
      setActiveScanRow((prev) => (prev + 1) % 4);
    }, 1450);
    const modeTimer = window.setInterval(() => {
      setMode((current) => {
        const idx = MODE_ORDER.indexOf(current);
        return MODE_ORDER[(idx + 1) % MODE_ORDER.length] ?? "firewall";
      });
    }, 8500);
    return () => {
      window.clearInterval(scanTimer);
      window.clearInterval(modeTimer);
    };
  }, [activeAutoPlay]);

  const selectedNode = GRAPH_NODES.find((n) => n.id === selectedNodeId) ?? GRAPH_NODES[2]!;
  const liveSelectedRecord = byId.get(selectedNode.recordId);
  const selectedVersion = liveSelectedRecord
    ? getRecordVersion(liveSelectedRecord)
    : selectedNode.fallbackVersion;
  const selectedAvoid =
    liveSelectedRecord?.fit?.avoid_when?.[0]?.statement ?? selectedNode.avoidWhen;

  const nodeById = new Map(GRAPH_NODES.map((n) => [n.id, n]));

  return (
    <section
      aria-label="Interactive ToolChain firewall, compatibility graph, and playbook engine"
      className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      {/* Top Engine Mode Switcher + Live Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 sm:px-6">
        <Tabs.Root
          value={mode}
          onValueChange={(val) => {
            if (val === "firewall" || val === "graph" || val === "playbooks") {
              setMode(val);
            }
          }}
        >
          <Tabs.List
            aria-label="ToolChain engine modes"
            className="relative inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-1"
          >
            {(
              [
                { id: "firewall", label: "01 Dependency Firewall", icon: ShieldCheck },
                { id: "graph", label: "02 Compat & Traps Graph", icon: GitBranch },
                { id: "playbooks", label: "03 Production Playbooks", icon: BookOpenCheck },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <Tabs.Tab
                  key={tab.id}
                  value={tab.id}
                  className="relative z-10 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)] data-[active]:text-[var(--color-text)]"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  <span>{tab.label}</span>
                </Tabs.Tab>
              );
            })}
            <Tabs.Indicator className="absolute top-0 left-0 z-0 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-lg bg-[var(--color-surface-elevated)] ring-1 ring-[var(--color-border-control)]/70 transition-[transform,width,height] duration-200 ease-out" />
          </Tabs.List>
        </Tabs.Root>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 font-mono text-xs text-[var(--color-text-muted)] xl:inline-flex">
            <Database
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[var(--color-accent)]"
              strokeWidth={1.75}
            />
            <span>
              {recordCount.toLocaleString()} records · {edgeCount.toLocaleString()} edges
            </span>
          </span>

          <button
            type="button"
            aria-pressed={!activeAutoPlay}
            aria-label={activeAutoPlay ? "Pause engine animation" : "Play engine animation"}
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-bg)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-elevated)]"
          >
            {activeAutoPlay ? (
              <>
                <Pause aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Play</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Rich Animated Visual Canvas */}
      <div className="relative min-h-[430px] bg-[var(--color-bg)] p-5 sm:p-7">
        {/* Subtle single-accent ambient light focused behind the active visual engine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(52% 65% at 50% 48%, var(--color-accent-subtle) 0%, transparent 74%)",
          }}
        />

        <AnimatePresence mode="wait">
          {/* MODE 1: LIVE DEPENDENCY & MCP FIREWALL CHAMBER */}
          {mode === "firewall" && (
            <motion.div
              key="mode-firewall"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: SPRING_EASE }}
              className="relative z-10 space-y-5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium text-[var(--color-accent)]">
                    LIVE MCP TOOL · check_dependencies(license_policy: &quot;permissive-only&quot;)
                  </p>
                  <p className="mt-1 text-base font-semibold text-[var(--color-text)]">
                    Every proposed package passes through license, EOL, and version gates before npm
                    install.
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--color-text)]">
                  <span>Receipt: 535 tokens · 0 LLM calls</span>
                </span>
              </div>

              {/* 3-Zone Firewall Spatial Diagram */}
              <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_172px_minmax(0,1.2fr)] lg:items-stretch lg:gap-0">
                {/* LEFT: Incoming Proposals */}
                <div className="flex flex-col justify-between gap-2.5 lg:pr-4">
                  {FIREWALL_ROWS.map((row, idx) => {
                    const liveRec = byId.get(row.recordId);
                    const isScanning = activeAutoPlay && activeScanRow === idx;
                    return (
                      <motion.div
                        key={row.pkg}
                        animate={{
                          borderColor: isScanning
                            ? row.verdict === "block"
                              ? "var(--color-danger)"
                              : row.verdict === "warn"
                                ? "var(--color-warning)"
                                : "var(--color-accent)"
                            : "var(--color-border)",
                          x: isScanning && !prefersReducedMotion ? 4 : 0,
                        }}
                        transition={{ duration: 0.28, ease: SPRING_EASE }}
                        className="flex items-center justify-between gap-3 rounded-xl border bg-[var(--color-surface)] px-4 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <img
                            src={idx % 2 === 0 ? "/clients/claude.svg" : "/clients/cursor.svg"}
                            alt=""
                            width={16}
                            height={16}
                            className="h-4 w-4 shrink-0 object-contain"
                          />
                          <code className="truncate font-mono text-sm font-medium text-[var(--color-text)]">
                            {row.pkg}
                          </code>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-[var(--color-text-muted)]">
                          {liveRec?.license?.spdx ?? row.license}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* CENTER: Animated SVG Firewall Laser Plane & Signal Beams */}
                <div className="relative hidden flex-col items-center justify-center lg:flex">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 280"
                    className="h-full w-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    {/* 4 horizontal input-to-output signal rails */}
                    {FIREWALL_ROWS.map((row, idx) => {
                      const y = (row.yPercent / 100) * 280;
                      const isBlocked = row.verdict === "block";
                      const isWarn = row.verdict === "warn";
                      const strokeColor = isBlocked
                        ? "var(--color-danger)"
                        : isWarn
                          ? "var(--color-warning)"
                          : "var(--color-accent)";

                      return (
                        <g key={row.pkg}>
                          {/* Base rail */}
                          <line
                            x1="-14"
                            y1={y}
                            x2={isBlocked ? "88" : "194"}
                            y2={y}
                            stroke="var(--color-border)"
                            strokeWidth="1.5"
                            strokeDasharray={isBlocked ? "4 4" : undefined}
                          />
                          {/* Illuminated beam */}
                          <motion.line
                            x1="-14"
                            y1={y}
                            x2={isBlocked ? "88" : "194"}
                            y2={y}
                            stroke={strokeColor}
                            strokeWidth={activeScanRow === idx ? "2.5" : "1.75"}
                            strokeDasharray={isBlocked ? "5 4" : undefined}
                            initial={prefersReducedMotion ? false : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.7, delay: idx * 0.1, ease: SPRING_EASE }}
                          />
                          {/* Traveling pulse dot */}
                          {activeAutoPlay && (
                            <motion.circle
                              key={`fw-pulse-${row.pkg}-${activeScanRow === idx ? "hot" : "idle"}`}
                              cy={y}
                              r={activeScanRow === idx ? 4.5 : 3}
                              fill={strokeColor}
                              initial={{ cx: -8, opacity: 0 }}
                              animate={{
                                cx: isBlocked ? [-8, 86, 82] : [-8, 90, 188],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: 1.35,
                                delay: idx * 0.18,
                                repeat: Number.POSITIVE_INFINITY,
                                repeatDelay: 1.1,
                                ease: "easeInOut",
                              }}
                            />
                          )}
                          {/* Block shield X mark on the firewall plane */}
                          {isBlocked && (
                            <circle
                              cx="90"
                              cy={y}
                              r="7"
                              fill="var(--color-bg)"
                              stroke="var(--color-danger)"
                              strokeWidth="2"
                            />
                          )}
                        </g>
                      );
                    })}

                    {/* Vertical Firewall Policy Barrier */}
                    <line
                      x1="90"
                      y1="6"
                      x2="90"
                      y2="274"
                      stroke="var(--color-accent)"
                      strokeWidth="2.5"
                      strokeOpacity="0.8"
                    />
                  </svg>

                  {/* Animated vertical scanner bar gliding along the firewall plane */}
                  {activeAutoPlay && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ y: [-110, 110, -110] }}
                      transition={{
                        duration: 3.4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute left-1/2 h-14 w-1 -translate-x-1/2 rounded-full bg-[var(--color-accent)]"
                    />
                  )}

                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[var(--color-accent-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-center shadow-sm">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mx-auto h-4 w-4 text-[var(--color-accent)]"
                      strokeWidth={2}
                    />
                    <span className="mt-0.5 block font-mono text-[10px] font-semibold text-[var(--color-text)]">
                      FIREWALL
                    </span>
                  </div>
                </div>

                {/* RIGHT: Deterministic Firewall Verdicts */}
                <div className="flex flex-col justify-between gap-2.5 lg:pl-4">
                  {FIREWALL_ROWS.map((row, idx) => {
                    const isBlocked = row.verdict === "block";
                    const isWarn = row.verdict === "warn";
                    const isHot = activeAutoPlay && activeScanRow === idx;
                    return (
                      <motion.div
                        key={`verdict-${row.pkg}`}
                        animate={{
                          borderColor: isHot
                            ? isBlocked
                              ? "var(--color-danger)"
                              : isWarn
                                ? "var(--color-warning)"
                                : "var(--color-accent-border)"
                            : "var(--color-border)",
                        }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-[var(--color-surface)] px-4 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {isBlocked ? (
                            <span className="inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--color-danger)]">
                              <ShieldX aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                              BLOCK
                            </span>
                          ) : isWarn ? (
                            <span className="inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--color-warning)]">
                              <AlertTriangle
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                                strokeWidth={2}
                              />
                              WARN
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--color-success)]">
                              <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
                              PASS
                            </span>
                          )}
                          <span className="truncate text-sm text-[var(--color-text-muted)]">
                            {row.reason}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium text-[var(--color-text)]">
                          {row.pin}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Firewall Receipt Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-[var(--color-danger)]">receipt.ok = false (1 blocked)</span>
                  <span className="text-[var(--color-success)]">2 pass</span>
                  <span className="text-[var(--color-warning)]">1 untracked major</span>
                </div>
                <span className="text-[var(--color-text-muted)]">
                  Also audits .mcp.json via audit_mcp_configs &amp; vet_mcp
                </span>
              </div>
            </motion.div>
          )}

          {/* MODE 2: INTERACTIVE COMPATIBILITY & NEVER_USE_FOR NODE GRAPH */}
          {mode === "graph" && (
            <motion.div
              key="mode-graph"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: SPRING_EASE }}
              className="relative z-10 space-y-5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium text-[var(--color-accent)]">
                    LIVE COMPATIBILITY GRAPH · check_compatibility &amp; never_use_for
                  </p>
                  <p className="mt-1 text-base font-semibold text-[var(--color-text)]">
                    Traverse {edgeCount.toLocaleString()} verified edges and inspect anti-patterns
                    before committing a stack.
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--color-text-muted)]">
                  Click any node to inspect its never_use_for warning
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] xl:items-stretch">
                {/* Interactive Spatial Node Graph (SVG Bezier edges + native HTML button nodes) */}
                <div className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <div className="relative aspect-[760/320] min-h-[260px] w-full">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 760 320"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      {GRAPH_EDGES.map((edge, idx) => {
                        const from = nodeById.get(edge.from);
                        const to = nodeById.get(edge.to);
                        if (!from || !to) return null;
                        const midX = (from.x + to.x) / 2;
                        const midY = (from.y + to.y) / 2 - (edge.blocked ? -20 : 18);
                        const d = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
                        const isConnected =
                          selectedNodeId === edge.from || selectedNodeId === edge.to;

                        return (
                          <g key={`${edge.from}-${edge.to}`}>
                            <motion.path
                              d={d}
                              fill="none"
                              stroke={
                                edge.blocked
                                  ? "var(--color-danger)"
                                  : isConnected
                                    ? "var(--color-accent)"
                                    : "var(--color-border-control)"
                              }
                              strokeWidth={isConnected ? "2.5" : "1.75"}
                              strokeDasharray={edge.blocked ? "6 5" : undefined}
                              vectorEffect="non-scaling-stroke"
                              initial={prefersReducedMotion ? false : { pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.75, delay: idx * 0.1, ease: SPRING_EASE }}
                            />
                            <text
                              x={midX}
                              y={midY - 6}
                              textAnchor="middle"
                              fill={
                                edge.blocked ? "var(--color-danger)" : "var(--color-text-muted)"
                              }
                              fontSize="11"
                              fontFamily="JetBrains Mono Variable, monospace"
                            >
                              {edge.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {GRAPH_NODES.map((node) => {
                      const isSelected = selectedNodeId === node.id;
                      const isBlocked = node.status === "blocked";
                      const liveRec = byId.get(node.recordId);
                      const ver = liveRec ? getRecordVersion(liveRec) : node.fallbackVersion;

                      return (
                        <button
                          key={node.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedNodeId(node.id)}
                          style={{
                            left: `${(node.x / 760) * 100}%`,
                            top: `${(node.y / 320) * 100}%`,
                          }}
                          className={`absolute min-h-[54px] min-w-[126px] -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-[var(--color-bg)] px-3 py-2 text-center transition-colors sm:min-w-[144px] ${
                            isBlocked
                              ? "border-[var(--color-danger)]"
                              : isSelected
                                ? "border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]"
                                : "border-[var(--color-border-control)] hover:border-[var(--color-text)]"
                          }`}
                        >
                          <span className="block text-sm font-semibold text-[var(--color-text)]">
                            {node.label}
                          </span>
                          <span
                            className={`mt-0.5 block font-mono text-[11px] ${
                              isBlocked
                                ? "text-[var(--color-danger)]"
                                : "text-[var(--color-text-muted)]"
                            }`}
                          >
                            v{ver} · {isBlocked ? "AGPL block" : `${node.incomingEdges} edges`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Node Trade-off & never_use_for Inspector */}
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--color-accent-border)] bg-[var(--color-surface)] p-5">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--color-text)]">
                          {selectedNode.label}
                        </h3>
                        <p className="font-mono text-xs text-[var(--color-text-muted)]">
                          {selectedNode.recordId} · {selectedNode.license}
                        </p>
                      </div>
                      <span className="tabular-nums font-mono text-sm font-medium text-[var(--color-accent)]">
                        v{selectedVersion}
                      </span>
                    </div>

                    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
                      <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--color-danger)]">
                        <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>NEVER USE FOR / AVOID WHEN</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                        {selectedAvoid}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3 font-mono text-xs text-[var(--color-text-muted)]">
                    <span>{selectedNode.incomingEdges} verified graph edges</span>
                    <span className="text-[var(--color-text)]">No universal winner</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* MODE 3: PRODUCTION PLAYBOOK & UPGRADE SHIELD */}
          {mode === "playbooks" && (
            <motion.div
              key="mode-playbooks"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: SPRING_EASE }}
              className="relative z-10 space-y-5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium text-[var(--color-accent)]">
                    LIVE MCP TOOLS · get_playbook · upgrade_plan · verify_completion
                  </p>
                  <p className="mt-1 text-base font-semibold text-[var(--color-text)]">
                    Catch production failure traps that API docs never warn your agent about.
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-success)]">
                  31 production playbooks · 693 version deltas
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {PLAYBOOK_TRAPS.map((item, idx) => (
                  <motion.div
                    key={item.trap}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: idx * 0.12, ease: SPRING_EASE }}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[var(--color-accent)]">
                          {item.playbook}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--color-danger)]">
                          <XCircle aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
                          PITFALL
                        </span>
                      </div>
                      <h3 className="text-base font-semibold leading-snug text-[var(--color-text)]">
                        {item.trap}
                      </h3>
                    </div>

                    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
                      <p className="font-mono text-xs font-medium text-[var(--color-success)]">
                        PLAYBOOK GUARDRAIL
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {item.fix}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
