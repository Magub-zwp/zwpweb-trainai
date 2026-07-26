import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// Create Banner
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, image, link, active, sortOrder } = body;

    if (!image) {
      return NextResponse.json({ error: "กรุณาระบุ URL รูปภาพแบนเนอร์" }, { status: 450 });
    }

    const banner = await prisma.banner.create({
      data: {
        title: title || null,
        image,
        link: link || null,
        active: active !== undefined ? !!active : true,
        sortOrder: sortOrder !== undefined ? parseInt(sortOrder) : 0,
      },
    });

    return NextResponse.json({ success: true, banner });
  } catch (error: any) {
    console.error("Create banner error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการบันทึกแบนเนอร์" },
      { status: 500 }
    );
  }
}

// Update Banner
export async function PUT(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, title, image, link, active, sortOrder } = body;

    if (!id || !image) {
      return NextResponse.json({ error: "ข้อมูลไม่ครบถ้วน" }, { status: 400 });
    }

    const banner = await prisma.banner.update({
      where: { id },
      data: {
        title: title || null,
        image,
        link: link || null,
        active: active !== undefined ? !!active : true,
        sortOrder: sortOrder !== undefined ? parseInt(sortOrder) : 0,
      },
    });

    return NextResponse.json({ success: true, banner });
  } catch (error: any) {
    console.error("Update banner error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการแก้ไขแบนเนอร์" },
      { status: 500 }
    );
  }
}

// Delete Banner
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
      return NextResponse.json({ error: "ไม่พบไอดีแบนเนอร์ที่ต้องการลบ" }, { status: 400 });
    }

    await prisma.banner.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete banner error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการลบแบนเนอร์" },
      { status: 500 }
    );
  }
}
