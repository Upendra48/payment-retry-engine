import {
  Activity,
  CreditCard,
  LayoutDashboard,
  Network,
  RefreshCw,
  Settings,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";

import { usePaymentAnalytics } from "../../hooks/usePaymentAnalytics";

const workspaceLinks = [
  { name: "Overview", icon: LayoutDashboard, path: "/" },
  { name: "Payments", icon: CreditCard, path: "/payments" },
  { name: "Retry Queue", icon: RefreshCw, path: "/retry-queue" },
  { name: "Attempts", icon: Activity, path: "/attempts" },
];

const systemLinks = [
  { name: "Architecture", icon: Network, path: "/architecture" },
  { name: "Idempotency Lab", icon: ShieldCheck, path: "/idempotency" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

interface NavigationLink {
  name: string;
  icon: LucideIcon;
  path: string;
}

function NavigationGroup({
  title,
  links,
  retryCount,
}: {
  title: string;
  links: NavigationLink[];
  retryCount: number | undefined;
}) {
  return (
    <div className="shrink-0">
      <p className="mb-3 hidden px-3 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground md:block">
        {title}
      </p>
      <div className="flex gap-1 md:flex-col">
        {links.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 font-heading text-sm transition-colors ${
                isActive
                  ? "bg-sidebar-accent text-primary"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`
            }
          >
            <Icon size={18} />
            <span>{name}</span>
            {name === "Retry Queue" && retryCount !== undefined && (
              <span className="ml-auto rounded-md bg-background px-2 py-0.5 text-xs text-muted-foreground">
                {retryCount}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

function AppSidebar() {
  const analytics = usePaymentAnalytics();
  const isConnected = analytics.data !== undefined && !analytics.isError;
  const statusText = analytics.isPending
    ? "Checking..."
    : isConnected
      ? "Connected"
      : "Unavailable";

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground max-md:h-auto max-md:w-full md:w-64">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-sidebar-border px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Wallet size={20} />
        </div>
        <div>
          <h1 className="font-heading text-sm font-bold text-sidebar-foreground">
            PayFlow Engine
          </h1>
          <p className="text-xs text-muted-foreground">Payment Infrastructure</p>
        </div>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6 max-md:flex max-md:gap-4 max-md:overflow-x-auto max-md:overflow-y-hidden max-md:py-2">
        <NavigationGroup
          title="Workspace"
          links={workspaceLinks}
          retryCount={analytics.data?.retrying_payments}
        />
        <NavigationGroup
          title="System"
          links={systemLinks}
          retryCount={undefined}
        />
      </nav>

      <div className="hidden border-t border-sidebar-border p-4 md:block">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-background p-3">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              analytics.isPending
                ? "bg-amber-400"
                : isConnected
                  ? "bg-green-500"
                  : "bg-red-500"
            }`}
          />
          <div>
            <p className="font-heading text-xs font-semibold text-foreground">
              Backend Status
            </p>
            <p className="text-[11px] text-muted-foreground">{statusText}</p>
          </div>
        </div>
        <p className="mt-3 text-center text-[10px] text-muted-foreground">
          Payment Retry Engine
        </p>
      </div>
    </aside>
  );
}

export default AppSidebar;
