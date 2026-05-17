import { Link, NavLink, Outlet } from "react-router-dom";
import Star9 from "./stars/s9";
import { useAppStore } from "../store/useAppStore";

function ThemeIcon({ theme }) {
  if (theme === "dark") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[14px] w-[14px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.2 15.7A7.2 7.2 0 1 1 11 8.5a5.5 5.5 0 0 0 6.2 7.2Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[14px] w-[14px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 1.8v3M12 19.2v3M22.2 12h-3M4.8 12h-3M19.2 4.8l-2.1 2.1M6.9 17.1l-2.1 2.1M19.2 19.2l-2.1-2.1M6.9 6.9 4.8 4.8" />
    </svg>
  );
}

const navLinkClasses = ({ isActive }) =>
  [
    "min-w-0 flex-1 rounded-none border-4 border-black px-3 py-2 text-center text-xs uppercase leading-tight tracking-wide transition-transform duration-150 sm:min-w-[108px] sm:flex-none sm:px-4 sm:text-sm",
    isActive
      ? "bg-[var(--panel-secondary)] text-[var(--panel-ink)] shadow-brutal-sm -translate-x-[2px] -translate-y-[2px]"
      : "bg-[var(--surface-primary)] text-[var(--text-main)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-brutal-sm",
  ].join(" ");

function AppShell() {
  const docId = useAppStore((state) => state.docId);
  const documentName = useAppStore((state) => state.documentName);
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <div
      className={`theme-${theme} theme-shell min-h-screen transition-colors duration-200`}
    >
      <div className="neo-grid min-h-screen">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
          <header className="mb-4 border-4 border-black bg-[var(--panel-primary)] p-4 text-[var(--panel-ink)] shadow-brutal sm:mb-6 lg:p-5">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0">
                <Link to="/" className="inline-flex items-center gap-3">
                  <Star9
                    size={36}
                    color="var(--button-cyan)"
                    stroke="#000000"
                    strokeWidth={8}
                    className="shrink-0 rotate-[-12deg]"
                  />
                  <h1 className="text-[clamp(1.55rem,8vw,2.25rem)] uppercase leading-none tracking-normal sm:text-4xl">
                    Document Chat
                  </h1>
                </Link>
                <p className="mt-2 max-w-2xl text-sm uppercase leading-6">
                  Upload a document, ask questions, and get clear answers from
                  your file.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center xl:justify-end">
                <nav className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
                  <NavLink to="/" className={navLinkClasses}>
                    Upload
                  </NavLink>
                  {docId ? (
                    <NavLink to="/chat" className={navLinkClasses}>
                      Chat
                    </NavLink>
                  ) : (
                    <span className="min-w-0 flex-1 cursor-not-allowed rounded-none border-4 border-black bg-[var(--surface-primary)] px-3 py-2 text-center text-xs uppercase leading-tight tracking-wide text-[var(--text-muted)] opacity-60 sm:min-w-[108px] sm:flex-none sm:px-4 sm:text-sm">
                      Chat
                    </span>
                  )}
                </nav>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle light and dark theme"
                  aria-pressed={theme === "dark"}
                  className="flex items-center self-start sm:self-auto"
                >
                  <span
                    className={[
                      "relative flex h-[40px] w-[72px] items-center rounded-full border-[4px] border-black p-[3px] transition-all duration-200 sm:h-[44px] sm:w-[78px]",
                      "shadow-brutal-sm hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-brutal",
                      "active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
                      theme === "dark"
                        ? "bg-[var(--button-pink)]"
                        : "bg-[var(--surface-primary)]",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-[26px] w-[26px] items-center justify-center rounded-full border-[3px] border-black bg-white text-black transition-transform duration-200 sm:h-[30px] sm:w-[30px]",
                        theme === "dark"
                          ? "translate-x-[28px] sm:translate-x-[34px]"
                          : "translate-x-0",
                      ].join(" ")}
                    >
                      <ThemeIcon theme={theme} />
                    </span>
                  </span>
                </button>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t-4 border-black pt-4 text-xs uppercase leading-5 sm:flex-row sm:items-start sm:justify-between">
              <span aria-hidden="true" />
              <span className="max-w-full break-all text-left sm:max-w-[28rem] sm:text-right">
                {docId && documentName
                  ? `Current file: ${documentName}`
                  : "No file selected yet"}
              </span>
            </div>
          </header>
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppShell;
