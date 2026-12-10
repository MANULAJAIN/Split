import Navbar from './components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#F8F9FF] text-slate-900">

        <Navbar />

        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-14">

          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#171B4D] via-[#302A82] to-[#5B45D6] px-8 py-14 md:px-16 md:py-20">

            {/* Decorative circles */}
            <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-32 right-1/3 w-72 h-72 rounded-full bg-indigo-400/20 blur-3xl" />

            <div className="relative z-10 max-w-2xl">

              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-indigo-100 px-4 py-2 rounded-full text-sm mb-7">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                Simplify shared expenses
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                Money matters.
                <br />
                <span className="text-indigo-300">
                  Friendship matters more.
                </span>
              </h1>

              <p className="text-indigo-100 text-base md:text-lg mt-6 leading-relaxed max-w-xl">
                Split expenses, manage group spending and keep
                everyone on the same page. No more awkward
                calculations or confusion.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <Link
                  href="/groups/create"
                  className="bg-white text-indigo-700 px-7 py-3.5 rounded-xl font-bold hover:bg-indigo-50 transition shadow-xl"
                >
                  Explore Dashboard →
                </Link>

                <Link
                  href="/#features"
                  className="border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
                >
                  Discover Features
                </Link>
              </div>
            </div>

            {/* Floating illustration */}
            <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 w-80 h-80 rounded-[36px] bg-white/10 border border-white/20 backdrop-blur-xl items-center justify-center rotate-3">
              <div className="bg-white rounded-3xl p-7 w-64 shadow-2xl -rotate-3">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-slate-800">Trip expenses</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                </div>

                <div className="text-xs text-slate-500">Total group spending</div>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">₹12,500</div>

                <div className="flex -space-x-3 mt-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-500 border-4 border-white flex items-center justify-center text-white text-xs font-bold">A</div>
                  <div className="w-10 h-10 rounded-full bg-pink-500 border-4 border-white flex items-center justify-center text-white text-xs font-bold">B</div>
                  <div className="w-10 h-10 rounded-full bg-amber-500 border-4 border-white flex items-center justify-center text-white text-xs font-bold">C</div>
                  <div className="w-10 h-10 rounded-full bg-slate-200 border-4 border-white flex items-center justify-center text-slate-700 text-xs font-bold">+2</div>
                </div>

                <div className="border-t border-slate-100 mt-6 pt-4 flex justify-between text-sm">
                  <span className="text-slate-500">Members</span>
                  <span className="font-bold text-slate-800">5 people</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DASHBOARD STATS */}
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500 font-medium">My Groups</p>
                <span className="text-2xl">👥</span>
              </div>
              <h2 className="text-3xl font-extrabold mt-3">0</h2>
              <p className="text-xs text-slate-400 mt-2">Groups you're a member of</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500 font-medium">Total Expenses</p>
                <span className="text-2xl">💳</span>
              </div>
              <h2 className="text-3xl font-extrabold mt-3">₹0</h2>
              <p className="text-xs text-slate-400 mt-2">Your shared spending</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500 font-medium">Pending Requests</p>
                <span className="text-2xl">🔔</span>
              </div>
              <h2 className="text-3xl font-extrabold mt-3">0</h2>
              <p className="text-xs text-slate-400 mt-2">Requests awaiting approval</p>
            </div>

          </div>
        </section>

        {/* GROUP SECTION */}
        <section id="groups" className="max-w-7xl mx-auto px-6 py-10">

          <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
            <div>
              <p className="text-indigo-600 text-sm font-bold uppercase tracking-wider">Your workspace</p>
              <h2 className="text-3xl font-extrabold mt-2">My Groups</h2>
              <p className="text-slate-500 mt-2">All your shared expense groups in one place.</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-10 md:p-16 text-center shadow-sm">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-indigo-50 flex items-center justify-center text-4xl">
              👥
            </div>

            <h3 className="text-xl font-bold mt-6">
              Your journey starts here!
            </h3>

            <p className="text-slate-500 max-w-md mx-auto mt-3 leading-relaxed">
              You don't have any groups yet. Create a group
              for your friends, trips or shared living expenses.
            </p>

            <p className="text-sm text-indigo-600 font-semibold mt-6">
              Your groups will appear here once you create or join one.
            </p>

          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="bg-white border-y border-slate-100 mt-12">
          <div className="max-w-7xl mx-auto px-6 py-16">

            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-indigo-600 font-bold text-sm uppercase tracking-wider">Why Splitter?</p>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                Everything shared. Everything clear.
              </h2>
              <p className="text-slate-500 mt-4">
                Simple tools to make managing shared money easier.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

              <div className="p-7 rounded-3xl bg-indigo-50/70 border border-indigo-100">
                <div className="text-3xl">🧾</div>
                <h3 className="font-bold text-lg mt-5">Track Expenses</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Keep every group expense organised and easy to review.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-purple-50 border border-purple-100">
                <div className="text-3xl">⚖️</div>
                <h3 className="font-bold text-lg mt-5">Smart Splitting</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Divide expenses equally or choose custom shares for members.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-blue-50 border border-blue-100">
                <div className="text-3xl">🤝</div>
                <h3 className="font-bold text-lg mt-5">Stay Transparent</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  Keep group members, requests and balances organised.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-bold text-sm uppercase tracking-wider">Getting started</p>
            <h2 className="text-3xl font-extrabold mt-3">Three simple steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "01", title: "Create a group", description: "Start a group for a trip, home or any shared activity." },
              { number: "02", title: "Invite your people", description: "Share an invitation link and approve join requests." },
              { number: "03", title: "Split expenses", description: "Add expenses and see how much everyone owes." }
            ].map((step) => (
              <div key={step.number} className="text-center p-7">
                <div className="w-14 h-14 mx-auto bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-lg shadow-indigo-200">
                  {step.number}
                </div>
                <h3 className="font-bold text-xl mt-5">{step.title}</h3>
                <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#171B4D] text-white">
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-extrabold">Splitter.</h2>
            <p className="text-sm text-indigo-200">
              Share expenses, not confusion.
            </p>
            <p className="text-xs text-indigo-300">
              © 2026 Splitter. All rights reserved.
            </p>
          </div>
        </footer>

      </main>
    </>
  )
}
