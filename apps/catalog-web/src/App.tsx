import { ArrowUpRight, Check, Copy, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import { BrandLogo } from "./components/BrandLogo";
import { PageEntrance, SPRING_EASE } from "./components/marketing/MotionPrimitives";
import { LandingPage } from "./pages/LandingPage";

const BrowsePage = lazy(() =>
  import("./pages/BrowsePage").then((m) => ({ default: m.BrowsePage })),
);
const PreparePage = lazy(() =>
  import("./pages/PreparePage").then((m) => ({ default: m.PreparePage })),
);
const ComparePage = lazy(() =>
  import("./pages/ComparePage").then((m) => ({ default: m.ComparePage })),
);
const CollectionsPage = lazy(() =>
  import("./pages/CollectionsPage").then((m) => ({ default: m.CollectionsPage })),
);
const PlaybooksPage = lazy(() =>
  import("./pages/PlaybooksPage").then((m) => ({ default: m.PlaybooksPage })),
);
const ChoicesPage = lazy(() =>
  import("./pages/ChoicesPage").then((m) => ({ default: m.ChoicesPage })),
);
const DetailPage = lazy(() =>
  import("./pages/DetailPage").then((m) => ({ default: m.DetailPage })),
);
const DocsPage = lazy(() => import("./pages/DocsPage").then((m) => ({ default: m.DocsPage })));

type ThemeMode = "light" | "dark";

const REMOTE_MCP_URL = "https://toolchain.run/api/mcp";

const ROUTE_TITLES: Record<string, string> = {
  "/": "ToolChain: Engineering Firewall & Stack Architect for AI Agents",
  "/browse": "Browse Catalog - ToolChain",
  "/prepare": "Prepare Project Blueprint - ToolChain",
  "/compare": "Compare Resources - ToolChain",
  "/collections": "Curated Reference Stacks - ToolChain",
  "/playbooks": "Engineering Problem Playbooks - ToolChain",
  "/choices": "Local Project Choices - ToolChain",
  "/docs": "Docs, CLI & MCP API - ToolChain",
};

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem("toolchain.theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  return "dark";
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]"
    >
      Loading view...
    </div>
  );
}

