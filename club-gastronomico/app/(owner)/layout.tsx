"use client";

// import { OwnerSideBar } from "@/app/components/owner/ownerSideBar";
// export default function OwnerLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="min-h-screen flex flex-col text-gray-900 antialiased">
//       <div className="flex flex-1 pt-1">
//         <OwnerSideBar />
//         <main className="flex-1 ml-0 lg:ml-64 overflow-y-auto">{children}</main>
//       </div>
//     </div>
//   );
// }

import { DashboardLayout } from "@/app/components/DashboardLayout";

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout role="owner">{children}</DashboardLayout>;
}
