
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function LoginPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed.");
            }

            // Login successful
            router.push("/groups/create");
            router.refresh();

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <section className="mx-auto flex max-w-6xl items-center justify-center px-5 py-14 lg:py-20">

                <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                    {/* Left Section */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-700 via-indigo-700 to-slate-900 p-12 text-white lg:flex">

                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

                        <div className="relative z-10">
                            <div className="mb-10 inline-flex rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold">
                                Splitter
                            </div>

                            <h1 className="text-4xl font-bold leading-tight">
                                Welcome back!
                                <br />
                                Let's split smarter.
                            </h1>

                            <p className="mt-5 max-w-sm text-base leading-7 text-indigo-100">
                                Keep your shared expenses organized and
                                manage your groups without confusion.
                            </p>
                        </div>

                        <div className="relative z-10 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                            <p className="text-lg font-semibold">
                                Your expenses, all in one place.
                            </p>
                            <p className="mt-2 text-sm text-indigo-100">
                                Log in to continue managing your shared
                                expenses with Splitter.
                            </p>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center p-7 sm:p-10 lg:p-12">

                        <div className="mx-auto w-full max-w-md">

                            <p className="text-sm font-semibold text-violet-600">
                                WELCOME BACK
                            </p>

                            <h2 className="mt-3 text-3xl font-bold text-slate-900">
                                Login to your account
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Enter your details to access your Splitter account.
                            </p>

                            {error && (
                                <div className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        required
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        required
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-xl bg-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>

                            </form>

                            <p className="mt-7 text-center text-sm text-slate-500">
                                Don't have an account?{" "}
                                <Link
                                    href="/register"
                                    className="font-semibold text-violet-600 hover:text-violet-700"
                                >
                                    Create Account
                                </Link>
                            </p>

                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}
