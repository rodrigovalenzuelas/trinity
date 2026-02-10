/**
 * AstroTrinity - Motor Unificado
 * 
 * Combina los tres sistemas (Numerología, Zodíaco Chino, Zodíaco Occidental)
 * para generar el Trinity Score y análisis integrado.
 */

import {
    generateNumerologyAnalysis,
    type NumerologyAnalysis,
    lifePathMeanings,
    gg33FriendlyEnemyNumbers
} from './numerology';

import {
    generateChineseZodiacAnalysis,
    type ChineseZodiacAnalysis
} from './chinese-zodiac';

import {
    generateWesternZodiacAnalysis,
    type WesternZodiacAnalysis
} from './western-zodiac';

// Re-exportar todo
export * from './numerology';
export * from './chinese-zodiac';
export * from './western-zodiac';

/**
 * Análisis Trinity completo
 */
export interface TrinityAnalysis {
    numerology: NumerologyAnalysis;
    chineseZodiac: ChineseZodiacAnalysis;
    westernZodiac: WesternZodiacAnalysis;
    trinityScore: TrinityScore;
}

/**
 * Trinity Score - Puntajes combinados
 * Ponderación: Numerología (50%) + China (30%) + Occidental (20%)
 */
export interface TrinityScore {
    overall: number; // 0-100
    categories: {
        love: number;
        career: number;
        health: number;
        wealth: number;
        spirituality: number;
    };
    insights: string[];
}

/**
 * Calcula el Trinity Score basado en los tres análisis
 */
function calculateTrinityScore(
    numerology: NumerologyAnalysis,
    chineseZodiac: ChineseZodiacAnalysis,
    westernZodiac: WesternZodiacAnalysis
): TrinityScore {
    const insights: string[] = [];

    // Base score para asegurar que nadie tenga un score "deprimente"
    const baseScore = 45;

    // Número de vida influye en todas las áreas (1-9 = 5-45 puntos adicionales)
    const lifePathBonus = (numerology.lifePath.number % 9 || 9) * 5;

    // El elemento chino influye en salud y riqueza
    const chineseElementBonus = {
        'Madera': { health: 12, wealth: 8, base: 5 },
        'Fuego': { health: 8, wealth: 15, base: 8 },
        'Tierra': { health: 15, wealth: 15, base: 10 },
        'Metal': { health: 10, wealth: 18, base: 7 },
        'Agua': { health: 18, wealth: 12, base: 6 },
    }[chineseZodiac.element] || { health: 10, wealth: 10, base: 5 };

    // El elemento occidental influye en amor y carrera
    const westernElementBonus = {
        'Fuego': { love: 12, career: 18, spirituality: 10 },
        'Tierra': { love: 15, career: 15, spirituality: 12 },
        'Aire': { love: 18, career: 12, spirituality: 15 },
        'Agua': { love: 20, career: 10, spirituality: 18 },
    }[westernZodiac.element] || { love: 15, career: 15, spirituality: 12 };

    // Calcular categorías con base score elevado
    const categories = {
        love: Math.min(98, Math.round(
            baseScore +
            lifePathBonus * 0.4 +
            westernElementBonus.love +
            (numerology.soul % 9 || 9) * 1.5
        )),
        career: Math.min(98, Math.round(
            baseScore +
            lifePathBonus * 0.5 +
            westernElementBonus.career +
            (numerology.expression % 9 || 9) * 1.2
        )),
        health: Math.min(98, Math.round(
            baseScore +
            lifePathBonus * 0.3 +
            chineseElementBonus.health +
            (numerology.birthDay % 9 || 9) * 1.5
        )),
        wealth: Math.min(98, Math.round(
            baseScore +
            lifePathBonus * 0.4 +
            chineseElementBonus.wealth +
            (numerology.personalYear % 9 || 9) * 1.8
        )),
        spirituality: Math.min(98, Math.round(
            baseScore +
            lifePathBonus * 0.6 +
            westernElementBonus.spirituality +
            (numerology.soul % 9 || 9) * 1.8
        )),
    };

    // Overall es el promedio ponderado
    const overall = Math.round(
        (categories.love + categories.career + categories.health +
            categories.wealth + categories.spirituality) / 5
    );

    // Generar insights
    if (numerology.lifePath.number >= 11) {
        insights.push(`Posees un Número Maestro (${numerology.lifePath.number}), lo que indica un potencial espiritual extraordinario.`);
    }

    insights.push(`Tu ${chineseZodiac.animal} de ${chineseZodiac.element} aporta ${chineseZodiac.yinYang === 'Yin' ? 'receptividad y sabiduría interior' : 'dinamismo y acción externa'}.`);

    insights.push(`Como ${westernZodiac.sign} (${westernZodiac.element}), tu regente ${westernZodiac.ruler} guía tu expresión personal.`);

    // Insight sobre año personal
    const yearInsights: Record<number, string> = {
        1: 'Este es un año de nuevos comienzos. Inicia proyectos importantes.',
        2: 'Año de cooperación y paciencia. Cultiva relaciones.',
        3: 'Año de expresión creativa. Comunica tus ideas.',
        4: 'Año de trabajo duro y construcción. Establece bases sólidas.',
        5: 'Año de cambio y libertad. Abraza nuevas experiencias.',
        6: 'Año de responsabilidad y hogar. Enfócate en familia.',
        7: 'Año de introspección. Busca conocimiento interior.',
        8: 'Año de manifestación material. Enfócate en metas financieras.',
        9: 'Año de culminación. Cierra ciclos y prepárate para lo nuevo.',
    };

    insights.push(yearInsights[numerology.personalYear] || '');

    return {
        overall,
        categories,
        insights: insights.filter(Boolean),
    };
}

