// Login Page
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/client";
import { AmbientBackground, GlassCard } from "@/components/ui";

export default function LoginPage() {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        startTransition(async () => {
            try {
                const result = await signIn.email({
                    email: formData.email,
                    password: formData.password,
                });

                if (result.error) {
                    setError(result.error.message || "Invalid email or password");
                    return;
                }

                router.push("/dashboard");
            } catch {
                setError("An error occurred. Please try again.");
            }
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative">
            <AmbientBackground />

            <div className="w-full max-w-md z-10">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-white">
                        <span className="text-[var(--primary)]">∞</span>
                        <span>TRINITY</span>
                    </Link>
                    <p className="text-gray-400 mt-2">Welcome back, cosmic traveler</p>
                </div>

                <GlassCard>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <h1 className="text-2xl font-bold text-white text-center mb-6">
                            Sign In
                        </h1>

                        {/* Error Message */}
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Email</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[var(--primary)] focus:outline-none transition-colors"
                                placeholder="your@email.com"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Password</label>
                            <input
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[var(--primary)] focus:outline-none transition-colors"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* Forgot Password */}
                        <div className="text-right">
                            <Link href="/forgot-password" className="text-sm text-[var(--primary)] hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full py-3 rounded-lg bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isPending ? (
                                <>
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-lg">login</span>
                                    Sign In
                                </>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-[#0a0a0f] text-gray-400">or</span>
                            </div>
                        </div>

                        {/* Register Link */}
                        <p className="text-center text-gray-400">
                            Don&apos;t have an account?{" "}
                            <Link href="/register" className="text-[var(--primary)] hover:underline font-medium">
                                Create one
                            </Link>
                        </p>
                    </form>
                </GlassCard>

                {/* Back to Home */}
                <p className="text-center mt-6">
                    <Link href="/" className="text-gray-500 hover:text-white transition-colors text-sm">
                        ← Back to home
                    </Link>
                </p>
            </div>
        </div>
    );
}
