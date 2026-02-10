"use client";

import { GlassCard } from "@/components/ui";

interface BornTalentProps {
    day: number;
    title: string;
    description: string;
}

export function BornTalent({ day, title, description }: BornTalentProps) {
    return (
        <GlassCard className="p-6 h-full flex flex-col justify-center border-l-2 border-l-[var(--accent-cyan)]">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-cyan)]/10 flex items-center justify-center text-[var(--accent-cyan)] font-black text-xl">
                    {day}
                </div>
                <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Born Talent</h3>
                    <p className="text-lg font-black text-white">{title}</p>
                </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed uppercase tracking-tighter">
                {description}
            </p>

            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                <span className="material-symbols-outlined text-[var(--accent-cyan)] text-xs select-none !normal-case">star</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Innate Gift Activation</span>
            </div>
        </GlassCard>
    );
}
