import React from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  // Double check typing safety for the session user fields
  const safeSession = {
    user: {
      id: session.user.id,
      name: session.user.name || "User",
      email: session.user.email,
      // @ts-ignore - custom field role
      role: session.user.role || "writer",
    },
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center p-0 md:p-6 lg:p-8 text-slate-850 text-slate-800 font-thai">
      <div className="w-full max-w-7xl h-screen md:h-[90vh] md:min-h-[700px] bg-white md:rounded-[40px] md:shadow-2xl md:border md:border-[#EAE1D4] overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <AdminSidebar session={safeSession} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          {/* Simple Top Bar for Mobile navigation and Profile */}
          <header className="md:hidden border-b border-slate-100 bg-white px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm">
                P
              </div>
              <h1 className="font-bold text-slate-800 text-sm">CMS Admin</h1>
            </div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 uppercase">
              {safeSession.user.role}
            </span>
          </header>

          <main className="flex-1 p-6 md:p-8 lg:p-10 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
