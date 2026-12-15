import { Inter } from "next/font/google";
import { DashboardLayout } from "@/app/components/DashboardLayout";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.className} admin-scroll bg-[#F3F5F9] text-slate-900`}>
      <DashboardLayout role="SuperAdmin">{children}</DashboardLayout>
    </div>
  );
}
