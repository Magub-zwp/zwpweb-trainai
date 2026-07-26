import React from "react";
import prisma from "@/lib/db";
import PageManager from "@/components/PageManager";

export const revalidate = 0; // Fresh database fetch

export default async function AdminPage() {
  const pages = await prisma.page.findMany({
    orderBy: { title: "asc" },
  });

  const formattedPages = pages.map((page) => ({
    ...page,
    createdAt: page.createdAt.toISOString(),
  }));

  return <PageManager pages={formattedPages} />;
}
