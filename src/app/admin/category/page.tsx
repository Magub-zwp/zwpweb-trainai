import React from "react";
import prisma from "@/lib/db";
import CategoryManager from "@/components/CategoryManager";

export const revalidate = 0; // Fresh database fetch

export default async function CategoryPage() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { posts: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return <CategoryManager categories={categories} />;
}
