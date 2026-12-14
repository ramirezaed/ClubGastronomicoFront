import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth.options";
import { redirect } from "next/navigation";
import { DashboardLayout } from "@/app/components/DashboardLayout";

export default async function SharedLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const role = session.user.role_name;

  if (!["owner", "employee", "SuperAdmin"].includes(role)) {
    redirect("/");
  }

  return <DashboardLayout role={role as "owner" | "employee" | "SuperAdmin"}>{children}</DashboardLayout>;
}
