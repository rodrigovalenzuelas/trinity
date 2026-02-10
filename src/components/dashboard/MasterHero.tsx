"use client";

import { GlassCard } from "@/components/ui";
import { useTranslations } from "next-intl";

interface MasterHeroProps {
    lifePathNumber: number;
    meaningTitle: string;
    overallScore: number;
}

export function MasterHero({ lifePathNumber, meaningTitle, overallScore }: MasterHeroProps) {
    const t = useTranslations('dashboard');
    const isMaster = [11, 22, 33].includes(lifePathNumber);

    return (
        <GlassCard className={`p-8 relative overflow-hidden text-center md:text-left ${isMaster ? 'animate-pulse-glow border-[var(--accent-gold)]/30' : ''}`} hover={false}>
            <div className="flex flex-col md:flex-row items-center gap-10">
                {/* Luxury Gauge */}
                <div className="relative w-56 h-56 flex-shrink-0 animate-float">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="112" cy="112" r="100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="16" />
                        <circle
                            cx="112" cy="112" r="100" fill="none"
                            stroke="url(#masterHeroGradient)" strokeWidth="16" strokeLinecap="round"
                            strokeDasharray={`${(overallScore / 100) * 628} 628`}
                            className={`transition-all duration-1000 ease-out ${isMaster ? 'drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]' : 'drop-shadow-[0_0_15px_rgba(146,19,236,0.4)]'}`}
                        />
                        <defs>
                            <linearGradient id="masterHeroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor={isMaster ? "var(--accent-gold)" : "var(--primary)"} />
                                <stop offset="100%" stopColor={isMaster ? "#f59e0b" : "var(--accent-cyan)"} />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-6xl font-black ${isMaster ? 'text-gradient-gold drop-shadow-md' : 'text-white'}`}>
                            {lifePathNumber}
                        </span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Live Path</span>
                    </div>

                    {isMaster && (
                        <div className="absolute -top-2 -right-2 bg-[var(--accent-gold)] text-black text-[10px] font-black px-3 py-1 rounded-full shadow-neon-gold animate-bounce">
                            MASTER
                        </div>
                    )}
                </div>

                {/* Text Details */}
                <div className="flex-1 space-y-4">
                    <div className="inline-block px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-[10px] font-bold uppercase tracking-widest mb-2 border border-[var(--primary)]/20">
                        Master Methodology
                    </div>
                    <h2 className={`text-4xl font-black leading-tight ${isMaster ? 'text-gradient-gold' : 'text-white'}`}>
                        {meaningTitle}
                    </h2>
                    <p className="text-gray-400 text-lg max-w-md">
                        Your life path {lifePathNumber} represents the core blueprint of your cosmic journey and spiritual purpose.
                    </p>

                    <div className="pt-4 flex flex-wrap gap-4 justify-center md:justify-start">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 uppercase font-bold">Trinity Score</span>
                            <span className="text-2xl font-bold text-white">{overallScore}</span>
                        </div>
                        <div className="w-[1px] h-10 bg-white/10 hidden md:block"></div>
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 uppercase font-bold">Vibration</span>
                            <span className="text-2xl font-bold text-[var(--accent-cyan)]">{isMaster ? 'High Master' : 'Universal'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--primary)]/5 rounded-full blur-3xl"></div>
        </GlassCard>
    );
}
