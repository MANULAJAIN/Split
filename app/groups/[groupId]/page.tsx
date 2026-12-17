
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/app/components/Sidebar"

type User = {
    id: string;
    name: string;
    email: string;
};

function GroupDetailsContent() {
    const params = useParams();
    const router = useRouter();

    const groupId = params.groupId as string;

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch("/api/me", {
                    credentials: "include",
                });

                if (!response.ok) {
                    router.push("/login");
                    return;
                }

                const data = await response.json();
                setUser(data.user);
            } catch (error) {
                console.error("User fetch error:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [router]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                <p className="text-slate-500">Loading group...</p>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[#f7f8fc] md:flex">
            <Sidebar user={user} active="overview" />

            <main className="min-w-0 flex-1 p-6 md:ml-64 md:p-10">
                <button
                    onClick={() => router.push("/dashboard")}
                    className="mb-6 text-sm font-semibold text-violet-700"
                >
                    ← Back to Dashboard
                </button>

                <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                    <p className="text-sm text-slate-500">Group Details</p>

                    <h1 className="mt-2 text-2xl font-bold text-slate-900">
                        Group Workspace
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Group ID: {groupId}
                    </p>

                    <button
                        onClick={() =>
                            alert("Add Expense modal will be added next!")
                        }
                        className="mt-7 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
                    >
                        + Add Expense
                    </button>
                </div>
            </main>
        </div>
    );
}

export default function GroupDetailsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                    <p className="text-slate-500">Loading group details...</p>
                </div>
            }
        >
            <GroupDetailsContent />
        </Suspense>
    );
}
