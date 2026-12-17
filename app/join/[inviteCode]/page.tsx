
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type Group = {
    id: string;
    name: string;
    description: string | null;
    initialContribution?: number | null;
    createdAt: string;
    _count?: {
        members: number;
    };
};

function JoinGroupContent() {
    const params = useParams<{ inviteCode: string }>();
    const router = useRouter();

    const inviteCode = params.inviteCode;

    const [group, setGroup] = useState<Group | null>(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<
        "success" | "error" | ""
    >("");

    useEffect(() => {
        async function fetchGroup() {
            try {
                const response = await fetch(
                    `/api/groups/invite/${encodeURIComponent(inviteCode)}`
                );

                const data = await response.json();

                if (!response.ok) {
                    setMessage(data.message || "Invalid invitation link.");
                    setMessageType("error");
                    return;
                }

                setGroup(data.group);
            } catch (error) {
                console.error("Invitation fetch error:", error);
                setMessage("Unable to load this invitation.");
                setMessageType("error");
            } finally {
                setLoading(false);
            }
        }

        if (inviteCode) {
            fetchGroup();
        }
    }, [inviteCode]);

    const handleInvitation = async (
        decision: "ACCEPT" | "REJECT"
    ) => {
        setActionLoading(true);
        setMessage("");
        setMessageType("");

        try {
            const response = await fetch("/api/groups/join", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    inviteCode,
                    decision,
                }),
            });

            const data = await response.json();

            if (response.status === 401) {
                setMessage("Please log in before responding to this invitation.");
                setMessageType("error");
                return;
            }

            if (!response.ok) {
                setMessage(data.message || "Unable to process your response.");
                setMessageType("error");
                return;
            }

            if (decision === "ACCEPT") {
                setMessage(
                    data.message || "Your join request has been sent to the admin."
                );
                setMessageType("success");
            } else {
                setMessage(
                    data.message || "You have declined this invitation."
                );
                setMessageType("success");
            }
        } catch (error) {
            console.error("Invitation response error:", error);
            setMessage("Something went wrong. Please try again.");
            setMessageType("error");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
                    <p className="mt-4 font-semibold text-violet-700">
                        Loading invitation...
                    </p>
                </div>
            </div>
        );
    }

    if (!group) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc] px-5">
                <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-3xl">
                        ⚠️
                    </div>

                    <h1 className="mt-5 text-2xl font-extrabold text-[#17152e]">
                        Invitation unavailable
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        {message || "This invitation link is invalid or no longer available."}
                    </p>

                    <Link
                        href="/"
                        className="mt-7 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
                    >
                        Back to Splitter
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f8fc] px-5 py-12">
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

            <div className="relative w-full max-w-xl">
                <div className="mb-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl font-extrabold text-white shadow-lg shadow-violet-200">
                        S
                    </div>

                    <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#17152e]">
                        Splitter
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Split expenses. Stay connected.
                    </p>
                </div>

                <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_25px_70px_rgba(23,21,46,0.10)]">
                    <div className="bg-gradient-to-br from-[#17152e] via-[#29204c] to-violet-800 px-7 py-10 text-center sm:px-10">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl">
                            🎉
                        </div>

                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-violet-200">
                            Group invitation
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                            You're invited!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-violet-100">
                            Someone has invited you to join their expense-sharing group.
                        </p>
                    </div>

                    <div className="p-7 sm:p-10">
                        <div className="text-center">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Group name
                            </p>

                            <h3 className="mt-2 break-words text-2xl font-extrabold text-[#17152e]">
                                {group.name}
                            </h3>

                            {group.description && (
                                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                                    {group.description}
                                </p>
                            )}
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-violet-50 p-4 text-center">
                                <div className="text-2xl">👥</div>
                                <p className="mt-2 text-xl font-extrabold text-violet-800">
                                    {group._count?.members ?? "—"}
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-500">
                                    Current members
                                </p>
                            </div>

                            <div className="rounded-2xl bg-indigo-50 p-4 text-center">
                                <div className="text-2xl">🤝</div>
                                <p className="mt-2 text-xl font-extrabold text-indigo-800">
                                    Together
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-500">
                                    Share expenses
                                </p>
                            </div>
                        </div>

                        {group.initialContribution != null && (
                            <div className="mt-5 rounded-2xl border border-violet-200 bg-violet-50/70 p-5 text-center">
                                <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                                    Initial contribution
                                </p>

                                <p className="mt-2 text-3xl font-extrabold text-[#17152e]">
                                    ₹{group.initialContribution.toLocaleString("en-IN", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </p>

                                <p className="mt-2 text-xs text-slate-500">
                                    Initial contribution requested by the group admin.
                                </p>
                            </div>
                        )}

                        {message && (
                            <div
                                className={`mt-6 rounded-xl border p-4 text-sm leading-6 ${
                                    messageType === "success"
                                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                        : "border-rose-200 bg-rose-50 text-rose-700"
                                }`}
                            >
                                {message}
                            </div>
                        )}

                        <div className="mt-8 space-y-3">
                            <button
                                type="button"
                                disabled={actionLoading}
                                onClick={() => handleInvitation("ACCEPT")}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {actionLoading ? "Processing..." : "Accept Invitation"}
                                {!actionLoading && <span>→</span>}
                            </button>

                            <button
                                type="button"
                                disabled={actionLoading}
                                onClick={() => handleInvitation("REJECT")}
                                className="w-full rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                Reject Invitation
                            </button>
                        </div>

                        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                            Accepting sends a join request to the group admin.
                            You won't become a member until the admin approves it.
                        </p>
                    </div>
                </div>

                <p className="mt-7 text-center text-xs text-slate-400">
                    © Splitter. All rights reserved.
                </p>
            </div>
        </main>
    );
}

export default function JoinGroupPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                    <p className="font-semibold text-violet-700">
                        Loading invitation...
                    </p>
                </div>
            }
        >
            <JoinGroupContent />
        </Suspense>
    );
}
