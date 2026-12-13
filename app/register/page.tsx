
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";

export default function RegisterPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed.");
            }

            setSuccess("Account created successfully! Redirecting to login...");

            setTimeout(() => {
                router.push("/login");
            }, 1500);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
            <Navbar />

            <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-5 py-12">

                <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
                <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />

                <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-violet-100 lg:grid-cols-2">

                    {/* LEFT SIDE */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-[#17152e] p-12 text-white lg:flex">

                        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/5" />
                        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />

                        <div className="relative z-10">
                            <Link href="/" className="inline-flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-2xl font-bold">
                                    S
                                </div>
                                <span className="text-2xl font-bold">
                                    Splitter<span className="text-violet-400">.</span>
                                </span>
                            </Link>

                            <div className="mt-20">
                                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-violet-200">
                                    START YOUR JOURNEY
                                </span>

                                <h1 className="mt-8 text-5xl font-extrabold leading-tight">
                                    Share expenses.
                                    <br />
                                    <span className="text-violet-400">
                                        Not confusion.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-sm text-base leading-8 text-slate-300">
                                    Bring your friends together, organise
                                    shared spending, and make every expense
                                    easier to manage.
                                </p>
                            </div>
                        </div>

                        {/* PREVIEW CARD */}
                        <div className="relative z-10 mt-12 rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-300">
                                        Your next group
                                    </p>
                                    <p className="mt-1 text-xl font-bold">
                                        Friends Trip 🌴
                                    </p>
                                </div>
                                <span className="rounded-lg bg-violet-400/20 px-3 py-2 text-xs font-semibold text-violet-200">
                                    Example
                                </span>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-3">
                                {[
                                    { icon: "👥", label: "Groups" },
                                    { icon: "💳", label: "Expenses" },
                                    { icon: "⚖️", label: "Fair splits" },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-xl bg-white/10 p-3 text-center"
                                    >
                                        <p className="text-2xl">{item.icon}</p>
                                        <p className="mt-2 text-xs text-slate-200">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p className="relative z-10 mt-8 text-xs text-slate-400">
                            One place for all your shared expenses.
                        </p>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

                        <div className="w-full max-w-md">

                            <Link href="/" className="mb-8 inline-flex items-center gap-2 lg:hidden">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 font-bold text-white">
                                    S
                                </span>
                                <span className="text-xl font-bold text-[#17152e]">
                                    Splitter<span className="text-violet-600">.</span>
                                </span>
                            </Link>

                            <div className="mb-7">
                                <div className="mb-4 inline-flex rounded-full bg-violet-50 px-4 py-2 text-xs font-bold tracking-widest text-violet-700">
                                    GET STARTED
                                </div>

                                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                    Create your account
                                </h2>

                                <p className="mt-3 leading-7 text-slate-500">
                                    Join Splitter and make shared expenses
                                    simple from day one.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                        autoComplete="name"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Minimum 6 characters"
                                        required
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Re-enter your password"
                                        required
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center rounded-xl bg-violet-600 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Creating Account..." : "Create Account →"}
                                </button>

                            </form>

                            <div className="my-7 flex items-center gap-4">
                                <div className="h-px flex-1 bg-slate-200" />
                                <span className="text-xs text-slate-400">
                                    ALREADY A MEMBER?
                                </span>
                                <div className="h-px flex-1 bg-slate-200" />
                            </div>

                            <p className="text-center text-sm text-slate-500">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-bold text-violet-700 hover:text-violet-900"
                                >
                                    Login
                                </Link>
                            </p>

                            <p className="mt-9 text-center text-xs text-slate-400">
                                © {new Date().getFullYear()} Splitter. All rights reserved.
                            </p>

                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
