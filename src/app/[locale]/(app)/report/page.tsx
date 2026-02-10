/**
 * Reporte Maestro - Full Cosmic Blueprint
 */
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui";
import type { TrinityAnalysis } from "@/lib/mystic-engine";
import { MasterHero } from "@/components/dashboard/MasterHero";
import { HarmonyGrid } from "@/components/dashboard/HarmonyGrid";
import { BornTalent } from "@/components/dashboard/BornTalent";
import { CosmicIdentity } from "@/components/dashboard/CosmicIdentity";

export default function ReportPage() {
    const t = useTranslations('report');
    const td = useTranslations('dashboard');
    const [analysis, setAnalysis] = useState<TrinityAnalysis | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            const cachedAnalysis = sessionStorage.getItem("trinity_analysis");
            if (cachedAnalysis) {
                setAnalysis(JSON.parse(cachedAnalysis));
            }
            setLoading(false);
        };
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin-slow text-[var(--primary)]">
                    <span className="material-symbols-outlined text-6xl select-none !normal-case">all_inclusive</span>
                </div>
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-400">No hay datos disponibles para generar el reporte.</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-24">
            {/* Report Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/10 pb-8">
                <div>
                    <h1 className="text-5xl font-black text-white tracking-tighter mb-2">{t('title')}</h1>
                    <p className="text-[var(--accent-gold)] font-bold uppercase tracking-[0.3em] text-sm">{t('subtitle')}</p>
                </div>
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-bold flex items-center gap-2 transition-all">
                    <span className="material-symbols-outlined select-none !normal-case">download</span>
                    {t('downloadPdf')}
                </button>
            </div>

            {/* Core Identity Section */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)]">1</span>
                    {t('coreIdentity')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <CosmicIdentity
                            westernZodiac={analysis.westernZodiac}
                            chineseZodiac={analysis.chineseZodiac}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <MasterHero
                            lifePathNumber={analysis.numerology.lifePath.number}
                            meaningTitle={analysis.numerology.lifePath.meaning.title}
                            overallScore={analysis.trinityScore.overall}
                        />
                    </div>
                </div>
            </section>

            {/* In-depth Numerology Blueprint */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[var(--accent-gold)]/20 flex items-center justify-center text-[var(--accent-gold)]">2</span>
                    {t('lifeBlueprint')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BornTalent
                        day={analysis.numerology.birthDay}
                        title={analysis.numerology.birthdayMeaning.title}
                        description={analysis.numerology.birthdayMeaning.description}
                    />
                    <GlassCard className="p-6 space-y-4">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-[var(--primary)] select-none !normal-case">psychology</span>
                            {td('numbers.expression')}
                        </h3>
                        <p className="text-4xl font-black text-white">{analysis.numerology.expression}</p>
                        <p className="text-sm text-gray-400 leading-relaxed">Representa tus talentos naturales y lo que has venido a manifestar en el mundo material.</p>
                    </GlassCard>
                    <GlassCard className="p-6 space-y-4">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-[var(--accent-cyan)] select-none !normal-case">favorite</span>
                            {td('numbers.soulUrge')}
                        </h3>
                        <p className="text-4xl font-black text-white">{analysis.numerology.soul}</p>
                        <p className="text-sm text-gray-400 leading-relaxed">Indica los deseos más profundos de tu corazón y lo que realmente te motiva en la vida.</p>
                    </GlassCard>
                </div>

                <HarmonyGrid
                    friendly={analysis.numerology.friendlyNumbers}
                    enemy={analysis.numerology.enemyNumbers}
                />
            </section>

            {/* Methodology & Verification */}
            <section className="p-10 rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent space-y-8">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-black text-white">{t('masterMethodology')}</h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Vibrational Alignment Verification</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <h4 className="text-[var(--primary)] font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined select-none !normal-case">check_circle</span>
                            Zodiacal Resonance
                        </h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Su signo de {analysis.westernZodiac.sign} en combinación con el {analysis.chineseZodiac.animal} de {analysis.chineseZodiac.element}
                            crea una firma energética de tipo {analysis.chineseZodiac.yinYang}. Esto se traduce en una personalidad con gran capacidad de {analysis.westernZodiac.element === 'Fuego' ? 'acción y liderazgo' : 'análisis y estabilidad'}.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-[var(--accent-gold)] font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined select-none !normal-case">verified</span>
                            Life Path Validation
                        </h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            El análisis del Camino de Vida con valor {analysis.numerology.lifePath.number} confirma su misión principal.
                            {[11, 22, 33].includes(analysis.numerology.lifePath.number) && " Al ser un Número Maestro, el potencial de impacto es exponencial, requiriendo mayor disciplina y enfoque espiritual."}
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
