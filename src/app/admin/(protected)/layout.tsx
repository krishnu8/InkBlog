import { ReactNode } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";

export default function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  return <AdminLayout>{children}</AdminLayout>;
}
