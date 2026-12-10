
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function CreateGroup() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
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
        } catch (error) {
            console.error("Create group error:", error);
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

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

    return (
        <main className="min-h-screen bg-[#F5F6FC]">
            <Navbar />

            <section className="relative overflow-hidden">
                <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
                <div className="absolute top-72 -left-32 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
                    >
                        <span>←</span> Back to dashboard
                    </Link>

                    <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">

                        {/* Left information section */}
                        <div className="pt-2">
                            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-sm">
                                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                                Start something together
                            </div>

                            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                                Expenses are better
                                <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                    shared together.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-lg text-base leading-7 text-slate-500">
                                Create a group, invite your friends, and keep
                                everyone's shared expenses organised in one place.
                                No more confusing calculations.
                            </p>

                            <div className="mt-9 space-y-5">
                                <div className="flex gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-lg">
                                        👥
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            Bring everyone together
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            Create a shared space for trips,
                                            roommates, events, or everyday expenses.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-lg">
                                        🔗
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            Invite with one link
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            Share your group invitation link.
                                            New members can request to join.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-lg">
                                        📊
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            Stay organised
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            Keep group expenses and contributions
                                            together in one place.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Create group form */}
                        <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_60px_rgba(30,41,59,0.08)] sm:p-9">
                            <div className="mb-8">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl text-white shadow-lg shadow-indigo-200">
                                    +
                                </div>

                                <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
                                    Create your group
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Add a few details to get your group started.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-700">
                                        Group name
                                        <span className="ml-1 text-rose-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="e.g. Goa Trip 2026"
                                        required
                                        maxLength={60}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                    />
                                    <p className="mt-2 text-xs text-slate-400">
                                        Choose a name everyone will recognise.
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
                                        placeholder="Tell your members what this group is for..."
                                        rows={4}
                                        maxLength={250}
                                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                    />
                                    <p className="mt-2 text-right text-xs text-slate-400">
                                        {description.length}/250
                                    </p>
                                </div>

                                <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                                    <div className="flex gap-3">
                                        <span className="text-lg">🛡️</span>
                                        <div>
                                            <p className="text-sm font-bold text-indigo-900">
                                                You're the group admin
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-indigo-700">
                                                As the creator, you'll be the admin.
                                                You can review requests from people
                                                who want to join.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Creating your group..." : "Create Group"}
                                    {!loading && <span>→</span>}
                                </button>
                            </form>

                            {message && (
                                <div className={`mt-5 rounded-xl border p-4 text-sm ${success
                                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                        : "border-rose-200 bg-rose-50 text-rose-700"
                                    }`}>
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
    );
}