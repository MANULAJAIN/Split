import Link from "next/link";

export default function Navbar() {
    return (
        <>
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl">
                            S
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                            Splitter<span className="text-indigo-600">.</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-semibold text-indigo-600">
                            Home
                        </Link>
                        <Link href="/#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">
                            Features
                        </Link>
                        <Link href="/#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">
                            How it works
                        </Link>
                    </div>

                    <Link href="/#groups" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg shadow-indigo-2">     Get Started  </Link>

                </div>
            </nav>

        </>
    )
}