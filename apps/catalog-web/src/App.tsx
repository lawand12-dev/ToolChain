import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router";
import { BrandLogo } from "./components/BrandLogo";
import { QuickJumpModal } from "./components/QuickJumpModal";
import { BrowsePage } from "./pages/BrowsePage";
import { ChoicesPage } from "./pages/ChoicesPage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ComparePage } from "./pages/ComparePage";
import { DetailPage } from "./pages/DetailPage";
import { DocsPage } from "./pages/DocsPage";
import { LandingPage } from "./pages/LandingPage";
import { PreparePage } from "./pages/PreparePage";

type ThemeMode = "light" | "dark";

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem("toolchain.theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  return "dark";
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    try {
      localStorage.setItem("toolchain.theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setJumpOpen((prev) => !prev);
        return;
      }
      if (
        e.key === "/" &&
        !jumpOpen &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setJumpOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpOpen]);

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

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-[44px] items-center rounded-md px-2.5 py-2 text-sm transition-colors duration-150 ${
      isActive
        ? "bg-[var(--color-surface-subtle)] font-medium text-[var(--color-text)]"
        : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[var(--color-action)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-on-action)]"
      >
        Skip to main content
      </a>

      {/* Single surface with subtle backdrop blur (within R-10 dose cap) */}
      <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-5">
            <Link
              to="/"
              aria-label="ToolChain home"
              className="inline-flex min-h-[44px] items-center gap-2.5"
            >
              <BrandLogo theme={theme} variant="horizontal" className="h-7 w-auto" />
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
              <NavLink to="/browse" className={navLinkClass}>
                Browse
              </NavLink>
              <NavLink to="/prepare" className={navLinkClass}>
                Prepare
              </NavLink>
              <NavLink to="/compare" className={navLinkClass}>
                Compare
              </NavLink>
              <NavLink to="/collections" className={navLinkClass}>
                Stacks
              </NavLink>
              <NavLink to="/choices" className={navLinkClass}>
                Choices
              </NavLink>
              <NavLink to="/docs" className={navLinkClass}>
                Docs &amp; MCP
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setJumpOpen(true)}
              aria-label="Open quick jump search"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs text-[var(--color-text-muted)] transition-colors duration-150 hover:border-[var(--color-border-control)] hover:text-[var(--color-text)]"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] md:inline">
                /
              </kbd>
            </button>

            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-[44px] items-center rounded-md px-2.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-text)] sm:inline-flex"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-control)] hover:bg-[var(--color-surface-subtle)]"
            >
              {theme === "dark" ? (
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-control)] lg:hidden"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              <NavLink to="/browse" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Browse catalog
              </NavLink>
              <NavLink to="/prepare" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Prepare blueprint
              </NavLink>
              <NavLink to="/compare" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Compare resources
              </NavLink>
              <NavLink
                to="/collections"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Curated stacks
              </NavLink>
              <NavLink to="/choices" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Project choices
              </NavLink>
              <NavLink to="/docs" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Docs &amp; MCP API
              </NavLink>
              <a
                href="https://github.com/lawand12-dev/ToolChain"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-md px-2.5 py-2 text-sm text-[var(--color-text)] underline underline-offset-4"
              >
                GitHub repository
              </a>
            </div>
          </nav>
        )}
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 sm:py-10"
      >
        <Routes>
          <Route path="/" element={<LandingPage theme={theme} />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/prepare" element={<PreparePage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/choices" element={<ChoicesPage />} />
          <Route path="/docs" element={<DocsPage theme={theme} />} />
          <Route path="/resources/:id" element={<DetailPage />} />
          <Route
            path="*"
            element={
              <section className="space-y-3 py-10">
                <h1 className="text-xl font-medium">Page not found</h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                  The requested catalog route does not exist.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/"
                    className="inline-flex min-h-[44px] items-center rounded-md bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)]"
                  >
                    Return to toolchain.run
                  </Link>
                  <Link
                    to="/browse"
                    className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border-control)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
                  >
                    Browse catalog
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-4 py-8 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo theme={theme} variant="mark" className="h-7 w-7" />
            <div className="space-y-0.5">
              <p className="font-medium text-[var(--color-text)]">
                ToolChain · toolchain.run · Schema v2.0.0
              </p>
              <p>
                Open-source, local-first, zero-LLM query path, zero user accounts, zero fabricated
                scores.
              </p>
            </div>
          </div>
          <nav
            aria-label="Machine exports and documentation"
            className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs"
          >
            <Link to="/prepare" className="text-[var(--color-text)] hover:underline">
              /prepare
            </Link>
            <Link to="/docs" className="text-[var(--color-text)] hover:underline">
              /docs
            </Link>
            <a href="/llms.txt" className="text-[var(--color-text)] hover:underline">
              /llms.txt
            </a>
            <a
              href="/downloads/latest/catalog.sqlite"
              className="text-[var(--color-text)] hover:underline"
            >
              catalog.sqlite
            </a>
            <a href="/catalog.json" className="text-[var(--color-text)] hover:underline">
              catalog.json
            </a>
            <a href="/server.json" className="text-[var(--color-text)] hover:underline">
              server.json
            </a>
            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:underline"
            >
              MIT / CC-BY-4.0
            </a>
          </nav>
        </div>
      </footer>

      <QuickJumpModal open={jumpOpen} onClose={() => setJumpOpen(false)} />
    </div>
  );
}
