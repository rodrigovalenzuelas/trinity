"use client";

import { GlassCard } from "@/components/ui";
import { useTranslations } from "next-intl";

interface HarmonyGridProps {
    friendly: number[];
    enemy: number[];
}

export function HarmonyGrid({ friendly, enemy }: HarmonyGridProps) {
    const t = useTranslations('dashboard');

    return (
        <GlassCard className="p-6">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-[var(--accent-cyan)] select-none !normal-case">hub</span>
                Harmony & Discord
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Harmonious Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-green-400">
                        <span className="material-symbols-outlined text-sm select-none !normal-case">favorite</span>
                        <span className="text-[10px] uppercase font-bold tracking-widest">{t('numbers.friendly')}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {friendly.map(num => (
                            <div key={num} className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-xl font-bold text-green-100 shadow-neon-cyan/20">
                                {num}
                            </div>
                        ))}
                        {friendly.length === 0 && <p className="text-gray-500 text-xs italic">Universal compatibility</p>}
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-tighter">
                        Numbers that amplify your vibration and support your growth.
                    </p>
                </div>

                {/* Discord Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-red-400">
                        <span className="material-symbols-outlined text-sm select-none !normal-case">warning</span>
                        <span className="text-[10px] uppercase font-bold tracking-widest">{t('numbers.enemy')}</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {enemy.map(num => (
                            <div key={num} className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-xl font-bold text-red-100">
                                {num}
                            </div>
                        ))}
                        {enemy.length === 0 && <p className="text-gray-500 text-xs italic">No major friction points</p>}
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-tighter">
                        Vibrations that may present challenges or require mindful boundaries.
                    </p>
                </div>
            </div>
        </GlassCard>
    );
}
