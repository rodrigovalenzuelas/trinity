// Profile & Birth Chart Page with Real Data
"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui";
import type { TrinityAnalysis } from "@/lib/mystic-engine";
import Link from "next/link";

// Zodiac emojis
const zodiacEmojis: Record<string, string> = {
    "Aries": "♈", "Tauro": "♉", "Géminis": "♊", "Cáncer": "♋",
    "Leo": "♌", "Virgo": "♍", "Libra": "♎", "Escorpio": "♏",
    "Sagitario": "♐", "Capricornio": "♑", "Acuario": "♒", "Piscis": "♓"
};

// Chinese zodiac emojis
const chineseZodiacEmojis: Record<string, string> = {
    "Rata": "🐀", "Buey": "🐂", "Tigre": "🐅", "Conejo": "🐇",
    "Dragón": "🐉", "Serpiente": "🐍", "Caballo": "🐴", "Cabra": "🐐",
    "Mono": "🐒", "Gallo": "🐓", "Perro": "🐕", "Cerdo": "🐷"
};

// Element colors
const elementColors: Record<string, string> = {
    "Fuego": "#ef4444", "Tierra": "#22c55e", "Aire": "#a78bfa", "Agua": "#22d3ee",
    "Madera": "#22c55e", "Metal": "#fbbf24"
};

