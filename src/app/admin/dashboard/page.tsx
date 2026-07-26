import React from "react";
import prisma from "@/lib/db";
import Link from "next/link";
import {
  Settings,
  Bell,
  ChevronRight,
  TrendingUp,
  Globe,
  Share2,
  Mail,
  Send,
} from "lucide-react";

export const revalidate = 0; // Disable Next.js page caching to get fresh db data

export default async function DashboardPage() {
  const [postsCount, categoriesCount, bannersCount, pagesCount, usersCount] = await Promise.all([
    prisma.post.count(),
    prisma.category.count(),
    prisma.banner.count(),
    prisma.page.count(),
    prisma.user.count(),
  ]);

  const latestUsers = await prisma.user.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8 select-none">
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="font-serif font-black text-4xl text-slate-800 tracking-tight">Dashboard</h1>
          <div className="flex items-center gap-1.5 ml-2">
            <span className="h-5 w-5 rounded-full bg-[#EA4C89] text-[10px] font-bold text-white flex items-center justify-center">1</span>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Top Stats and Upgrade Banner Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Stats Column */}
        <div className="lg:col-span-2 grid grid-cols-3 gap-6 items-center">
          {/* Views/Articles */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#A69E8F] uppercase tracking-wider">
              <span>Articles</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4AB3A2]"></span>
            </div>
            <h4 className="text-3xl font-extrabold text-slate-800 tracking-tight">{postsCount}</h4>
          </div>

          {/* Categories */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#A69E8F] uppercase tracking-wider">
              <span>Categories</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA4C89]"></span>
            </div>
            <h4 className="text-3xl font-extrabold text-slate-800 tracking-tight">{categoriesCount}</h4>
          </div>

          {/* Users */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#A69E8F] uppercase tracking-wider">
              <span>Active Users</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4AB3A2]"></span>
            </div>
            <h4 className="text-3xl font-extrabold text-slate-800 tracking-tight">{usersCount}</h4>
          </div>
        </div>

        {/* Upgrade Crowd Card */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl bg-[#F6F1E7] border border-[#E9DFCE] p-5 flex items-center justify-between relative overflow-hidden h-28 shadow-sm">
            <div className="space-y-1 max-w-[60%]">
              <div className="flex items-center gap-1.5">
                <span className="h-6 w-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-xs font-serif font-black text-indigo-600">i</span>
                <span className="text-[10px] text-[#A69E8F] uppercase font-bold tracking-wider">Crowz Premium</span>
              </div>
              <h3 className="font-serif font-extrabold text-slate-800 text-sm leading-snug">Upgrade Your Crowd</h3>
              <p className="text-[10px] text-slate-400">Pro plan for better results</p>
            </div>
            {/* Visual Graphic Ring */}
            <div className="relative flex items-center justify-center shrink-0 mr-1">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle cx="32" cy="32" r="24" className="stroke-[#E9DFCE]" strokeWidth="4" fill="transparent" />
                <circle cx="32" cy="32" r="24" className="stroke-[#4AB3A2]" strokeWidth="4" fill="transparent" strokeDasharray="150" strokeDashoffset="40" />
                <circle cx="32" cy="32" r="24" className="stroke-[#EA4C89]" strokeWidth="4" fill="transparent" strokeDasharray="150" strokeDashoffset="100" />
              </svg>
              <button className="absolute h-9 w-9 rounded-full bg-[#EA4C89] text-[9px] font-black text-white hover:bg-[#d83b77] transition-all shadow-md shadow-rose-500/20 uppercase tracking-wider flex items-center justify-center">
                Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Activity and Performers Section */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* SVG Curved Activity Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-extrabold text-slate-800 text-lg">Activity</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Data updates every 3 hours</p>
            </div>
            <div className="flex items-center gap-2">
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500 font-semibold focus:outline-none cursor-pointer">
                <option>01-07 May</option>
                <option>08-14 May</option>
              </select>
            </div>
          </div>

          {/* SVG Chart area */}
          <div className="relative rounded-3xl bg-slate-50/50 border border-slate-100 p-6 h-64 flex flex-col justify-between overflow-hidden">
            {/* Chart SVG Canvas */}
            <div className="absolute inset-0 pt-8 pb-10 px-6">
              <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                {/* Glow under line */}
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EA4C89" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#EA4C89" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 100 Q 80 40 160 90 T 320 80 T 480 30"
                  fill="none"
                  stroke="#F29979"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 0 100 Q 80 40 160 90 T 320 80 T 480 30 L 480 150 L 0 150 Z"
                  fill="url(#chartGlow)"
                />
                {/* Highlight Point */}
                <circle cx="320" cy="80" r="7" className="fill-[#EA4C89] stroke-white" strokeWidth="2.5" />
              </svg>
            </div>

            {/* Custom Tooltip marker exactly like Dribbble shot */}
            <div className="absolute left-[56%] top-[28%] -translate-x-1/2 -translate-y-1/2 bg-slate-900/90 text-white rounded-2xl px-3.5 py-2 shadow-lg flex flex-col items-center gap-0.5 border border-slate-700">
              <span className="text-[10px] font-black tracking-wider leading-none">32,210</span>
              <span className="text-[8px] text-slate-400 font-bold leading-none">Views / hour</span>
            </div>

            {/* Axis labels */}
            <div className="mt-auto w-full flex justify-between text-[10px] font-bold text-slate-400 tracking-wider">
              <span>01</span>
              <span>02</span>
              <span>03</span>
              <span>04</span>
              <span>05</span>
              <span>06</span>
              <span>07</span>
            </div>
          </div>
        </div>

        {/* Top Performers Column */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-serif font-extrabold text-slate-800 text-lg">Top performers</h3>
            <Link href="/admin/users" className="text-xs font-bold text-indigo-600 hover:underline">
              View More &gt;
            </Link>
          </div>

          <div className="space-y-4 pt-1">
            {latestUsers.map((item, idx) => {
              const percentages = ["39%", "18%", "25%"];
              return (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-[#FAF7F2] border border-[#E9DFCE] flex items-center justify-center font-bold text-[#EA4C89] font-serif text-sm">
                      {item.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-extrabold text-slate-800 truncate">{item.name}</h4>
                      <p className="text-[9px] text-[#A69E8F] font-mono truncate mt-0.5">@{item.name?.toLowerCase().replace(/\s+/g, "")}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-700 font-mono pr-1">
                    {percentages[idx] || "20%"}
                  </span>
                </div>
              );
            })}
            {latestUsers.length === 0 && (
              <p className="text-xs text-slate-400 italic text-center py-6">No users found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Channels Row */}
      <section className="rounded-[32px] bg-[#E8F2EF] border border-[#D5E6E1] p-6 space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5">
            <h3 className="font-serif font-extrabold text-slate-800 text-lg">Channels</h3>
            <p className="text-[10px] text-[#698D83]">Your channels statistics for <strong className="text-slate-800 font-extrabold">1 week</strong> period.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5 items-center">
          {/* Twitter Card */}
          <div className="bg-white rounded-2xl border border-[#D8E6E2] p-4 text-center space-y-2 shadow-sm">
            <div className="mx-auto h-8 w-8 rounded-full bg-[#185ADB]/10 text-[#185ADB] flex items-center justify-center">
              <Globe className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-800">Website</h4>
              <p className="text-[9px] text-[#A69E8F] font-mono mt-0.5">@zwpnews</p>
            </div>
            <div className="text-xs font-black text-[#4AB3A2]">+2 %</div>
          </div>

          {/* Social Share Card */}
          <div className="bg-white rounded-2xl border border-[#D8E6E2] p-4 text-center space-y-2 shadow-sm">
            <div className="mx-auto h-8 w-8 rounded-full bg-[#EA4C89]/10 text-[#EA4C89] flex items-center justify-center">
              <Share2 className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-800">Networks</h4>
              <p className="text-[9px] text-[#A69E8F] font-mono mt-0.5">@socialshare</p>
            </div>
            <div className="text-xs font-black text-rose-500">-7 %</div>
          </div>

          {/* Mail Newsletter Card */}
          <div className="bg-white rounded-2xl border border-[#D8E6E2] p-4 text-center space-y-2 shadow-sm">
            <div className="mx-auto h-8 w-8 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-800">Newsletter</h4>
              <p className="text-[9px] text-[#A69E8F] font-mono mt-0.5">@newsletters</p>
            </div>
            <div className="text-xs font-black text-[#4AB3A2]">+4 %</div>
          </div>

          {/* Telegram Alert Card */}
          <div className="bg-white rounded-2xl border border-[#D8E6E2] p-4 text-center space-y-2 shadow-sm">
            <div className="mx-auto h-8 w-8 rounded-full bg-sky-500/10 text-sky-600 flex items-center justify-center">
              <Send className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-800">Telegram</h4>
              <p className="text-[9px] text-[#A69E8F] font-mono mt-0.5">@telegramchannel</p>
            </div>
            <div className="text-xs font-black text-[#4AB3A2]">+2 %</div>
          </div>

          {/* Full Stats glowing Teal Card */}
          <Link href="/admin/post" className="bg-[#4AB3A2] hover:bg-[#3FA090] text-white rounded-2xl p-4 flex flex-col justify-between items-center text-center h-full transition-colors cursor-pointer group shadow-md shadow-[#4AB3A2]/20">
            <div></div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-black tracking-wide uppercase leading-none">Full</h4>
              <h4 className="text-xs font-black tracking-wide uppercase leading-none">Stats</h4>
            </div>
            <div className="h-7 w-7 rounded-full bg-white flex items-center justify-center text-[#4AB3A2] group-hover:translate-x-1 transition-transform">
              <ChevronRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
