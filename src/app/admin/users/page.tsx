import React from "react";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import UserManager from "@/components/UserManager";

export const revalidate = 0; // Fresh database fetch

export default async function AdminUsersPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  // @ts-ignore - custom field role
  if (session.user.role !== "admin") {
    redirect("/admin/dashboard");
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  const formattedUsers = users.map((user) => ({
    id: user.id,
    name: user.name || "ผู้ใช้งาน",
    email: user.email,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
  }));

  return <UserManager users={formattedUsers} currentUserId={session.user.id} />;
}