export function App() {
  const location = useLocation();
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedFooterUrl, setCopiedFooterUrl] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const baseTitle = ROUTE_TITLES[location.pathname];
    if (baseTitle) document.title = baseTitle;
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView();
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    try {
      localStorage.setItem("toolchain.theme", theme);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleCopyFooterEndpoint = async () => {
    try {
      await navigator.clipboard.writeText(REMOTE_MCP_URL);
      setCopiedFooterUrl(true);
      window.setTimeout(() => setCopiedFooterUrl(false), 1800);
    } catch {
      setCopiedFooterUrl(false);
    }
  };

  const pillAnchorClass =
    "inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text)]";

  const pillRouteClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "bg-[var(--color-surface-elevated)] text-[var(--color-text)] ring-1 ring-[var(--color-border-control)]/50"
        : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text)]"
    }`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[var(--color-action)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-on-action)]"
        >
          Skip to main content
        </a>

        {/* Premium Floating Architectural Dock Navbar (single backdrop-blur surface, R-10) */}
        <header className="sticky top-0 z-30 px-3 pt-3 sm:px-6">
          <div className="mx-auto max-w-[1240px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 px-3.5 py-2 sm:px-5">
              <Link
                to="/"
                aria-label="ToolChain home"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5"
              >
                <BrandLogo theme={theme} variant="horizontal" priority className="h-7 w-auto" />
              </Link>

              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-1 md:flex"
              >
                <Link to="/#problem" className={pillAnchorClass}>
                  Why ToolChain
                </Link>
                <Link to="/#examples" className={pillAnchorClass}>
                  10 Examples
                </Link>
                <Link to="/#install" className={pillAnchorClass}>
                  Connect
                </Link>
                <NavLink to="/docs" className={pillRouteClass}>
                  Docs &amp; MCP
                </NavLink>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/lawand12-dev/ToolChain"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden min-h-[44px] items-center gap-1 rounded-lg px-3 text-sm font-medium text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text)] sm:inline-flex"
                >
                  <span>GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-control)] hover:bg-[var(--color-surface-subtle)]"
                >
                  {theme === "dark" ? (
                    <Sun aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Moon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  )}
                  <span className="hidden lg:inline">{theme === "dark" ? "Light" : "Dark"}</span>
                </button>

                <Link
                  to="/#install"
                  className="hidden min-h-[44px] items-center rounded-lg bg-[var(--color-action)] px-4 py-2 text-sm font-semibold text-[var(--color-on-action)] transition-opacity hover:opacity-90 lg:inline-flex"
                >
                  Connect MCP
                </Link>

                <button
                  ref={menuBtnRef}
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-control)] md:hidden"
                >
                  {menuOpen ? (
                    <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  )}
                  <span>{menuOpen ? "Close" : "Menu"}</span>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  id="mobile-nav"
                  aria-label="Mobile navigation"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: SPRING_EASE }}
                  className="overflow-hidden border-t border-[var(--color-border)] px-3.5 py-3 md:hidden"
                >
                  <div className="flex flex-col gap-1">
                    <Link
                      to="/#problem"
                      className={pillAnchorClass}
                      onClick={() => setMenuOpen(false)}
                    >
                      Why ToolChain
                    </Link>
                    <Link
                      to="/#examples"
                      className={pillAnchorClass}
                      onClick={() => setMenuOpen(false)}
                    >
                      10 Examples
                    </Link>
                    <Link
                      to="/#install"
                      className={pillAnchorClass}
                      onClick={() => setMenuOpen(false)}
                    >
                      Connect MCP &amp; CLI
                    </Link>
                    <NavLink
                      to="/docs"
                      className={pillRouteClass}
                      onClick={() => setMenuOpen(false)}
                    >
                      Docs &amp; MCP API
                    </NavLink>
                    <a
                      href="https://github.com/lawand12-dev/ToolChain"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text)] underline underline-offset-4"
                    >
                      <span>GitHub repository</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-8 sm:px-6 sm:py-12"
        >
          <Suspense fallback={<RouteFallback />}>
            <PageEntrance routeKey={location.pathname}>
              <Routes>
                <Route path="/" element={<LandingPage theme={theme} />} />
                <Route path="/docs" element={<DocsPage theme={theme} />} />
                {/* Secondary deep-link routes remain mounted for compatibility with existing URLs and CI checks. */}
                <Route path="/browse" element={<BrowsePage />} />
                <Route path="/prepare" element={<PreparePage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/playbooks" element={<PlaybooksPage />} />
                <Route path="/choices" element={<ChoicesPage />} />
                <Route path="/resources/:id" element={<DetailPage />} />
                <Route
                  path="*"
                  element={
                    <section className="space-y-3 py-10">
                      <h1 className="text-xl font-medium">Page not found</h1>
                      <p className="text-base text-[var(--color-text-muted)]">
                        The requested route does not exist on toolchain.run.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          to="/"
                          className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)]"
                        >
                          Return to toolchain.run
                        </Link>
                        <Link
                          to="/docs"
                          className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
                        >
                          Open Docs &amp; MCP
                        </Link>
                      </div>
                    </section>
                  }
                />
              </Routes>
            </PageEntrance>
          </Suspense>
        </main>

        {/* Premium Editorial Architectural Footer (3 content-grounded groups, zero template filler) */}
        <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--color-accent-border) 50%, transparent 100%)",
            }}
          />

          <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.75fr)]">
              {/* Brand identity + quick remote endpoint copy */}
              <div className="space-y-5">
                <BrandLogo theme={theme} variant="horizontal" className="h-8 w-auto" />
                <p className="max-w-[44ch] text-base leading-relaxed text-[var(--color-text-muted)]">
                  The engineering firewall and stack architect for developers and AI coding agents.
                  Block bad dependencies, vet MCP servers, traverse compatibility graphs, and catch
                  production pitfalls via MCP and CLI.
                </p>

                <div className="flex max-w-md flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-2 sm:flex-row sm:items-center sm:justify-between">
                  <code className="truncate px-2 font-mono text-sm text-[var(--color-text)]">
                    {REMOTE_MCP_URL}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyFooterEndpoint}
                    aria-live="polite"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)]"
                  >
                    {copiedFooterUrl ? (
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--color-success)]"
                        strokeWidth={2}
                      />
                    ) : (
                      <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                    )}
                    <span>{copiedFooterUrl ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* 3 Real Destination Columns */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                <nav aria-label="Platform sections" className="space-y-3">
                  <p className="font-mono text-xs font-medium text-[var(--color-text)]">PLATFORM</p>
                  <ul className="space-y-2.5 text-sm text-[var(--color-text-muted)]">
                    <li>
                      <Link
                        to="/#problem"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        Why ToolChain
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/#examples"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        10 Live Examples
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/#install"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        Connect MCP &amp; CLI
                      </Link>
                    </li>
                    <li>
                      <Link to="/docs" className="transition-colors hover:text-[var(--color-text)]">
                        Live MCP Tester &amp; Docs
                      </Link>
                    </li>
                  </ul>
                </nav>

                <nav aria-label="Machine exports" className="space-y-3">
                  <p className="font-mono text-xs font-medium text-[var(--color-text)]">
                    MACHINE EXPORTS
                  </p>
                  <ul className="space-y-2.5 font-mono text-sm text-[var(--color-text-muted)]">
                    <li>
                      <a
                        href="/llms.txt"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        /llms.txt
                      </a>
                    </li>
                    <li>
                      <a
                        href="/catalog.json"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        /catalog.json
                      </a>
                    </li>
                    <li>
                      <a
                        href="/server.json"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        /server.json
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/catalog.sqlite"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        catalog.sqlite
                      </a>
                    </li>
                  </ul>
                </nav>

                <nav aria-label="Open source links" className="space-y-3">
                  <p className="font-mono text-xs font-medium text-[var(--color-text)]">
                    OPEN SOURCE
                  </p>
                  <ul className="space-y-2.5 text-sm text-[var(--color-text-muted)]">
                    <li>
                      <a
                        href="https://github.com/lawand12-dev/ToolChain"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[var(--color-text)]"
                      >
                        <span>GitHub Repository</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                        />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/lawand12-dev/ToolChain/blob/main/LICENSE"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        Code License (MIT)
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/lawand12-dev/ToolChain/blob/main/LICENSE-DATA"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-[var(--color-text)]"
                      >
                        Data License (CC BY 4.0)
                      </a>
                    </li>
                    <li>
                      <a
                        href="/schemas/v2.0.0/resource.base.schema.json"
                        className="font-mono transition-colors hover:text-[var(--color-text)]"
                      >
                        Schema v2.0.0
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 text-sm text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
              <p>ToolChain · toolchain.run · Deterministic SQLite + FTS5 query layer.</p>
              <p className="font-mono text-xs">MIT code · CC BY 4.0 data · Account-free</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
