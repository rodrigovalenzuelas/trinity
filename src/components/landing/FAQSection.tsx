// FAQ Section
"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui";

const faqs = [
    {
        question: "What is the Trinity Score?",
        answer: "The Trinity Score is a unique measurement combining Numerology, Western Astrology, and Chinese Zodiac systems. It synthesizes these ancient wisdom traditions into a single 0-100 score that represents your cosmic alignment in various life areas like love, career, health, and spirituality."
    },
    {
        question: "How accurate are the readings?",
        answer: "Our Mystic Engine uses precise astronomical calculations and traditional numerological formulas. The Life Path and zodiac calculations are 100% accurate based on your birth data. The interpretations draw from centuries of astrological wisdom combined with modern data analysis."
    },
    {
        question: "What do I need to get started?",
        answer: "You only need your full birth name (as it appears on your birth certificate) and your date of birth. For more detailed readings, you can optionally provide your birth time and location for precise planetary positions."
    },
    {
        question: "Can I see compatibility with others?",
        answer: "Yes! Our Compatibility Calculator analyzes the cosmic connection between two people. It compares Life Path numbers, zodiac elements, and Chinese zodiac harmony to give you a comprehensive compatibility score with detailed insights."
    },
    {
        question: "Is my data secure?",
        answer: "Absolutely. Your birth data is encrypted and never shared with third parties. We use industry-standard security practices and you can delete your data at any time from your profile settings."
    },
    {
        question: "How often should I check my readings?",
        answer: "While your core numbers (Life Path, zodiac) remain constant, your Personal Year and daily energies change. We recommend checking your Daily Reading each morning for guidance, and revisiting your full profile during significant life transitions."
    },
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-[800px] mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-[var(--accent-cyan)] text-sm uppercase tracking-widest mb-4 block">
                        Got Questions?
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-400">
                        Everything you need to know about Trinity and cosmic readings.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <GlassCard
                            key={index}
                            className="cursor-pointer overflow-hidden"
                            hover={false}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full text-left flex items-center justify-between gap-4"
                            >
                                <h3 className="font-medium text-white">{faq.question}</h3>
                                <span
                                    className={`material-symbols-outlined text-[var(--primary)] transition-transform ${openIndex === index ? 'rotate-180' : ''
                                        }`}
                                >
                                    expand_more
                                </span>
                            </button>

                            <div className={`grid transition-all duration-300 ${openIndex === index ? 'grid-rows-[1fr] mt-4 pt-4 border-t border-white/10' : 'grid-rows-[0fr]'
                                }`}>
                                <div className="overflow-hidden">
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
