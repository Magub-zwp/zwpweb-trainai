import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// Create Post
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, image, categoryId, isPublished } = body;

    if (!title || !content || !categoryId) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        image: image || null,
        isPublished: !!isPublished,
        categoryId,
        authorId: session.user.id,
      },
    });

    return NextResponse.json({ success: true, post });
  } catch (error: any) {
    console.error("Create post error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการบันทึกข่าว" },
      { status: 500 }
    );
  }
}

// Update Post
export async function PUT(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, title, content, image, categoryId, isPublished } = body;

    if (!id || !title || !content || !categoryId) {
      return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        image: image || null,
        isPublished: !!isPublished,
        categoryId,
      },
    });

    return NextResponse.json({ success: true, post });
  } catch (error: any) {
    console.error("Update post error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการแก้ไขข่าว" },
      { status: 500 }
    );
  }
}

// Delete Post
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
      return NextResponse.json({ error: "ไม่พบไอดีข่าวสารที่ต้องการลบ" }, { status: 400 });
    }

    await prisma.post.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete post error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการลบข่าวสาร" },
      { status: 500 }
    );
  }
}
