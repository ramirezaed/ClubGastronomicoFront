import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth.options";
import { redirect } from "next/navigation";
import { Inter } from "next/font/google";
import { DashboardLayout } from "@/app/components/DashboardLayout";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default async function SharedLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const role = session.user.role_name;

  if (!["owner", "employee", "SuperAdmin"].includes(role)) {
    redirect("/");
  }

  return (
    <div className={`${inter.className} admin-scroll min-h-screen bg-[#F3F5F9] text-slate-900`}>
      <DashboardLayout role={role as "owner" | "employee" | "SuperAdmin"} panel={role === "employee"}>
        {children}
      </DashboardLayout>
    </div>
  );
}
