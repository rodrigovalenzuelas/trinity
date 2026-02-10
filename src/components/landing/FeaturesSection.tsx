// Features Section Component with Real Images
import Image from "next/image";
import { GlassCard } from "@/components/ui";

const features = [
    {
        icon: "tag",
        title: "Numerology",
        description: "Decode the vibrational frequency of your birth date. Discover your Life Path, Destiny, and Soul Urge numbers that reveal your soul's purpose.",
        image: "/images/numerology.png",
        color: "primary",
        bgColor: "bg-[var(--primary)]/20",
        textColor: "text-[var(--primary)]",
    },
    {
        icon: "star",
        title: "Astrology",
        description: "Align your path with celestial movements. Deep analysis of your natal chart, zodiac sign, and planetary transits guiding your journey.",
        image: "/images/astrology.png",
        color: "cyan",
        bgColor: "bg-[var(--accent-cyan)]/20",
        textColor: "text-[var(--accent-cyan)]",
    },
    {
        icon: "all_inclusive",
        title: "Sacred Trinity",
        description: "The synthesis of Mind, Body, and Spirit analyzed through ancient sacred geometry. Your unique cosmic DNA revealed.",
        image: "/images/sacred-geometry.png",
        color: "gold",
        bgColor: "bg-[var(--accent-gold)]/20",
        textColor: "text-[var(--accent-gold)]",
    },
];

export function FeaturesSection() {
    return (
        <section id="features" className="py-24 px-6 relative">
            <div className="max-w-[1100px] mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-[var(--accent-cyan)] text-sm uppercase tracking-widest mb-4 block">
                        Ancient Wisdom, Modern Technology
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white">
                        The Sacred Triad
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Explore the three pillars of cosmic wisdom that define your essence.
                        Our algorithm synthesizes these ancient arts into a unified score.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <GlassCard key={feature.title} className="group overflow-hidden">
                            {/* Image */}
                            <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                            </div>

                            {/* Icon */}
                            <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4 ${feature.textColor} group-hover:scale-110 transition-transform duration-300`}>
                                <span className="material-symbols-outlined text-2xl">
                                    {feature.icon}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold mb-3 text-white">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
