// Register Page
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth/client";
import { AmbientBackground, GlassCard } from "@/components/ui";

export default function RegisterPage() {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        birthDate: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        startTransition(async () => {
            try {
                const result = await signUp.email({
                    email: formData.email,
                    password: formData.password,
                    name: formData.name,
                    // Additional fields stored in user profile
                    // @ts-ignore
                    birthDate: formData.birthDate,
                });

                if (result.error) {
                    setError(result.error.message || "Registration failed");
                    return;
                }

                // Store user data for onboarding
                sessionStorage.setItem("trinity_user", JSON.stringify({
                    name: formData.name,
                    birthDate: formData.birthDate,
                }));

                router.push("/onboarding");
            } catch {
                setError("An error occurred. Please try again.");
            }
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative">
            <AmbientBackground />

            <div className="w-full max-w-md z-10">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold text-white">
                        <span className="text-[var(--primary)]">∞</span>
                        <span>TRINITY</span>
                    </Link>
                    <p className="text-gray-400 mt-2">Begin your cosmic journey</p>
                </div>

                <GlassCard>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <h1 className="text-2xl font-bold text-white text-center mb-6">
                            Create Account
                        </h1>

                        {/* Error Message */}
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Name */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[var(--primary)] focus:outline-none transition-colors"
                                placeholder="Your full name"
                            />
                        </div>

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

                        {/* Birth Date */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Birth Date</label>
                            <input
                                type="date"
                                required
                                value={formData.birthDate}
                                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Required for your cosmic calculations
                            </p>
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
                                placeholder="Min. 8 characters"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Confirm Password</label>
                            <input
                                type="password"
                                required
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[var(--primary)] focus:outline-none transition-colors"
                                placeholder="••••••••"
                            />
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
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-lg">person_add</span>
                                    Create Account
                                </>
                            )}
                        </button>

                        {/* Terms */}
                        <p className="text-xs text-gray-500 text-center">
                            By signing up, you agree to our{" "}
                            <Link href="/terms" className="text-[var(--primary)] hover:underline">Terms</Link>
                            {" "}and{" "}
                            <Link href="/privacy" className="text-[var(--primary)] hover:underline">Privacy Policy</Link>
                        </p>

                        {/* Divider */}
                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-[#0a0a0f] text-gray-400">or</span>
                            </div>
                        </div>

                        {/* Login Link */}
                        <p className="text-center text-gray-400">
                            Already have an account?{" "}
                            <Link href="/login" className="text-[var(--primary)] hover:underline font-medium">
                                Sign in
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
