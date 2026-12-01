import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router";
import { BrowsePage } from "./pages/BrowsePage";
import { ChoicesPage } from "./pages/ChoicesPage";
import { ComparePage } from "./pages/ComparePage";
import { DetailPage } from "./pages/DetailPage";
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
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2">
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
              <span className="font-mono text-xs font-normal text-[var(--color-text-muted)]">
                toolchain.run
              </span>
            </Link>
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              <NavLink to="/browse" className={navLinkClass}>
                Browse
              </NavLink>
              <NavLink to="/compare" className={navLinkClass}>
                Compare
              </NavLink>
              <NavLink to="/choices" className={navLinkClass}>
                Project choices
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-[44px] items-center rounded-lg px-3 text-sm text-[var(--color-text-muted)] transition-colors duration-150 hover:text-[var(--color-text)] sm:inline-flex"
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
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text)] transition-colors duration-150 hover:bg-[var(--color-surface-subtle)] md:hidden"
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
            className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <NavLink to="/browse" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Browse
              </NavLink>
              <NavLink to="/compare" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Compare
              </NavLink>
              <NavLink to="/choices" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Project choices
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
          <Route path="/choices" element={<ChoicesPage />} />
          <Route path="/resources/:id" element={<DetailPage />} />
          <Route
            path="*"
            element={
              <section className="space-y-3">
                <h1 className="text-xl font-semibold">Page not found</h1>
                <Link to="/" className="text-sm text-[var(--color-action)] underline">
                  Go to toolchain.run home
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-6 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            ToolChain (toolchain.run) · Open-source engineering knowledge catalog · No accounts, no
            LLM in the query path, no third-party code execution.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/llms.txt" className="text-[var(--color-action)] hover:underline">
              llms.txt
            </a>
            <a
              href="/downloads/latest/catalog.sqlite"
              className="text-[var(--color-action)] hover:underline"
            >
              SQLite snapshot
            </a>
            <a href="/catalog.json" className="text-[var(--color-action)] hover:underline">
              catalog.json
            </a>
            <a
              href="https://github.com/lawand12-dev/ToolChain"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-action)] hover:underline"
            >
              MIT / CC-BY-4.0
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
