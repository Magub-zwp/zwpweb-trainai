"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import {
  LayoutDashboard,
  FileText,
  Tags,
  BookOpen,
  Image as ImageIcon,
  Users,
  LogOut,
} from "lucide-react";

interface AdminSidebarProps {
  session: {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  };
}

export default function AdminSidebar({ session }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const user = session.user;

  const handleLogout = async () => {
    await signOut();
    router.push("/auth/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "writer"],
    },
    {
      name: "Articles",
      href: "/admin/post",
      icon: FileText,
      roles: ["admin", "writer"],
    },
    {
      name: "Categories",
      href: "/admin/category",
      icon: Tags,
      roles: ["admin", "writer"],
    },
    {
      name: "Pages",
      href: "/admin/page",
      icon: BookOpen,
      roles: ["admin", "writer"],
    },
    {
      name: "Banners",
      href: "/admin/banner",
      icon: ImageIcon,
      roles: ["admin", "writer"],
    },
    {
      name: "Users",
      href: "/admin/users",
      icon: Users,
      roles: ["admin"],
    },
  ];

  return (
    <aside className="w-60 bg-[#FAF7F2] flex flex-col justify-between shrink-0 hidden md:flex p-6 border-r border-[#EAE2D5] select-none h-full">
      <div className="space-y-8">
        {/* Top Branding / Logo */}
        <div className="flex items-center gap-2 px-2">
          <div className="flex gap-1">
            <span className="h-3 w-3 rounded-full bg-[#EA4C89]"></span>
            <span className="h-3 w-3 rounded-full bg-[#F29979]"></span>
            <span className="h-3 w-3 rounded-full bg-[#185ADB]"></span>
          </div>
          <span className="font-serif font-black text-xl text-slate-800 tracking-tight ml-1">Crowz</span>
        </div>

        {/* User Profile Block */}
        <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-[#F6F1E7] border border-[#E9DFCE]">
          <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-sm mb-3">
            <div className="h-full w-full bg-gradient-to-tr from-[#F29979] to-[#EA4C89] flex items-center justify-center font-bold text-white text-xl font-serif">
              {user.name?.charAt(0).toUpperCase() || "A"}
            </div>
          </div>
          <h4 className="font-serif font-extrabold text-slate-800 text-base leading-tight truncate w-full">{user.name}</h4>
          <span className="text-[10px] text-[#A69E8F] uppercase font-bold tracking-wider mt-1 block">
            {user.role === "admin" ? "Administrator" : "Writer"}
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {navItems
            .filter((item) => item.roles.includes(user.role))
            .map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all relative ${
                    isActive
                      ? "text-slate-900 bg-[#F4EDE0]/60 font-bold"
                      : "text-[#7A7569] hover:bg-[#F9F5EC] hover:text-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className={`h-4.5 w-4.5 ${isActive ? "text-[#E9663B]" : "text-[#9E9788]"}`} />
                    <span>{item.name}</span>
                  </div>
                  {isActive && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EA4C89] shadow-sm animate-pulse"></span>
                  )}
                </Link>
              );
            })}
        </nav>
      </div>

      {/* Logout button */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold text-[#8C8473] hover:bg-[#F3EAD8] hover:text-rose-600 transition-all cursor-pointer"
      >
        <LogOut className="h-4.5 w-4.5 text-[#A69E8F] group-hover:text-rose-500" />
        <span>Log out</span>
      </button>
    </aside>
  );
}
