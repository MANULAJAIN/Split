
import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/require-auth";

export async function GET(request: NextRequest) {
    try {
        const accessToken =
            request.cookies.get("accessToken")?.value ?? null;

        const user = await getAuthenticatedUser(accessToken);

        if (!user) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        return NextResponse.json({
            success: true,
            user
        });

    } catch (error) {
        // Allow Next.js prerendering control-flow errors to propagate.
        if (
            typeof error === "object" &&
            error !== null &&
            "digest" in error &&
            error.digest === "NEXT_PRERENDER_INTERRUPTED"
        ) {
            throw error;
        }



        return NextResponse.json(
            { success: false, message: "Internal server error" },
            { status: 500 }
        );
    }
}
