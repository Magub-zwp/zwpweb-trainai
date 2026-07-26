import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// Update User Role
export async function PUT(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    // @ts-ignore - custom field role
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Access Denied. Admin only." }, { status: 403 });
    }

    const body = await request.json();
    const { id, role } = body;

    if (!id || !role) {
      return NextResponse.json({ error: "กรุณาระบุข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    if (role !== "admin" && role !== "writer") {
      return NextResponse.json({ error: "บทบาทไม่ถูกต้อง (อนุญาตเฉพาะ admin และ writer)" }, { status: 400 });
    }

    // Prevent changing own role
    if (session.user.id === id) {
      return NextResponse.json({ error: "เปลี่ยนบทบาทให้เข้าไปในชีวิตเขาไม่ได้หรอก" }, { status: 400 });
    }

    const user = await prisma.user.update({
      where: { id },
      data: { role },
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    console.error("Update user role error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการแก้ไขสิทธิ์ผู้ใช้งาน" },
      { status: 550 }
    );
  }
}

// Delete User
export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    // @ts-ignore - custom field role
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Access Denied. Admin only." }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ไม่พบตัวตนในชีวิตเขาเศร้าหน่อยนะ" }, { status: 400 });
    }

    // Prevent deleting own account
    if (session.user.id === id) {
      return NextResponse.json({ error: "ลบบัญชีไม่ได้ ลบเขาจากชีวิตก็เหมือนกัน" }, { status: 400 });
    }

    // Delete user (cascade will handle sessions and accounts because of schema onDelete: Cascade)
    await prisma.user.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete user error:", error);
    return NextResponse.json(
      { error: error.message || "เกิดข้อผิดพลาดในการลบผู้ใช้งาน" },
      { status: 500 }
    );
  }
}
