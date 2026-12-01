import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router";
import { QuickJumpModal } from "./components/QuickJumpModal";
import { BrowsePage } from "./pages/BrowsePage";
import { ChoicesPage } from "./pages/ChoicesPage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ComparePage } from "./pages/ComparePage";
import { DetailPage } from "./pages/DetailPage";
import { DocsPage } from "./pages/DocsPage";
import { LandingPage } from "./pages/LandingPage";

type ThemeMode = "light" | "dark";

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem("toolchain.theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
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
    `inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "bg-[var(--color-surface-subtle)] text-[var(--color-action)]"
        : "text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[var(--color-action)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-on-action)]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--color-text)]"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-[var(--color-action)]"
              >
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M8 9h8M12 9v7" />
              </svg>
              <span>ToolChain</span>
              <span className="hidden font-mono text-xs font-normal text-[var(--color-text-muted)] sm:inline">
                toolchain.run
              </span>
            </Link>
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              <NavLink to="/browse" className={navLinkClass}>
                Browse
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface)]"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="hidden sm:inline">Quick jump</span>
              <kbd className="hidden rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-muted)] md:inline">
                /
              </kbd>
            </button>

            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-[44px] items-center rounded-lg px-2.5 text-sm text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-text)] sm:inline-flex"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)]"
            >
              {theme === "dark" ? (
                <svg
                  aria-hidden="true"
                  width="15"
                  height="15"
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
                  width="15"
                  height="15"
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
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] lg:hidden"
            >
              <svg
                aria-hidden="true"
                width="15"
                height="15"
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
            className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              <NavLink to="/browse" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Browse catalog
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
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm text-[var(--color-action)]"
              >
                GitHub repository
              </a>
            </div>
          </nav>
        )}
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8"
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/choices" element={<ChoicesPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/resources/:id" element={<DetailPage />} />
          <Route
            path="*"
            element={
              <section className="space-y-3 py-8">
                <h1 className="text-xl font-semibold">Page not found</h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                  The requested catalog route does not exist.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/"
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--color-action)] px-4 py-2 text-sm font-medium text-[var(--color-on-action)]"
                  >
                    Go to toolchain.run home
                  </Link>
                  <Link
                    to="/browse"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--color-border-control)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
                  >
                    Browse catalog
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <p className="font-medium text-[var(--color-text)]">
              ToolChain (toolchain.run) · Schema v2.0.0 · Local-first &amp; read-only
            </p>
            <p>
              No user accounts, no LLM in the query path, no aggregate ratings, no third-party code
              execution.
            </p>
          </div>
          <nav
            aria-label="Machine exports and documentation"
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            <Link to="/docs" className="text-[var(--color-action)] hover:underline">
              Docs &amp; MCP
            </Link>
            <a href="/llms.txt" className="text-[var(--color-action)] hover:underline">
              llms.txt
            </a>
            <a
              href="/downloads/latest/catalog.sqlite"
              className="text-[var(--color-action)] hover:underline"
            >
              catalog.sqlite
            </a>
            <a href="/catalog.json" className="text-[var(--color-action)] hover:underline">
              catalog.json
            </a>
            <a href="/server.json" className="text-[var(--color-action)] hover:underline">
              server.json
            </a>
            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-action)] hover:underline"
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
