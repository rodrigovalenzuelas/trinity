// Compatibility Page with Real Calculations
"use client";

import { useState, useEffect, useTransition } from "react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui";
import { getCompatibilityAnalysis, getTrinityAnalysis } from "@/lib/actions";
import type { TrinityAnalysis, CompatibilityAnalysis, RelationshipType } from "@/lib/mystic-engine";
import { useSession } from "@/lib/auth/client";
import Link from "next/link";

// Zodiac emojis
const zodiacEmojis: Record<string, string> = {
    "Aries": "♈", "Tauro": "♉", "Géminis": "♊", "Cáncer": "♋",
    "Leo": "♌", "Virgo": "♍", "Libra": "♎", "Escorpio": "♏",
    "Sagitario": "♐", "Capricornio": "♑", "Acuario": "♒", "Piscis": "♓"
};

// Relationship type keys (translation keys match)
const relationshipKeys: { type: RelationshipType; icon: string; tKey: string; color: string }[] = [
    { type: "partner", icon: "favorite", tKey: "partner", color: "from-pink-500 to-rose-600" },
    { type: "parent", icon: "supervisor_account", tKey: "parent", color: "from-blue-500 to-indigo-600" },
    { type: "child", icon: "child_care", tKey: "child", color: "from-green-500 to-emerald-600" },
    { type: "sibling", icon: "group", tKey: "sibling", color: "from-amber-500 to-orange-600" },
    { type: "friend", icon: "diversity_3", tKey: "friend", color: "from-cyan-500 to-teal-600" },
    { type: "colleague", icon: "work", tKey: "colleague", color: "from-purple-500 to-violet-600" },
];

