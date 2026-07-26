import React from "react";
import prisma from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export const revalidate = 0; // Fresh database fetch

interface ArticleDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      category: true,
      author: {
        select: { name: true, role: true },
      },
    },
  });

  if (!post || !post.isPublished) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 font-thai pb-20 select-none">
      {/* Top Banner */}
      <div className="bg-gradient-to-b from-[#458CFA] to-[#2B60D8] text-white rounded-b-[48px] py-16 px-6 relative overflow-hidden shadow-xl border-b border-[#2049C5]">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="absolute top-8 left-8 w-20 h-20 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M2 12h20" />
          </svg>
        </div>

        <div className="mx-auto max-w-3xl text-center space-y-4 relative z-10">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-bold text-white transition-all mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Articles</span>
          </Link>
          <span className="inline-block rounded-full bg-[#FFDA79] text-[#2B60D8] font-bubbly font-black px-3.5 py-1 text-xs uppercase tracking-wider">
            {post.category.name}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bubbly font-black uppercase text-white tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center gap-4 text-xs font-semibold text-white/80 pt-2">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.createdAt).toLocaleDateString("en-US")}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              By: {post.author.name}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="mx-auto max-w-3xl px-6 -mt-10 relative z-20">
        <div className="rounded-[40px] bg-white border border-slate-200 p-8 sm:p-12 shadow-xl space-y-8">
          {post.image && (
            <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-md">
              <SafeImage
                src={post.image}
                alt={post.title}
                className="w-full h-auto object-cover max-h-[400px]"
              />
            </div>
          )}

          {/* Styled Article content */}
          <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-base font-medium space-y-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </main>
    </div>
  );
}
