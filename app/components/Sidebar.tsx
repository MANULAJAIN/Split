
"use client";

import Link from "next/link";

type User = {
    id: string;
    name: string;
    email: string;
};

type SidebarProps = {
    user: User;
    active: "overview" | "create-group";
};

export default function Sidebar({ user, active }: SidebarProps) {
    const firstName = user.name?.split(" ")[0] || "User";

    const linkClass = (page: string) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${active === page
            ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30"
            : "text-slate-300 hover:bg-white/10 hover:text-white"
        }`;

    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#17152e] text-white md:flex">

            {/* Logo */}
            <div className="border-b border-white/10 px-7 py-6">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold">
                        S
                    </div>
                    <span className="text-2xl font-bold tracking-tight">
                        Splitter<span className="text-violet-400">.</span>
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex flex-1 flex-col gap-2 p-4">
                <p className="px-4 pb-3 pt-5 text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Workspace
                </p>

                <Link href="/" className={linkClass("overview")}>
                    <span>▦</span>
                    Overview
                </Link>

                <Link
                    href="/groups/create"
                    className={linkClass("create-group")}
                >
                    <span>👥</span>
                    Create Group
                </Link>

                <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
                    <span>💳</span>
                    Expenses
                    <span className="ml-auto text-xs">Soon</span>
                </div>

                <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-500">
                    <span>📊</span>
                    Balances
                    <span className="ml-auto text-xs">Soon</span>
                </div>

                <div className="flex-1" />

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-semibold">Sharing made simple</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Keep your group expenses organised in one place.
                    </p>
                </div>
            </nav>

            {/* User Profile */}
            <div className="border-t border-white/10 p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold">
                        {firstName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                            {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                            {user.email}
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
