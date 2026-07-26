import React from "react";
import prisma from "@/lib/db";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { FileText, Compass, HelpCircle, User, ArrowRight, ShieldAlert, Award, PlayCircle } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export const revalidate = 0; // Fresh database fetch

async function ensureDefaultUsers() {
  try {
    const ctx = await auth.$context;
    
    // 1. Seed Admin
    const adminEmail = "zwp@admin.com";
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (!existingAdmin) {
      const hashedAdminPassword = await ctx.password.hash("admin123");
      const adminUser = await prisma.user.create({
        data: {
          email: adminEmail,
          name: "Admin User",
          role: "admin",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-admin-zwp",
          userId: adminUser.id,
          accountId: adminEmail,
          providerId: "credential",
          password: hashedAdminPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
      console.log("Seeded default admin user: zwp@admin.com / admin123");
    }

    // 2. Seed Writer
    const writerEmail = "writer@example.com";
    const existingWriter = await prisma.user.findUnique({
      where: { email: writerEmail },
    });

    if (!existingWriter) {
      const hashedWriterPassword = await ctx.password.hash("writer123");
      const writerUser = await prisma.user.create({
        data: {
          email: writerEmail,
          name: "Writer User",
          role: "writer",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-writer-zwp",
          userId: writerUser.id,
          accountId: writerEmail,
          providerId: "credential",
          password: hashedWriterPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
      console.log("Seeded default writer user: writer@example.com / writer123");
    }

    // 3. Seed Guest
    const guestEmail = "guest@test.com";
    const existingGuest = await prisma.user.findUnique({
      where: { email: guestEmail },
    });

    if (!existingGuest) {
      const hashedGuestPassword = await ctx.password.hash("test1234");
      const guestUser = await prisma.user.create({
        data: {
          email: guestEmail,
          name: "Guest User",
          role: "writer",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-guest-zwp",
          userId: guestUser.id,
          accountId: guestEmail,
          providerId: "credential",
          password: hashedGuestPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
      console.log("Seeded default guest user: guest@test.com / test1234");
    }
  } catch (err) {
    console.error("Failed to seed default users:", err);
  }
}

interface HomePageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const activeCategory = params.category;

  let posts: any[] = [];
  let categories: any[] = [];
  let banners: any[] = [];
  let pages: any[] = [];
  let dbError: string | null = null;
  let session = null;

  try {
    await ensureDefaultUsers();

    session = await auth.api.getSession({
      headers: await headers(),
    });

    const whereClause: any = { isPublished: true };
    if (activeCategory) {
      whereClause.category = { slug: activeCategory };
    }

    [posts, categories, banners, pages] = await Promise.all([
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
      prisma.banner.findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.page.findMany({
        where: { published: true },
        orderBy: { title: "asc" },
      }),
    ]);
  } catch (err: any) {
    console.error("Database connection failed:", err);
    dbError = err.message || "Unknown database error";
  }

  // Database Connection Error View
  if (dbError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5EFE6] p-6 text-slate-800 font-thai">
        <div className="w-full max-w-2xl rounded-[40px] border border-[#EAE1D4] bg-white p-8 shadow-xl">
          <div className="flex items-center gap-3 text-rose-500">
            <ShieldAlert className="h-8 w-8" />
            <h2 className="text-2xl font-bold font-bubbly uppercase">Cannot Connect to Database</h2>
          </div>
          <p className="mt-4 text-slate-600 text-sm">
            An error occurred while connecting to the MySQL Database (Port `3306`):
          </p>
          <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs text-rose-300">
            {dbError}
          </pre>
          <div className="mt-6 border-t border-slate-100 pt-6">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">How to Configure Password & Run:</h3>
            <ol className="mt-2.5 list-decimal pl-5 space-y-2.5 text-xs text-slate-500 font-medium">
              <li>
                Open the root project configuration file <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-indigo-600">.env</code>
              </li>
              <li>
                Set your correct MySQL password in place of <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-indigo-600">YOUR_PASSWORD</code>:
                <code className="block mt-1.5 rounded-xl bg-slate-900 px-3 py-2 font-mono text-[10px] text-amber-300">
                  DATABASE_URL="mysql://root:YOUR_REAL_PASSWORD@127.0.0.1:3306/zwpweb_db"
                </code>
              </li>
              <li>
                Run the command to synchronize tables:
                <code className="block mt-1.5 rounded-xl bg-slate-900 px-3 py-2 font-mono text-[10px] text-amber-300">
                  npx prisma db push
                </code>
              </li>
              <li>
                Refresh this page.
              </li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 font-thai pb-20 overflow-x-hidden">
      {/* Top Banner & Hero Section mapped to Dribbble Children's Sports App Theme */}
      <div className="bg-gradient-to-b from-[#458CFA] to-[#2B60D8] text-white rounded-b-[60px] relative overflow-hidden shadow-2xl shadow-blue-500/10 border-b border-[#2049C5] pb-24">
        {/* Floating White Chalk-like Chalk-drawn SVGs in background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
          {/* Soccer ball outline top left */}
          <svg className="absolute top-16 left-12 w-24 h-24 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M2 12h20M12 12l7 7M12 12L5 5M12 12l7-7M12 12L5 19" />
          </svg>

          {/* Shuttlecock outline middle */}
          <svg className="absolute top-36 left-[40%] w-20 h-20 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M12 2L8 10h8zM8 10l-4 12h16l-4-12" />
            <circle cx="12" cy="22" r="2" />
          </svg>

          {/* Basketball outline top right */}
          <svg className="absolute top-20 right-24 w-28 h-28 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M6.2 6.2c3.2 3.2 3.2 8.4 0 11.6M17.8 6.2c-3.2 3.2-3.2 8.4 0 11.6" />
          </svg>
        </div>

        {/* Top Header Navbar */}
        <header className="mx-auto max-w-7xl px-6 py-6 sm:px-8 flex items-center justify-between relative z-10 select-none">
          <Link href="/" className="flex items-center gap-3">
            {/* Logo in Dribbble Bubbly Pill form */}
            <div className="rounded-2xl bg-[#FFDA79] text-[#2B60D8] px-4 py-2 font-bubbly font-black text-lg shadow-md shadow-amber-300/10 hover:scale-[1.03] transition-all">
              minisport
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-white/90">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/articles" className="hover:text-white transition-colors">Articles</Link>
          </nav>

          <div className="flex items-center gap-4">
            {session ? (
              <Link
                href="/admin/dashboard"
                className="rounded-full bg-[#FF5B22] px-6 py-3 text-xs font-black uppercase text-white shadow-lg shadow-orange-500/25 hover:bg-[#e04a15] hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="rounded-full border border-white/20 bg-white/10 hover:bg-white/25 px-5 py-3 text-xs font-bold text-white transition-all"
                >
                  Log In
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-full bg-[#FF5B22] px-6 py-3 text-xs font-black uppercase text-white shadow-lg shadow-orange-500/25 hover:bg-[#e04a15] hover:scale-[1.03] active:scale-[0.98] transition-all"
                >
                  Book Now
                </Link>
              </div>
            )}
          </div>
        </header>

        {/* Hero Banner Area */}
        <main className="mx-auto max-w-7xl px-6 sm:px-8 mt-12 sm:mt-16 grid gap-12 md:grid-cols-2 items-center relative z-10">
          {/* Left Text Column */}
          <div className="space-y-6 text-left">
            <h1 className="font-bubbly font-black uppercase text-white tracking-wide text-5xl sm:text-7xl leading-[0.95] drop-shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
              Public<br />Classes
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-md font-medium leading-relaxed">
              Develop skills, build confidence, and make friends in our open group sessions. Browse news articles, announcements, and events in one unified CMS.
            </p>
            <div className="pt-2">
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-3 rounded-full bg-[#FF5B22] px-8 py-4 text-sm font-black uppercase tracking-wider text-white shadow-xl shadow-orange-500/30 hover:bg-[#e04a15] hover:translate-y-[-2px] hover:shadow-orange-500/40 active:translate-y-[0px] transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4.5 w-4.5 stroke-[2.5]" />
              </Link>
            </div>
          </div>

          {/* Right Graphical Column (cutout kid and 3D clouds) */}
          <div className="relative flex justify-center items-center">
            {/* Cutout Frame Circle */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-tr from-sky-400 to-indigo-500">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&auto=format&fit=crop"
                alt="Happy child playing sports"
                className="w-full h-full object-cover scale-[1.08]"
              />
            </div>

            {/* 3D Puff Cloud 1 (Left side of kid) */}
            <div className="absolute left-[-20px] top-[40%] bg-white/95 backdrop-blur rounded-[32px] px-5 py-4 shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce [animation-duration:6s] select-none">
              <div className="h-8 w-8 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <Award className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight text-left">
                <h5 className="text-xs font-black text-slate-800 uppercase tracking-wide">Confidence</h5>
                <span className="text-[9px] text-slate-400 font-bold">100% Guaranteed</span>
              </div>
            </div>

            {/* 3D Puff Cloud 2 (Right side of kid) */}
            <div className="absolute right-[-10px] top-[20%] bg-white/95 backdrop-blur rounded-[32px] px-5 py-4 shadow-xl border border-slate-100 flex items-center gap-2.5 animate-bounce [animation-duration:8s] select-none">
              <div className="h-8 w-8 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <PlayCircle className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight text-left">
                <h5 className="text-xs font-black text-slate-800 uppercase tracking-wide">Active play</h5>
                <span className="text-[9px] text-slate-400 font-bold">5+ Sports Options</span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Main Sections Wrapper */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 mt-16 space-y-20">
        
        {/* Banner Slide section */}
        {banners.length > 0 && (
          <section className="space-y-6">
            <h3 className="font-bubbly font-black uppercase text-[#2B60D8] text-xl tracking-wide">Featured News</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="group rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-100 mb-4 bg-slate-50">
                    <SafeImage
                      src={banner.image}
                      alt={banner.title || "Banner"}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h4 className="font-bubbly font-black uppercase text-sm text-slate-800 leading-tight">
                      {banner.title || "Announcements"}
                    </h4>
                  </div>
                  {banner.link && (
                    <Link
                      href={banner.link}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FF5B22] group-hover:translate-x-1 transition-transform"
                    >
                      Read Story →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Content Split: Categories and Latest Articles */}
        <div className="grid gap-8 lg:grid-cols-4 items-start">
          
          {/* Left Column: Categories and Pages */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bubbly font-black uppercase text-[#2B60D8] text-sm tracking-wide mb-3">Categories</h3>
              {categories.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No categories</p>
              ) : (
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/"
                      scroll={false}
                      className={`flex justify-between items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        !activeCategory
                          ? "bg-[#2B60D8] text-white shadow-sm font-bold animate-pulse"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span>All Categories</span>
                    </Link>
                  </li>
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.slug;
                    return (
                      <li key={cat.id}>
                        <Link
                          href={isActive ? "/" : `/?category=${cat.slug}`}
                          scroll={false}
                          className={`flex justify-between items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                            isActive
                              ? "bg-[#2B60D8] text-white shadow-sm font-bold"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <span>{cat.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Static Pages List */}
            {pages.length > 0 && (
              <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-bubbly font-black uppercase text-[#2B60D8] text-sm tracking-wide mb-3">Quick Info</h3>
                <ul className="space-y-2">
                  {pages.map((p) => (
                    <li key={p.id} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                      <span className="block px-1 text-xs font-black text-slate-800 uppercase tracking-wide">
                        {p.title}
                      </span>
                      <p className="px-1 text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {p.content}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Articles Grid */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="font-bubbly font-black uppercase text-[#2B60D8] text-xl tracking-wide">Latest Articles</h3>
            {posts.length === 0 ? (
              <div className="rounded-[32px] border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
                <FileText className="mx-auto h-12 w-12 text-slate-300 mb-2 stroke-[1.5]" />
                <p className="text-sm font-semibold">No news articles found</p>
                <p className="text-xs text-slate-400 mt-1">Please log in to the admin panel to add stories.</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="group rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      {post.image ? (
                        <Link href={`/articles/${post.id}`} className="block aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-100 mb-4 bg-slate-50">
                          <SafeImage
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </Link>
                      ) : (
                        <Link href={`/articles/${post.id}`} className="block aspect-[16/9] w-full rounded-2xl bg-slate-100 border border-slate-100 mb-4 flex items-center justify-center text-slate-400">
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

                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2.5">
                      <div className="h-7 w-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-xs shrink-0">
                        {post.author.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-700 leading-tight">{post.author.name}</p>
                        <p className="text-[8px] text-slate-400 uppercase font-semibold">{post.author.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
