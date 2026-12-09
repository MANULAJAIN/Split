
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/require-auth";
import crypto from "crypto";

export async function POST(req: NextRequest) {
    try {
        // Check logged-in user
        const user = await getAuthenticatedUser();

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized. Please login." },
                { status: 401 }
            );
        }

        // Get group details
        const body = await req.json();
        const { name, description } = body;

        if (
            typeof name !== "string" ||
            !name.trim()
        ) {
            return NextResponse.json(
                { message: "Group name is required" },
                { status: 400 }
            );
        }

        // Generate unique invitation code
        const inviteCode = crypto.randomBytes(6).toString("hex");

        // Create group and add creator as admin
        const group = await prisma.group.create({
            data: {
                name: name.trim(),
                description: typeof description === "string"
                    ? description.trim()
                    : null,
                inviteCode,
                createdBy: user.id,

                members: {
                    create: {
                        userId: user.id,
                        role: "ADMIN"
                    }
                }
            },
            include: {
                members: true
            }
        });

        return NextResponse.json(
            {
                success: true,
                message: "Group created successfully",
                group
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Create group error:", error);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
