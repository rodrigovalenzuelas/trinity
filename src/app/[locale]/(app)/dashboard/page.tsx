// Dashboard Page - Trinity Score Results with Real Data
"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui";
import { getTrinityAnalysis } from "@/lib/actions";
import type { TrinityAnalysis, CalculationBreakdown } from "@/lib/mystic-engine";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { CosmicIdentity } from "@/components/dashboard/CosmicIdentity";
import { MasterHero } from "@/components/dashboard/MasterHero";
import { HarmonyGrid } from "@/components/dashboard/HarmonyGrid";
import { PersonalYear } from "@/components/dashboard/PersonalYear";
import { BornTalent } from "@/components/dashboard/BornTalent";


/**
 * Reusable breakdown component that shows calculation steps
 */
function BreakdownPanel({
    breakdown,
    methodDescription,
    inputLabel,
    t
}: {
    breakdown: CalculationBreakdown;
    methodDescription: string;
    inputLabel: string;
    t: ReturnType<typeof useTranslations>;
}) {
    return (
        <div className="mt-3 p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 animate-in slide-in-from-top-2 duration-300">
            {/* Method explanation */}
            <p className="text-xs text-gray-400 italic flex items-start gap-2">
                <span className="material-symbols-outlined text-sm text-[var(--accent-gold)] shrink-0 mt-0.5 select-none !normal-case">info</span>
                {methodDescription}
            </p>

            {/* Raw input */}
            <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">{inputLabel}:</span>
                <code className="bg-white/10 px-2 py-0.5 rounded text-[var(--accent-cyan)] font-mono text-xs">
                    {breakdown.rawValues}
                </code>
            </div>

            {/* Calculation chain */}
            <div className="bg-black/30 rounded-lg p-3 space-y-1">
                <p className="text-[11px] text-gray-500 uppercase tracking-wider mb-2 font-semibold">{t('numbers.reduction')}</p>
                <p className="text-xs text-gray-300 font-mono tracking-wide">
                    {breakdown.method}
                </p>
                {breakdown.steps.map((step, i) => (
                    <div key={i} className="text-xs text-gray-400 font-mono flex items-center gap-2">
                        <span className="text-[var(--primary)]">→</span>
                        <span>{step.input}</span>
                        <span className="text-gray-600">=</span>
                        <span className={step.isMaster ? "text-[var(--accent-gold)] font-bold" : "text-white"}>
                            {step.result}
                        </span>
                        {step.isMaster && (
                            <span className="text-[9px] bg-[var(--accent-gold)]/20 text-[var(--accent-gold)] px-1.5 py-0.5 rounded-full">
                                {t('numbers.masterNumber')}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            {/* Final result */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-xs text-gray-400">{t('numbers.result')}:</span>
                <span className="text-lg font-bold text-[var(--primary)]">{breakdown.finalNumber}</span>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    const t = useTranslations('dashboard');
    const tCommon = useTranslations('common');
    const tDays = useTranslations('days');
    const tQualities = useTranslations('qualities');
    const tColors = useTranslations('colors');
    const tGems = useTranslations('gems');

    const [analysis, setAnalysis] = useState<TrinityAnalysis | null>(null);
    const [userName, setUserName] = useState("Cosmic Traveler");
    const [loading, setLoading] = useState(true);

    // Track which sections have their breakdowns open
    const [openBreakdowns, setOpenBreakdowns] = useState<Record<string, boolean>>({});

    const toggleBreakdown = (key: string) => {
        setOpenBreakdowns(prev => ({ ...prev, [key]: !prev[key] }));
    };

    useEffect(() => {
        const loadAnalysis = async () => {
            const cachedAnalysis = sessionStorage.getItem("trinity_analysis");
            const userData = sessionStorage.getItem("trinity_user");

            if (cachedAnalysis) {
                const parsed = JSON.parse(cachedAnalysis);
                // GG33: Verify new fields exist
                if (parsed.numerology && parsed.numerology.birthdayMeaning) {
                    setAnalysis(parsed);
                    if (userData) {
                        const user = JSON.parse(userData);
                        setUserName(user.name.split(" ")[0]);
                    }
                    setLoading(false);
                    return;
                }
            }

            if (userData) {
                const user = JSON.parse(userData);
                setUserName(user.name.split(" ")[0]);
                try {
                    const result = await getTrinityAnalysis(user.birthDate, user.name);
                    setAnalysis(result);
                    sessionStorage.setItem("trinity_analysis", JSON.stringify(result));
                } catch (error) {
                    console.error("Error loading analysis:", error);
                }
            } else {
                const demoAnalysis = await getTrinityAnalysis("1990-11-15", "Demo User");
                setAnalysis(demoAnalysis);
            }

            setLoading(false);
        };

        loadAnalysis();
    }, []);

    // Get translated day name
    const getDayName = (dayIndex: number) => {
        const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        return tDays(days[dayIndex] as 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday');
    };

    // Get element quality translation
    const getElementQuality = (element: string) => {
        const elementMap: Record<string, 'fire' | 'earth' | 'air' | 'water'> = {
            'Fuego': 'fire', 'Tierra': 'earth', 'Aire': 'air', 'Agua': 'water'
        };
        const key = elementMap[element] || 'fire';
        return tQualities(key);
    };

    // Get element color translation
    const getElementColor = (element: string) => {
        const elementMap: Record<string, 'fire' | 'earth' | 'air' | 'water'> = {
            'Fuego': 'fire', 'Tierra': 'earth', 'Aire': 'air', 'Agua': 'water'
        };
        const key = elementMap[element] || 'fire';
        return tColors(key);
    };

    // Get gem translation based on zodiac sign
    const getGem = (sign: string): string => {
        const gemMap: Record<string, 'ruby' | 'emerald' | 'sapphire' | 'pearl' | 'diamond' | 'topaz' | 'onyx' | 'amethyst'> = {
            'Aries': 'ruby', 'Escorpio': 'ruby',
            'Tauro': 'emerald', 'Libra': 'emerald',
            'Géminis': 'sapphire', 'Virgo': 'sapphire',
            'Cáncer': 'pearl', 'Piscis': 'pearl',
            'Leo': 'diamond',
            'Sagitario': 'topaz',
            'Capricornio': 'onyx',
            'Acuario': 'amethyst'
        };
        const key = gemMap[sign] || 'amethyst';
        return tGems(key);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="animate-spin-slow text-[var(--primary)]">
                        <span className="material-symbols-outlined text-6xl select-none !normal-case">all_inclusive</span>
                    </div>
                    <p className="mt-4 text-gray-400">{tCommon('loading')}</p>
                </div>
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <p className="text-gray-400 mb-4">{tCommon('error')}</p>
                    <Link href="/onboarding" className="btn-primary">
                        {tCommon('next')}
                    </Link>
                </div>
            </div>
        );
    }

    const { numerology, westernZodiac, chineseZodiac, trinityScore } = analysis;

    // Category translations
    const categoryLabels: Record<string, string> = {
        love: t('lifeAreas.love'),
        career: t('lifeAreas.career'),
        health: t('lifeAreas.health'),
        wealth: t('lifeAreas.wealth'),
        spirituality: t('lifeAreas.spirituality'),
    };

    return (
        <>
            {/* Welcome Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">
                    {t('welcome', { name: userName })}
                </h1>
                <p className="text-gray-400">{t('overview')}</p>
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Left Column: Cosmic Identity (lg:col-span-3) */}
                <aside className="lg:col-span-3 order-2 lg:order-1">
                    <CosmicIdentity
                        westernZodiac={{
                            sign: westernZodiac.sign,
                            element: westernZodiac.element
                        }}
                        chineseZodiac={{
                            animal: chineseZodiac.animal,
                            element: chineseZodiac.element,
                            yinYang: chineseZodiac.yinYang
                        }}
                    />
                </aside>

                {/* Center Column: Master Hero & Main Stats (lg:col-span-6) */}
                <main className="lg:col-span-6 space-y-8 order-1 lg:order-2">
                    <MasterHero
                        lifePathNumber={numerology.lifePath.number}
                        meaningTitle={numerology.lifePath.meaning.title}
                        overallScore={trinityScore.overall}
                    />

                    <HarmonyGrid
                        friendly={numerology.friendlyNumbers || []}
                        enemy={numerology.enemyNumbers || []}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <BornTalent
                            day={numerology.birthDay || numerology.lifePath.number} // Fallback
                            title={numerology.birthdayMeaning?.title || "Natural Gift"}
                            description={numerology.birthdayMeaning?.description || ""}
                        />

                        {/* Summary of other numbers */}
                        <GlassCard className="p-6">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Core Vibrations</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">{t('numbers.expression')}</span>
                                    <span className="text-lg font-bold text-white">{numerology.expression}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">{t('numbers.soulUrge')}</span>
                                    <span className="text-lg font-bold text-pink-400">{numerology.soul}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 uppercase">{t('numbers.personality')}</span>
                                    <span className="text-lg font-bold text-blue-400">{numerology.personality}</span>
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </main>

                {/* Right Column: Cycle & Daily (lg:col-span-3) */}
                <aside className="lg:col-span-3 space-y-8 order-3">
                    <PersonalYear year={numerology.personalYear || 1} />

                    {/* Daily Wisdom Card (Refined) */}
                    <GlassCard className="p-6 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent-cyan)]/10 border-t border-t-[var(--primary)]/30">
                        <div className="w-10 h-10 rounded-full bg-[var(--primary)]/20 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-[var(--primary)] text-xl select-none !normal-case">lightbulb</span>
                        </div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-3">{t('wisdom.title')}</h3>
                        <p className="text-xs text-gray-300 leading-relaxed uppercase tracking-tighter italic">
                            {trinityScore.insights[0]}
                        </p>
                    </GlassCard>
                </aside>
            </div>

        </>
    );
}
