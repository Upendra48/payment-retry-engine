
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Overview",
  "/payments": "Payments",
  "/retry-queue": "Retry Queue",
  "/attempts": "Attempts",
  "/architecture": "Architecture",
  "/idempotency": "Idempotency Lab",
  "/settings": "Settings",
};

function AppHeader() {
  const { pathname } = useLocation();
  const title =
    pageTitles[pathname] ??
    (pathname.startsWith("/payments/") ? "Payment Details" : "Not Found");

  return (
    <header className="flex min-h-16 shrink-0 items-center border-b border-border bg-background px-5 md:px-8">
      <div>
        <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Workspace
        </p>
        <h2 className="font-heading text-lg font-semibold text-foreground">
          {title}
        </h2>
      </div>
    </header>
  );
}

export default AppHeader;
