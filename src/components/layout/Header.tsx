// Header Navigation Component with Auth State
"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "@/lib/auth/client";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { data: session, isPending } = useSession();
    const isAuthenticated = !!session?.user;

    const handleSignOut = async () => {
        await signOut();
        window.location.href = "/";
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 glass-header">
            <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="size-8 text-primary">
                        <span className="material-symbols-outlined text-3xl animate-pulse">
                            all_inclusive
                        </span>
                    </div>
                    <h2 className="text-white text-2xl font-bold tracking-widest">TRINITY</h2>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link
                        href="/"
                        className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                    >
                        HOME
                    </Link>
                    <Link
                        href="#features"
                        className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                    >
                        FEATURES
                    </Link>
                    <Link
                        href="/pricing"
                        className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                    >
                        PRICING
                    </Link>

                    {/* Auth-dependent navigation */}
                    {!isPending && (
                        isAuthenticated ? (
                            <Link
                                href="/dashboard"
                                className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                            >
                                DASHBOARD
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="text-gray-300 hover:text-white transition-colors text-sm font-medium tracking-wide"
                            >
                                LOGIN
                            </Link>
                        )
                    )}
                </nav>

                {/* CTA Button / User Menu */}
                {!isPending && (
                    isAuthenticated ? (
                        <div className="hidden md:flex items-center gap-4">
                            {/* User Avatar & Menu */}
                            <div className="relative group">
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center text-white text-sm font-bold">
                                        {session.user.name?.[0]?.toUpperCase() || "U"}
                                    </div>
                                    <span className="text-white text-sm hidden lg:block">
                                        {session.user.name?.split(" ")[0] || "User"}
                                    </span>
                                    <span className="material-symbols-outlined text-gray-400 text-sm">
                                        expand_more
                                    </span>
                                </button>

                                {/* Dropdown Menu */}
                                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg glass-card border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <div className="py-2">
                                        <Link
                                            href="/dashboard"
                                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5"
                                        >
                                            <span className="material-symbols-outlined text-base">dashboard</span>
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/profile"
                                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5"
                                        >
                                            <span className="material-symbols-outlined text-base">person</span>
                                            Profile
                                        </Link>
                                        <hr className="my-2 border-white/10" />
                                        <button
                                            onClick={handleSignOut}
                                            className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 w-full"
                                        >
                                            <span className="material-symbols-outlined text-base">logout</span>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Link
                            href="/onboarding"
                            className="hidden md:flex items-center justify-center h-10 px-6 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold tracking-wide transition-all hover:scale-105 hover:shadow-neon-purple group"
                        >
                            <span className="mr-2">Calculate Score</span>
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </Link>
                    )
                )}

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className="material-symbols-outlined">
                        {isMenuOpen ? "close" : "menu"}
                    </span>
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full glass-card border-t border-white/10">
                    <nav className="flex flex-col p-6 gap-4">
                        <Link href="/" className="text-white py-2">HOME</Link>
                        <Link href="#features" className="text-gray-300 py-2">FEATURES</Link>
                        <Link href="/pricing" className="text-gray-300 py-2">PRICING</Link>

                        {isAuthenticated ? (
                            <>
                                <Link href="/dashboard" className="text-gray-300 py-2">DASHBOARD</Link>
                                <Link href="/profile" className="text-gray-300 py-2">PROFILE</Link>
                                <button
                                    onClick={handleSignOut}
                                    className="text-red-400 py-2 text-left"
                                >
                                    SIGN OUT
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-gray-300 py-2">LOGIN</Link>
                                <Link
                                    href="/onboarding"
                                    className="btn-primary mt-4"
                                >
                                    Calculate Your Score
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
