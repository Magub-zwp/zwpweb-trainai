import React from "react";
import prisma from "@/lib/db";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export const revalidate = 0; // Fresh database fetch

interface ArticlesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams;
  const activeCategory = params.category;

  const whereClause: any = { isPublished: true };
  if (activeCategory) {
    whereClause.category = { slug: activeCategory };
  }

  const [posts, categories] = await Promise.all([
    prisma.post.findMany({
      where: whereClause,
      include: {
        category: true,
        author: {
          select: { name: true, role: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="min-h-screen bg-slate-50 font-thai pb-20 select-none">
      {/* Top Banner */}
      <div className="bg-gradient-to-b from-[#458CFA] to-[#2B60D8] text-white rounded-b-[48px] py-16 px-6 relative overflow-hidden shadow-xl border-b border-[#2049C5]">
        {/* Chalk sport sketches */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="absolute top-8 left-8 w-20 h-20 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M2 12h20" />
          </svg>
        </div>

        <div className="mx-auto max-w-5xl text-center space-y-4 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-bold text-white transition-all mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl sm:text-6xl font-bubbly font-black uppercase text-white tracking-wide leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
            Articles
          </h1>
          <p className="text-white/80 text-xs sm:text-sm font-semibold uppercase tracking-wider">Explore news and updates across categories</p>
        </div>
      </div>

      {/* Category Pills Selector Row */}
      <div className="mx-auto max-w-5xl px-6 mt-8 flex flex-wrap gap-2.5 justify-center">
        <Link
          href="/articles"
          scroll={false}
          className={`rounded-full px-5 py-2 text-xs font-black uppercase tracking-wider transition-all border ${
            !activeCategory
              ? "bg-[#2B60D8] text-white border-[#2B60D8] shadow-md shadow-blue-500/10"
              : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <Link
              key={cat.id}
              href={isActive ? "/articles" : `/articles?category=${cat.slug}`}
              scroll={false}
              className={`rounded-full px-5 py-2 text-xs font-black uppercase tracking-wider transition-all border ${
                isActive
                  ? "bg-[#2B60D8] text-white border-[#2B60D8] shadow-md shadow-blue-500/10"
                  : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>

      {/* Articles Grid Container */}
      <main className="mx-auto max-w-5xl px-6 mt-8">
        {posts.length === 0 ? (
          <div className="rounded-[40px] border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            <FileText className="mx-auto h-12 w-12 text-slate-350 mb-2 stroke-[1.5]" />
            <p className="text-sm font-bold">No news articles found in this category.</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {post.image ? (
                    <Link href={`/articles/${post.id}`} className="block aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-100 mb-4 bg-slate-50">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </Link>
                  ) : (
                    <Link href={`/articles/${post.id}`} className="block aspect-[16/10] w-full rounded-2xl bg-slate-100 border border-slate-100 mb-4 flex items-center justify-center text-slate-400">
                      <FileText className="h-8 w-8" />
                    </Link>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="rounded bg-sky-50 border border-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-600">
                      {post.category.name}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(post.createdAt).toLocaleDateString("en-US")}
                    </span>
                  </div>
                  <h4 className="text-base font-bubbly font-black uppercase text-slate-800 leading-snug group-hover:text-[#2B60D8] transition-colors">
                    <Link href={`/articles/${post.id}`}>
                      {post.title}
                    </Link>
                  </h4>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                    {post.content.replace(/<[^>]*>/g, "")}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-[10px] shrink-0">
                      {post.author.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 truncate max-w-[80px]">{post.author.name}</span>
                  </div>
                  <Link
                    href={`/articles/${post.id}`}
                    className="inline-flex items-center text-xs font-black text-[#FF5B22] group-hover:translate-x-1 transition-transform"
                  >
                    Read Story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
