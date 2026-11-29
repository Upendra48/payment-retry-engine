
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
    <header className="flex min-h-16 shrink-0 items-center border-b border-zinc-800 bg-zinc-950 px-5 md:px-8">
      <div>
        <p className="text-xs text-zinc-500">Workspace</p>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
    </header>
  );
}

export default AppHeader;
