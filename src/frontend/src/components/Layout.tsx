import { Link, useLocation } from "@tanstack/react-router";
import { Settings, ShieldAlert } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isSettings = location.pathname === "/settings";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-foreground hover:text-destructive transition-colors duration-200"
            aria-label="Distress Alert — home"
          >
            <ShieldAlert
              className="w-5 h-5 text-destructive"
              aria-hidden="true"
            />
            <span className="font-display font-semibold tracking-widest text-sm uppercase">
              Distress Alert
            </span>
          </Link>

          <Link
            to="/settings"
            className={[
              "flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 rounded-md px-3 py-2 min-h-[48px]",
              isSettings
                ? "text-foreground bg-muted"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
            ].join(" ")}
            aria-label="Settings"
            data-ocid="nav-settings"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
            <span>Settings</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-md w-full mx-auto px-4 py-6">
        {children}
      </main>

      <footer className="bg-muted/40 border-t border-border py-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors duration-200"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
