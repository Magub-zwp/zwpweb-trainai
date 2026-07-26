"use client";

import React, { useState } from "react";

interface CMSDashboardProps {
  initialData: {
    posts: any[];
    categories: any[];
    banners: any[];
    pages: any[];
    users: any[];
    roles: any[];
    error: string | null;
  };
}

export default function CMSDashboard({ initialData }: CMSDashboardProps) {
  const [activeTab, setActiveTab] = useState<"news" | "banners" | "pages" | "users">("news");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [selectedPage, setSelectedPage] = useState<any | null>(null);

  const { posts, categories, banners, pages, users, roles, error } = initialData;

  const handleSeed = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/seed");
      const result = await res.json();
      if (result.success) {
        setMessage({ text: "สำเร็จ! เพิ่มข้อมูลตัวอย่างเรียบร้อยแล้ว กรุณารีเฟรชหน้าเว็บ", type: "success" });
        window.location.reload();
      } else {
        setMessage({ text: `เกิดข้อผิดพลาด: ${result.error}`, type: "error" });
      }
    } catch (err: any) {
      setMessage({ text: `ข้อผิดพลาดการเชื่อมต่อ: ${err.message}`, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 p-6 text-white font-sans">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-800 p-8 shadow-2xl">
          <div className="flex items-center gap-3 text-red-500">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-2xl font-bold">ไม่สามารถเชื่อมต่อฐานข้อมูลได้</h2>
          </div>
          <p className="mt-4 text-slate-300">
            เกิดข้อผิดพลาดขณะเชื่อมต่อกับ MySQL Database:
          </p>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-sm text-red-400">
            {error}
          </pre>
          <div className="mt-6 border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold text-slate-100">ขั้นตอนการแก้ไข:</h3>
            <ol className="mt-2 list-decimal pl-5 space-y-2 text-slate-300">
              <li>
                ตรวจสอบว่าเปิด <strong>Docker Desktop</strong> หรือยัง
              </li>
              <li>
                รันคำสั่งเพื่อสร้างและเปิดใช้งาน MySQL Container:
                <code className="block mt-1 rounded bg-slate-950 px-2 py-1 font-mono text-xs text-amber-400">
                  docker compose up -d
                </code>
              </li>
              <li>
                รันคำสั่งสร้างตารางในฐานข้อมูล (Prisma Migration / Push):
                <code className="block mt-1 rounded bg-slate-950 px-2 py-1 font-mono text-xs text-amber-400">
                  npx prisma db push
                </code>
              </li>
              <li>
                รีเฟรชหน้าเว็บนี้อีกครั้ง
              </li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      {/* Top Banner (Header) */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-lg text-white font-bold text-xl">
              P
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Prisma 7 + MySQL CMS Demo
              </h1>
              <p className="text-xs text-slate-400">Next.js 16 App Router & Tailwind v4</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSeed}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>กำลังบันทึกข้อมูล...</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span>โหลดข้อมูลตัวอย่าง (Seed DB)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Status Message */}
        {message && (
          <div className={`mb-6 rounded-xl border p-4 flex items-start gap-3 shadow-md ${
            message.type === "success" 
              ? "bg-emerald-950/30 border-emerald-800 text-emerald-400" 
              : "bg-red-950/30 border-red-800 text-red-400"
          }`}>
            <div className="mt-0.5">
              {message.type === "success" ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
            <p className="text-sm font-medium">{message.text}</p>
          </div>
        )}

        {/* Database Overview Cards */}
        <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">ข่าวสาร (Post)</p>
            <p className="mt-2 text-3xl font-bold text-white">{posts.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">หมวดหมู่ (Category)</p>
            <p className="mt-2 text-3xl font-bold text-white">{categories.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">แบนเนอร์ (Banner)</p>
            <p className="mt-2 text-3xl font-bold text-white">{banners.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">หน้าเพจ (Page)</p>
            <p className="mt-2 text-3xl font-bold text-white">{pages.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">ผู้ใช้งาน (User)</p>
            <p className="mt-2 text-3xl font-bold text-white">{users.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-400">บทบาท (Role)</p>
            <p className="mt-2 text-3xl font-bold text-white">{roles.length}</p>
          </div>
        </section>

        {/* Display Active Banner */}
        {banners.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-lg font-bold text-slate-300">แบนเนอร์โฆษณา (Active Banners)</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {banners.filter(b => b.active).map(banner => (
                <div key={banner.id} className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={banner.image}
                    alt={banner.title || "Banner"}
                    className="h-48 w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-6 flex flex-col justify-end">
                    <span className="mb-2 self-start rounded-full bg-sky-500/20 border border-sky-500/30 px-2.5 py-0.5 text-xs font-semibold text-sky-400">
                      ลำดับ: {banner.sortOrder}
                    </span>
                    <h3 className="text-lg font-bold text-white">{banner.title}</h3>
                    {banner.link && (
                      <a href={banner.link} className="mt-2 text-xs font-semibold text-indigo-400 hover:underline">
                        ลิงก์รายละเอียด →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab Controls */}
        <section className="mb-6 flex border-b border-slate-800">
          <button
            onClick={() => setActiveTab("news")}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "news" 
                ? "border-sky-500 text-sky-400 bg-sky-500/5" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            ข่าวสารและหมวดหมู่ (Post & Category)
          </button>
          <button
            onClick={() => setActiveTab("pages")}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "pages" 
                ? "border-sky-500 text-sky-400 bg-sky-500/5" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            หน้าเพจคงที่ (Page)
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
              activeTab === "users" 
                ? "border-sky-500 text-sky-400 bg-sky-500/5" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            ผู้ใช้งานและบทบาท (User & Role)
          </button>
        </section>

        {/* Tab Contents */}
        <div className="min-h-[400px]">
          
          {/* Tab 1: News Posts & Categories */}
          {activeTab === "news" && (
            <div className="grid gap-8 lg:grid-cols-4">
              {/* Left Column: Categories List */}
              <div className="lg:col-span-1 space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">หมวดหมู่ทั้งหมด</h3>
                  {categories.length === 0 ? (
                    <p className="text-sm text-slate-500 italic">ไม่มีข้อมูลหมวดหมู่</p>
                  ) : (
                    <ul className="space-y-2">
                      {categories.map(cat => (
                        <li key={cat.id} className="flex items-center justify-between rounded-xl bg-slate-900/60 border border-slate-800 px-3 py-2 text-sm">
                          <span className="font-semibold text-slate-200">{cat.name}</span>
                          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400 font-bold">
                            {cat._count?.posts || 0} ข่าว
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Right Column: Posts Grid */}
              <div className="lg:col-span-3">
                <h3 className="text-lg font-bold text-slate-200 mb-4">รายการข่าวสารข่าวสารล่าสุด</h3>
                {posts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-800 p-12 text-center text-slate-500">
                    <p>ยังไม่มีข่าวสารในระบบ</p>
                    <p className="text-xs text-slate-600 mt-1">คลิกปุ่ม "โหลดข้อมูลตัวอย่าง" เพื่อแสดงข่าวจำลอง</p>
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2">
                    {posts.map(post => (
                      <article key={post.id} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between shadow-sm hover:border-slate-700 transition-colors">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="rounded-lg bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 text-xs font-semibold text-sky-400">
                              {post.category.name}
                            </span>
                            <span className="text-xs text-slate-500">
                              {new Date(post.createdAt).toLocaleDateString("th-TH")}
                            </span>
                          </div>
                          {post.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={post.image}
                              alt={post.title}
                              className="mb-4 rounded-xl h-40 w-full object-cover opacity-90"
                            />
                          )}
                          <h4 className="text-lg font-bold text-white leading-snug">{post.title}</h4>
                          <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">{post.content}</p>
                        </div>
                        <div className="mt-6 border-t border-slate-800 pt-4 flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center font-bold text-xs text-indigo-400">
                            {post.author.name?.charAt(0) || "U"}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-300">{post.author.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium">
                              บทบาท: <span className="text-indigo-400 font-bold">{post.author.role.name}</span>
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Pages (Static Pages) */}
          {activeTab === "pages" && (
            <div className="grid gap-8 md:grid-cols-3">
              {/* Left Column: Pages List */}
              <div className="md:col-span-1 space-y-3">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">หน้าเพจทั้งหมด</h3>
                {pages.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">ไม่มีข้อมูลหน้าเพจ</p>
                ) : (
                  <div className="space-y-2">
                    {pages.map(page => (
                      <button
                        key={page.id}
                        onClick={() => setSelectedPage(page)}
                        className={`w-full text-left rounded-xl border px-4 py-3 flex items-center justify-between transition-all ${
                          selectedPage?.id === page.id
                            ? "bg-sky-500/10 border-sky-500 text-sky-400"
                            : "bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <div>
                          <p className="font-semibold text-sm">{page.title}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">slug: /{page.slug}</p>
                        </div>
                        <span className={`h-2.5 w-2.5 rounded-full ${page.published ? "bg-emerald-500" : "bg-amber-500"}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Page Viewer */}
              <div className="md:col-span-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 min-h-[300px] flex flex-col justify-between">
                  {selectedPage ? (
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white">{selectedPage.title}</h3>
                          <p className="text-xs text-slate-500 mt-1">
                            ลิงก์หน้าเพจ: <span className="font-mono bg-slate-950 px-1.5 py-0.5 rounded text-amber-500">/{selectedPage.slug}</span>
                          </p>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          selectedPage.published 
                            ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                            : "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                        }`}>
                          {selectedPage.published ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                        {selectedPage.content}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center flex-1 text-slate-500">
                      <svg className="h-10 w-10 text-slate-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <p className="text-sm">กรุณาเลือกหน้าเพจเพื่อดูเนื้อหา</p>
                    </div>
                  )}
                  {selectedPage && (
                    <div className="mt-6 border-t border-slate-800 pt-4 text-right text-[10px] text-slate-500">
                      สร้างเมื่อ: {new Date(selectedPage.createdAt).toLocaleString("th-TH")}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Users & Roles */}
          {activeTab === "users" && (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Left Column: Roles list */}
              <div className="lg:col-span-1 space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">บทบาททั้งหมด (Role)</h3>
                  {roles.length === 0 ? (
                    <p className="text-sm text-slate-500 italic">ไม่มีข้อมูลบทบาท</p>
                  ) : (
                    <ul className="space-y-2">
                      {roles.map(r => (
                        <li key={r.id} className="flex items-center justify-between rounded-xl bg-slate-900/60 border border-slate-800 px-3.5 py-2 text-sm">
                          <span className="font-bold text-indigo-400">{r.name}</span>
                          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400 font-semibold">
                            {r._count?.users || 0} ผู้ใช้
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Right Column: Users List */}
              <div className="lg:col-span-2">
                <h3 className="text-lg font-bold text-slate-200 mb-4">รายชื่อผู้ใช้งานทั้งหมด (User)</h3>
                {users.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">ไม่มีข้อมูลผู้ใช้งาน</p>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/20">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-900/60 text-xs font-bold uppercase tracking-wider text-slate-400">
                          <th className="px-6 py-3.5">ชื่อผู้ใช้</th>
                          <th className="px-6 py-3.5">อีเมล</th>
                          <th className="px-6 py-3.5">บทบาท</th>
                          <th className="px-6 py-3.5">วันที่สมัคร</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm text-slate-300">
                        {users.map(user => (
                          <tr key={user.id} className="hover:bg-slate-900/30">
                            <td className="px-6 py-4 font-semibold text-white">{user.name || "-"}</td>
                            <td className="px-6 py-4 font-mono text-slate-400">{user.email}</td>
                            <td className="px-6 py-4">
                              <span className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-xs font-bold text-indigo-400">
                                {user.role.name}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-500">
                              {new Date(user.createdAt).toLocaleDateString("th-TH")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
