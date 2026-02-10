"use client";

import { GlassCard } from "@/components/ui";
import { useTranslations } from "next-intl";

interface CosmicIdentityProps {
    westernZodiac: {
        sign: string;
        element: string;
    };
    chineseZodiac: {
        animal: string;
        element: string;
        yinYang: string;
    };
}

// Zodiac sign emojis mapping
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

// Element to icon mapping
const elementIcons: Record<string, string> = {
    // Western
    "Fuego": "local_fire_department", "Tierra": "landscape", "Aire": "air", "Agua": "water_drop",
    "Fire": "local_fire_department", "Earth": "landscape", "Air": "air", "Water": "water_drop",
    // Chinese
    "Madera": "forest", "Metal": "hardware", "Wood": "forest"
};

export function CosmicIdentity({ westernZodiac, chineseZodiac }: CosmicIdentityProps) {
    const t = useTranslations('dashboard');

    const getElementIcon = (element: string) => {
        return elementIcons[element] || "acorn";
    };

    return (
        <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest px-1">
                Cosmic Identity
            </h3>

            {/* Western Zodiac Card */}
            <GlassCard className="p-4 flex items-center gap-4 border-l-2 border-l-[var(--accent-cyan)] overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-[var(--accent-cyan)]/10 flex items-center justify-center text-2xl shrink-0">
                    <span className="select-none normal-case">{zodiacEmojis[westernZodiac.sign] || "♏"}</span>
                </div>
                <div className="min-w-0">
                    <h4 className="font-bold text-white text-lg truncate">{westernZodiac.sign}</h4>
                    <p className="text-xs text-[var(--accent-cyan)] truncate">{westernZodiac.element}</p>
                </div>
            </GlassCard>

            {/* Chinese Zodiac Card */}
            <GlassCard className="p-4 flex items-center gap-4 border-l-2 border-l-[var(--accent-gold)] overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-[var(--accent-gold)]/10 flex items-center justify-center text-2xl shrink-0">
                    <span className="select-none normal-case">{chineseZodiacEmojis[chineseZodiac.animal] || "🐉"}</span>
                </div>
                <div className="min-w-0">
                    <h4 className="font-bold text-white text-lg truncate">{chineseZodiac.animal}</h4>
                    <p className="text-xs text-[var(--accent-gold)] truncate">{chineseZodiac.element} • {chineseZodiac.yinYang}</p>
                </div>
            </GlassCard>

            {/* Element Card */}
            <GlassCard className="p-4 flex items-center gap-4 border-l-2 border-l-[var(--primary)] overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-2xl shrink-0">
                    <span className="material-symbols-outlined text-[var(--primary)] select-none !normal-case">
                        {getElementIcon(westernZodiac.element)}
                    </span>
                </div>
                <div className="min-w-0">
                    <h4 className="font-bold text-white text-lg truncate">{westernZodiac.element}</h4>
                    <p className="text-xs text-[var(--primary)] uppercase tracking-tight truncate">Core Element</p>
                </div>
            </GlassCard>
        </div>
    );
}
