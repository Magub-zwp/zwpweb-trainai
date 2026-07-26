import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Seed endpoint disabled. Please register a new account at /auth/register.",
  });
}
