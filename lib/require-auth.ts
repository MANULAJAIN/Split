
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getuserFromAccessToken } from "@/lib/auth";

// For API routes
export async function getAuthenticatedUser(accessToken?: string | null) {
    const decoded = await getuserFromAccessToken(accessToken);

    if (!decoded) {
        return null;
    }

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

    return user;
}

// For protected pages
export async function requireAuth() {
    const user = await getAuthenticatedUser();

    if (!user) {
        redirect("/login");
    }

    return user;
}
