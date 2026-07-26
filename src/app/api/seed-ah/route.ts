import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    // 1. Ensure admin user exists as the author for seed posts
    let author = await prisma.user.findUnique({
      where: { email: "zwp@admin.com" },
    });

    if (!author) {
      const ctx = await auth.$context;
      const hashedPassword = await ctx.password.hash("admin123");

      author = await prisma.user.create({
        data: {
          email: "zwp@admin.com",
          name: "Admin User",
          role: "admin",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-admin-zwp-seed",
          userId: author.id,
          accountId: "zwp@admin.com",
          providerId: "credential",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
    }

    // Ensure writer user exists
    let writerUser = await prisma.user.findUnique({
      where: { email: "writer@example.com" },
    });

    if (!writerUser) {
      const ctx = await auth.$context;
      const hashedPassword = await ctx.password.hash("writer123");

      writerUser = await prisma.user.create({
        data: {
          email: "writer@example.com",
          name: "Writer User",
          role: "writer",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-writer-zwp-seed",
          userId: writerUser.id,
          accountId: "writer@example.com",
          providerId: "credential",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
    }

    // Ensure guest user exists
    let guestUser = await prisma.user.findUnique({
      where: { email: "guest@test.com" },
    });

    if (!guestUser) {
      const ctx = await auth.$context;
      const hashedPassword = await ctx.password.hash("test1234");

      guestUser = await prisma.user.create({
        data: {
          email: "guest@test.com",
          name: "Guest User",
          role: "writer",
          emailVerified: true,
        },
      });

      await prisma.account.create({
        data: {
          id: "acc-guest-zwp-seed",
          userId: guestUser.id,
          accountId: "guest@test.com",
          providerId: "credential",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });
    }

    // Clear old data to start fresh
    await prisma.post.deleteMany({});
    await prisma.category.deleteMany({});
    await prisma.banner.deleteMany({});
    await prisma.page.deleteMany({});

    // 2. Seed 5 Categories
    const categoriesData = [
      { name: "Technology", slug: "tech" },
      { name: "Business", slug: "business" },
      { name: "Travel", slug: "travel" },
      { name: "Health", slug: "health" },
      { name: "Lifestyle", slug: "lifestyle" },
    ];

    const seededCategories: any[] = [];
    for (const cat of categoriesData) {
      const c = await prisma.category.create({ data: cat });
      seededCategories.push(c);
    }

    // Helper map of slug to ID
    const getCatId = (slug: string) => {
      const found = seededCategories.find((c) => c.slug === slug);
      return found ? found.id : seededCategories[0].id;
    };

    // 3. Seed 10 News Articles with high-quality Unsplash images
    const postsData = [
      {
        title: "The Rise of Quantum Computing in 2026",
        content: "<p>Quantum computing is no longer a theoretical science. In 2026, tech giants have deployed active quantum processors solving complex optimizations in seconds. Industries like logistics, medicine discovery, and global financial modeling are transforming overnight.</p>",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("tech"),
        authorId: author.id,
      },
      {
        title: "Artificial Intelligence: The Shift to Agents",
        content: "<p>Large language models have evolved. Today, autonomous AI agents operate businesses, write complex codebases, and manage continuous deployment pipelines. This shift from chat-based assistants to agentic workflows is reshaping human labor.</p>",
        image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("tech"),
        authorId: author.id,
      },
      {
        title: "How to Build a Multi-National Remote Culture",
        content: "<p>Operating a team across five continents requires more than Slack. Success lies in asynchronous communication protocols, document-first knowledge sharing, and structured periodic sync-ups that prioritize trust over micro-monitoring.</p>",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("business"),
        authorId: author.id,
      },
      {
        title: "Sustainable Travel: Eco-Friendly Destinations",
        content: "<p>Tourism is returning to its roots. Destinations in Scandinavia and New Zealand are pioneering regenerative travel systems, ensuring visitor funds directly restore local flora and fauna habitats while keeping carbon footprints zero.</p>",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("travel"),
        authorId: author.id,
      },
      {
        title: "The Silent Rise of Decentralized Finance Solutions",
        content: "<p>Despite market volatility, decentralized finance continues its integration with retail banking. Micro-lending platforms in emerging markets are providing critical financial access without reliance on legacy banks.</p>",
        image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("business"),
        authorId: author.id,
      },
      {
        title: "Intermittent Fasting: Science vs. Fads",
        content: "<p>Recent cellular biology research confirms the longevity benefits of autophagic pathways triggered by structured fasting periods. However, experts warn that personalization is crucial to prevent endocrine imbalance.</p>",
        image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("health"),
        authorId: author.id,
      },
      {
        title: "Exploring the Ancient Ruins of Petra",
        content: "<p>A deep dive journey into the heart of Jordan's desert canyon. Discover the architectural genius of the Nabataeans, who carved monuments directly into red sandstone cliffs over two millennia ago.</p>",
        image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("travel"),
        authorId: author.id,
      },
      {
        title: "Mental Fitness: Daily Practices for Focus",
        content: "<p>In an age of hyper-notifications, cognitive control is the ultimate competitive advantage. Simple micro-meditation, dopamine detox periods, and deep work blocks can multiply focus by threefold.</p>",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("health"),
        authorId: author.id,
      },
      {
        title: "Minimalism in Modern Urban Architecture",
        content: "<p>Urban apartments are scaling down. Architects are using modular moving walls, hidden storage nodes, and smart spatial planning to turn tiny spaces into hyper-functional premium living units.</p>",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("lifestyle"),
        authorId: author.id,
      },
      {
        title: "The Shift Towards Plant-Based Lifestyles",
        content: "<p>Environmental awareness is driving culinary trends. Top Michelin restaurants are swapping traditional animal proteins for fermented, nutrient-dense fungi alternatives that match complex flavor profiles.</p>",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=60",
        isPublished: true,
        categoryId: getCatId("lifestyle"),
        authorId: author.id,
      },
    ];

    for (const post of postsData) {
      await prisma.post.create({ data: post });
    }

    // 4. Seed 10 Static Pages
    const pagesData = [
      { title: "About Us", slug: "about", content: "Welcome to Crowz News Portal. We provide state-of-the-art independent journalism covering technology, global economics, and healthy living.", published: true },
      { title: "Contact Us", slug: "contact", content: "Get in touch with our editorial desk at contact@crowznews.com or visit our main office in Bangkok.", published: true },
      { title: "Privacy Policy", slug: "privacy", content: "Your privacy is paramount. We do not sell user profiling data or cookies to third-party ad networks.", published: true },
      { title: "Terms of Service", slug: "terms", content: "By accessing Crowz News, you agree to comply with international content syndication policies.", published: true },
      { title: "Careers", slug: "careers", content: "We are always looking for creative writers, investigative journalists, and software engineers to join us.", published: true },
      { title: "FAQ", slug: "faq", content: "Find quick answers regarding our subscription tiers, newsletter intervals, and community guidelines.", published: true },
      { title: "Advertising Guidelines", slug: "advertise", content: "Explore sponsored banner slots and custom editorial campaigns designed for modern tech brands.", published: true },
      { title: "Support Helpdesk", slug: "support", content: "Need help? File a ticket with our customer success team or browse our database guidelines.", published: true },
      { title: "Content Archive", slug: "archive", content: "Browse our legacy posts and newsletters dating back to the launch of our digital news platform.", published: true },
      { title: "Editorial Team", slug: "editorial", content: "Meet the team of journalists, content managers, and web publishers who curate stories daily.", published: true },
    ];

    for (const p of pagesData) {
      await prisma.page.create({ data: p });
    }

    // 5. Seed 5 Banners
    const bannersData = [
      { title: "Leading Global News Network", image: "https://images.unsplash.com/photo-1495020689067-958852a6565d?w=1200&auto=format&fit=crop&q=80", link: "/about", active: true, sortOrder: 1 },
      { title: "Deep Dive: Tech Innovations", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80", link: "/admin/post", active: true, sortOrder: 2 },
      { title: "Healthy Mind, Healthy Body", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&auto=format&fit=crop&q=80", link: "/admin/post", active: true, sortOrder: 3 },
      { title: "Regenerative Eco-Tourism", image: "https://images.unsplash.com/photo-1472214222555-d404758b1c42?w=1200&auto=format&fit=crop&q=80", link: "/admin/post", active: true, sortOrder: 4 },
      { title: "Future of Global Finance", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&auto=format&fit=crop&q=80", link: "/admin/post", active: true, sortOrder: 5 },
    ];

    for (const b of bannersData) {
      await prisma.banner.create({ data: b });
    }

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully! Created: 5 categories, 10 articles, 10 pages, 5 banners.",
    });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: error.message || "Failed to seed data." }, { status: 500 });
  }
}
