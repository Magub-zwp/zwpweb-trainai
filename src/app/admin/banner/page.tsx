import React from "react";
import prisma from "@/lib/db";
import BannerManager from "@/components/BannerManager";

export const revalidate = 0; // Fresh database fetch

export default async function AdminBannerPage() {
  const banners = await prisma.banner.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const formattedBanners = banners.map((banner) => ({
    ...banner,
    createdAt: banner.createdAt.toISOString(),
  }));

  return <BannerManager banners={formattedBanners} />;
}
