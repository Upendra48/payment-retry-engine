
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";

function AppLayout() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-zinc-950 md:flex-row">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main className="min-h-0 flex-1 overflow-y-auto bg-zinc-950 p-4 md:p-8">
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default AppLayout;
