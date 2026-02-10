/**
 * Fase Lunar - Cosmic Rhythm visualization
 */
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui";
import { getMoonPhase, type MoonPhaseInfo } from "@/lib/lunar";

export default function MoonPhasePage() {
    const t = useTranslations('moonPhase');
    const [moonInfo, setMoonInfo] = useState<MoonPhaseInfo | null>(null);

    useEffect(() => {
        setMoonInfo(getMoonPhase(new Date()));
    }, []);

    if (!moonInfo) return null;

    return (
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
            {/* Header */}
            <div className="text-center space-y-4">
                <div className="inline-block px-4 py-1.5 rounded-full bg-[var(--accent-cyan)]/10 border border-[var(--accent-cyan)]/20 text-[var(--accent-cyan)] text-xs font-bold uppercase tracking-widest">
                    Cosmic Rhythm
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    {t('title')}
                </h1>
                <p className="text-gray-400 text-lg">
                    {t('subtitle')}
                </p>
            </div>

            {/* Moon Visualization */}
            <div className="relative flex justify-center py-12">
                {/* Glow Background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 blur-[80px] rounded-full" />

                <GlassCard className="p-12 rounded-full aspect-square flex flex-col items-center justify-center relative overflow-hidden group" hover={false}>
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent" />
                    <div className="text-8xl md:text-9xl mb-4 transition-transform duration-1000 group-hover:scale-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                        {moonInfo.emoji}
                    </div>
                    <p className="text-2xl font-bold text-white tracking-wide">{moonInfo.name}</p>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">{t('illumination')}: {moonInfo.illumination.toFixed(0)}%</p>
                </GlassCard>
            </div>

            {/* Detailed Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard className="p-8 space-y-6" hover={false}>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-cyan)]/20 flex items-center justify-center text-[var(--accent-cyan)] uppercase font-black text-xs">
                            KM
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{t('age')}</h3>
                            <p className="text-xs text-[var(--accent-cyan)] font-bold uppercase tracking-widest">Lunar Cycle Position</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-5xl font-black text-white">{moonInfo.age.toFixed(1)} <span className="text-xl text-gray-500">días</span></p>
                        <div className="mt-4 h-2 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-white rounded-full transition-all duration-1000"
                                style={{ width: `${(moonInfo.age / 29.5) * 100}%` }}
                            />
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="p-8 space-y-6" hover={false}>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-gold)]/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[var(--accent-gold)] select-none !normal-case">energy_savings_leaf</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Vibración Etérica</h3>
                            <p className="text-xs text-[var(--accent-gold)] font-bold uppercase tracking-widest">Lunar Influence</p>
                        </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed italic">
                        &ldquo;{moonInfo.name === "Luna Llena"
                            ? "Energía en su punto máximo. Momento de manifestación y claridad total."
                            : moonInfo.name === "Luna Nueva"
                                ? "Momento de siembra y nuevos comienzos en la oscuridad fértil."
                                : "Fase de transición, ideal para ajustar planes y mantener el enfoque."}&rdquo;
                    </p>
                </GlassCard>
            </div>

            {/* Methodology Note */}
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-center">
                <p className="text-xs text-gray-500 italic max-w-2xl mx-auto">
                    Los ciclos lunares influyen en la receptividad emocional y el ritmo biológico. Sincronizar tus acciones con la fase {moonInfo.name} potencia tus resultados.
                </p>
            </div>
        </div>
    );
}
