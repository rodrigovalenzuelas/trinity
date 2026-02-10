/**
 * Lectura Cósmica Diaria - Deep dive into the current day's vibration
 */
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui";
import { getDailyInsight } from "@/lib/actions";
import type { TrinityAnalysis } from "@/lib/mystic-engine";

// Zodiac emojis
const zodiacEmojis: Record<string, string> = {
    "Aries": "♈", "Tauro": "♉", "Géminis": "♊", "Cáncer": "♋",
    "Leo": "♌", "Virgo": "♍", "Libra": "♎", "Escorpio": "♏",
    "Sagitario": "♐", "Capricornio": "♑", "Acuario": "♒", "Piscis": "♓"
};

export default function DailyReadingPage() {
    const t = useTranslations('dailyReading');
    const td = useTranslations('dashboard');
    const [analysis, setAnalysis] = useState<TrinityAnalysis | null>(null);
    const [dailyInsight, setDailyInsight] = useState<{
        personalYear: number;
        universalDay: number;
        dailyEnergy: string;
        luckyNumber: number;
        mantra: string;
    } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const cachedAnalysis = sessionStorage.getItem("trinity_analysis");
            const userData = sessionStorage.getItem("trinity_user");

            if (cachedAnalysis) {
                setAnalysis(JSON.parse(cachedAnalysis));
            }

            if (userData) {
                const user = JSON.parse(userData);
                const insight = await getDailyInsight(user.birthDate);
                setDailyInsight(insight);
            } else {
                // Fallback demo data
                const insight = await getDailyInsight("1990-11-15");
                setDailyInsight(insight);
            }

            setLoading(false);
        };

        loadData();
    }, []);

    const today = new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="animate-spin-slow text-[var(--primary)]">
                        <span className="material-symbols-outlined text-6xl select-none !normal-case">all_inclusive</span>
                    </div>
                    <p className="mt-4 text-gray-400">{td('trinityScore.title')}...</p>
                </div>
            </div>
        );
    }

    const personalYear = dailyInsight?.personalYear || 1;
    const zodiacSign = analysis?.westernZodiac.sign || "Escorpio";

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="text-center space-y-4">
                <div className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] text-xs font-bold uppercase tracking-widest">
                    Vibe: {today}
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                    {t('title')}
                </h1>
                <p className="text-gray-400 text-lg">
                    {t('subtitle')}
                </p>

                <div className="flex justify-center gap-4 pt-4">
                    <GlassCard className="px-6 py-3 flex items-center gap-3 border-b-2 border-b-[var(--accent-cyan)]" hover={false}>
                        <span className="text-2xl select-none">{zodiacEmojis[zodiacSign] || "♏"}</span>
                        <span className="font-bold text-white">{zodiacSign}</span>
                    </GlassCard>
                </div>
            </div>

            {/* Daily Vibration Core */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard className="p-6 text-center space-y-2 border-t-2 border-t-[var(--primary)]" hover={false}>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">{t('vibration')}</p>
                    <p className="text-5xl font-black text-[var(--primary)]">{dailyInsight?.universalDay}</p>
                    <div className="pt-2 px-4">
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[var(--primary)] shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)] transition-all duration-1000"
                                style={{ width: `${(dailyInsight?.universalDay || 0) * 11.11}%` }}
                            />
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="p-6 text-center space-y-2 border-t-2 border-t-[var(--accent-gold)]" hover={false}>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">{t('hourOfPower')}</p>
                    <p className="text-5xl font-black text-[var(--accent-gold)]">
                        {((dailyInsight?.universalDay || 0) + 7) % 12 || 12}:00
                    </p>
                    <p className="text-[10px] text-[var(--accent-gold)] font-bold uppercase">Optimal Peak Performance</p>
                </GlassCard>

                <GlassCard className="p-6 text-center space-y-2 border-t-2 border-t-[var(--accent-cyan)]" hover={false}>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Lucky Value</p>
                    <p className="text-5xl font-black text-[var(--accent-cyan)]">{dailyInsight?.luckyNumber}</p>
                    <div className="flex justify-center gap-1 mt-2">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <div
                                key={i}
                                className={`w-1.5 h-1.5 rounded-full ${i < (dailyInsight?.luckyNumber || 0) ? 'bg-[var(--accent-cyan)]' : 'bg-white/10'}`}
                            />
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Daily Forecast and Mantra */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <GlassCard className="p-8 space-y-6" hover={false}>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--primary)]/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[var(--primary)] select-none !normal-case">bolt</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{t('energy')}</h3>
                            <p className="text-xs text-[var(--primary)] font-bold uppercase tracking-widest">Active Vibrational State</p>
                        </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-lg italic">
                        &ldquo;{dailyInsight?.dailyEnergy}&rdquo;
                    </p>
                </GlassCard>

                <GlassCard className="p-8 space-y-6 bg-gradient-to-br from-[var(--primary)]/10 to-transparent" hover={false}>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-gold)]/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[var(--accent-gold)] select-none !normal-case">auto_awesome</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Mantra {td('wisdom.title')}</h3>
                            <p className="text-xs text-[var(--accent-gold)] font-bold uppercase tracking-widest">Daily Affirmation</p>
                        </div>
                    </div>
                    <p className="text-2xl font-black text-white leading-tight">
                        {dailyInsight?.mantra}
                    </p>
                </GlassCard>
            </div>

            {/* Activity Focus */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em] px-2">{t('focus')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { icon: "rocket_launch", label: t('action'), score: 85, color: "var(--accent-cyan)" },
                        { icon: "self_improvement", label: t('reflection'), score: 60, color: "var(--primary)" },
                        { icon: "bed", label: t('rest'), score: 40, color: "var(--accent-gold)" },
                    ].map((activity) => (
                        <GlassCard key={activity.label} className="p-5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined select-none !normal-case" style={{ color: activity.color }}>{activity.icon}</span>
                                <span className="font-bold text-white">{activity.label}</span>
                            </div>
                            <span className="text-xs font-black" style={{ color: activity.color }}>{activity.score}%</span>
                        </GlassCard>
                    ))}
                </div>
            </div>

            {/* Methodology Note */}
            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-center">
                <p className="text-xs text-gray-500 italic max-w-2xl mx-auto">
                    Esta lectura se basa en la Metodología Maestra cruzando tu número de Camino de Vida con la vibración del Día Universal {dailyInsight?.universalDay}.
                </p>
            </div>
        </div>
    );
}
