import { Inter } from "next/font/google";
import { DashboardLayout } from "@/app/components/DashboardLayout";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.className} admin-scroll min-h-screen bg-[#F3F5F9] text-slate-900`}>
      <DashboardLayout role="employee">{children}</DashboardLayout>
    </div>
  );
}
