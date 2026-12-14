import { DashboardLayout } from "@/app/components/DashboardLayout";

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout role="employee">{children}</DashboardLayout>;
}
