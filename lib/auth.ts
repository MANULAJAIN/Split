
import { cookies } from "next/headers";
import * as jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "@/lib/prisma"

const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

if (!JWT_REFRESH_SECRET || !JWT_ACCESS_SECRET) {
    throw new Error("JWT secrets are not defined");
}

// Generate access token
export function generateAccessToken(userId: string, role: string) {
    return jwt.sign(
        { userId, role },
        JWT_ACCESS_SECRET!,
        { expiresIn: "15m" }
    );
}

// Generate refresh token
export function generateRefreshToken(userId: string, role: string) {
    return jwt.sign(
        { userId, role },
        JWT_REFRESH_SECRET!,
        { expiresIn: "7d" }
    );
}

// Hash refresh token
function hashToken(token: string) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

// Login user
export async function loginUser(userId: string, role = "USER") {

    const accessToken = generateAccessToken(userId, role);
    const refreshToken = generateRefreshToken(userId, role);

    const refreshTokenHash = hashToken(refreshToken);

    // Create session in database
    await prisma.session.create({
        data: {
            userId,
            refreshTokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
    });

    const cookieStore = await cookies();

    cookieStore.set("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 15
    });

    cookieStore.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7
    });
}

// Get user from access token

export async function getuserFromAccessToken(accessToken?: string | null) {

    let token = accessToken;

    // If no token argument was provided, read from Next.js cookies
    if (token === undefined) {
        const cookieStore = await cookies();
        token = cookieStore.get("accessToken")?.value;
    }

    if (!token) return null;

    try {
        const decoded = jwt.verify(token, JWT_ACCESS_SECRET!);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string" ||
            typeof decoded.role !== "string"
        ) {
            return null;
        }

        return decoded as JwtPayload & {
            userId: string;
            role: string;
        };

    } catch {
        return null;
    }
}


// Refresh access token
export async function refreshAccessToken() {

    const cookieStore = await cookies();
    const refreshtoken = cookieStore.get("refreshToken")?.value;

    if (!refreshtoken) return null;

    try {
        const decoded = jwt.verify(refreshtoken, JWT_REFRESH_SECRET!);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string" ||
            typeof decoded.role !== "string"
        ) {
            return null;
        }

        // Find existing session
        const oldHash = hashToken(refreshtoken);

        const session = await prisma.session.findUnique({
            where: {
                refreshTokenHash: oldHash
            }
        });

        console.log("Session found:", !!session);
        console.log("Session revoked:", session?.revokedAt);
        console.log("Session expired:", session ? session.expiresAt <= new Date() : null);
        console.log("User ID matches:", session?.userId === decoded.userId);

        if (
            !session ||
            session.revokedAt ||
            session.expiresAt <= new Date() ||
            session.userId !== decoded.userId
        ) {
            return null;
        }

        // Generate new tokens
        const newAccessToken = generateAccessToken(
            decoded.userId,
            decoded.role
        );

        const newRefreshToken = generateRefreshToken(
            decoded.userId,
            decoded.role
        );

        const newHash = hashToken(newRefreshToken);

        // Update existing session
        const updated = await prisma.session.updateMany({
            where: {
                id: session.id,
                refreshTokenHash: oldHash
            },
            data: {
                refreshTokenHash: newHash,
                expiresAt: new Date(
                    Date.now() + 7 * 24 * 60 * 60 * 1000
                )
            }
        });

        console.log("Updated session count:", updated.count);

        if (updated.count !== 1) return null;

        // Set new cookies
        cookieStore.set("accessToken", newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 15
        });

        cookieStore.set("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7
        });

        return decoded as JwtPayload & {
            userId: string;
            role: string;
        };

    } catch {
        return null;
    }
}
// Logout user
export async function logoutUser() {

    const cookieStore = await cookies();
    const refreshtoken = cookieStore.get("refreshToken")?.value;

    // Revoke session in database
    if (refreshtoken) {
        const refreshTokenHash = hashToken(refreshtoken);

        await prisma.session.updateMany({
            where: {
                refreshTokenHash,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        });
    }

    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
}
