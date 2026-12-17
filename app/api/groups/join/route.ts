
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/require-auth";

export async function POST(req: NextRequest) {
    try {
        const user = await getAuthenticatedUser();

        if (!user) {
            return NextResponse.json(
                { message: "Please login first." },
                { status: 401 }
            );
        }

        const body = await req.json();
        const { inviteCode, decision } = body;

        if (!inviteCode || !inviteCode.trim()) {
            return NextResponse.json(
                { message: "Invitation code is required." },
                { status: 400 }
            );
        }

        if (!["ACCEPT", "REJECT"].includes(decision)) {
            return NextResponse.json(
                { message: "Invalid invitation decision." },
                { status: 400 }
            );
        }

        const group = await prisma.group.findUnique({
            where: {
                inviteCode: inviteCode.trim(),
            },
            select: {
                id: true,
                createdBy: true,
            },
        });

        if (!group) {
            return NextResponse.json(
                { message: "Group not found." },
                { status: 404 }
            );
        }

        if (group.createdBy === user.id) {
            return NextResponse.json(
                { message: "You are already the group creator." },
                { status: 400 }
            );
        }

        const existingMember = await prisma.groupMember.findFirst({
            where: {
                groupId: group.id,
                userId: user.id,
            },
        });

        if (existingMember) {
            return NextResponse.json(
                { message: "You are already a member of this group." },
                { status: 400 }
            );
        }

        const existingRequest = await prisma.joinRequest.findFirst({
            where: {
                groupId: group.id,
                userId: user.id,
            },
        });

        if (decision === "REJECT") {
            return NextResponse.json(
                {
                    success: true,
                    message: "You declined the invitation.",
                },
                { status: 200 }
            );
        }

        if (existingRequest?.status === "PENDING") {
            return NextResponse.json(
                {
                    message: "You already have a pending join request.",
                },
                { status: 409 }
            );
        }

        if (existingRequest) {
            await prisma.joinRequest.update({
                where: {
                    id: existingRequest.id,
                },
                data: {
                    status: "PENDING",
                },
            });
        } else {
            await prisma.joinRequest.create({
                data: {
                    groupId: group.id,
                    userId: user.id,
                    status: "PENDING",
                },
            });
        }

        return NextResponse.json(
            {
                success: true,
                message: "Join request sent successfully. Please wait for admin approval.",
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Join group error:", error);

        return NextResponse.json(
            { message: "Internal server error." },
            { status: 500 }
        );
    }
}
