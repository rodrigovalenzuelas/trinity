// How It Works Section
import Image from "next/image";
import { GlassCard } from "@/components/ui";

const steps = [
    {
        number: "01",
        title: "Enter Your Birth Details",
        description: "Share your full name and birth date. Our algorithm begins decoding your cosmic signature.",
        icon: "edit_calendar",
    },
    {
        number: "02",
        title: "Mystic Engine Analyzes",
        description: "Our proprietary engine synthesizes Numerology, Western Astrology, and Chinese Zodiac systems.",
        icon: "psychology",
    },
    {
        number: "03",
        title: "Receive Your Trinity Score",
        description: "Get your personalized cosmic blueprint with actionable insights for love, career, health, and more.",
        icon: "auto_awesome",
    },
];

export function HowItWorksSection() {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[var(--primary)]/5 blur-3xl" />
            </div>

            <div className="max-w-[1200px] mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-[var(--primary)] text-sm uppercase tracking-widest mb-4 block">
                        Simple Process
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        How It Works
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Discover your cosmic blueprint in three simple steps. No astrology knowledge required.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={step.number} className="relative">
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-[var(--primary)]/50 to-transparent" />
                            )}

                            <GlassCard className="text-center relative">
                                {/* Step Number */}
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[var(--primary)] text-white text-sm font-bold">
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="w-20 h-20 mx-auto mb-6 mt-4 rounded-full bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent-cyan)]/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-4xl text-[var(--accent-gold)]">
                                        {step.icon}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-3 text-white">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-sm">
                                    {step.description}
                                </p>
                            </GlassCard>
                        </div>
                    ))}
                </div>

                {/* Dashboard Preview */}
                <div className="mt-20 relative">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-white mb-2">
                            Your Personal Dashboard Awaits
                        </h3>
                        <p className="text-gray-400">
                            A beautiful interface to explore all your cosmic insights
                        </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/30 via-[var(--accent-cyan)]/20 to-[var(--accent-gold)]/30 blur-3xl -z-10" />

                        {/* Image Container */}
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <Image
                                src="/images/dashboard-preview.png"
                                alt="Trinity Dashboard Preview"
                                width={1000}
                                height={562}
                                className="w-full h-auto"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
