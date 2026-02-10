"use server";

/**
 * Server Actions for Mystic Engine
 * These functions run on the server and can be called from client components
 */

import {
    generateTrinityAnalysis,
    calculateCompatibility,
    type TrinityAnalysis,
    type CompatibilityAnalysis,
    type RelationshipType,
    lifePathMeanings,
    reduceToSingleDigit,
} from "@/lib/mystic-engine";

/**
 * Get complete Trinity Analysis for a user
 */
export async function getTrinityAnalysis(
    birthDateStr: string,
    fullName: string
): Promise<TrinityAnalysis> {
    const birthDate = new Date(birthDateStr);
    return generateTrinityAnalysis(birthDate, fullName);
}

/**
 * Get compatibility analysis between two people
 */
export async function getCompatibilityAnalysis(
    user1: { birthDate: string; name: string },
    user2: { birthDate: string; name: string },
    relationshipType: RelationshipType = 'partner'
): Promise<CompatibilityAnalysis> {
    const analysis1 = generateTrinityAnalysis(new Date(user1.birthDate), user1.name);
    const analysis2 = generateTrinityAnalysis(new Date(user2.birthDate), user2.name);

    return calculateCompatibility(analysis1, analysis2, relationshipType);
}

/**
 * Get daily insight based on personal year
 */
export async function getDailyInsight(birthDateStr: string): Promise<{
    personalYear: number;
    universalDay: number;
    dailyEnergy: string;
    luckyNumber: number;
    mantra: string;
}> {
    const birthDate = new Date(birthDateStr);
    const today = new Date();

    // Calculate personal year
    // Calculate personal year (GG33: reduce components first, keep master numbers if applicable)
    // Actually for Personal Year GG33 usually follows standard calculation but let's be consistent
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;
    const currentYear = today.getFullYear();

    const personalYear = reduceToSingleDigit(
        reduceToSingleDigit(day) +
        reduceToSingleDigit(month) +
        reduceToSingleDigit(String(currentYear).split('').reduce((acc, d) => acc + parseInt(d), 0))
    );

    // Calculate universal day number
    const todaySum = today.getDate() + (today.getMonth() + 1) + String(currentYear).split('').reduce((acc, d) => acc + parseInt(d), 0);
    const universalDay = reduceToSingleDigit(todaySum);

    // Daily energy based on personal year - GG33 meanings
    const energyLevels: Record<number, string> = {
        1: "Día de inicios y liderazgo. Toma el control y empieza algo nuevo.",
        2: "Día para la diplomacia y la conexión. Escucha y coopera.",
        3: "Día de comunicación y alegría. Expresa tu creatividad y ríe.",
        4: "Día de trabajo duro y orden. Enfócate en la disciplina y estructura.",
        5: "Día de cambios y movimiento. Adapta tu energía y busca libertad.",
        6: "Día de hogar y responsabilidad. Cuida de tu familia y entorno.",
        7: "Día de soledad y análisis. Busca conocimiento y descansa la mente.",
        8: "Día de poder y dinero. Enfócate en negocios y finanzas.",
        9: "Día de cierres y limpieza. Deja ir lo que no sirve.",
    };

    const mantras: Record<number, string> = {
        1: "Yo lidero mi destino con fuerza y visión.",
        2: "Fluyo con la energía femenina de la paz y la unión.",
        3: "Mi voz y mi alegría elevan al mundo.",
        4: "La disciplina construye mi imperio.",
        5: "Abrazo la libertad y el cambio constante.",
        6: "Protejo y nutro a quienes amo.",
        7: "Mi mente es un templo de sabiduría.",
        8: "El dinero y el poder fluyen hacia mí.",
        9: "Suelto el pasado y me preparo para renacer.",
    };

    return {
        personalYear,
        universalDay,
        dailyEnergy: energyLevels[personalYear] || energyLevels[1],
        luckyNumber: (personalYear + universalDay) % 9 || 9,
        mantra: mantras[personalYear] || mantras[1],
    };
}

/**
 * Helper to get Life Path meaning
 */
export async function getLifePathMeaning(lifePathNumber: number) {
    return lifePathMeanings[lifePathNumber] || lifePathMeanings[lifePathNumber % 9 || 9];
}
