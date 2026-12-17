
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";

type User = {
    id: string;
    name: string;
    email: string;
};

type Group = {
    id: string;
    name: string;
    description: string | null;
    inviteCode: string;
    createdAt: string;
    members: {
        id: string;
        role: string;
        user: {
            id: string;
            name: string;
            email: string;
        };
    }[];
    _count: {
        members: number;
    };
};

type DashboardProps = {
    user: User;
};

export default function Dashboard({ user }: DashboardProps) {
    const router = useRouter();

    const [loggingOut, setLoggingOut] = useState(false);
    const [groups, setGroups] = useState<Group[]>([]);
    const [inviteLink, setInviteLink] = useState("");
    const [joinError, setJoinError] = useState("");
    const [loadingGroups, setLoadingGroups] = useState(true);
    const [groupError, setGroupError] = useState("");

    useEffect(() => {
        async function fetchGroups() {
            try {
                const response = await fetch("/api/groups", {
                    method: "GET",
                    credentials: "include",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to fetch groups.");
                }

                setGroups(data.groups || []);
            } catch (error) {
                console.error("Fetch groups:", error);
                setGroupError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong."
                );
            } finally {
                setLoadingGroups(false);
            }
        }

        fetchGroups();
    }, []);

    async function handleLogout() {
        try {
            setLoggingOut(true);

            const response = await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
            });

            if (response.ok) {
                router.push("/login");
                router.refresh();
            } else {
                alert("Unable to logout. Please try again.");
            }
        } catch {
            alert("Something went wrong.");
        } finally {
            setLoggingOut(false);
        }
    }

    async function handleViewInvitation() {
        setJoinError("");

        const link = inviteLink.trim();

        if (!link) {
            setJoinError("Please paste an invitation link.");
            return;
        }

        try {
            const url = new URL(link);

            const match = url.pathname.match(/^\/join\/([^/]+)\/?$/);

            if (!match) {
                setJoinError("Please enter a valid Splitter invitation link.");
                return;
            }

            router.push(`/join/${encodeURIComponent(match[1])}`);
        } catch {
            setJoinError("Please enter a valid invitation URL.");
        }
    }



    const firstName = user.name?.split(" ")[0] || "there";

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-800 md:flex">

            <Sidebar user={user} active="overview" />

            <main className="min-w-0 flex-1 md:ml-64">

                {/* Top bar */}
                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 md:px-10">
                    <div>
                        <p className="text-sm text-slate-500">Workspace / Overview</p>
                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            Dashboard
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/groups/create"
                            className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700"
                        >
                            + New Group
                        </Link>

                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            {loggingOut ? "Logging out..." : "Logout"}
                        </button>
                    </div>
                </header>

                <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 md:px-10 md:py-10">

                    {/* Welcome banner */}
                    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#292052] via-violet-800 to-indigo-700 p-8 text-white shadow-xl shadow-violet-200 md:p-10">
                        <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
                        <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

                        <div className="relative z-10 max-w-2xl">
                            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-violet-100">
                                YOUR EXPENSE WORKSPACE
                            </span>

                            <h1 className="mt-6 text-3xl font-extrabold leading-tight md:text-4xl">
                                Welcome back, {firstName}! 👋
                            </h1>

                            <p className="mt-4 max-w-xl leading-7 text-violet-100">
                                Ready to make group expenses easier? Create a group,
                                invite your friends, and start organising shared spending.
                            </p>

                            <Link
                                href="/groups/create"
                                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-violet-800 transition hover:-translate-y-1 hover:bg-violet-50"
                            >
                                Create a group <span>→</span>
                            </Link>
                        </div>
                    </section>

                    {/* Overview cards */}
                    <section>
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-slate-900">
                                Your overview
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Your expense activity will appear here as you use Splitter.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">
                                            My Groups
                                        </p>
                                        <p className="mt-3 text-3xl font-extrabold text-slate-900">
                                            {loadingGroups ? "..." : groups.length}
                                        </p>
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl">
                                        👥
                                    </div>
                                </div>
                                <p className="mt-4 text-xs text-slate-400">
                                    Your joined groups
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">
                                            Total Expenses
                                        </p>
                                        <p className="mt-3 text-3xl font-extrabold text-slate-900">
                                            —
                                        </p>
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                                        💰
                                    </div>
                                </div>
                                <p className="mt-4 text-xs text-slate-400">
                                    Your recorded expenses
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">
                                            Your Balance
                                        </p>
                                        <p className="mt-3 text-3xl font-extrabold text-slate-900">
                                            —
                                        </p>
                                    </div>
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                                        ⚖️
                                    </div>
                                </div>
                                <p className="mt-4 text-xs text-slate-400">
                                    Your overall balance
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Main dashboard grid */}
                    <section className="grid gap-6 lg:grid-cols-3">

                        {/* Groups */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm lg:col-span-2">

                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        My Groups
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Your shared expense spaces
                                    </p>
                                </div>

                                <Link
                                    href="/groups/create"
                                    className="text-sm font-semibold text-violet-700 hover:text-violet-900"
                                >
                                    + Create group
                                </Link>
                            </div>

                            <div className="mt-8">

                                {loadingGroups ? (
                                    <p className="py-10 text-center text-slate-500">
                                        Loading your groups...
                                    </p>
                                ) : groupError ? (
                                    <p className="py-10 text-center text-red-500">
                                        {groupError}
                                    </p>
                                ) : groups.length === 0 ? (
                                    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                                            👥
                                        </div>

                                        <h3 className="mt-5 text-lg font-bold text-slate-800">
                                            No groups yet
                                        </h3>

                                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                            Create your first group for friends, family,
                                            roommates, or your next trip.
                                        </p>

                                        <Link
                                            href="/groups/create"
                                            className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                                        >
                                            Create a Group
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        {groups.map((group) => (
                                            <div
                                                key={group.id}
                                                className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-violet-200 hover:shadow-md"
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-xl">
                                                        👥
                                                    </div>

                                                    <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                                                        {group.members.some(
                                                            (member) => member.user.id === user.id &&
                                                                member.role === "ADMIN"
                                                        ) ? "Admin" : "Member"}
                                                    </span>
                                                </div>

                                                <h3 className="mt-4 text-lg font-bold text-slate-900">
                                                    {group.name}
                                                </h3>

                                                <p className="mt-2 min-h-10 text-sm text-slate-500">
                                                    {group.description || "No description added."}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                                                    <span className="text-sm text-slate-500">
                                                        👤 {group._count.members} members
                                                    </span>

                                                    <span className="text-xs text-slate-400">
                                                        {new Date(group.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Quick actions */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900">
                                Quick actions
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Get started quickly
                            </p>

                            <div className="mt-7 space-y-4">
                                <Link
                                    href="/groups/create"
                                    className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-violet-200 hover:bg-violet-50"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-xl">
                                        ➕
                                    </span>
                                    <span>
                                        <span className="block font-semibold text-slate-800">
                                            Create group
                                        </span>
                                        <span className="mt-1 block text-xs text-slate-500">
                                            Start sharing expenses
                                        </span>
                                    </span>
                                </Link>

                                <Link
                                    href="/"
                                    className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                                        🏠
                                    </span>
                                    <span>
                                        <span className="block font-semibold text-slate-800">
                                            Overview
                                        </span>
                                        <span className="mt-1 block text-xs text-slate-500">
                                            View your workspace
                                        </span>
                                    </span>
                                </Link>
                            </div>
                            {/* Join Group */}
                            <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-xl">
                                        🔗
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Join a Group
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Have an invitation link?
                                        </p>
                                    </div>
                                </div>

                                <input
                                    type="url"
                                    value={inviteLink}
                                    onChange={(e) => setInviteLink(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") handleViewInvitation();
                                    }}
                                    placeholder="Paste invitation link here"
                                    className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                />

                                {joinError && (
                                    <p className="mt-2 text-xs text-red-600">
                                        {joinError}
                                    </p>
                                )}

                                <button
                                    onClick={handleViewInvitation}
                                    className="mt-3 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    View Invitation →
                                </button>
                            </div>

                            <div className="mt-7 rounded-2xl bg-[#f5f2ff] p-5">
                                <p className="font-bold text-violet-900">
                                    A little tip 💡
                                </p>
                                <p className="mt-2 text-sm leading-6 text-violet-800">
                                    Create a separate group for each trip or shared
                                    expense activity to keep everything organised.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Footer */}
                    <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-400">
                        © {new Date().getFullYear()} Splitter. Making shared expenses simple.
                    </footer>

                </div>
            </main>
        </div>
    );
}
