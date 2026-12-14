
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";


export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const { name, email, password } = body;

        // 1. Validate required fields
        if (!name || !email || !password) {
            return NextResponse.json(
                { message: "All fields are required" },
                { status: 400 }
            );
        }

        // 2. Normalize input
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedName = name.trim();

        // 3. Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return NextResponse.json(
                { message: "Invalid email address" },
                { status: 400 }
            );
        }

        // 4. Validate password
        if (typeof password !== "string" || password.length < 8) {
            return NextResponse.json(
                { message: "Password must contain at least 8 characters" },
                { status: 400 }
            );
        }

        if (typeof name !== "string" || !normalizedName) {
            return NextResponse.json(
                { message: "Valid name is required" },
                { status: 400 }
            );
        }

        // 5. Check existing user
        const existingUser = await prisma.user.findUnique({
            where: {
                email: normalizedEmail,
            },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "Email already registered" },
                { status: 409 }
            );
        }

        // 6. Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 7. Create user
        const user = await prisma.user.create({
            data: {
                name: normalizedName,
                email: normalizedEmail,
                password: hashedPassword,
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
            },
        });

        // 8. Send response
        return NextResponse.json(
            {
                success: true,
                message: "Registration successful",
                user:user,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Registration error:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