/**
 * Genera el análisis Trinity completo
 */
export function generateTrinityAnalysis(
    birthDate: Date,
    fullName: string
): TrinityAnalysis {
    const numerology = generateNumerologyAnalysis(birthDate, fullName);
    const chineseZodiac = generateChineseZodiacAnalysis(birthDate);
    const westernZodiac = generateWesternZodiacAnalysis(birthDate);

    return {
        numerology,
        chineseZodiac,
        westernZodiac,
        trinityScore: calculateTrinityScore(numerology, chineseZodiac, westernZodiac),
    };
}

/**
 * Tipos de relación para compatibilidad
 */
export type RelationshipType = 'partner' | 'parent' | 'child' | 'sibling' | 'friend' | 'colleague';

/**
 * Calcula compatibilidad entre dos personas
 */
export interface CompatibilityAnalysis {
    overall: number; // 0-100
    relationshipType: RelationshipType;
    numerology: {
        score: number;
        insight: string;
    };
    chineseZodiac: {
        score: number;
        insight: string;
    };
    westernZodiac: {
        score: number;
        insight: string;
    };
}

// Insights personalizados por tipo de relación
const relationshipInsights: Record<RelationshipType, {
    numHigh: string; numMid: string; numLow: string;
    chineseGood: (a1: string, a2: string) => string;
    chineseBad: (a1: string, a2: string) => string;
    chineseNeutral: (a1: string, a2: string) => string;
    westernGood: (s1: string, s2: string) => string;
    westernElement: (el: string) => string;
    westernDiff: (s1: string, s2: string) => string;
}> = {
    partner: {
        numHigh: 'Excelente armonía romántica en sus caminos de vida',
        numMid: 'El amor crece con comprensión mutua de sus diferencias',
        numLow: 'Caminos distintos que aportan pasión y crecimiento a la relación',
        chineseGood: (a1, a2) => `${a1} y ${a2} forman una pareja armoniosa con gran conexión emocional`,
        chineseBad: (a1, a2) => `${a1} y ${a2} tienen retos que fortalecen la pasión cuando se superan`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} construyen una relación estable y equilibrada`,
        westernGood: (s1, s2) => `${s1} y ${s2} tienen una atracción natural y profunda`,
        westernElement: (el) => `Comparten el elemento ${el}, creando complicidad e intimidad`,
        westernDiff: (s1, s2) => `${s1} y ${s2} se complementan con perspectivas que enriquecen el amor`,
    },
    parent: {
        numHigh: 'Fuerte conexión generacional en sus caminos de vida',
        numMid: 'Comprensión mutua que fortalece el vínculo familiar',
        numLow: 'Diferentes perspectivas generacionales que enriquecen la relación',
        chineseGood: (a1, a2) => `${a1} y ${a2} comparten una energía familiar armoniosa`,
        chineseBad: (a1, a2) => `${a1} y ${a2} aprenden mucho uno del otro a pesar de las diferencias`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} tienen un vínculo familiar estable`,
        westernGood: (s1, s2) => `${s1} y ${s2} se entienden instintivamente como familia`,
        westernElement: (el) => `El elemento ${el} compartido fortalece el vínculo padre-hijo`,
        westernDiff: (s1, s2) => `${s1} y ${s2} aportan lecciones valiosas uno al otro`,
    },
    child: {
        numHigh: 'Conexión natural entre sus caminos de vida',
        numMid: 'Oportunidades de aprendizaje mutuo entre generaciones',
        numLow: 'Perspectivas diferentes que enriquecen la relación filial',
        chineseGood: (a1, a2) => `${a1} y ${a2} tienen una energía complementaria como familia`,
        chineseBad: (a1, a2) => `${a1} y ${a2} crecen juntos superando retos generacionales`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} mantienen un vínculo familiar equilibrado`,
        westernGood: (s1, s2) => `${s1} y ${s2} comparten una conexión familiar natural`,
        westernElement: (el) => `El elemento ${el} compartido crea un puente entre generaciones`,
        westernDiff: (s1, s2) => `${s1} y ${s2} se complementan con perspectivas generacionales únicas`,
    },
    sibling: {
        numHigh: 'Gran armonía entre hermanos en sus caminos de vida',
        numMid: 'Dinámica fraternal con oportunidades de apoyo mutuo',
        numLow: 'Hermanos con caminos diferentes que se enriquecen mutuamente',
        chineseGood: (a1, a2) => `${a1} y ${a2} forman un equipo fraternal poderoso`,
        chineseBad: (a1, a2) => `${a1} y ${a2} tienen una rivalidad sana que impulsa a ambos`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} mantienen un vínculo fraternal estable`,
        westernGood: (s1, s2) => `${s1} y ${s2} comparten una conexión fraternal profunda`,
        westernElement: (el) => `El elemento ${el} compartido fortalece la complicidad entre hermanos`,
        westernDiff: (s1, s2) => `${s1} y ${s2} se complementan como hermanos con talentos distintos`,
    },
    friend: {
        numHigh: 'Excelente armonía en sus caminos como amigos',
        numMid: 'Amistad con potencial de crecimiento y apoyo mutuo',
        numLow: 'Diferentes perspectivas que enriquecen la amistad',
        chineseGood: (a1, a2) => `${a1} y ${a2} forman una amistad sólida y duradera`,
        chineseBad: (a1, a2) => `${a1} y ${a2} se desafían mutuamente de forma constructiva`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} mantienen una amistad equilibrada`,
        westernGood: (s1, s2) => `${s1} y ${s2} tienen una conexión amistosa natural`,
        westernElement: (el) => `El elemento ${el} compartido crea entendimiento y lealtad`,
        westernDiff: (s1, s2) => `${s1} y ${s2} amplían la visión del mundo del otro`,
    },
    colleague: {
        numHigh: 'Gran sinergia profesional en sus caminos de vida',
        numMid: 'Colaboración productiva con oportunidades de aprendizaje',
        numLow: 'Enfoques laborales diferentes que generan innovación',
        chineseGood: (a1, a2) => `${a1} y ${a2} forman un equipo profesional excepcional`,
        chineseBad: (a1, a2) => `${a1} y ${a2} se desafían profesionalmente de forma productiva`,
        chineseNeutral: (a1, a2) => `${a1} y ${a2} colaboran de forma eficiente y estable`,
        westernGood: (s1, s2) => `${s1} y ${s2} tienen una sinergia profesional natural`,
        westernElement: (el) => `El elemento ${el} compartido facilita la comunicación laboral`,
        westernDiff: (s1, s2) => `${s1} y ${s2} aportan habilidades complementarias al equipo`,
    },
};

export function calculateCompatibility(
    person1: TrinityAnalysis,
    person2: TrinityAnalysis,
    relationshipType: RelationshipType = 'partner'
): CompatibilityAnalysis {
    const insights = relationshipInsights[relationshipType];

    // Compatibilidad numerológica (GG33: Friendly/Enemy Numbers)
    const lp1 = person1.numerology.lifePath.number;
    const lp2 = person2.numerology.lifePath.number;

    // Normalizar Master Numbers para búsqueda (11->11, pero si no está en keys, reducir)
    // En GG33 las keys son 1-9, 11, 22, 33.
    const lp1Key = [11, 22, 33].includes(lp1) ? lp1 : (lp1 > 9 ? lp1 % 9 || 9 : lp1);

    const friendInfo = gg33FriendlyEnemyNumbers[lp1Key] || { friendly: [], enemy: [] };

    // Verificar si lp2 es friendly, enemy o neutral
    // Nota: lp2 también puede ser Master Number. La tabla usually lists reduced or master?
    // Asumiremos que la tabla contiene los targets como números (ej: 11, 22, 33 o reducidos)
    // La tabla GG33 típicamente usa números reducidos para targets standard, pero Master para Master targets.
    // Vamos a chequear direct match y reduced match para ser flexibles.
    const lp2Reduced = lp2 > 9 && ![11, 22, 33].includes(lp2) ? lp2 % 9 || 9 : lp2;

    let numScore = 60; // Neutral por defecto
    let numInsightType = 'numMid';

    if (friendInfo.friendly.includes(lp2) || friendInfo.friendly.includes(lp2Reduced)) {
        numScore = 95; // Friendly = Alta compatibilidad
        numInsightType = 'numHigh';
    } else if (friendInfo.enemy.includes(lp2) || friendInfo.enemy.includes(lp2Reduced)) {
        numScore = 35; // Enemy = Baja compatibilidad (reto)
        numInsightType = 'numLow';
    }

    // Compatibilidad zodíaco chino
    const chineseCompatible = person1.chineseZodiac.animalInfo.compatibility
        .includes(person2.chineseZodiac.animal);
    const chineseIncompatible = person1.chineseZodiac.animalInfo.incompatibility
        .includes(person2.chineseZodiac.animal);
    const chineseScore = chineseCompatible ? 90 : chineseIncompatible ? 40 : 65;

    // Compatibilidad zodíaco occidental
    const westernCompatible = person1.westernZodiac.signInfo.compatibility
        .includes(person2.westernZodiac.sign);
    const sameElement = person1.westernZodiac.element === person2.westernZodiac.element;
    const westernScore = westernCompatible ? 85 : sameElement ? 75 : 55;

    // Ponderación: Numerología 50%, China 30%, Occidental 20%
    const overall = Math.round(
        numScore * 0.5 + chineseScore * 0.3 + westernScore * 0.2
    );

    const a1 = person1.chineseZodiac.animal;
    const a2 = person2.chineseZodiac.animal;
    const s1 = person1.westernZodiac.sign;
    const s2 = person2.westernZodiac.sign;

    return {
        overall,
        relationshipType,
        numerology: {
            score: numScore,
            insight: insights[numInsightType as keyof typeof insights] as string,
        },
        chineseZodiac: {
            score: chineseScore,
            insight: chineseCompatible ? insights.chineseGood(a1, a2)
                : chineseIncompatible ? insights.chineseBad(a1, a2)
                    : insights.chineseNeutral(a1, a2),
        },
        westernZodiac: {
            score: westernScore,
            insight: westernCompatible ? insights.westernGood(s1, s2)
                : sameElement ? insights.westernElement(person1.westernZodiac.element)
                    : insights.westernDiff(s1, s2),
        },
    };
}
