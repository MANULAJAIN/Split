
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getuserFromAccessToken } from "@/lib/auth";

export async function GET() {
    try {
        // Get logged-in user from access token
        const decoded = await getuserFromAccessToken();

        if (!decoded) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized. Please login."
                },
                { status: 401 }
            );
        }

        // Fetch user details from database
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.userId
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        });

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User not found"
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            user
        });

    } catch (error) {
        console.error("Get user error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal server error"
            },
            { status: 500 }
        );
    }
}
