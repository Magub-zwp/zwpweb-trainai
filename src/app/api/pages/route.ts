import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// Create Page
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, slug, content, published } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    const page = await prisma.page.create({
      data: {
        title,
        slug: slug.toLowerCase().replace(/\s+/g, "-"),
        content,
        published: !!published,
      },
    });

    return NextResponse.json({ success: true, page });
  } catch (error: any) {
    console.error("Create page error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการบันทึกหน้าเพจ" },
      { status: 500 }
    );
  }
}

// Update Page
export async function PUT(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, title, slug, content, published } = body;

    if (!id || !title || !slug || !content) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    const page = await prisma.page.update({
      where: { id },
      data: {
        title,
        slug: slug.toLowerCase().replace(/\s+/g, "-"),
        content,
        published: !!published,
      },
    });

    return NextResponse.json({ success: true, page });
  } catch (error: any) {
    console.error("Update page error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการแก้ไขหน้าเพจ" },
      { status: 500 }
    );
  }
}

// Delete Page
export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ไม่พบไอดีหน้าเพจที่ต้องการลบ" }, { status: 400 });
    }

    await prisma.page.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete page error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการลบหน้าเพจ" },
      { status: 500 }
    );
  }
}
