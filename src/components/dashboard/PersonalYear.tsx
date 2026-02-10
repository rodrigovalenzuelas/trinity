"use client";

import { GlassCard } from "@/components/ui";

interface PersonalYearProps {
    year: number;
}

const yearMeanings: Record<number, { title: string; desc: string }> = {
    1: { title: "New Beginnings", desc: "Fresh starts, planting seeds, and independence." },
    2: { title: "Patience & Partnerships", desc: "Wait for results, cooperation, and balance." },
    3: { title: "Creative Expression", desc: "Socializing, joy, and expressing yourself." },
    4: { title: "Structure & Work", desc: "Building foundations, discipline, and order." },
    5: { title: "Change & Freedom", desc: "Adventure, pivot points, and new experiences." },
    6: { title: "Love & Harmony", desc: "Family, responsibility, and domestic life." },
    7: { title: "Introspection", desc: "Spiritual growth, study, and solitude." },
    8: { title: "Harvest & Power", desc: "Success, karma, and material results." },
    9: { title: "Completion", desc: "Letting go, endings, and preparation." }
};

export function PersonalYear({ year }: PersonalYearProps) {
    const meaning = yearMeanings[year] || { title: "Cycle Energy", desc: "The current vibration of your personal cycle." };
    const percentage = (year / 9) * 100;

    return (
        <GlassCard className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">
                    Annual Cycle
                </h3>
                <span className="text-xs bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] px-2 py-1 rounded-full font-bold border border-[var(--accent-gold)]/20">
                    Personal Year {year}
                </span>
            </div>

            <div className="space-y-6">
                <div>
                    <h4 className="text-2xl font-black text-white mb-2">{meaning.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed uppercase tracking-tight">
                        {meaning.desc}
                    </p>
                </div>

                {/* Custom Progress Bar */}
                <div className="relative pt-4">
                    <div className="flex justify-between text-[10px] font-bold text-gray-600 mb-2 uppercase tracking-tighter">
                        <span>Cycle Start</span>
                        <span>Final Phase</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                            className="h-full bg-gradient-to-right from-[var(--accent-gold)] to-[#f59e0b] shadow-neon-gold transition-all duration-1000"
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                    <div className="mt-2 text-[9px] text-gray-500 italic">
                        You are currently in year {year} of a 9-year universal cycle.
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}
