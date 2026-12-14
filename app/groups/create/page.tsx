
"use client";

import { useState } from "react";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/Sidebar"

export default function CreateGroup() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [initialContribution, setInitialContribution] = useState("");
    const [loading, setLoading] = useState(false);
    const [inviteLink, setInviteLink] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setMessage("");
        setInviteLink("");
        setSuccess(false);

        if (!name.trim()) {
            setMessage("Please enter a group name.");
            return;
        }

        setLoading(true);

        try {
            const inviteCode = Date.now().toString(36);

            const response = await fetch("/api/groups", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    name: name.trim(),
                    description: description.trim(),
                    inviteCode,
                    initialContribution: initialContribution
                        ? Number(initialContribution)
                        : null,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Unable to create group.");
                return;
            }

            setSuccess(true);
            setMessage("Your group has been created successfully!");
            setInviteLink(
                `${window.location.origin}/join/${data.group.inviteCode}`
            );

            setName("");
            setDescription("");
            setInitialContribution("");
        } catch (error) {
            console.log("Create group error:", error);
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const router = useRouter();

    const [user, setUser] = useState<{
        id: string;
        name: string;
        email: string;
    } | null>(null);

    const [checkingUser, setCheckingUser] = useState(true);

    useEffect(() => {
        async function getUser() {
            try {
                const response = await fetch("/api/me", {
                    method: "GET",
                    credentials: "include",
                });

                if (!response.ok) {
                    router.push("/login");
                    return;
                }

                const data = await response.json();
                setUser(data.user ?? data);
            } catch (error) {
                console.error("User fetch error:", error);
                router.push("/login");
            } finally {
                setCheckingUser(false);
            }
        }

        getUser();
    }, [router]);

    const copyInviteLink = async () => {
        try {
            await navigator.clipboard.writeText(inviteLink);
            setMessage("Invitation link copied successfully!");
            setSuccess(true);
        } catch {
            setMessage("Unable to copy the invitation link.");
            setSuccess(false);
        }
    };

    if (checkingUser || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                <p className="font-semibold text-violet-700">
                    Loading your workspace...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-800 md:flex">
            <Sidebar user={user} active="create-group" />

            <main className="min-w-0 flex-1 md:ml-64">

                <section className="relative overflow-hidden px-5 py-12 md:py-16">
                    <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
                    <div className="absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

                    <div className="relative mx-auto max-w-6xl">

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700"
                        >
                            <span>←</span> Back to dashboard
                        </Link>

                        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">

                            {/* Left section */}
                            <div className="py-6">

                                <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-violet-700 shadow-sm">
                                    <span className="h-2 w-2 rounded-full bg-violet-600" />
                                    Your group starts here
                                </div>

                                <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152e] md:text-5xl">
                                    Make sharing
                                    <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                                        expenses easier.
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-lg text-base leading-8 text-slate-500">
                                    Create your own group, invite your friends and
                                    manage shared expenses together. Everything
                                    stays organised in one place.
                                </p>

                                <div className="mt-9 space-y-5">

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-xl">
                                            👥
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#17152e]">
                                                One group, everyone together
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                                Create groups for trips, roommates,
                                                events and everyday expenses.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl">
                                            🔗
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#17152e]">
                                                Invite with a link
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                                Share your invitation link. People
                                                can request to join your group.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-xl">
                                            📊
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#17152e]">
                                                Keep expenses organised
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                                Track contributions and shared
                                                expenses without confusing calculations.
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                <div className="mt-10 rounded-2xl bg-[#17152e] p-6 text-white shadow-xl shadow-indigo-950/10">
                                    <p className="text-sm font-medium text-violet-200">
                                        A simpler way to manage money together
                                    </p>
                                    <h3 className="mt-2 text-2xl font-bold">
                                        Split smarter. Stay organised.
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-300">
                                        Your group expenses, all in one place.
                                    </p>
                                </div>
                            </div>

                            {/* Right form section */}
                            <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_60px_rgba(23,21,46,0.08)] sm:p-9">

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl font-bold text-white shadow-lg shadow-violet-200">
                                    +
                                </div>

                                <h2 className="mt-6 text-2xl font-extrabold text-[#17152e]">
                                    Create a new group
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Give your group a name and add an optional description.
                                </p>

                                <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Group name <span className="text-rose-500">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="e.g. Goa Trip 2026"
                                            required
                                            maxLength={60}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
                                        />

                                        <p className="mt-2 text-xs text-slate-400">
                                            {name.length}/60 characters
                                        </p>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Description
                                            <span className="ml-2 font-normal text-slate-400">
                                                (Optional)
                                            </span>
                                        </label>

                                        <textarea
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="What is this group for?"
                                            rows={4}
                                            maxLength={250}
                                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
                                        />

                                        <p className="mt-2 text-right text-xs text-slate-400">
                                            {description.length}/250
                                        </p>
                                    </div>


                                    <div>
                                        <label className="mb-2 block text-sm font-bold text-slate-700">
                                            Initial Contribution
                                            <span className="ml-2 font-normal text-slate-400">
                                                (Optional)
                                            </span>
                                        </label>

                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-500">
                                                ₹
                                            </span>

                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={initialContribution}
                                                onChange={(e) => setInitialContribution(e.target.value)}
                                                placeholder="Enter initial amount"
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
                                            />
                                        </div>

                                        <p className="mt-2 text-xs text-slate-400">
                                            Leave this empty if members don't need to make an initial contribution.
                                        </p>
                                    </div>


                                    <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
                                        <div className="flex items-start gap-3">
                                            <span className="text-xl">🛡️</span>
                                            <div>
                                                <p className="text-sm font-bold text-[#17152e]">
                                                    You will be the group admin
                                                </p>
                                                <p className="mt-1 text-xs leading-5 text-slate-600">
                                                    You can manage your group and
                                                    review requests from people who
                                                    want to join.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loading ? "Creating your group..." : "Create Group"}
                                        {!loading && <span>→</span>}
                                    </button>

                                </form>

                                {message && (
                                    <div
                                        className={`mt-5 rounded-xl border p-4 text-sm ${success
                                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                            : "border-rose-200 bg-rose-50 text-rose-700"
                                            }`}
                                    >
                                        {message}
                                    </div>
                                )}

                                {inviteLink && (
                                    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">

                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">🎉</span>
                                            <h3 className="font-bold text-emerald-900">
                                                Your group is ready!
                                            </h3>
                                        </div>

                                        <p className="mt-2 text-sm leading-6 text-emerald-800">
                                            Share this invitation link with your friends.
                                        </p>

                                        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                                            <input
                                                value={inviteLink}
                                                readOnly
                                                className="min-w-0 flex-1 rounded-lg border border-emerald-200 bg-white px-3 py-3 text-xs text-slate-600 outline-none"
                                            />

                                            <button
                                                type="button"
                                                onClick={copyInviteLink}
                                                className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
                                            >
                                                Copy link
                                            </button>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
