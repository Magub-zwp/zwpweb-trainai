import React from "react";
import prisma from "@/lib/db";
import PostManager from "@/components/PostManager";

export const revalidate = 0; // Fresh database fetch

export default async function PostPage() {
  const [posts, categories] = await Promise.all([
    prisma.post.findMany({
      include: {
        category: true,
        author: {
          select: { name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  // Map Date objects to strings for Client Component boundary compatibility
  const formattedPosts = posts.map((post) => ({
    ...post,
    author: {
      name: post.author.name || "ผู้ใช้งาน",
    },
    createdAt: post.createdAt.toISOString(),
  }));

  return <PostManager posts={formattedPosts} categories={categories} />;
}
