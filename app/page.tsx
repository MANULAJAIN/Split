
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../app/components/Navbar"
import Dashboard from "../app/components/Dashboard"


type User = {
  id: string;
  name: string;
  email: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      try {
        const response = await fetch("/api/me", {
          credentials: "include",
          cache: "no-store",
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.success && data.user ? data.user : null);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkUser();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
      </div>
    );
  }

  if (user) {
    return <Dashboard user={user} />;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <Navbar />

      {/* Hero section */}
      <section className="relative bg-gradient-to-br from-[#f7f5ff] via-white to-[#eeeaff]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              Smart expense sharing made simple
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-6xl">
              Every expense.
              <br />
              Every friend.
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Perfectly Split.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Sharing expenses shouldn't be complicated. Create groups,
              track who paid, split bills fairly, and keep everyone on
              the same page with Splitter.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
              >
                Get Started Free →
              </Link>

              <Link
                href="/login"
                className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-800 transition hover:border-violet-400 hover:text-violet-700"
              >
                Login to Account
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-7 text-sm text-slate-500">
              <span>✓ Easy group management</span>
              <span>✓ Fair expense splitting</span>
              <span>✓ Clear balances</span>
            </div>
          </div>

          {/* Expense preview */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-300/40 to-indigo-300/40 blur-2xl" />

            <div className="relative rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-violet-200/60 md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Group expenses
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Goa Trip 🌴
                  </h2>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Example
                </span>
              </div>

              <div className="mt-7 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">
                <p className="text-sm text-violet-100">Total group spending</p>
                <p className="mt-2 text-4xl font-bold">₹12,500</p>
                <p className="mt-2 text-sm text-violet-100">
                  Shared across 4 friends
                </p>
              </div>

              <div className="mt-7 space-y-5">
                {[
                  { name: "Hotel booking", amount: "₹6,000", icon: "🏨" },
                  { name: "Food & dining", amount: "₹3,500", icon: "🍕" },
                  { name: "Travel", amount: "₹2,000", icon: "🚕" },
                  { name: "Activities", amount: "₹1,000", icon: "🎟️" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl">
                        {item.icon}
                      </div>
                      <span className="font-medium text-slate-700">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-bold text-slate-900">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Equal share per person
                  </span>
                  <span className="text-xl font-bold text-violet-700">
                    ₹3,125
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-violet-100 bg-white p-4 shadow-xl sm:block">
              <p className="text-xs text-slate-500">Simple & transparent</p>
              <p className="mt-1 font-bold text-green-600">
                ✓ Everyone stays updated
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-violet-600">
              Why Splitter?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Everything you need to split expenses
            </h2>
            <p className="mt-4 text-slate-500">
              Spend more time enjoying moments and less time calculating bills.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {[
              {
                icon: "👥",
                title: "Create Groups",
                description:
                  "Create groups for trips, roommates, events, or everyday shared expenses.",
              },
              {
                icon: "⚖️",
                title: "Split Fairly",
                description:
                  "Divide expenses equally or assign custom shares to group members.",
              },
              {
                icon: "📊",
                title: "Track Balances",
                description:
                  "Keep track of contributions and see who owes what.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="bg-slate-50 px-6 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-violet-600">
              Getting started
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Three simple steps
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Create an account",
                description: "Register and set up your personal account.",
              },
              {
                number: "02",
                title: "Create a group",
                description:
                  "Invite friends and approve their requests to join.",
              },
              {
                number: "03",
                title: "Add & split expenses",
                description:
                  "Record payments and share costs equally or your way.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >
                <span className="text-5xl font-black text-violet-200">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-r from-violet-700 to-indigo-700 px-7 py-16 text-center text-white shadow-2xl shadow-violet-200 md:px-16">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready to make sharing expenses easier?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-violet-100">
            Bring your group together and manage shared expenses without
            the confusion.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50"
          >
            Create Your Free Account →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>
            <span className="font-bold text-violet-700">Splitter</span>
            {" "}— Making shared expenses simple.
          </p>
          <p>© {new Date().getFullYear()} Splitter. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
