// Onboarding Page - 3 Step Flow with Real Calculations
"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AmbientBackground, SacredGeometry } from "@/components/ui";
import { getTrinityAnalysis } from "@/lib/actions";
import { useSession } from "@/lib/auth/client";

type Step = 1 | 2 | 3;

export default function OnboardingPage() {
    const [step, setStep] = useState<Step>(1);
    const [formData, setFormData] = useState({
        name: "",
        birthDate: "",
        birthTime: "",
        birthCity: "",
    });
    const [isPending, startTransition] = useTransition();
    const [calculationStep, setCalculationStep] = useState(0);
    const router = useRouter();
    const { data: session } = useSession();

    // Prefill data if user is logged in
    useEffect(() => {
        if (session?.user) {
            setFormData(prev => ({
                ...prev,
                name: session.user.name || "",
                // birthDate might be in additionalFields, type safety varies
                birthDate: (session.user as any).birthDate || prev.birthDate,
            }));
        }
    }, [session]);

    const handleSubmit = async () => {
        if (!formData.name || !formData.birthDate) return;

        setStep(3);

        // Save to sessionStorage for other pages
        sessionStorage.setItem("trinity_user", JSON.stringify({
            name: formData.name,
            birthDate: formData.birthDate,
            birthTime: formData.birthTime,
            birthCity: formData.birthCity,
        }));

        // Animate calculation steps
        const steps = ["Analyzing Life Path...", "Reading the Stars...", "Computing Trinity Score..."];
        for (let i = 0; i < steps.length; i++) {
            setCalculationStep(i);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Calculate and cache the analysis
        startTransition(async () => {
            try {
                const analysis = await getTrinityAnalysis(formData.birthDate, formData.name);
                sessionStorage.setItem("trinity_analysis", JSON.stringify(analysis));

                // If user uses onboarding while logged in, we could sync data here in the future

                router.push("/dashboard");
            } catch (error) {
                console.error("Error calculating analysis:", error);
                router.push("/dashboard");
            }
        });
    };

    const calculationSteps = [
        { text: "Analyzing Life Path...", icon: "tag" },
        { text: "Reading the Stars...", icon: "star" },
        { text: "Computing Trinity Score...", icon: "all_inclusive" },
    ];

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center">
            <AmbientBackground />

            <div className="relative z-10 w-full max-w-2xl mx-auto px-6 py-20">
                {/* Progress Indicator */}
                <div className="flex justify-center gap-4 mb-12">
                    {[1, 2, 3].map((s) => (
                        <div
                            key={s}
                            className={`w-3 h-3 rounded-full transition-all ${s === step
                                ? "bg-[var(--primary)] shadow-neon-purple scale-125"
                                : s < step
                                    ? "bg-[var(--accent-gold)]"
                                    : "bg-white/20"
                                }`}
                        />
                    ))}
                </div>

                {/* Step 1: Welcome */}
                {step === 1 && (
                    <div className="text-center animate-fadeIn">
                        <div className="relative w-48 h-48 mx-auto mb-8">
                            <SacredGeometry className="w-full h-full" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="material-symbols-outlined text-6xl text-[var(--accent-gold)]">
                                    auto_awesome
                                </span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-gold">
                            {session?.user ? `Welcome back, ${session.user.name?.split(' ')[0]}` : "Welcome to Trinity"}
                        </h1>
                        <p className="text-gray-400 text-lg mb-12 max-w-md mx-auto">
                            Let&apos;s discover your cosmic blueprint and unlock the secrets of your soul.
                        </p>

                        <div className="flex justify-center">
                            <button
                                onClick={() => setStep(2)}
                                className="btn-primary px-12 py-4 text-lg shadow-neon-purple"
                            >
                                Begin Your Journey
                                <span className="material-symbols-outlined ml-2">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 2: Birth Information */}
                {step === 2 && (
                    <div className="animate-fadeIn">
                        <h2 className="text-3xl font-bold text-center mb-2 text-white">
                            Enter Your Birth Details
                        </h2>
                        <p className="text-gray-400 text-center mb-10">
                            This information helps us calculate your unique cosmic signature.
                        </p>

                        <div className="glass-card rounded-2xl p-8 space-y-6">
                            {/* Name Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Your full name"
                                    className="input-glass"
                                />
                            </div>

                            {/* Birth Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Birth Date
                                </label>
                                <input
                                    type="date"
                                    value={formData.birthDate}
                                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                                    className="input-glass"
                                />
                            </div>

                            {/* Birth Time */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Birth Time <span className="text-gray-500">(optional)</span>
                                </label>
                                <input
                                    type="time"
                                    value={formData.birthTime}
                                    onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                                    className="input-glass"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Knowing your exact birth time enables more accurate readings.
                                </p>
                            </div>

                            {/* Birth City */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Birth City
                                </label>
                                <input
                                    type="text"
                                    value={formData.birthCity}
                                    onChange={(e) => setFormData({ ...formData, birthCity: e.target.value })}
                                    placeholder="City where you were born"
                                    className="input-glass"
                                />
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={!formData.name || !formData.birthDate || isPending}
                                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Calculate My Trinity Score
                                <span className="material-symbols-outlined ml-2">calculate</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Calculating */}
                {step === 3 && (
                    <div className="text-center animate-fadeIn">
                        <div className="relative w-64 h-64 mx-auto mb-8">
                            <SacredGeometry className="w-full h-full animate-spin-slow" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <span className="material-symbols-outlined text-5xl text-[var(--primary)] animate-pulse">
                                        psychology
                                    </span>
                                </div>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold mb-4 text-white">
                            Calculating Your Cosmic DNA...
                        </h2>

                        <div className="space-y-3 text-gray-400">
                            {calculationSteps.map((s, i) => (
                                <p
                                    key={s.text}
                                    className={`flex items-center justify-center gap-2 transition-all ${i <= calculationStep ? 'text-white' : 'text-gray-600'
                                        }`}
                                >
                                    <span className={`material-symbols-outlined ${i === calculationStep ? 'animate-pulse text-[var(--primary)]' : ''}`}>
                                        {i < calculationStep ? 'check_circle' : s.icon}
                                    </span>
                                    {s.text}
                                </p>
                            ))}
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-8 max-w-xs mx-auto">
                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-cyan)] transition-all duration-1000"
                                    style={{ width: `${((calculationStep + 1) / 3) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
        </div>
    );
}
