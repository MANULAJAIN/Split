import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
    await prisma.$connect();

    const users = await prisma.user.findMany();

    return NextResponse.json({
        success: true,
        message: "MongoDB connected successfully!",
        totalUsers: users.length,
    });
}