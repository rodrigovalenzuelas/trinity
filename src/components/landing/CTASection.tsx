// CTA Section Component
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CTASection() {
    const [birthDate, setBirthDate] = useState("");
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (birthDate) {
            router.push(`/onboarding?date=${encodeURIComponent(birthDate)}`);
        }
    };

    return (
        <section className="py-20 px-6">
            <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-16 text-center relative overflow-hidden border border-white/10">
                {/* Top Gradient Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-50" />

                {/* Content */}
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                    Begin Your Journey
                </h2>
                <p className="text-gray-400 mb-10 max-w-lg mx-auto">
                    Enter your birth date to unlock your preliminary cosmic reading instantly. The stars are waiting.
                </p>

                {/* Input Form */}
                <div className="max-w-md mx-auto relative group">
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-[var(--primary)] via-[var(--accent-cyan)] to-[var(--primary)] rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />

                    <form
                        onSubmit={handleSubmit}
                        className="relative flex items-center bg-[var(--surface-dark)] rounded-xl overflow-hidden border border-white/10 focus-within:border-[var(--primary)]/50 transition-colors"
                    >
                        <span className="pl-4 text-gray-500">
                            <span className="material-symbols-outlined">calendar_month</span>
                        </span>
                        <input
                            type="text"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            placeholder="MM / DD / YYYY"
                            className="w-full bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 py-4 px-4 font-mono text-lg focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white px-6 py-2 m-2 rounded-lg font-bold text-sm transition-colors shadow-lg"
                        >
                            REVEAL
                        </button>
                    </form>
                </div>

                <p className="mt-6 text-xs text-gray-600">
                    By calculating, you agree to receive cosmic insights.
                </p>
            </div>
        </section>
    );
}
