
import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/require-auth";

export async function POST(req: NextRequest) {
    try {
        const user = await getAuthenticatedUser();

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorised. Please login." },
                { status: 401 }
            );
        }

        const body = await req.json();

        const {
            name,
            description,
            inviteCode,
            initialContribution
        } = body;

        if (typeof name !== "string" || !name.trim()) {
            return NextResponse.json(
                { message: "Group name required." },
                { status: 400 }
            );
        }

        if (typeof inviteCode !== "string" || !inviteCode.trim()) {
            return NextResponse.json(
                { message: "Invite code is required." },
                { status: 400 }
            );
        }

        // Initial contribution is optional
        let contribution: number | null = null;

        if (
            initialContribution !== undefined &&
            initialContribution !== null &&
            initialContribution !== ""
        ) {
            contribution = Number(initialContribution);

            if (!Number.isFinite(contribution) || contribution <= 0) {
                return NextResponse.json(
                    { message: "Enter a valid initial contribution." },
                    { status: 400 }
                );
            }
        }

        const existingGroup = await prisma.group.findUnique({
            where: {
                inviteCode: inviteCode.trim()
            }
        });

        if (existingGroup) {
            return NextResponse.json(
                { message: "Invitation code already exists." },
                { status: 400 }
            );
        }

        const group = await prisma.group.create({
            data: {
                name: name.trim(),
                description,
                inviteCode: inviteCode.trim(),
                initialContribution: contribution,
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
                message: "Group created successfully",
                group
            },
            { status: 201 }
        );

    } catch (error) {
        console.log("Group creation:", error);

        return NextResponse.json(
            { message: "Error creating group." },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const user = await getAuthenticatedUser();

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorised. Please login." },
                { status: 401 }
            );
        }

        const groups = await prisma.group.findMany({
            where: {
                members: {
                    some: {
                        userId: user.id,
                    },
                },
            },
            include: {
                members: {
                    select: {
                        id: true,
                        role: true,
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        members: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(
            {
                message: "Groups fetched successfully",
                groups,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Fetch groups error:", error);

        return NextResponse.json(
            { message: "Unable to fetch groups." },
            { status: 500 }
        );
    }
}
