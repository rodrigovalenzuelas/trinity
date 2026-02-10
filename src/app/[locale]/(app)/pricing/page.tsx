// Pricing Page
import { GlassCard } from "@/components/ui";
import Link from "next/link";

const plans = [
    {
        name: "Cosmic Explorer",
        price: "Free",
        period: "",
        description: "Start your cosmic journey",
        features: [
            "Basic Trinity Score",
            "Daily Horoscope",
            "Life Path Number",
            "Limited Compatibility (3/month)",
        ],
        cta: "Current Plan",
        highlighted: false,
        badge: null,
    },
    {
        name: "Stellar Voyager",
        price: "$9.99",
        period: "/month",
        yearlyPrice: "$79/year (save 34%)",
        description: "Unlock your full potential",
        features: [
            "Full Trinity Score Analysis",
            "Detailed Birth Chart",
            "Unlimited Compatibility",
            "Moon Phase Rituals",
            "Personalized Predictions",
            "Priority Support",
        ],
        cta: "Start Your Journey",
        highlighted: true,
        badge: "Most Popular",
    },
    {
        name: "Cosmic Master",
        price: "$199",
        period: " one-time",
        description: "Lifetime cosmic mastery",
        features: [
            "Everything in Stellar Voyager",
            "Exclusive Cosmic Events",
            "Advanced Transit Forecasts",
            "AI Astrologer Chat (Celeste)",
            "Early Feature Access",
            "No Ads Forever",
        ],
        cta: "Achieve Mastery",
        highlighted: false,
        badge: "Lifetime",
    },
];

const benefits = [
    { icon: "auto_awesome", label: "Deep Insights" },
    { icon: "wb_sunny", label: "Daily Guidance" },
    { icon: "dark_mode", label: "Moon Rituals" },
    { icon: "all_inclusive", label: "Unlimited Access" },
];

export default function PricingPage() {
    return (
        <>
            {/* Header */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
                    Unlock Your Full Cosmic Potential
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto">
                    Choose the journey that resonates with your soul
                </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative ${plan.highlighted ? 'md:-mt-4 md:mb-4' : ''}`}
                    >
                        {plan.badge && (
                            <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold ${plan.highlighted
                                ? 'bg-[var(--accent-gold)] text-black'
                                : 'bg-[var(--primary)] text-white'
                                }`}>
                                {plan.badge}
                            </div>
                        )}
                        <GlassCard
                            className={`h-full flex flex-col ${plan.highlighted
                                ? 'ring-2 ring-[var(--accent-gold)] shadow-neon-gold'
                                : ''
                                }`}
                            hover={false}
                        >
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                <div className="mb-2">
                                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                                    <span className="text-gray-400">{plan.period}</span>
                                </div>
                                {plan.yearlyPrice && (
                                    <p className="text-sm text-[var(--accent-gold)]">{plan.yearlyPrice}</p>
                                )}
                                <p className="text-sm text-gray-400 mt-2">{plan.description}</p>
                            </div>

                            <ul className="space-y-3 mb-8 flex-grow">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                                        <span className="material-symbols-outlined text-[var(--accent-cyan)] text-lg">
                                            check_circle
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3 rounded-xl font-bold transition-all ${plan.highlighted
                                    ? 'bg-[var(--accent-gold)] text-black hover:bg-[var(--accent-gold)]/90'
                                    : plan.cta === "Current Plan"
                                        ? 'bg-white/10 text-gray-400 cursor-default'
                                        : 'btn-primary'
                                    }`}
                            >
                                {plan.cta}
                            </button>
                        </GlassCard>
                    </div>
                ))}
            </div>

            {/* Benefits Row */}
            <div className="flex flex-wrap justify-center gap-8 mb-16">
                {benefits.map((benefit) => (
                    <div key={benefit.label} className="flex items-center gap-2 text-gray-400">
                        <span className="material-symbols-outlined text-[var(--primary)]">
                            {benefit.icon}
                        </span>
                        <span>{benefit.label}</span>
                    </div>
                ))}
            </div>

            {/* FAQ Section */}
            <GlassCard className="max-w-3xl mx-auto" hover={false}>
                <h2 className="text-2xl font-bold text-white text-center mb-8">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {[
                        { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time." },
                        { q: "Is my payment secure?", a: "Absolutely. We use industry-standard encryption." },
                        { q: "What's included in the Birth Chart?", a: "A detailed analysis of all planetary positions at your birth." },
                    ].map((faq) => (
                        <details key={faq.q} className="group">
                            <summary className="flex items-center justify-between p-4 rounded-lg bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                                <span className="font-medium text-white">{faq.q}</span>
                                <span className="material-symbols-outlined text-gray-400 group-open:rotate-180 transition-transform">
                                    expand_more
                                </span>
                            </summary>
                            <p className="px-4 py-3 text-gray-400 text-sm">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </GlassCard>

            {/* Back to Home */}
            <div className="text-center mt-12">
                <Link href="/" className="text-[var(--primary)] hover:underline">
                    ← Back to Home
                </Link>
            </div>
        </>
    );
}
