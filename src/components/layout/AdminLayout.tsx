import { ReactNode } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { AmbientBackground } from "./AmbientBackground";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-surface-bright relative">
      <AmbientBackground />
      <AdminTopbar />
      <AdminSidebar />
      <main className="relative z-10 lg:ml-64 pt-[104px] pb-[120px] min-h-screen px-4 md:px-8">
        {children}
      </main>
    </div>
  );
}