export default function ProfilePage() {
    const [analysis, setAnalysis] = useState<TrinityAnalysis | null>(null);
    const [userName, setUserName] = useState("Cosmic Traveler");
    const [userBirthDate, setUserBirthDate] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cachedAnalysis = sessionStorage.getItem("trinity_analysis");
        const userData = sessionStorage.getItem("trinity_user");

        if (cachedAnalysis) {
            setAnalysis(JSON.parse(cachedAnalysis));
        }
        if (userData) {
            const user = JSON.parse(userData);
            setUserName(user.name);
            setUserBirthDate(new Date(user.birthDate).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
            }));
        }

        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="animate-spin-slow text-[var(--primary)]">
                        <span className="material-symbols-outlined text-6xl">person</span>
                    </div>
                    <p className="mt-4 text-gray-400">Loading your profile...</p>
                </div>
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <p className="text-gray-400 mb-4">No profile data found</p>
                    <Link href="/onboarding" className="btn-primary">
                        Create Your Profile
                    </Link>
                </div>
            </div>
        );
    }

    const { numerology, westernZodiac, chineseZodiac, trinityScore } = analysis;

    const dominantElements = [
        { element: westernZodiac.element, percentage: 45, color: elementColors[westernZodiac.element] },
        { element: chineseZodiac.element, percentage: 30, color: elementColors[chineseZodiac.element] },
        { element: chineseZodiac.yinYang, percentage: 25, color: chineseZodiac.yinYang === "Yin" ? "#a78bfa" : "#fbbf24" },
    ];

    return (
        <>
            {/* Profile Header */}
            <GlassCard className="mb-8 p-8" hover={false}>
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center ring-4 ring-[var(--primary)]/30">
                            <span className="material-symbols-outlined text-5xl text-white">person</span>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[var(--accent-gold)] flex items-center justify-center text-lg font-bold text-black">
                            {numerology.lifePath.number}
                        </div>
                    </div>

                    <div className="text-center md:text-left flex-1">
                        <h1 className="text-2xl font-bold text-white mb-1">{userName}</h1>
                        <p className="text-gray-400 mb-3">Born {userBirthDate}</p>
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            <span className="px-3 py-1 rounded-full bg-[var(--primary)]/20 text-sm text-[var(--primary)]">
                                {zodiacEmojis[westernZodiac.sign]} {westernZodiac.sign} Sun
                            </span>
                            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-sm text-cyan-400">
                                {westernZodiac.element} Element
                            </span>
                            <span className="px-3 py-1 rounded-full bg-[var(--accent-gold)]/20 text-sm text-[var(--accent-gold)]">
                                {chineseZodiacEmojis[chineseZodiac.animal]} {chineseZodiac.animal}
                            </span>
                        </div>
                    </div>

                    <Link href="/onboarding" className="btn-glass">
                        <span className="material-symbols-outlined mr-2">edit</span>
                        Edit Profile
                    </Link>
                </div>
            </GlassCard>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Birth Chart Wheel */}
                <div className="lg:col-span-2">
                    <GlassCard className="p-8" hover={false}>
                        <h2 className="text-xl font-bold text-white mb-6">Your Cosmic Blueprint</h2>

                        <div className="relative aspect-square max-w-lg mx-auto mb-8">
                            <svg viewBox="0 0 400 400" className="w-full h-full">
                                <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                                <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                                <circle cx="200" cy="200" r="100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                                <circle cx="200" cy="200" r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                                {[...Array(12)].map((_, i) => (
                                    <line
                                        key={i}
                                        x1="200"
                                        y1="200"
                                        x2={200 + 190 * Math.cos((i * 30 - 90) * Math.PI / 180)}
                                        y2={200 + 190 * Math.sin((i * 30 - 90) * Math.PI / 180)}
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="1"
                                    />
                                ))}

                                {Object.entries(zodiacEmojis).map(([sign, emoji], i) => {
                                    const angle = (i * 30 - 60) * Math.PI / 180;
                                    const x = 200 + 170 * Math.cos(angle);
                                    const y = 200 + 170 * Math.sin(angle);
                                    const isUserSign = sign === westernZodiac.sign;
                                    return (
                                        <text
                                            key={sign}
                                            x={x}
                                            y={y + 5}
                                            textAnchor="middle"
                                            fill={isUserSign ? "var(--primary)" : "rgba(255,255,255,0.3)"}
                                            fontSize={isUserSign ? "16" : "12"}
                                        >
                                            {emoji}
                                        </text>
                                    );
                                })}

                                <circle cx="260" cy="140" r="15" fill="var(--primary)" />
                                <text x="260" y="146" textAnchor="middle" fill="white" fontSize="16">☉</text>
                                <circle cx="140" cy="260" r="12" fill="var(--accent-gold)" />
                                <text x="140" y="265" textAnchor="middle" fill="black" fontSize="14" fontWeight="bold">
                                    {numerology.lifePath.number}
                                </text>
                                <circle cx="280" cy="240" r="12" fill="var(--accent-cyan)" />
                                <text x="280" y="245" textAnchor="middle" fill="black" fontSize="10">
                                    {chineseZodiacEmojis[chineseZodiac.animal]}
                                </text>
                                <circle cx="200" cy="200" r="8" fill="var(--accent-gold)" />
                            </svg>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[var(--primary)]" />
                                <span className="text-gray-400">Sun Sign</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[var(--accent-gold)]" />
                                <span className="text-gray-400">Life Path</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[var(--accent-cyan)]" />
                                <span className="text-gray-400">Chinese Zodiac</span>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Chart Details */}
                <div className="space-y-6">
                    <GlassCard hover={false}>
                        <h3 className="font-bold text-white mb-4">Quick Stats</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-2xl font-bold text-[var(--primary)]">{numerology.lifePath.number}</p>
                                <p className="text-xs text-gray-400">Life Path</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-2xl">{zodiacEmojis[westernZodiac.sign]}</p>
                                <p className="text-xs text-gray-400">{westernZodiac.sign}</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-2xl">{chineseZodiacEmojis[chineseZodiac.animal]}</p>
                                <p className="text-xs text-gray-400">{chineseZodiac.animal}</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-2xl font-bold text-[var(--accent-gold)]">{trinityScore.overall}</p>
                                <p className="text-xs text-gray-400">Trinity Score</p>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard hover={false}>
                        <h3 className="font-bold text-white mb-4">Numerology Profile</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Life Path</span>
                                <span className="text-xl font-bold text-[var(--primary)]">{numerology.lifePath.number}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Expression</span>
                                <span className="text-xl font-bold text-purple-400">{numerology.expression}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Soul Urge</span>
                                <span className="text-xl font-bold text-pink-400">{numerology.soul}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Personality</span>
                                <span className="text-xl font-bold text-cyan-400">{numerology.personality}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Personal Year</span>
                                <span className="text-xl font-bold text-[var(--accent-gold)]">{numerology.personalYear}</span>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard hover={false}>
                        <h3 className="font-bold text-white mb-4">Energy Makeup</h3>
                        <div className="space-y-3">
                            {dominantElements.map((el) => (
                                <div key={el.element}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-400">{el.element}</span>
                                        <span className="text-white">{el.percentage}%</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all"
                                            style={{ width: `${el.percentage}%`, backgroundColor: el.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard hover={false}>
                        <h3 className="font-bold text-white mb-2">
                            Life Path {numerology.lifePath.number}: {numerology.lifePath.meaning.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-3">
                            {numerology.lifePath.meaning.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {numerology.lifePath.meaning.keywords.map((keyword) => (
                                <span
                                    key={keyword}
                                    className="px-2 py-1 rounded-full bg-[var(--primary)]/20 text-xs text-[var(--primary)]"
                                >
                                    {keyword}
                                </span>
                            ))}
                        </div>
                    </GlassCard>
                </div>
            </div>
        </>
    );
}
