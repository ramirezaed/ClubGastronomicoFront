import { OwnerSideBar } from "@/app/components/owner/ownerSideBar";
import { EmployeeSideBar } from "@/app/components/employee/employeeSidebar";
import { AdminMenu } from "@/app/components/admin/adminMenu";

type Role = "owner" | "employee" | "SuperAdmin";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: Role;
  panel?: boolean;
}

export function DashboardLayout({ children, role, panel = false }: DashboardLayoutProps) {
  const isPanel = role === "SuperAdmin" || role === "owner" || role === "employee" || panel;

  return (
    <div
      className={`min-h-screen flex flex-col antialiased ${
        isPanel ? "bg-[#F3F5F9] text-slate-900" : "text-gray-900"
      }`}
    >
      {isPanel && <div className="fixed top-0 left-0 w-full h-1 bg-[#1E88E5] z-50" />}

      <div className="flex flex-1 pt-1">
        {role === "owner" && <OwnerSideBar />}
        {role === "employee" && <EmployeeSideBar />}
        {role === "SuperAdmin" && <AdminMenu />}

        <main className={`flex-1 ml-0 lg:ml-64 overflow-y-auto ${isPanel ? "bg-[#F3F5F9]" : ""}`}>{children}</main>
      </div>
    </div>
  );
}
