
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    req: NextRequest,
    context: { params: Promise<{ inviteCode: string }> }
) {
    try {
        const { inviteCode } = await context.params;

        if (!inviteCode || !inviteCode.trim()) {
            return NextResponse.json(
                { message: "Invitation code is required." },
                { status: 400 }
            );
        }

        const group = await prisma.group.findUnique({
            where: {
                inviteCode: inviteCode.trim(),
            },
            select: {
                id: true,
                name: true,
                description: true,
                initialContribution: true,
                createdAt: true,
                _count: {
                    select: {
                        members: true,
                    },
                },
            },
        });

        if (!group) {
            return NextResponse.json(
                { message: "Invalid invitation link. Group not found." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Group details fetched successfully.",
                group,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Fetch group error:", error);

        return NextResponse.json(
            { message: "Internal server error." },
            { status: 500 }
        );
    }
}
