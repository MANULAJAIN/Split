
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
                                Share expenses.
                                <br />
                                Not confusion.
                            </h1>

                            <p className="mt-5 max-w-sm text-base leading-7 text-indigo-100">
                                Create groups, track shared expenses and
                                understand who owes whom — all in one place.
                            </p>
                        </div>

                        <div className="relative z-10 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                            <p className="text-lg font-semibold">
                                Everything stays organized.
                            </p>
                            <p className="mt-2 text-sm text-indigo-100">
                                From trips with friends to everyday shared
                                expenses, Splitter makes splitting simple.
                            </p>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="p-7 sm:p-10 lg:p-12">

                        <div className="mx-auto max-w-md">

                            <p className="text-sm font-semibold text-violet-600">
                                GET STARTED
                            </p>

                            <h2 className="mt-3 text-3xl font-bold text-slate-900">
                                Create your account
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Join Splitter and start managing shared expenses.
                            </p>

                            {error && (
                                <div className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="mt-6 rounded-xl bg-green-50 p-3 text-sm text-green-700">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                    />
                                </div>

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
                                        placeholder="Minimum 6 characters"
                                        required
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Re-enter your password"
                                        required
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-xl bg-violet-600 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Creating Account..." : "Create Account"}
                                </button>

                            </form>

                            <p className="mt-7 text-center text-sm text-slate-500">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-semibold text-violet-600 hover:text-violet-700"
                                >
                                    Login
                                </Link>
                            </p>

                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}
