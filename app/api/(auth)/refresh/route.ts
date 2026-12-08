
import { NextResponse } from "next/server";
import { refreshAccessToken } from "@/lib/auth";

export async function POST() {
    try {
        const user = await refreshAccessToken();

        if (!user) {
            return NextResponse.json(
                { success: false, message: "Invalid or expired refresh token" },
                { status: 401 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Access token refreshed successfully",
            user: {
                userId: user.userId,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Refresh error:", error);

        return NextResponse.json(
            { success: false, message: "Internal server error" },
            { status: 500 }
        );
    }
}
