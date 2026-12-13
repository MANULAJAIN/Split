
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type User = {
    id: string;
    name: string;
    email: string;
};

type DashboardProps = {
    user: User;
};

export default function Dashboard({ user }: DashboardProps) {
    const router = useRouter();
    const [loggingOut, setLoggingOut] = useState(false);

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

    const firstName = user.name?.split(" ")[0] || "there";

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-800 md:flex">

            {/* Sidebar */}
            <aside className="flex w-full flex-col bg-[#17152e] text-white md:fixed md:inset-y-0 md:w-64">

                <div className="flex items-center justify-between border-b border-white/10 px-7 py-6">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold">
                            S
                        </div>
                        <span className="text-2xl font-bold tracking-tight">
                            Splitter<span className="text-violet-400">.</span>
                        </span>
                    </Link>
                </div>

                <nav className="flex flex-wrap gap-2 p-4 md:flex-1 md:flex-col">
                    <p className="hidden px-4 pb-3 pt-5 text-xs font-semibold uppercase tracking-widest text-slate-400 md:block">
                        Workspace
                    </p>

                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl bg-violet-600 px-4 py-3 font-medium text-white shadow-lg shadow-violet-950/30"
                    >
                        <span>▦</span> Overview
                    </Link>

                    <Link
                        href="/groups/create"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                        <span>👥</span> Create Group
                    </Link>

                    <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
                        <span>💳</span> Expenses
                        <span className="ml-auto text-xs">Soon</span>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
                        <span>📊</span> Balances
                        <span className="ml-auto text-xs">Soon</span>
                    </div>

                    <div className="hidden flex-1 md:block" />

                    <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 md:block">
                        <p className="font-semibold">Sharing made simple</p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Keep your group expenses organised in one place.
                        </p>
                    </div>
                </nav>

                <div className="hidden border-t border-white/10 p-5 md:block">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold">
                            {firstName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{user.name}</p>
                            <p className="truncate text-xs text-slate-400">{user.email}</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main content */}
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
                                Create your first group <span>→</span>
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
                            {[
                                {
                                    icon: "👥",
                                    title: "My Groups",
                                    value: "—",
                                    note: "Your joined groups",
                                    color: "bg-violet-100",
                                },
                                {
                                    icon: "💰",
                                    title: "Total Expenses",
                                    value: "—",
                                    note: "Your recorded expenses",
                                    color: "bg-blue-100",
                                },
                                {
                                    icon: "⚖️",
                                    title: "Your Balance",
                                    value: "—",
                                    note: "Your overall balance",
                                    color: "bg-emerald-100",
                                },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-slate-500">
                                                {item.title}
                                            </p>
                                            <p className="mt-3 text-3xl font-extrabold text-slate-900">
                                                {item.value}
                                            </p>
                                        </div>

                                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${item.color}`}>
                                            {item.icon}
                                        </div>
                                    </div>
                                    <p className="mt-4 text-xs text-slate-400">{item.note}</p>
                                </div>
                            ))}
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

                            <div className="mt-8 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                                    👥
                                </div>
                                <h3 className="mt-5 text-lg font-bold text-slate-800">
                                    Your groups will appear here
                                </h3>
                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                    Start by creating a group for your friends, family,
                                    roommates, or next trip.
                                </p>
                                <Link
                                    href="/groups/create"
                                    className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                                >
                                    Create a Group
                                </Link>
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
