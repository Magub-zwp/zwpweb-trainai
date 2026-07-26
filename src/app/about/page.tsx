import React from "react";
import prisma from "@/lib/db";
import Link from "next/link";
import { ArrowLeft, BookOpen, Compass } from "lucide-react";

export const revalidate = 0; // Fresh database fetch

export default async function AboutPage() {
  const pageData = await prisma.page.findUnique({
    where: { slug: "about" },
  });

  return (
    <div className="min-h-screen bg-slate-50 font-thai pb-20 select-none">
      {/* Dynamic Bubbly Header */}
      <div className="bg-gradient-to-b from-[#458CFA] to-[#2B60D8] text-white rounded-b-[48px] py-16 px-6 relative overflow-hidden shadow-xl border-b border-[#2049C5]">
        {/* Chalk sport sketches */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="absolute top-8 left-8 w-20 h-20 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M2 12h20" />
          </svg>
        </div>

        <div className="mx-auto max-w-3xl text-center space-y-4 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-bold text-white transition-all mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portal</span>
          </Link>
          <h1 className="text-4xl sm:text-6xl font-bubbly font-black uppercase text-white tracking-wide leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
            {pageData?.title || "About Us"}
          </h1>
          <p className="text-white/80 text-xs sm:text-sm font-semibold uppercase tracking-wider">Learn more about our vision and network</p>
        </div>
      </div>

      {/* Main Content Card Container */}
      <main className="mx-auto max-w-3xl px-6 -mt-10 relative z-20">
        <div className="rounded-[40px] bg-white border border-slate-200 p-8 sm:p-12 shadow-xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFDA79] text-[#2B60D8] font-bubbly font-black text-xl shadow-md mb-6 rotate-[-4deg]">
            ab
          </div>
          
          {pageData ? (
            <div className="prose max-w-none text-slate-700 leading-relaxed space-y-6 text-base font-medium whitespace-pre-wrap">
              {pageData.content}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <BookOpen className="mx-auto h-12 w-12 text-slate-350 mb-2 stroke-[1.5]" />
              <p className="text-sm font-bold">No About Us details seeded in the database.</p>
              <p className="text-xs text-slate-450 mt-1">Please seed the system or create a static page with slug &quot;about&quot; in the admin panel.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