export default function CompatibilityPage() {
    const t = useTranslations("compatibility");
    const tCommon = useTranslations("common");

    // Get authenticated user's data from the database session
    const { data: session } = useSession();

    // User's data: prefer auth session (DB), fallback to sessionStorage
    const [myName, setMyName] = useState("");
    const [myDate, setMyDate] = useState("");
    const [userDataLoaded, setUserDataLoaded] = useState(false);

    // Partner data
    const [partnerDate, setPartnerDate] = useState("");
    const [partnerName, setPartnerName] = useState("");

    const [relationshipType, setRelationshipType] = useState<RelationshipType>("partner");
    const [userAnalysis, setUserAnalysis] = useState<TrinityAnalysis | null>(null);
    const [partnerAnalysis, setPartnerAnalysis] = useState<TrinityAnalysis | null>(null);
    const [compatibility, setCompatibility] = useState<CompatibilityAnalysis | null>(null);
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState("");

    // Load user data: Auth session (DB) first, sessionStorage as fallback
    useEffect(() => {
        if (session?.user) {
            // Data from the database via better-auth session
            const user = session.user as any;
            const name = user.fullName || user.name || "";
            const birthDate = user.birthDate || "";
            if (name && birthDate) {
                setMyName(name);
                setMyDate(birthDate);
                setUserDataLoaded(true);
                return;
            }
        }

        // Fallback: sessionStorage (for demo/onboarding-only users)
        const userData = sessionStorage.getItem("trinity_user");
        if (userData) {
            const user = JSON.parse(userData);
            setMyName(user.name || "");
            setMyDate(user.birthDate || "");
            setUserDataLoaded(true);
        }
    }, [session]);

    const selectedRelationship = relationshipKeys.find(r => r.type === relationshipType)!;

    const handleCalculate = () => {
        if (!myName || !myDate || !partnerName || !partnerDate) return;
        setError("");

        startTransition(async () => {
            try {
                // Calculate both analyses
                const [myAnalysis, partner] = await Promise.all([
                    getTrinityAnalysis(myDate, myName),
                    getTrinityAnalysis(partnerDate, partnerName),
                ]);

                setUserAnalysis(myAnalysis);
                setPartnerAnalysis(partner);

                // Calculate compatibility
                const result = await getCompatibilityAnalysis(
                    { birthDate: myDate, name: myName },
                    { birthDate: partnerDate, name: partnerName },
                    relationshipType
                );
                setCompatibility(result);
            } catch (err) {
                console.error("Error calculating compatibility:", err);
                setError("Error al calcular. Verifica las fechas e intenta de nuevo.");
            }
        });
    };

    const showResults = compatibility !== null && partnerAnalysis !== null && userAnalysis !== null;

    const canCalculate = myName && myDate && partnerName && partnerDate && !isPending && userDataLoaded;

    const getResultLabel = (score: number) => {
        if (relationshipType === 'partner') {
            return score >= 80 ? t("exceptional") : score >= 60 ? t("strong") : score >= 40 ? t("interesting") : t("growth");
        }
        if (relationshipType === 'parent' || relationshipType === 'child') {
            return score >= 80 ? t("deepBond") : score >= 60 ? t("strongFamily") : score >= 40 ? t("learning") : t("evolving");
        }
        if (relationshipType === 'sibling') {
            return score >= 80 ? t("inseparable") : score >= 60 ? t("strongSibling") : score >= 40 ? t("complementary") : t("uniqueDynamic");
        }
        if (relationshipType === 'friend') {
            return score >= 80 ? t("soulFriends") : score >= 60 ? t("greatFriendship") : score >= 40 ? t("growingFriendship") : t("diversePerspective");
        }
        return score >= 80 ? t("dreamTeam") : score >= 60 ? t("strongSynergy") : score >= 40 ? t("productiveDuo") : t("innovativePairing");
    };

    const connectionLabel = {
        partner: t("soulConnection"),
        parent: t("familyBond"),
        child: t("familyBond"),
        sibling: t("siblingBond"),
        friend: t("friendshipBond"),
        colleague: t("professionalSynergy"),
    }[relationshipType];

    const getScoreColor = (score: number) => {
        if (score >= 80) return "bg-emerald-500";
        if (score >= 60) return "bg-[var(--accent-gold)]";
        if (score >= 40) return "bg-orange-500";
        return "bg-red-500";
    };

    return (
        <>
            {/* Header */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gradient-gold mb-3">
                    {t("title")}
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto">
                    {t("subtitle")}
                </p>
            </div>

            {/* Input Form */}
            <GlassCard className="max-w-2xl mx-auto mb-8" hover={false}>
                {/* Relationship Type Selector */}
                <p className="text-sm text-gray-400 mb-3">{t("relationshipType")}</p>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-6">
                    {relationshipKeys.map((rel) => (
                        <button
                            key={rel.type}
                            onClick={() => {
                                setRelationshipType(rel.type);
                                if (showResults) {
                                    setCompatibility(null);
                                    setPartnerAnalysis(null);
                                    setUserAnalysis(null);
                                }
                            }}
                            className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-300 ${relationshipType === rel.type
                                ? 'bg-white/10 border-white/30 scale-105'
                                : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
                                }`}
                        >
                            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${rel.color} flex items-center justify-center ${relationshipType === rel.type ? 'shadow-lg' : 'opacity-50'
                                }`}>
                                <span className="material-symbols-outlined text-white text-base">{rel.icon}</span>
                            </div>
                            <span className={`text-[11px] font-medium ${relationshipType === rel.type ? 'text-white' : 'text-gray-500'
                                }`}>
                                {t(rel.tKey)}
                            </span>
                        </button>
                    ))}
                </div>

                {/* User info strip (read-only) + Partner inputs */}
                {!userDataLoaded ? (
                    <div className="text-center py-6">
                        <span className="material-symbols-outlined text-4xl text-gray-600 mb-3">account_circle</span>
                        <p className="text-gray-400 mb-4">{t("needsOnboarding")}</p>
                        <Link href="/onboarding" className="btn-primary">
                            <span className="material-symbols-outlined mr-2">rocket_launch</span>
                            {t("goToOnboarding")}
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {/* YOUR DATA — read-only info strip */}
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--primary)]/10 border border-[var(--primary)]/20">
                            <div className="w-10 h-10 rounded-full bg-[var(--primary)]/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-[var(--primary)]">person</span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white">{myName}</p>
                                <p className="text-xs text-gray-400">{new Date(myDate + 'T12:00:00').toLocaleDateString()}</p>
                            </div>
                        </div>

                        {/* Divider with relationship icon */}
                        <div className="flex items-center gap-3">
                            <div className="flex-grow h-px bg-white/10" />
                            <span className="material-symbols-outlined text-[var(--accent-gold)] text-xl">{selectedRelationship.icon}</span>
                            <div className="flex-grow h-px bg-white/10" />
                        </div>

                        {/* PARTNER DATA — editable */}
                        <div>
                            <p className="text-xs font-semibold text-[var(--accent-gold)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">person_add</span>
                                {t("partnerSection", { relation: t(selectedRelationship.tKey).toLowerCase() })}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1.5">{t("name")}</label>
                                    <input
                                        type="text"
                                        value={partnerName}
                                        onChange={(e) => setPartnerName(e.target.value)}
                                        placeholder={t("namePlaceholder", { relation: t(selectedRelationship.tKey).toLowerCase() })}
                                        className="input-glass"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1.5">{t("birthDate")}</label>
                                    <input
                                        type="date"
                                        value={partnerDate}
                                        onChange={(e) => setPartnerDate(e.target.value)}
                                        className="input-glass"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error message */}
                {error && (
                    <p className="text-red-400 text-sm mt-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                    </p>
                )}

                <button
                    onClick={handleCalculate}
                    disabled={!canCalculate}
                    className="w-full btn-primary py-3 mt-5 disabled:opacity-50"
                >
                    {isPending ? (
                        <>
                            <span className="material-symbols-outlined animate-spin mr-2">progress_activity</span>
                            {t("calculating")}
                        </>
                    ) : (
                        <>
                            {t("calculate")}
                            <span className="material-symbols-outlined ml-2">{selectedRelationship.icon}</span>
                        </>
                    )}
                </button>
            </GlassCard>

            {/* Results */}
            {showResults && (
                <div className="max-w-2xl mx-auto space-y-6">
                    {/* Overall Score Banner */}
                    <GlassCard className="relative overflow-hidden" hover={false}>
                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/10 via-transparent to-pink-500/10" />
                        <div className="relative z-10 flex items-center gap-6">
                            <div className={`w-20 h-20 shrink-0 rounded-2xl bg-gradient-to-br ${selectedRelationship.color} flex items-center justify-center shadow-lg`}>
                                <span className="text-2xl font-bold text-white">{compatibility.overall}%</span>
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className="text-lg font-bold text-white">{connectionLabel}</h3>
                                    <span className="text-sm text-[var(--accent-gold)] font-medium">{getResultLabel(compatibility.overall)}</span>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{myName.split(" ")[0]} & {partnerName} • {t(selectedRelationship.tKey)}</p>
                                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${getScoreColor(compatibility.overall)} transition-all duration-1000`}
                                        style={{ width: `${compatibility.overall}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Detailed Analysis Table */}
                    <GlassCard hover={false}>
                        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[var(--accent-gold)]">analytics</span>
                            {t("detailedAnalysis")}
                        </h3>

                        <div className="space-y-0 divide-y divide-white/10">
                            {/* Numerology Row */}
                            <div className="py-4 first:pt-0">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-purple-400 text-lg">calculate</span>
                                        </div>
                                        <span className="text-sm font-semibold text-white">{t("numerology")}</span>
                                    </div>
                                    <span className="text-lg font-bold text-[var(--primary)]">{compatibility.numerology.score}%</span>
                                </div>
                                <div className="ml-11 flex items-center gap-3">
                                    <div className="flex-grow h-1.5 rounded-full bg-white/10 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${getScoreColor(compatibility.numerology.score)} transition-all duration-700`}
                                            style={{ width: `${compatibility.numerology.score}%` }}
                                        />
                                    </div>
                                </div>
                                <p className="ml-11 text-xs text-gray-500 mt-1.5">{compatibility.numerology.insight}</p>
                            </div>

                            {/* Chinese Zodiac Row */}
                            <div className="py-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-[var(--accent-gold)]/20 flex items-center justify-center">
                                            <span className="text-base">{partnerAnalysis.chineseZodiac.animalInfo.emoji}</span>
                                        </div>
                                        <span className="text-sm font-semibold text-white">{t("chineseZodiac")}</span>
                                    </div>
                                    <span className="text-lg font-bold text-[var(--accent-gold)]">{compatibility.chineseZodiac.score}%</span>
                                </div>
                                <div className="ml-11 flex items-center gap-3">
                                    <div className="flex-grow h-1.5 rounded-full bg-white/10 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${getScoreColor(compatibility.chineseZodiac.score)} transition-all duration-700`}
                                            style={{ width: `${compatibility.chineseZodiac.score}%` }}
                                        />
                                    </div>
                                </div>
                                <p className="ml-11 text-xs text-gray-500 mt-1.5">{compatibility.chineseZodiac.insight}</p>
                            </div>

                            {/* Western Zodiac Row */}
                            <div className="py-4 last:pb-0">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                                            <span className="text-base">{zodiacEmojis[partnerAnalysis.westernZodiac.sign] || "♏"}</span>
                                        </div>
                                        <span className="text-sm font-semibold text-white">{t("westernZodiac")}</span>
                                    </div>
                                    <span className="text-lg font-bold text-[var(--accent-cyan)]">{compatibility.westernZodiac.score}%</span>
                                </div>
                                <div className="ml-11 flex items-center gap-3">
                                    <div className="flex-grow h-1.5 rounded-full bg-white/10 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${getScoreColor(compatibility.westernZodiac.score)} transition-all duration-700`}
                                            style={{ width: `${compatibility.westernZodiac.score}%` }}
                                        />
                                    </div>
                                </div>
                                <p className="ml-11 text-xs text-gray-500 mt-1.5">{compatibility.westernZodiac.insight}</p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Profile Comparison Table */}
                    <GlassCard hover={false}>
                        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[var(--primary)]">compare_arrows</span>
                            {t("profileComparison")}
                        </h3>

                        <div className="overflow-hidden rounded-xl border border-white/10">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-white/5">
                                        <th className="text-left text-gray-400 font-medium py-3 px-4"></th>
                                        <th className="text-center text-[var(--primary)] font-semibold py-3 px-4">{myName.split(" ")[0]}</th>
                                        <th className="text-center text-[var(--accent-gold)] font-semibold py-3 px-4">{partnerName}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    <tr>
                                        <td className="py-3 px-4 text-gray-400">{t("sunSign")}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">
                                            {zodiacEmojis[userAnalysis.westernZodiac.sign] || ""} {userAnalysis.westernZodiac.sign}
                                        </td>
                                        <td className="py-3 px-4 text-center text-white font-medium">
                                            {zodiacEmojis[partnerAnalysis.westernZodiac.sign] || ""} {partnerAnalysis.westernZodiac.sign}
                                        </td>
                                    </tr>
                                    <tr className="bg-white/[0.02]">
                                        <td className="py-3 px-4 text-gray-400">{t("element")}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{userAnalysis.westernZodiac.element}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{partnerAnalysis.westernZodiac.element}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-4 text-gray-400">{t("chineseAnimal")}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">
                                            {userAnalysis.chineseZodiac.animalInfo.emoji} {userAnalysis.chineseZodiac.animal}
                                        </td>
                                        <td className="py-3 px-4 text-center text-white font-medium">
                                            {partnerAnalysis.chineseZodiac.animalInfo.emoji} {partnerAnalysis.chineseZodiac.animal}
                                        </td>
                                    </tr>
                                    <tr className="bg-white/[0.02]">
                                        <td className="py-3 px-4 text-gray-400">{t("lifePath")}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{userAnalysis.numerology.lifePath.number}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{partnerAnalysis.numerology.lifePath.number}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-4 text-gray-400">{t("quality")}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{userAnalysis.westernZodiac.signInfo.characteristics[0]}</td>
                                        <td className="py-3 px-4 text-center text-white font-medium">{partnerAnalysis.westernZodiac.signInfo.characteristics[0]}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>

                    {/* Calculate Another button */}
                    <div className="text-center pb-4">
                        <button
                            onClick={() => {
                                setCompatibility(null);
                                setPartnerAnalysis(null);
                                setUserAnalysis(null);
                                setPartnerName("");
                                setPartnerDate("");
                            }}
                            className="btn-glass"
                        >
                            <span className="material-symbols-outlined mr-2">refresh</span>
                            {t("calculateAnother")}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
